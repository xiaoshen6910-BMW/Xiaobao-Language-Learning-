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

    assert len(fake_llm.calls) == 1
    call = fake_llm.calls[0]
    assert call["scenario"].id == "w01_s01"
    assert call["lang"] == "ko"
    assert call["current_week"] == 1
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
