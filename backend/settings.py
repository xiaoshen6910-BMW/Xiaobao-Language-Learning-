from __future__ import annotations

from pathlib import Path
from typing import Literal

from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_DIR = Path(__file__).resolve().parent


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=BACKEND_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    deepseek_api_key: str = ""
    deepseek_base_url: str = "https://api.deepseek.com"
    deepseek_model: str = "deepseek-chat"
    deepseek_timeout_seconds: float = Field(default=45.0, gt=0, le=180)
    deepseek_max_tokens: int = Field(default=1600, ge=256, le=8192)

    database_path: Path = BACKEND_DIR / "data" / "coach.db"
    config_dir: Path = BACKEND_DIR / "config"

    # "auto" prefers Deepgram for mixed-language speech, then OpenAI Whisper.
    stt_provider: Literal["auto", "openai", "deepgram", "disabled"] = "auto"
    openai_api_key: str = ""
    openai_base_url: str = "https://api.openai.com/v1"
    openai_stt_model: str = "whisper-1"
    deepgram_api_key: str = ""
    deepgram_base_url: str = "https://api.deepgram.com/v1"
    deepgram_model: str = "nova-3"
    speech_timeout_seconds: float = Field(default=45.0, gt=0, le=180)

    max_audio_bytes: int = Field(default=15 * 1024 * 1024, ge=1024)
    max_json_body_bytes: int = Field(default=256 * 1024, ge=1024)

    cors_origins: str = (
        "http://localhost:3000,http://localhost,capacitor://localhost,https://localhost"
    )
    cors_origin_regex: str = (
        r"^(https?://(localhost|127\.0\.0\.1|10\.\d{1,3}\.\d{1,3}\.\d{1,3}"
        r"|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})"
        r"(:\d+)?|capacitor://localhost|https://localhost)$"
    )
    log_level: str = "INFO"

    @field_validator("database_path", mode="after")
    @classmethod
    def resolve_database_path(cls, value: Path) -> Path:
        return value if value.is_absolute() else BACKEND_DIR / value

    @field_validator("config_dir", mode="after")
    @classmethod
    def resolve_config_dir(cls, value: Path) -> Path:
        return value if value.is_absolute() else BACKEND_DIR / value

    @property
    def cors_origin_list(self) -> list[str]:
        origins = [item.strip() for item in self.cors_origins.split(",") if item.strip()]
        return origins or ["http://localhost:3000"]

    @property
    def deepseek_enabled(self) -> bool:
        return bool(self.deepseek_api_key.strip())
