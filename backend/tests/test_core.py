from __future__ import annotations

import asyncio
import json
import re
import sqlite3
from datetime import timedelta
from pathlib import Path
from types import SimpleNamespace
from typing import Any

from backend.config_store import load_app_config
from backend.db.database import init_database, save_extracted_vocab
from backend.schemas import CoachReply, Correction, NewVocab, ReadingHighlight
from backend.services.fsrs_scheduler import (
    initial_schedule,
    is_due,
    schedule_review,
    utc_now,
)
from backend.services.llm_deepseek import (
    DeepSeekCoach,
    _extract_json_object,
    _normalize_reply,
    build_system_prompt,
)
from backend.settings import Settings


def test_default_scenarios_cover_all_12_weeks() -> None:
    config = load_app_config()
    assert set(config.language_packs) == {"ko", "en"}
    assert len(config.scenarios) == 36
    for week in range(1, 13):
        assert len(config.scenarios_for_week(week)) == 3
    assert config.scenarios_by_id["w12_s03"].week == 12
    assert config.total_weeks == 12
    assert config.total_days == 90

    latin = re.compile(r"[A-Za-z]")
    cjk = re.compile(r"[\u4e00-\u9fff]")
    for scenario in config.scenarios:
        assert len(scenario.warmup_phrases["ko"]) == 3
        assert len(scenario.warmup_phrases["en"]) == 3
        for phrase in scenario.warmup_phrases["ko"]:
            assert not latin.search(phrase.target)
        for phrase in scenario.warmup_phrases["en"]:
            assert not cjk.search(phrase.target)


def test_prompt_renders_all_runtime_fields() -> None:
    config = load_app_config()
    scenario = config.scenarios_by_id["w05_s01"]
    prompt = build_system_prompt(
        config.prompt_template,
        config.language_packs["ko"],
        scenario,
        current_week=5,
        due_vocab=[
            {
                "term": "아메리카노",
                "meaning_zh": "美式咖啡",
                "example_sentence": "아메리카노 한 잔 주세요.",
            }
        ],
        turn_count=4,
    )
    assert "{target_lang_name}" not in prompt
    assert "{scenario_goal}" not in prompt
    assert "{turn_count}" not in prompt
    assert "韩语" in prompt
    assert "第 5 周" in prompt
    assert "第 4 轮" in prompt
    assert "咖啡店点单" in prompt
    assert "아메리카노" in prompt
    assert "해요체" in prompt
    assert "suggested_reply_target" in prompt
    assert "请跟着我说一遍" in prompt


def test_llm_json_extraction_and_week_7_hint_rules() -> None:
    payload = {
        "reply_target": "Sure, let me check that for you.",
        "reply_zh": "好的，我帮你查一下。",
        "correction": {
            "has_error": True,
            "user_intent_zh": "我想问一下。",
            "natural_expression": "Could you check that for me?",
            "tip_zh": "Could you 比 Can you 更礼貌。",
        },
        "reading_highlights": [
            {
                "word": "check",
                "phonetic_hint": "/tʃek/",
                "meaning_zh": "查看",
            }
        ],
        "next_prompt_hint_zh": "问对方需要多久。",
        "new_vocab_extracted": [],
    }
    fenced = f"```json\n{json.dumps(payload)}\n```"
    assert _extract_json_object(fenced)["reply_target"] == payload["reply_target"]

    reply = CoachReply.model_validate(payload)
    normalized = _normalize_reply(reply, current_week=7)
    assert normalized.next_prompt_hint_zh == ""
    assert normalized.correction.has_error is True

    inconsistent = CoachReply(
        reply_target="Okay.",
        correction=Correction(
            has_error=True,
            user_intent_zh="好的。",
            natural_expression="",
            tip_zh="",
        ),
        reading_highlights=[ReadingHighlight(word="okay", meaning_zh="好的")],
    )
    normalized_inconsistent = _normalize_reply(inconsistent, current_week=1)
    assert normalized_inconsistent.correction.has_error is False
    assert normalized_inconsistent.correction.tip_zh == ""

    config = load_app_config()
    beginner = _normalize_reply(
        CoachReply(
            reply_target="안녕하세요.",
            next_prompt_hint_zh="",
            suggested_reply_target="네, 반가워요.",
            suggested_reply_zh="是的，很高兴见到你。",
        ),
        current_week=1,
        scenario=config.scenarios_by_id["w01_s01"],
        lang="ko",
    )
    assert beginner.next_prompt_hint_zh == "请跟着我说一遍：네, 반가워요."
    assert beginner.suggested_reply_target == "네, 반가워요."

    fallback = _normalize_reply(
        CoachReply(reply_target="안녕하세요."),
        current_week=1,
        scenario=config.scenarios_by_id["w01_s01"],
        lang="ko",
    )
    assert fallback.suggested_reply_target == "안녕하세요, 만나서 반갑습니다."
    assert fallback.suggested_reply_zh == "你好，很高兴见到你。"
    assert fallback.next_prompt_hint_zh.startswith("请跟着我说一遍：")

    completed = _normalize_reply(
        CoachReply(
            reply_target="안녕히 계세요!",
            next_prompt_hint_zh="继续问问题",
            suggested_reply_target="또 만나요.",
            suggested_reply_zh="再见。",
            scenario_completed=True,
            completion_summary_zh="",
        ),
        current_week=1,
        scenario=config.scenarios_by_id["w01_s01"],
        lang="ko",
    )
    assert completed.scenario_completed is True
    assert completed.next_prompt_hint_zh == ""
    assert completed.suggested_reply_target == ""
    assert completed.suggested_reply_zh == ""
    assert completed.completion_summary_zh


def test_fsrs_initial_and_review_scheduling() -> None:
    now = utc_now()
    initial = initial_schedule(now)
    assert initial.stability == 1.0
    assert initial.difficulty == 5.0
    assert initial.interval_days == 1.0
    assert is_due(initial.next_review_at, now + timedelta(days=2))
    assert not is_due(initial.next_review_at, now)

    reviewed = schedule_review(
        1.0,
        5.0,
        3,
        last_review_at=now - timedelta(days=1),
        now=now,
    )
    assert reviewed.stability > 1.0
    assert reviewed.next_review_at > now
    assert 1.0 <= reviewed.difficulty <= 10.0

    again = schedule_review(
        2.0,
        5.0,
        1,
        last_review_at=now - timedelta(days=2),
        now=now,
    )
    assert again.interval_days < 1.0


class _FakeCompletions:
    def __init__(self, content: str) -> None:
        self.content = content
        self.kwargs: dict[str, Any] = {}

    async def create(self, **kwargs: Any) -> Any:
        self.kwargs = kwargs
        return SimpleNamespace(
            choices=[
                SimpleNamespace(
                    message=SimpleNamespace(content=self.content)
                )
            ],
            usage=SimpleNamespace(prompt_tokens=100, completion_tokens=50),
        )


class _FakeClient:
    def __init__(self, content: str) -> None:
        self.completions = _FakeCompletions(content)
        self.chat = SimpleNamespace(completions=self.completions)

    async def close(self) -> None:
        return None


def test_deepseek_service_sends_json_mode_request_and_normalizes() -> None:
    config = load_app_config()
    payload = {
        "reply_target": "Sure, I can help with that.",
        "reply_zh": "当然，我可以帮你。",
        "correction": {
            "has_error": True,
            "user_intent_zh": "我需要帮助。",
            "natural_expression": "Could you give me a hand?",
            "tip_zh": "give me a hand 更口语。",
        },
        "reading_highlights": [
            {"word": "give me a hand", "phonetic_hint": "/ɡɪv mi ə hænd/", "meaning_zh": "帮个忙"}
        ],
        "next_prompt_hint_zh": "说明你需要什么帮助。",
        "new_vocab_extracted": [
            {
                "term": "give me a hand",
                "meaning_zh": "帮个忙",
                "example_sentence": "Can you give me a hand?",
            }
        ],
    }
    fake_client = _FakeClient(json.dumps(payload))
    coach = DeepSeekCoach(
        Settings(
            _env_file=None,
            deepseek_api_key="",
            deepseek_model="deepseek-chat",
        )
    )
    coach._client = fake_client  # type: ignore[assignment]

    reply = asyncio.run(
        coach.generate_turn(
            pack=config.language_packs["en"],
            lang="en",
            scenario=config.scenarios_by_id["w08_s02"],
            current_week=8,
            due_vocab=[],
            history=[],
            user_text="I need a hand.",
            template=config.prompt_template,
        )
    )

    assert reply.reply_target == "Sure, I can help with that."
    assert reply.correction.natural_expression == "Could you give me a hand?"
    assert reply.next_prompt_hint_zh == ""
    assert reply.new_vocab_extracted[0].term == "give me a hand"

    kwargs = fake_client.completions.kwargs
    assert kwargs["model"] == "deepseek-chat"
    assert kwargs["temperature"] == 0.4
    assert kwargs["response_format"] == {"type": "json_object"}
    assert kwargs["messages"][0]["role"] == "system"
    assert "第 8 周" in kwargs["messages"][0]["content"]
    assert "<user_utterance>" in kwargs["messages"][-1]["content"]
    assert "I need a hand." in kwargs["messages"][-1]["content"]


def test_vocab_phonetic_hint_backfills_without_resetting_schedule(
    tmp_path: Path,
) -> None:
    db_path = tmp_path / "vocab.db"
    asyncio.run(init_database(db_path, ["ko", "en"]))
    item = NewVocab(
        term="안녕하세요",
        meaning_zh="你好",
        example_sentence="안녕하세요!",
    )

    inserted = asyncio.run(save_extracted_vocab(db_path, "ko", [item]))
    assert inserted == 1

    inserted_again = asyncio.run(
        save_extracted_vocab(
            db_path,
            "ko",
            [item],
            phonetic_hints={"안녕하세요": "안녕하세요（连音）"},
        )
    )
    assert inserted_again == 0

    with sqlite3.connect(db_path) as connection:
        row = connection.execute(
            "SELECT term, phonetic_hint FROM vocab_memory_bank WHERE lang = 'ko'"
        ).fetchone()
    assert row == ("안녕하세요", "안녕하세요（连音）")


class _SequenceCompletions:
    def __init__(self, responses: list[str]) -> None:
        self.responses = responses
        self.calls: list[dict[str, Any]] = []

    async def create(self, **kwargs: Any) -> Any:
        self.calls.append(kwargs)
        content = self.responses[min(len(self.calls) - 1, len(self.responses) - 1)]
        return SimpleNamespace(
            choices=[
                SimpleNamespace(message=SimpleNamespace(content=content))
            ],
            usage=SimpleNamespace(prompt_tokens=100, completion_tokens=50),
        )


def _practice_question(index: int, *, explanation: str = "完整解析") -> dict[str, Any]:
    return {
        "id": f"q{index}",
        "prompt": f"选择正确形式 {index}",
        "stem": f"She ___ coffee every morning. ({index})",
        "options": ["drink", "drinks", "drinking"],
        "answer": 1,
        "explanation": explanation,
        "review_term": f"She drinks coffee every morning. ({index})",
        "review_meaning_zh": "她每天早上喝咖啡。",
    }


def test_grammar_practice_skips_invalid_item_and_repairs_missing_questions() -> None:
    first = {
        "questions": [
            _practice_question(1, explanation="主语 She 是第三人称单数，所以选 drinks，口语注意 -s。"),
            _practice_question(2, explanation=""),
            _practice_question(3, explanation="主语 She 是第三人称单数，所以选 drinks，口语注意 -s。"),
        ]
    }
    repair = {"questions": [_practice_question(4, explanation="主语 She 是第三人称单数，所以选 drinks，口语注意 -s。")]}
    completions = _SequenceCompletions([json.dumps(first), json.dumps(repair)])
    coach = DeepSeekCoach(
        Settings(_env_file=None, deepseek_api_key="", deepseek_model="deepseek-chat")
    )
    coach._client = SimpleNamespace(  # type: ignore[assignment]
        chat=SimpleNamespace(completions=completions),
        close=None,
    )

    questions = asyncio.run(
        coach.generate_grammar_practice(
            lang="en",
            module_title="be 动词与一般现在时",
            point_title="第三人称单数 -s",
            point_formula="he/she/it + 动词-s",
            existing_stems=["She ___ coffee every morning."],
        )
    )

    assert len(questions) == 3
    assert [question.id for question in questions] == ["gen-1", "gen-2", "gen-3"]
    assert len(completions.calls) == 2
    assert questions[-1].stem == "She ___ coffee every morning. (4)"


def test_grammar_practice_generates_five_questions_when_count_is_five() -> None:
    payload = {
        "questions": [
            _practice_question(
                index,
                explanation="主语 She 是第三人称单数，所以选 drinks；口语里注意听 -s 尾音。",
            )
            for index in range(1, 6)
        ]
    }
    completions = _SequenceCompletions([json.dumps(payload)])
    coach = DeepSeekCoach(
        Settings(_env_file=None, deepseek_api_key="", deepseek_model="deepseek-chat")
    )
    coach._client = SimpleNamespace(  # type: ignore[assignment]
        chat=SimpleNamespace(completions=completions),
        close=None,
    )

    questions = asyncio.run(
        coach.generate_grammar_practice(
            lang="en",
            module_title="英语词性判断指南",
            point_title="综合词性判断练习",
            existing_stems=["The final ___ was difficult to make."],
            count=5,
        )
    )

    assert len(questions) == 5
    assert [question.id for question in questions] == [
        "gen-1",
        "gen-2",
        "gen-3",
        "gen-4",
        "gen-5",
    ]
    assert len(completions.calls) == 1
