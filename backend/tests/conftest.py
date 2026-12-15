from __future__ import annotations

from pathlib import Path
from typing import Any

import pytest
from fastapi.testclient import TestClient

from backend.config_store import DEFAULT_CONFIG_DIR
from backend.main import create_app
from backend.schemas import (
    CoachReply,
    Correction,
    GeneratedGrammarQuestion,
    NewVocab,
    ReadingHighlight,
    RescueSuggestion,
)
from backend.services.speech_service import TranscriptionResult
from backend.settings import Settings


class FakeCoach:
    configured = True

    def __init__(self) -> None:
        self.calls: list[dict[str, Any]] = []
        self.opening_calls: list[dict[str, Any]] = []
        self.rescue_calls: list[dict[str, Any]] = []
        self.practice_calls: list[dict[str, Any]] = []
        self.reply = CoachReply(
            reply_target="네, 안녕하세요! 처음 뵙겠습니다.",
            reply_zh="是的，你好！初次见面。",
            correction=Correction(
                has_error=True,
                user_intent_zh="你好，我想认识你。",
                natural_expression="안녕하세요, 만나서 반갑습니다.",
                tip_zh="初次见面用 만나서 반갑습니다 更自然。",
            ),
            reading_highlights=[
                ReadingHighlight(
                    word="처음 뵙겠습니다",
                    phonetic_hint="처음 뵙께씀니다（连音）",
                    meaning_zh="初次见面",
                )
            ],
            next_prompt_hint_zh="请跟着我说一遍：이름이 뭐예요?",
            suggested_reply_target="이름이 뭐예요?",
            suggested_reply_zh="你叫什么名字？",
            new_vocab_extracted=[
                NewVocab(
                    term="만나서 반갑습니다",
                    meaning_zh="很高兴见到你",
                    example_sentence="만나서 반갑습니다.",
                )
            ],
        )

    async def generate_turn(self, **kwargs: Any) -> CoachReply:
        self.calls.append(kwargs)
        return self.reply.model_copy(deep=True)

    async def generate_opening(self, **kwargs: Any) -> CoachReply:
        self.opening_calls.append(kwargs)
        return self.reply.model_copy(deep=True)

    async def generate_rescue(
        self, **kwargs: Any
    ) -> list[RescueSuggestion]:
        self.rescue_calls.append(kwargs)
        return [
            RescueSuggestion(
                target="그래요? 더 이야기해 주세요.",
                meaning_zh="是吗？请再多说一点。",
                tone="continue",
            ),
            RescueSuggestion(
                target="오늘은 이만 가 볼게요. 안녕히 계세요.",
                meaning_zh="今天就先走了，再见。",
                tone="goodbye",
            ),
        ]

    async def generate_grammar_practice(self, **kwargs: Any) -> list[GeneratedGrammarQuestion]:
        self.practice_calls.append(kwargs)
        count = int(kwargs.get("count", 3))
        return [
            GeneratedGrammarQuestion(
                id=f"gen-{index}",
                prompt=f"选择正确形式（{index}）",
                stem=f"She ___ coffee every morning. ({index})",
                options=["drink", "drinks", "drinking"],
                answer=1,
                explanation=(
                    "主语 She 是第三人称单数，一般现在时用 drinks。"
                    "drink 是原形，drinking 需要 be 动词；口语里 every morning 是频率标志。"
                ),
                review_term="She drinks coffee every morning.",
                review_meaning_zh="她每天早上喝咖啡。",
            )
            for index in range(1, count + 1)
        ]

    async def aclose(self) -> None:
        return None


class FakeSpeech:
    provider = "fake"

    def __init__(self) -> None:
        self.calls: list[dict[str, Any]] = []

    async def transcribe(
        self, audio: bytes, *, content_type: str, language_hints: list[str]
    ) -> TranscriptionResult:
        self.calls.append(
            {
                "audio": audio,
                "content_type": content_type,
                "language_hints": language_hints,
            }
        )
        return TranscriptionResult(
            text="안녕하세요, 아이스 아메리카노 주세요.",
            provider="fake",
            detected_language="ko",
        )

    async def aclose(self) -> None:
        return None


@pytest.fixture
def settings(tmp_path: Path) -> Settings:
    return Settings(
        _env_file=None,
        deepseek_api_key="",
        database_path=tmp_path / "coach.db",
        config_dir=DEFAULT_CONFIG_DIR,
        stt_provider="disabled",
        log_level="WARNING",
    )


@pytest.fixture
def app(settings: Settings):
    return create_app(settings)


@pytest.fixture
def fake_llm() -> FakeCoach:
    return FakeCoach()


@pytest.fixture
def fake_speech() -> FakeSpeech:
    return FakeSpeech()


@pytest.fixture
def client(app, fake_llm: FakeCoach, fake_speech: FakeSpeech) -> TestClient:
    with TestClient(app) as test_client:
        app.state.llm = fake_llm
        app.state.speech = fake_speech
        yield test_client
