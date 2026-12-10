from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path
from typing import Any

from pydantic import BaseModel, ConfigDict, Field, field_validator

BACKEND_DIR = Path(__file__).resolve().parent
DEFAULT_CONFIG_DIR = BACKEND_DIR / "config"


class ConfigError(RuntimeError):
    """Raised when a local configuration file is missing or invalid."""


class LanguagePack(BaseModel):
    model_config = ConfigDict(extra="ignore")

    target_lang_name: str = Field(min_length=1)
    target_lang_code: str = Field(min_length=2)
    lang_specific_rules: str = Field(min_length=1)
    stages: dict[str, str]

    @field_validator("stages")
    @classmethod
    def validate_stages(cls, value: dict[str, str]) -> dict[str, str]:
        required = {"1-2", "3-6", "7-12"}
        missing = required.difference(value)
        if missing:
            raise ValueError(f"stages 缺少阶段: {', '.join(sorted(missing))}")
        return value

    def stage_for_week(self, week: int) -> str:
        if week <= 2:
            return self.stages["1-2"]
        if week <= 6:
            return self.stages["3-6"]
        return self.stages["7-12"]


class WarmupPhrase(BaseModel):
    model_config = ConfigDict(extra="ignore", frozen=True)

    target: str = Field(min_length=1, max_length=200)
    phonetic_hint: str = Field(min_length=1, max_length=200)
    meaning_zh: str = Field(min_length=1, max_length=200)


class Scenario(BaseModel):
    model_config = ConfigDict(extra="ignore", frozen=True)

    id: str = Field(min_length=1, max_length=64)
    week: int = Field(ge=1, le=12)
    title: str = Field(min_length=1, max_length=100)
    goal: str = Field(min_length=1, max_length=500)
    ai_role: str = Field(min_length=1, max_length=200)
    setting: str = Field(min_length=1, max_length=200)
    warmup_phrases: dict[str, list[WarmupPhrase]] = Field(default_factory=dict)

    @field_validator("warmup_phrases")
    @classmethod
    def validate_warmups(
        cls, value: dict[str, list[WarmupPhrase]]
    ) -> dict[str, list[WarmupPhrase]]:
        for lang in ("ko", "en"):
            phrases = value.get(lang, [])
            if len(phrases) != 3:
                raise ValueError(f"warmup_phrases.{lang} 必须正好包含 3 句")
        return value


class ScenarioFile(BaseModel):
    model_config = ConfigDict(extra="ignore")

    version: int = 1
    total_weeks: int = 12
    total_days: int = 90
    scenarios: list[Scenario]


@dataclass(frozen=True)
class AppConfig:
    language_packs: dict[str, LanguagePack]
    scenarios: tuple[Scenario, ...]
    scenarios_by_id: dict[str, Scenario]
    prompt_template: str
    total_weeks: int
    total_days: int

    def scenarios_for_week(self, week: int) -> list[Scenario]:
        return [item for item in self.scenarios if item.week == week]

    def scenario_for_week(self, week: int, completed_ids: set[str]) -> Scenario:
        candidates = self.scenarios_for_week(week)
        if not candidates:
            # This is guarded during loading, but keep a useful fallback for
            # edited configuration files.
            candidates = [item for item in self.scenarios if item.week <= week]
        if not candidates:
            raise ConfigError(f"第 {week} 周没有可用场景")

        for scenario in candidates:
            if scenario.id not in completed_ids:
                return scenario
        return candidates[-1]


def _read_json(path: Path) -> Any:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError as exc:
        raise ConfigError(f"配置文件不存在: {path}") from exc
    except json.JSONDecodeError as exc:
        raise ConfigError(f"配置文件 JSON 无效: {path}: {exc}") from exc


def load_app_config(config_dir: Path | str = DEFAULT_CONFIG_DIR) -> AppConfig:
    config_path = Path(config_dir)
    packs_raw = _read_json(config_path / "language_packs.json")
    scenarios_raw = _read_json(config_path / "scenarios.json")
    template_path = config_path / "system_prompt_template.txt"

    if not isinstance(packs_raw, dict) or not packs_raw:
        raise ConfigError("language_packs.json 必须是非空对象")
    try:
        packs = {
            code: LanguagePack.model_validate(payload)
            for code, payload in packs_raw.items()
        }
    except Exception as exc:  # pydantic ValidationError
        raise ConfigError(f"language_packs.json 配置无效: {exc}") from exc

    try:
        scenario_file = ScenarioFile.model_validate(scenarios_raw)
    except Exception as exc:
        raise ConfigError(f"scenarios.json 配置无效: {exc}") from exc

    seen: set[str] = set()
    for scenario in scenario_file.scenarios:
        if scenario.id in seen:
            raise ConfigError(f"scenarios.json 存在重复场景 ID: {scenario.id}")
        seen.add(scenario.id)

    missing_weeks = [
        week
        for week in range(1, scenario_file.total_weeks + 1)
        if not any(item.week == week for item in scenario_file.scenarios)
    ]
    if missing_weeks:
        raise ConfigError(
            "scenarios.json 缺少以下周次的场景: "
            + ", ".join(str(week) for week in missing_weeks)
        )

    try:
        prompt_template = template_path.read_text(encoding="utf-8")
    except FileNotFoundError as exc:
        raise ConfigError(f"配置文件不存在: {template_path}") from exc

    if not prompt_template.strip():
        raise ConfigError("system_prompt_template.txt 不能为空")

    return AppConfig(
        language_packs=packs,
        scenarios=tuple(scenario_file.scenarios),
        scenarios_by_id={item.id: item for item in scenario_file.scenarios},
        prompt_template=prompt_template,
        total_weeks=scenario_file.total_weeks,
        total_days=scenario_file.total_days,
    )
