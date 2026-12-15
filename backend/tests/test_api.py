from __future__ import annotations

import json
import sqlite3
from datetime import datetime, timedelta
from pathlib import Path

from fastapi.testclient import TestClient

from backend.db.database import to_iso, utc_now
from backend.main import create_app
from backend.settings import Settings


def _table_count(db_path: Path, table: str) -> int:
    with sqlite3.connect(db_path) as connection:
        row = connection.execute(f"SELECT COUNT(*) FROM {table}").fetchone()
    return int(row[0]) if row else 0


def test_health_and_language_seeds(client: TestClient, settings: Settings) -> None:
    response = client.get("/healthz")
    assert response.status_code == 200
    payload = response.json()
    assert payload["languages"] == ["en", "ko"]
    assert payload["deepseek_configured"] is False
    assert payload["stt_provider"] == "fake"

    with sqlite3.connect(settings.database_path) as connection:
        rows = connection.execute(
            "SELECT lang, current_week FROM user_lang_progress ORDER BY lang"
        ).fetchall()
    assert rows == [("en", 1), ("ko", 1)]


def test_text_turn_contract_and_memory_persistence(
    client: TestClient, settings: Settings, fake_llm
) -> None:
    response = client.post(
        "/api/chat/turn",
        json={
            "lang": "ko",
            "user_text": "안녕하세요, 저는 왕입니다.",
            "history": [
                {"role": "user", "content": "안녕하세요."},
                {"role": "assistant", "content": "안녕하세요! 반가워요."},
            ],
        },
    )
    assert response.status_code == 200, response.text
    payload = response.json()

    assert payload["lang"] == "ko"
    assert payload["scenario_id"] == "w01_s01"
    assert payload["scenario_title"] == "初次见面打招呼"
    assert payload["current_week"] == 1
    assert payload["input_mode"] == "text"
    assert payload["user_text"] == "안녕하세요, 저는 왕입니다."
    assert payload["stt_provider"] is None
    assert payload["reply_target"] == "네, 안녕하세요! 처음 뵙겠습니다."
    assert payload["correction"]["has_error"] is True
    assert payload["reading_highlights"][0]["word"] == "처음 뵙겠습니다"
    assert payload["next_prompt_hint_zh"] == "请跟着我说一遍：이름이 뭐예요?"
    assert payload["suggested_reply_target"] == "이름이 뭐예요?"
    assert payload["suggested_reply_zh"] == "你叫什么名字？"
    assert payload["scenario_completed"] is False
    assert payload["completion_summary_zh"] == ""

    assert len(fake_llm.calls) == 1
    call = fake_llm.calls[0]
    assert call["scenario"].id == "w01_s01"
    assert call["lang"] == "ko"
    assert call["current_week"] == 1
    assert call["turn_count"] == 2
    assert call["due_vocab"] == []
    assert len(call["history"]) == 2
    assert call["user_text"] == "안녕하세요, 저는 왕입니다."

    assert _table_count(settings.database_path, "vocab_memory_bank") == 1
    assert _table_count(settings.database_path, "shadowing_records") == 1

    with sqlite3.connect(settings.database_path) as connection:
        vocab = connection.execute(
            "SELECT lang, term, meaning_zh, next_review_at FROM vocab_memory_bank"
        ).fetchone()
        shadowing = connection.execute(
            "SELECT lang, scenario_id, user_said_raw, natural_expression, mastered "
            "FROM shadowing_records"
        ).fetchone()
    assert vocab[0:3] == ("ko", "만나서 반갑습니다", "很高兴见到你")
    assert vocab[3] > to_iso()
    assert shadowing == (
        "ko",
        "w01_s01",
        "안녕하세요, 저는 왕입니다.",
        "안녕하세요, 만나서 반갑습니다.",
        0,
    )

    # A newly extracted card is scheduled for tomorrow, not immediately due.
    due = client.get("/api/vocab/due", params={"lang": "ko"})
    assert due.status_code == 200
    assert due.json()["count"] == 0


def test_scenario_catalog_exposes_three_warmups_per_scene(
    client: TestClient,
) -> None:
    response = client.get("/api/scenarios", params={"lang": "ko"})
    assert response.status_code == 200, response.text
    payload = response.json()
    assert payload["lang"] == "ko"
    assert payload["count"] == 36
    assert payload["total_weeks"] == 12
    assert payload["total_days"] == 90
    assert all(len(item["warmup_phrases"]) == 3 for item in payload["scenarios"])

    first = next(item for item in payload["scenarios"] if item["id"] == "w01_s01")
    assert first["warmup_phrases"][0]["target"] == "안녕하세요, 만나서 반갑습니다."
    assert "你好" in first["warmup_phrases"][0]["meaning_zh"]

    english = client.get("/api/scenarios", params={"lang": "en"})
    assert english.status_code == 200
    english_first = next(
        item for item in english.json()["scenarios"] if item["id"] == "w01_s01"
    )
    assert english_first["warmup_phrases"][0]["target"] == "Hi, nice to meet you."


def test_ai_opening_endpoint_needs_no_user_input(
    client: TestClient, fake_llm
) -> None:
    response = client.post(
        "/api/chat/start",
        json={"lang": "ko", "scenario_id": "w01_s01"},
    )
    assert response.status_code == 200, response.text
    payload = response.json()
    assert payload["input_mode"] == "opening"
    assert payload["user_text"] == ""
    assert payload["correction"]["has_error"] is False
    assert payload["suggested_reply_target"] == "이름이 뭐예요?"
    assert payload["suggested_reply_zh"] == "你叫什么名字？"
    assert payload["new_vocab_extracted"] == []

    assert len(fake_llm.opening_calls) == 1
    opening_call = fake_llm.opening_calls[0]
    assert opening_call["lang"] == "ko"
    assert opening_call["scenario"].id == "w01_s01"


def test_scenario_completion_updates_language_progress(
    client: TestClient, fake_llm
) -> None:
    fake_llm.reply = fake_llm.reply.model_copy(
        update={
            "scenario_completed": True,
            "completion_summary_zh": "太棒了！你完成了初次见面的实战。",
            "next_prompt_hint_zh": "",
            "suggested_reply_target": "",
            "suggested_reply_zh": "",
        }
    )

    response = client.post(
        "/api/chat/turn",
        json={
            "lang": "ko",
            "scenario_id": "w01_s01",
            "user_text": "네, 반가웠어요. 안녕히 계세요!",
            "history": [],
        },
    )
    assert response.status_code == 200, response.text
    payload = response.json()
    assert payload["scenario_completed"] is True
    assert payload["completion_summary_zh"].startswith("太棒了")
    assert payload["next_prompt_hint_zh"] == ""
    assert payload["suggested_reply_target"] == ""

    progress = client.get("/api/progress", params={"lang": "ko"})
    assert progress.status_code == 200
    assert "w01_s01" in progress.json()["completed_scenarios"]
    assert "w01_s01" not in (
        client.get("/api/progress", params={"lang": "en"}).json()[
            "completed_scenarios"
        ]
    )


def test_manual_scenario_completion_endpoint(client: TestClient) -> None:
    response = client.post(
        "/api/progress/complete",
        json={"lang": "ko", "scenario_id": "w02_s01"},
    )
    assert response.status_code == 200, response.text
    assert "w02_s01" in response.json()["completed_scenarios"]

    progress = client.get("/api/progress", params={"lang": "ko"})
    assert "w02_s01" in progress.json()["completed_scenarios"]

    missing = client.post(
        "/api/progress/complete",
        json={"lang": "ko", "scenario_id": "missing_scene"},
    )
    assert missing.status_code == 404


def test_rescue_endpoint_returns_continue_and_goodbye_options(
    client: TestClient, fake_llm
) -> None:
    response = client.post(
        "/api/chat/rescue",
        json={
            "lang": "ko",
            "scenario_id": "w01_s01",
            "history": [
                {"role": "assistant", "content": "처음 뵙겠습니다!"},
                {
                    "role": "user",
                    "content": "네, 만나서 반갑습니다.",
                },
            ],
        },
    )
    assert response.status_code == 200, response.text
    suggestions = response.json()["suggestions"]
    assert [item["tone"] for item in suggestions] == ["continue", "goodbye"]
    assert all(item["target"] for item in suggestions)
    assert all(item["meaning_zh"] for item in suggestions)

    assert len(fake_llm.rescue_calls) == 1
    assert fake_llm.rescue_calls[0]["scenario"].id == "w01_s01"
    assert fake_llm.rescue_calls[0]["turn_count"] == 2


def test_opening_never_marks_scenario_completed(
    client: TestClient, fake_llm
) -> None:
    fake_llm.reply = fake_llm.reply.model_copy(
        update={
            "scenario_completed": True,
            "completion_summary_zh": "不应出现在开场",
        }
    )
    response = client.post(
        "/api/chat/start",
        json={"lang": "ko", "scenario_id": "w01_s01"},
    )
    assert response.status_code == 200, response.text
    payload = response.json()
    assert payload["scenario_completed"] is False
    assert payload["completion_summary_zh"] == ""


def test_voice_turn_uses_stt_and_rejects_missing_audio(
    client: TestClient, fake_speech
) -> None:
    response = client.post(
        "/api/chat/turn",
        data={
            "lang": "ko",
            "scenario_id": "w05_s01",
            "history": json.dumps(
                [{"role": "assistant", "content": "어서 오세요. 뭐 드릴까요?"}]
            ),
        },
        files={"audio": ("turn.webm", b"fake-webm-audio", "audio/webm")},
    )
    assert response.status_code == 200, response.text
    payload = response.json()
    assert payload["input_mode"] == "voice"
    assert payload["user_text"] == "안녕하세요, 아이스 아메리카노 주세요."
    assert payload["stt_provider"] == "fake"
    assert payload["stt_detected_language"] == "ko"
    assert payload["scenario_id"] == "w05_s01"

    assert len(fake_speech.calls) == 1
    assert fake_speech.calls[0]["audio"] == b"fake-webm-audio"
    assert fake_speech.calls[0]["content_type"] == "audio/webm"
    assert fake_speech.calls[0]["language_hints"] == ["ko", "zh"]


def test_due_vocab_is_isolated_by_language(
    client: TestClient, settings: Settings
) -> None:
    now = utc_now()
    rows = [
        ("ko", "커피", "咖啡", now - timedelta(days=2)),
        ("ko", "계산", "结账", now - timedelta(days=1)),
        ("en", "receipt", "小票", now - timedelta(days=3)),
        ("ko", "내일", "明天", now + timedelta(days=1)),
    ]
    with sqlite3.connect(settings.database_path) as connection:
        for lang, term, meaning, due_at in rows:
            connection.execute(
                """
                INSERT INTO vocab_memory_bank
                    (lang, term, meaning_zh, stability, difficulty,
                     next_review_at, created_at)
                VALUES (?, ?, ?, 1.0, 5.0, ?, ?)
                """,
                (lang, term, meaning, to_iso(due_at), to_iso(now)),
            )
        connection.commit()

    ko = client.get("/api/vocab/due", params={"lang": "ko", "limit": 10})
    assert ko.status_code == 200
    ko_payload = ko.json()
    assert ko_payload["lang"] == "ko"
    assert ko_payload["count"] == 2
    assert [item["term"] for item in ko_payload["items"]] == ["커피", "계산"]
    assert all(item["lang"] == "ko" for item in ko_payload["items"])

    limited = client.get("/api/vocab/due", params={"lang": "ko", "limit": 1})
    assert limited.json()["count"] == 1

    en = client.get("/api/vocab/due", params={"lang": "en"})
    assert en.status_code == 200
    assert en.json()["count"] == 1
    assert en.json()["items"][0]["term"] == "receipt"


def test_vocab_review_actions_remove_due_items(
    client: TestClient, settings: Settings
) -> None:
    now = utc_now()
    with sqlite3.connect(settings.database_path) as connection:
        first_cursor = connection.execute(
            """
            INSERT INTO vocab_memory_bank
                (lang, term, meaning_zh, stability, difficulty,
                 next_review_at, created_at)
            VALUES ('ko', '다시', '再一次', 1.0, 5.0, ?, ?)
            """,
            (to_iso(now - timedelta(days=1)), to_iso(now - timedelta(days=2))),
        )
        second_cursor = connection.execute(
            """
            INSERT INTO vocab_memory_bank
                (lang, term, meaning_zh, stability, difficulty,
                 next_review_at, created_at)
            VALUES ('ko', '기억', '记忆', 1.0, 5.0, ?, ?)
            """,
            (to_iso(now - timedelta(days=1)), to_iso(now - timedelta(days=2))),
        )
        connection.commit()
        again_id = int(first_cursor.lastrowid)
        remember_id = int(second_cursor.lastrowid)

    assert client.get("/api/vocab/due", params={"lang": "ko"}).json()["count"] == 2

    again = client.post(
        "/api/vocab/review",
        json={"lang": "ko", "item_id": again_id, "action": "again"},
    )
    assert again.status_code == 200, again.text
    again_payload = again.json()
    assert again_payload["removed_from_due"] is True
    assert datetime.fromisoformat(again_payload["next_review_at"]) > now

    remember = client.post(
        "/api/vocab/review",
        json={"lang": "ko", "item_id": remember_id, "action": "remember"},
    )
    assert remember.status_code == 200, remember.text
    remember_payload = remember.json()
    assert remember_payload["stability"] > 1.0
    assert datetime.fromisoformat(remember_payload["next_review_at"]) > now

    assert client.get("/api/vocab/due", params={"lang": "ko"}).json()["count"] == 0

    wrong_lang = client.post(
        "/api/vocab/review",
        json={"lang": "en", "item_id": remember_id, "action": "remember"},
    )
    assert wrong_lang.status_code == 404
    assert wrong_lang.json()["detail"]["code"] == "VOCAB_NOT_FOUND"


def test_add_vocab_to_review_makes_it_due_immediately(
    client: TestClient,
) -> None:
    response = client.post(
        "/api/vocab/add",
        json={
            "lang": "en",
            "term": "see you around",
            "meaning_zh": "回头见",
            "phonetic_hint": "/siː jə əˈraʊnd/",
            "example_sentence": "See you around!",
        },
    )
    assert response.status_code == 200, response.text
    payload = response.json()
    assert payload["added"] is True
    assert payload["already_exists"] is False
    item_id = payload["item_id"]

    due = client.get("/api/vocab/due", params={"lang": "en"})
    assert due.status_code == 200
    assert any(item["id"] == item_id for item in due.json()["items"])

    terms = client.get("/api/vocab/terms", params={"lang": "en"})
    assert terms.status_code == 200
    assert "see you around" in terms.json()["terms"]

    duplicate = client.post(
        "/api/vocab/add",
        json={
            "lang": "en",
            "term": "See You Around",
            "meaning_zh": "回头见",
            "example_sentence": "See you around!",
        },
    )
    assert duplicate.status_code == 200
    assert duplicate.json()["added"] is False
    assert duplicate.json()["already_exists"] is True
    assert duplicate.json()["item_id"] == item_id


def test_mark_vocab_mastered_removes_it_from_due_and_reports_status(
    client: TestClient,
) -> None:
    added = client.post(
        "/api/vocab/add",
        json={
            "lang": "en",
            "term": "resilient",
            "meaning_zh": "有韧性的",
            "phonetic_hint": "/rɪˈzɪliənt/",
            "example_sentence": "She stayed resilient after the setback.",
        },
    )
    assert added.status_code == 200, added.text
    item_id = added.json()["item_id"]

    mastered = client.post(
        "/api/vocab/master",
        json={
            "lang": "en",
            "term": "Resilient",
            "meaning_zh": "有韧性的",
            "phonetic_hint": "/rɪˈzɪliənt/",
            "example_sentence": "She stayed resilient after the setback.",
        },
    )
    assert mastered.status_code == 200, mastered.text
    payload = mastered.json()
    assert payload["mastered"] is True
    assert payload["already_existed"] is True
    assert payload["item_id"] == item_id

    due = client.get("/api/vocab/due", params={"lang": "en"})
    assert due.status_code == 200
    assert all(item["id"] != item_id for item in due.json()["items"])

    terms = client.get("/api/vocab/terms", params={"lang": "en"})
    assert terms.status_code == 200
    statuses = {
        item["term"].lower(): item["status"] for item in terms.json()["items"]
    }
    assert statuses["resilient"] == "mastered"

    # Mastering a library word creates the memory-bank row when needed.
    fresh = client.post(
        "/api/vocab/master",
        json={
            "lang": "ko",
            "term": "꾸준히",
            "meaning_zh": "坚持不懈地",
            "example_sentence": "매일 꾸준히 공부해요.",
        },
    )
    assert fresh.status_code == 200, fresh.text
    assert fresh.json()["already_existed"] is False
    assert fresh.json()["mastered"] is True


def test_request_validation_and_scenario_errors(client: TestClient) -> None:
    assert (
        client.get("/api/vocab/due", params={"lang": "zh"}).status_code == 422
    )

    invalid_lang = client.post(
        "/api/chat/turn", json={"lang": "zh", "user_text": "hello"}
    )
    assert invalid_lang.status_code == 422

    empty_text = client.post(
        "/api/chat/turn", json={"lang": "ko", "user_text": "   "}
    )
    assert empty_text.status_code == 422

    unknown_scenario = client.post(
        "/api/chat/turn",
        json={
            "lang": "ko",
            "scenario_id": "does_not_exist",
            "user_text": "안녕하세요",
        },
    )
    assert unknown_scenario.status_code == 404
    assert unknown_scenario.json()["detail"]["code"] == "SCENARIO_NOT_FOUND"

    wrong_type = client.post(
        "/api/chat/turn",
        content="hello",
        headers={"content-type": "text/plain"},
    )
    assert wrong_type.status_code == 415

    missing_input = client.post(
        "/api/chat/turn",
        data={"lang": "ko"},
        files={"audio": ("empty.webm", b"", "audio/webm")},
    )
    assert missing_input.status_code == 422

    bad_audio_type = client.post(
        "/api/chat/turn",
        data={"lang": "ko"},
        files={"audio": ("sound.txt", b"not-audio", "text/plain")},
    )
    assert bad_audio_type.status_code == 422


def test_missing_deepseek_key_returns_actionable_error(
    settings: Settings,
) -> None:
    app = create_app(settings)
    with TestClient(app) as test_client:
        response = test_client.post(
            "/api/chat/turn",
            json={"lang": "en", "user_text": "Hello, nice to meet you."},
        )
    assert response.status_code == 503
    assert response.json()["detail"]["code"] == "LLM_NOT_CONFIGURED"


def test_voice_without_stt_provider_returns_503(settings: Settings) -> None:
    settings = settings.model_copy(update={"deepseek_api_key": "test-key"})
    app = create_app(settings)
    with TestClient(app) as test_client:
        response = test_client.post(
            "/api/chat/turn",
            data={"lang": "en"},
            files={"audio": ("turn.webm", b"fake-audio", "audio/webm")},
        )
    assert response.status_code == 503
    assert response.json()["detail"]["code"] == "STT_NOT_CONFIGURED"


def test_generate_grammar_practice_returns_three_questions(
    client: TestClient, fake_llm
) -> None:
    response = client.post(
        "/api/grammar/practice/generate",
        json={
            "lang": "en",
            "module_title": "be 动词与一般现在时",
            "point_title": "一般现在时与第三人称单数 -s",
            "point_formula": "he/she/it + 动词-s",
            "point_explanation": "第三人称单数一般现在时动词加 s。",
            "existing_stems": ["She ___ coffee every morning."],
        },
    )
    assert response.status_code == 200, response.text
    payload = response.json()
    assert payload["lang"] == "en"
    assert len(payload["questions"]) == 3
    for question in payload["questions"]:
        assert 3 <= len(question["options"]) <= 4
        assert 0 <= question["answer"] < len(question["options"])
        assert question["explanation"]
        assert question["review_term"]
    assert fake_llm.practice_calls
    assert fake_llm.practice_calls[0]["lang"] == "en"
    assert fake_llm.practice_calls[0]["existing_stems"] == [
        "She ___ coffee every morning."
    ]


def test_generate_grammar_practice_requires_fields(client: TestClient) -> None:
    response = client.post(
        "/api/grammar/practice/generate",
        json={"lang": "en", "module_title": "", "point_title": "时态"},
    )
    assert response.status_code == 422


def test_generate_grammar_practice_returns_five_questions_when_requested(
    client: TestClient, fake_llm
) -> None:
    response = client.post(
        "/api/grammar/practice/generate",
        json={
            "lang": "en",
            "module_title": "英语词性判断指南",
            "point_title": "综合词性判断练习",
            "point_formula": "看词尾规律 + 看句子坑位 + 结合语境搭配",
            "point_explanation": "判断英语单词词性。",
            "existing_stems": ["The final ___ was difficult to make."],
            "count": 5,
        },
    )
    assert response.status_code == 200, response.text
    payload = response.json()
    assert len(payload["questions"]) == 5
    assert [question["id"] for question in payload["questions"]] == [
        "gen-1",
        "gen-2",
        "gen-3",
        "gen-4",
        "gen-5",
    ]
    assert fake_llm.practice_calls[-1]["count"] == 5


def test_generate_grammar_practice_rejects_out_of_range_count(
    client: TestClient,
) -> None:
    response = client.post(
        "/api/grammar/practice/generate",
        json={
            "lang": "en",
            "module_title": "词性判断",
            "point_title": "综合练习",
            "count": 6,
        },
    )
    assert response.status_code == 422


def test_cors_allows_capacitor_and_lan_origins(client: TestClient) -> None:
    for origin in [
        "http://localhost",
        "capacitor://localhost",
        "http://192.168.1.25:3000",
    ]:
        response = client.options(
            "/healthz",
            headers={
                "Origin": origin,
                "Access-Control-Request-Method": "GET",
            },
        )
        assert response.status_code == 200, (origin, response.text)
        assert response.headers.get("access-control-allow-origin") == origin
