from __future__ import annotations

from pathlib import Path
from typing import Any

import pytest
from fastapi.testclient import TestClient

from backend.config_store import DEFAULT_CONFIG_DIR
from backend.main import create_app
from backend.schemas import CoachReply, Correction, NewVocab, ReadingHighlight
from backend.services.speech_service import TranscriptionResult
from backend.settings import Settings


class FakeCoach:
    configured = True

    def __init__(self) -> None:
        self.calls: list[dict[str, Any]] = []
        self.opening_calls: list[dict[str, Any]] = []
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
