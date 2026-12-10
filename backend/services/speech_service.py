from __future__ import annotations

import logging
from collections.abc import Sequence
from dataclasses import dataclass
from typing import Any

import httpx

from ..settings import Settings

logger = logging.getLogger(__name__)

_ALLOWED_AUDIO_TYPES = {
    "audio/webm": ".webm",
    "video/webm": ".webm",
    "audio/wav": ".wav",
    "audio/x-wav": ".wav",
    "audio/wave": ".wav",
    "audio/mpeg": ".mp3",
    "audio/mp3": ".mp3",
    "audio/mp4": ".m4a",
    "audio/x-m4a": ".m4a",
    "audio/m4a": ".m4a",
    "audio/ogg": ".ogg",
    "audio/flac": ".flac",
    "application/octet-stream": ".webm",
}


class SpeechConfigurationError(RuntimeError):
    """No usable speech-to-text provider is configured."""


class SpeechInputError(ValueError):
    """The uploaded audio or its metadata is invalid."""


class SpeechUpstreamError(RuntimeError):
    """The speech provider was unreachable or returned an error."""


@dataclass(frozen=True)
class TranscriptionResult:
    text: str
    provider: str
    detected_language: str | None = None


def split_content_type(content_type: str) -> str:
    return (content_type or "").split(";", 1)[0].strip().lower()


def audio_extension(content_type: str) -> str | None:
    mime = split_content_type(content_type)
    if mime not in _ALLOWED_AUDIO_TYPES:
        return None
    return _ALLOWED_AUDIO_TYPES[mime]


def _primary_language(hints: Sequence[str]) -> str:
    for hint in hints:
        normalized = hint.replace("_", "-").split("-", 1)[0].strip().lower()
        if normalized:
            return normalized
    return "en"


class SpeechService:
    def __init__(self, settings: Settings) -> None:
        self._settings = settings
        self._provider = self._resolve_provider()
        self._client = httpx.AsyncClient(timeout=settings.speech_timeout_seconds)

    def _resolve_provider(self) -> str | None:
        requested = self._settings.stt_provider
        if requested == "disabled":
            return None
        if requested == "deepgram":
            return "deepgram" if self._settings.deepgram_api_key.strip() else None
        if requested == "openai":
            return "openai" if self._settings.openai_api_key.strip() else None
        # auto: Deepgram's Nova-3 multi-language hints fit code-switched
        # Korean/English + Chinese help best.
        if self._settings.deepgram_api_key.strip():
            return "deepgram"
        if self._settings.openai_api_key.strip():
            return "openai"
        return None

    @property
    def provider(self) -> str | None:
        return self._provider

    async def transcribe(
        self,
        audio: bytes,
        *,
        content_type: str,
        language_hints: Sequence[str],
    ) -> TranscriptionResult:
        if not audio:
            raise SpeechInputError("音频为空，请重新录音。")
        if self._provider is None:
            raise SpeechConfigurationError(
                "语音转写未配置：请设置 DEEPGRAM_API_KEY 或 OPENAI_API_KEY，"
                "或改用文本模式。"
            )

        ext = audio_extension(content_type)
        if ext is None:
            raise SpeechInputError(
                "不支持的音频格式，请上传 webm/wav/mp3/m4a/ogg/flac。"
            )
        if self._provider == "deepgram":
            return await self._transcribe_deepgram(
                audio, content_type=content_type, ext=ext, language_hints=language_hints
            )
        return await self._transcribe_openai(
            audio, content_type=content_type, ext=ext, language_hints=language_hints
        )

    async def _transcribe_deepgram(
        self,
        audio: bytes,
        *,
        content_type: str,
        ext: str,
        language_hints: Sequence[str],
    ) -> TranscriptionResult:
        # Nova-3 language=multi accepts repeated language_hint parameters.
        params: list[tuple[str, str]] = [
            ("model", self._settings.deepgram_model),
            ("language", "multi"),
            ("smart_format", "true"),
            ("punctuate", "true"),
        ]
        for hint in language_hints:
            normalized = hint.replace("_", "-")
            if normalized:
                params.append(("language_hint", normalized))

        url = f"{self._settings.deepgram_base_url.rstrip('/')}/listen"
        headers = {
            "Authorization": f"Token {self._settings.deepgram_api_key.strip()}",
            "Content-Type": split_content_type(content_type),
        }
        try:
            response = await self._client.post(
                url, params=params, headers=headers, content=audio
            )
            response.raise_for_status()
            payload = response.json()
        except httpx.TimeoutException as exc:
            raise SpeechUpstreamError("语音转写超时，请重试。") from exc
        except httpx.HTTPStatusError as exc:
            logger.warning(
                "Deepgram STT 失败: status=%s body=%s",
                exc.response.status_code,
                exc.response.text[:300],
            )
            raise SpeechUpstreamError("语音转写服务暂时不可用。") from exc
        except (httpx.HTTPError, ValueError) as exc:
            logger.warning("Deepgram STT 请求异常: %s", type(exc).__name__)
            raise SpeechUpstreamError("语音转写服务暂时不可用。") from exc

        try:
            channel = payload["results"]["channels"][0]
            alternatives = channel.get("alternatives") or []
            transcript = alternatives[0].get("transcript", "") if alternatives else ""
            detected = channel.get("detected_language")
            if not detected:
                languages = channel.get("languages") or payload.get("languages") or []
                if languages and isinstance(languages[0], dict):
                    detected = languages[0].get("language")
                elif languages:
                    detected = str(languages[0])
        except (KeyError, IndexError, TypeError, AttributeError) as exc:
            logger.warning("Deepgram STT 响应结构异常")
            raise SpeechUpstreamError("语音转写返回格式异常。") from exc

        text = str(transcript or "").strip()
        if not text:
            raise SpeechInputError("没有识别到有效语音，请靠近麦克风再说一次。")
        logger.info(
            "STT ok provider=deepgram bytes=%s ext=%s hint=%s",
            len(audio),
            ext,
            ",".join(language_hints),
        )
        return TranscriptionResult(
            text=text, provider="deepgram", detected_language=detected
        )

    async def _transcribe_openai(
        self,
        audio: bytes,
        *,
        content_type: str,
        ext: str,
        language_hints: Sequence[str],
    ) -> TranscriptionResult:
        url = (
            f"{self._settings.openai_base_url.rstrip('/')}/audio/transcriptions"
        )
        headers = {
            "Authorization": f"Bearer {self._settings.openai_api_key.strip()}"
        }
        data: dict[str, str] = {
            "model": self._settings.openai_stt_model,
            "response_format": "json",
            "prompt": (
                "This is a language-learning speaking practice. The learner may "
                "mix the target language with Chinese when asking for help. "
                "Transcribe exactly what was said, preserving Chinese characters."
            ),
        }
        # Whisper accepts only one language. When multiple hints are supplied,
        # leave auto-detection enabled rather than forcing the wrong language.
        unique_hints = {_primary_language([hint]) for hint in language_hints if hint}
        if len(unique_hints) == 1:
            data["language"] = next(iter(unique_hints))

        files = {
            "file": (
                f"turn{ext}",
                audio,
                split_content_type(content_type),
            )
        }
        try:
            response = await self._client.post(
                url, headers=headers, data=data, files=files
            )
            response.raise_for_status()
            payload: dict[str, Any] = response.json()
        except httpx.TimeoutException as exc:
            raise SpeechUpstreamError("语音转写超时，请重试。") from exc
        except httpx.HTTPStatusError as exc:
            logger.warning(
                "OpenAI STT 失败: status=%s body=%s",
                exc.response.status_code,
                exc.response.text[:300],
            )
            raise SpeechUpstreamError("语音转写服务暂时不可用。") from exc
        except (httpx.HTTPError, ValueError) as exc:
            logger.warning("OpenAI STT 请求异常: %s", type(exc).__name__)
            raise SpeechUpstreamError("语音转写服务暂时不可用。") from exc

        text = str(payload.get("text", "")).strip()
        if not text:
            raise SpeechInputError("没有识别到有效语音，请靠近麦克风再说一次。")
        logger.info(
            "STT ok provider=openai bytes=%s ext=%s hint=%s",
            len(audio),
            ext,
            ",".join(language_hints),
        )
        return TranscriptionResult(
            text=text, provider="openai", detected_language=None
        )

    async def aclose(self) -> None:
        await self._client.aclose()
