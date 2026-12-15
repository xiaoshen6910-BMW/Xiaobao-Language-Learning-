from __future__ import annotations

from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field, StringConstraints

from .config_store import WarmupPhrase

LangCode = Literal["ko", "en"]
InputMode = Literal["text", "voice", "opening"]
ReviewAction = Literal["again", "remember"]
RescueTone = Literal["continue", "goodbye"]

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
    scenario_completed: bool = False
    completion_summary_zh: str = ""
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


class VocabAddRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")

    lang: LangCode
    term: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=255)
    ]
    meaning_zh: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=255)
    ]
    phonetic_hint: Annotated[
        str, StringConstraints(strip_whitespace=True, max_length=255)
    ] = ""
    example_sentence: Annotated[
        str, StringConstraints(strip_whitespace=True, max_length=1000)
    ] = ""


class VocabAddResponse(BaseModel):
    lang: LangCode
    item_id: int
    term: str
    added: bool
    already_exists: bool
    next_review_at: str


class VocabMasterRequest(VocabAddRequest):
    pass


class VocabMasterResponse(BaseModel):
    lang: LangCode
    item_id: int
    term: str
    mastered: bool
    already_existed: bool
    next_review_at: str


class VocabTermStatus(BaseModel):
    term: str
    status: Literal["learning", "mastered"]


class VocabTermsResponse(BaseModel):
    lang: LangCode
    count: int
    terms: list[str]
    items: list[VocabTermStatus] = Field(default_factory=list)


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


class RescueSuggestion(BaseModel):
    model_config = ConfigDict(extra="ignore")

    target: str = ""
    meaning_zh: str = ""
    tone: RescueTone


class RescueRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")

    lang: LangCode
    scenario_id: (
        Annotated[str, StringConstraints(strip_whitespace=True, max_length=64)] | None
    ) = None
    history: list[HistoryMessage] = Field(default_factory=list, max_length=30)


class RescueResponse(BaseModel):
    suggestions: list[RescueSuggestion]


class ProgressResponse(BaseModel):
    lang: LangCode
    current_week: int
    completed_scenarios: list[str]
    streak_days: int
    updated_at: str | None = None


class ScenarioCompleteRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")

    lang: LangCode
    scenario_id: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=64)
    ]


class GrammarPracticeRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")

    lang: LangCode
    module_title: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)
    ]
    point_title: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)
    ]
    point_formula: Annotated[
        str, StringConstraints(strip_whitespace=True, max_length=500)
    ] = ""
    point_explanation: Annotated[
        str, StringConstraints(strip_whitespace=True, max_length=1200)
    ] = ""
    existing_stems: list[
        Annotated[
            str, StringConstraints(strip_whitespace=True, max_length=500)
        ]
    ] = Field(default_factory=list, max_length=40)
    count: int = Field(default=3, ge=3, le=5)


class GeneratedGrammarQuestion(BaseModel):
    id: str
    prompt: str
    stem: str
    options: list[str] = Field(min_length=3, max_length=4)
    answer: int = Field(ge=0)
    explanation: str
    review_term: str
    review_meaning_zh: str


class GrammarPracticePayload(BaseModel):
    questions: list[GeneratedGrammarQuestion]


class GrammarPracticeResponse(BaseModel):
    lang: LangCode
    questions: list[GeneratedGrammarQuestion] = Field(min_length=3, max_length=5)
