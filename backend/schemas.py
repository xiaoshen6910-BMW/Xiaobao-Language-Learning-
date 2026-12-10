from __future__ import annotations

from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field, StringConstraints

from .config_store import WarmupPhrase

LangCode = Literal["ko", "en"]
InputMode = Literal["text", "voice", "opening"]
ReviewAction = Literal["again", "remember"]

UserText = Annotated[
    str,
    StringConstraints(strip_whitespace=True, min_length=1, max_length=2000),
]


class HistoryMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")

    role: Literal["user", "assistant"]
    content: Annotated[
        str,
        StringConstraints(strip_whitespace=True, min_length=1, max_length=2000),
    ]


class ChatTurnRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")

    lang: LangCode
    scenario_id: (
        Annotated[str, StringConstraints(strip_whitespace=True, max_length=64)] | None
    ) = None
    user_text: UserText
    history: list[HistoryMessage] = Field(default_factory=list, max_length=30)


class ChatStartRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")

    lang: LangCode
    scenario_id: (
        Annotated[str, StringConstraints(strip_whitespace=True, max_length=64)] | None
    ) = None


class Correction(BaseModel):
    model_config = ConfigDict(extra="ignore")

    has_error: bool = False
    user_intent_zh: str = ""
    natural_expression: str = ""
    tip_zh: str = ""


class ReadingHighlight(BaseModel):
    model_config = ConfigDict(extra="ignore")

    word: str = ""
    phonetic_hint: str = ""
    meaning_zh: str = ""


class NewVocab(BaseModel):
    model_config = ConfigDict(extra="ignore")

    term: str = ""
    meaning_zh: str = ""
    example_sentence: str = ""


class CoachReply(BaseModel):
    """The strict JSON contract returned by DeepSeek."""

    model_config = ConfigDict(extra="ignore")

    reply_target: str
    reply_zh: str = ""
    correction: Correction = Field(default_factory=Correction)
    reading_highlights: list[ReadingHighlight] = Field(default_factory=list)
    next_prompt_hint_zh: str = ""
    suggested_reply_target: str = ""
    suggested_reply_zh: str = ""
    new_vocab_extracted: list[NewVocab] = Field(default_factory=list)


class ChatTurnResponse(CoachReply):
    lang: LangCode
    scenario_id: str
    scenario_title: str
    current_week: int
    input_mode: InputMode
    user_text: str
    stt_provider: str | None = None
    stt_detected_language: str | None = None


class ScenarioPublic(BaseModel):
    id: str
    week: int
    title: str
    goal: str
    ai_role: str
    setting: str
    warmup_phrases: list[WarmupPhrase]


class ScenarioCatalogResponse(BaseModel):
    lang: LangCode
    total_weeks: int
    total_days: int
    count: int
    scenarios: list[ScenarioPublic]


class DueVocabItem(BaseModel):
    id: int
    lang: LangCode
    term: str
    phonetic_hint: str | None = None
    meaning_zh: str
    example_sentence: str | None = None
    stability: float
    difficulty: float
    next_review_at: str
    created_at: str | None = None


class DueVocabResponse(BaseModel):
    lang: LangCode
    as_of: str
    count: int
    items: list[DueVocabItem]


class VocabReviewRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")

    lang: LangCode
    item_id: int = Field(gt=0)
    action: ReviewAction


class VocabReviewResponse(BaseModel):
    lang: LangCode
    item_id: int
    action: ReviewAction
    stability: float
    difficulty: float
    next_review_at: str
    removed_from_due: bool
