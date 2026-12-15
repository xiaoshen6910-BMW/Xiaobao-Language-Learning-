import json
import logging
import time
from contextlib import asynccontextmanager
from dataclasses import dataclass
from typing import Annotated, Any, Literal, cast

from fastapi import Depends, FastAPI, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import TypeAdapter, ValidationError
from starlette.datastructures import UploadFile

from .config_store import AppConfig, Scenario, load_app_config
from .db.database import (
    add_vocab_item_now,
    get_due_vocab,
    get_progress,
    init_database,
    list_vocab_statuses,
    list_vocab_terms,
    mark_scenario_completed,
    mark_vocab_item_mastered,
    review_vocab_item,
    save_extracted_vocab,
    save_shadowing_record,
    to_iso,
)
from .schemas import (
    ChatStartRequest,
    ChatTurnRequest,
    ChatTurnResponse,
    DueVocabResponse,
    GrammarPracticeRequest,
    GrammarPracticeResponse,
    HistoryMessage,
    LangCode,
    ProgressResponse,
    RescueRequest,
    RescueResponse,
    ScenarioCatalogResponse,
    ScenarioCompleteRequest,
    ScenarioPublic,
    UserText,
    VocabAddRequest,
    VocabAddResponse,
    VocabMasterRequest,
    VocabMasterResponse,
    VocabReviewRequest,
    VocabReviewResponse,
    VocabTermsResponse,
)
from .services.llm_deepseek import (
    DeepSeekCoach,
    LLMConfigurationError,
    LLMResponseError,
    LLMUpstreamError,
)
from .services.speech_service import (
    SpeechConfigurationError,
    SpeechInputError,
    SpeechService,
    SpeechUpstreamError,
    audio_extension,
    split_content_type,
)
from .settings import Settings

logger = logging.getLogger(__name__)

_LANG_ADAPTER = TypeAdapter(LangCode)
_USER_TEXT_ADAPTER = TypeAdapter(UserText)
_HISTORY_ADAPTER = TypeAdapter(list[HistoryMessage])
_MAX_FORM_OVERHEAD_BYTES = 512 * 1024


@dataclass
class ParsedTurn:
    lang: str
    scenario_id: str | None
    history: list[HistoryMessage]
    user_text: str | None = None
    audio: bytes | None = None
    audio_content_type: str | None = None


def _validation_detail(exc: ValidationError) -> dict[str, Any]:
    errors = []
    for item in exc.errors(include_url=False):
        errors.append(
            {
                "loc": list(item.get("loc", ())),
                "msg": item.get("msg", "invalid value"),
                "type": item.get("type", "value_error"),
            }
        )
    return {
        "code": "INVALID_REQUEST",
        "message": "请求参数不正确。",
        "errors": errors,
    }


def _request_error(status_code: int, code: str, message: str) -> HTTPException:
    return HTTPException(status_code=status_code, detail={"code": code, "message": message})


def _content_type(request: Request) -> str:
    return split_content_type(request.headers.get("content-type", ""))


def _validate_lang(value: Any) -> str:
    try:
        return _LANG_ADAPTER.validate_python(value)
    except ValidationError as exc:
        raise HTTPException(
            status_code=422, detail=_validation_detail(exc)
        ) from exc


def _validate_history(raw: Any) -> list[HistoryMessage]:
    if raw is None or raw == "":
        return []
    if isinstance(raw, str):
        try:
            raw = json.loads(raw)
        except json.JSONDecodeError as exc:
            raise _request_error(
                422, "INVALID_HISTORY", "history 必须是合法的 JSON 数组。"
            ) from exc
    try:
        return _HISTORY_ADAPTER.validate_python(raw)
    except ValidationError as exc:
        raise HTTPException(status_code=422, detail=_validation_detail(exc)) from exc


def _validate_user_text(value: str) -> str:
    try:
        return _USER_TEXT_ADAPTER.validate_python(value)
    except ValidationError as exc:
        raise HTTPException(status_code=422, detail=_validation_detail(exc)) from exc


async def _parse_json_turn(request: Request, settings: Settings) -> ParsedTurn:
    content_length = int(request.headers.get("content-length") or 0)
    if content_length > settings.max_json_body_bytes:
        raise _request_error(413, "BODY_TOO_LARGE", "请求体过大。")

    body = await request.body()
    if len(body) > settings.max_json_body_bytes:
        raise _request_error(413, "BODY_TOO_LARGE", "请求体过大。")
    try:
        raw = json.loads(body)
    except (json.JSONDecodeError, UnicodeDecodeError) as exc:
        raise _request_error(422, "INVALID_JSON", "请求体必须是合法 JSON。") from exc

    try:
        payload = ChatTurnRequest.model_validate(raw)
    except ValidationError as exc:
        raise HTTPException(status_code=422, detail=_validation_detail(exc)) from exc

    return ParsedTurn(
        lang=payload.lang,
        scenario_id=payload.scenario_id,
        history=payload.history,
        user_text=payload.user_text,
    )


async def _parse_multipart_turn(request: Request, settings: Settings) -> ParsedTurn:
    content_length = int(request.headers.get("content-length") or 0)
    if content_length > settings.max_audio_bytes + _MAX_FORM_OVERHEAD_BYTES:
        raise _request_error(413, "AUDIO_TOO_LARGE", "音频文件过大。")

    try:
        form = await request.form()
    except Exception as exc:
        raise _request_error(422, "INVALID_FORM", "无法解析 multipart 表单。") from exc

    try:
        lang = _validate_lang(form.get("lang"))
        raw_scenario = form.get("scenario_id")
        scenario_id = (
            str(raw_scenario).strip() if isinstance(raw_scenario, str) else None
        )
        if scenario_id:
            if len(scenario_id) > 64:
                raise _request_error(422, "INVALID_SCENARIO", "scenario_id 过长。")
        else:
            scenario_id = None

        history = _validate_history(form.get("history"))

        upload = form.get("audio") or form.get("file")
        audio_bytes: bytes | None = None
        audio_type: str | None = None
        user_text: str | None = None

        raw_user_text = form.get("user_text")
        if isinstance(raw_user_text, str) and raw_user_text.strip():
            user_text = _validate_user_text(raw_user_text)

        if upload is not None:
            if not isinstance(upload, UploadFile):
                raise _request_error(
                    422, "INVALID_AUDIO", "audio 字段必须上传音频文件。"
                )
            audio_bytes = await upload.read()
            if not audio_bytes:
                raise _request_error(422, "EMPTY_AUDIO", "音频为空，请重新录音。")
            if len(audio_bytes) > settings.max_audio_bytes:
                raise _request_error(413, "AUDIO_TOO_LARGE", "音频文件过大。")

            audio_type = split_content_type(upload.content_type or "")
            if audio_extension(audio_type) is None:
                raise _request_error(
                    422,
                    "UNSUPPORTED_AUDIO",
                    "不支持的音频格式，请上传 webm/wav/mp3/m4a/ogg/flac。",
                )

        if audio_bytes is None and user_text is None:
            raise _request_error(
                422,
                "MISSING_INPUT",
                "请提供 audio 音频，或在表单中提供 user_text。",
            )

        return ParsedTurn(
            lang=lang,
            scenario_id=scenario_id,
            history=history,
            user_text=user_text,
            audio=audio_bytes,
            audio_content_type=audio_type,
        )
    finally:
        await form.close()


async def parse_turn_request(request: Request, settings: Settings) -> ParsedTurn:
    content_type = _content_type(request)
    if content_type == "application/json":
        return await _parse_json_turn(request, settings)
    if content_type == "multipart/form-data":
        return await _parse_multipart_turn(request, settings)
    raise _request_error(
        415,
        "UNSUPPORTED_CONTENT_TYPE",
        "请使用 application/json 或 multipart/form-data。",
    )


async def _persist_turn_memory(
    settings: Settings,
    *,
    lang: str,
    scenario_id: str,
    user_text: str,
    response: ChatTurnResponse,
) -> None:
    try:
        phonetic_hints = {
            item.word: item.phonetic_hint
            for item in response.reading_highlights
            if item.word and item.phonetic_hint
        }
        inserted = await save_extracted_vocab(
            settings.database_path,
            lang,
            response.new_vocab_extracted,
            phonetic_hints=phonetic_hints,
        )
        if inserted:
            logger.info("新增记忆库词汇 lang=%s count=%s", lang, inserted)
    except Exception:
        logger.exception("保存新词失败 lang=%s", lang)

    if response.correction.has_error:
        try:
            await save_shadowing_record(
                settings.database_path,
                lang=lang,
                scenario_id=scenario_id,
                user_said_raw=user_text,
                natural_expression=response.correction.natural_expression,
                tip_zh=response.correction.tip_zh,
            )
        except Exception:
            logger.exception("保存影子跟读错题失败 lang=%s", lang)


def _select_scenario(
    app_config: AppConfig,
    *,
    scenario_id: str | None,
    current_week: int,
    completed_ids: set[str],
) -> Scenario:
    if scenario_id:
        scenario = app_config.scenarios_by_id.get(scenario_id)
        if scenario is None:
            raise _request_error(404, "SCENARIO_NOT_FOUND", "场景不存在。")
        return scenario
    return app_config.scenario_for_week(current_week, completed_ids)


def create_app(settings: Settings | None = None) -> FastAPI:
    resolved_settings = settings or Settings()
    app_config = load_app_config(resolved_settings.config_dir)

    logging.getLogger("backend").setLevel(
        getattr(logging, resolved_settings.log_level.upper(), logging.INFO)
    )

    @asynccontextmanager
    async def lifespan(application: FastAPI):
        await init_database(
            resolved_settings.database_path, app_config.language_packs.keys()
        )
        application.state.settings = resolved_settings
        application.state.app_config = app_config
        application.state.llm = DeepSeekCoach(resolved_settings)
        application.state.speech = SpeechService(resolved_settings)
        try:
            yield
        finally:
            llm = getattr(application.state, "llm", None)
            speech = getattr(application.state, "speech", None)
            if llm is not None:
                await llm.aclose()
            if speech is not None:
                await speech.aclose()

    app = FastAPI(
        title="双语听说读私教 API",
        version="0.1.0",
        description=(
            "韩语/英语 90 天生存口语教练后端。"
            "/api/chat/turn 支持 application/json 文本输入与 multipart/form-data 音频输入；"
            "语音模式需配置 DEEPGRAM_API_KEY 或 OPENAI_API_KEY。"
        ),
        lifespan=lifespan,
    )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=resolved_settings.cors_origin_list,
        allow_origin_regex=resolved_settings.cors_origin_regex or None,
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type", "Authorization"],
    )

    def get_settings(request: Request) -> Settings:
        return request.app.state.settings

    def get_config(request: Request) -> AppConfig:
        return request.app.state.app_config

    def get_llm(request: Request) -> DeepSeekCoach:
        return request.app.state.llm

    def get_speech(request: Request) -> SpeechService:
        return request.app.state.speech

    @app.get("/healthz", tags=["system"])
    async def healthz(
        settings_: Annotated[Settings, Depends(get_settings)],
        app_config_: Annotated[AppConfig, Depends(get_config)],
        speech_: Annotated[SpeechService, Depends(get_speech)],
    ) -> dict[str, Any]:
        return {
            "status": "ok",
            "languages": sorted(app_config_.language_packs.keys()),
            "deepseek_configured": settings_.deepseek_enabled,
            "stt_provider": speech_.provider,
        }

    @app.get(
        "/api/scenarios",
        response_model=ScenarioCatalogResponse,
        tags=["scenario"],
        summary="获取指定语言的 12 周场景与战前热身短句",
    )
    async def list_scenarios(
        app_config_: Annotated[AppConfig, Depends(get_config)],
        lang: Annotated[LangCode, Query(description="ko 或 en")],
    ) -> ScenarioCatalogResponse:
        scenarios = [
            ScenarioPublic(
                **scenario.model_dump(exclude={"warmup_phrases"}),
                warmup_phrases=scenario.warmup_phrases.get(lang, []),
            )
            for scenario in app_config_.scenarios
        ]
        return ScenarioCatalogResponse(
            lang=lang,
            total_weeks=app_config_.total_weeks,
            total_days=app_config_.total_days,
            count=len(scenarios),
            scenarios=scenarios,
        )

    @app.get(
        "/api/progress",
        response_model=ProgressResponse,
        tags=["progress"],
        summary="获取指定语言的场景通关进度",
    )
    async def get_language_progress(
        settings_: Annotated[Settings, Depends(get_settings)],
        lang: Annotated[LangCode, Query(description="ko 或 en")],
    ) -> ProgressResponse:
        progress = await get_progress(settings_.database_path, lang)
        return ProgressResponse(
            lang=lang,
            current_week=int(progress["current_week"]),
            completed_scenarios=progress["completed_scenarios"],
            streak_days=int(progress["streak_days"]),
            updated_at=str(progress.get("updated_at") or ""),
        )

    @app.post(
        "/api/progress/complete",
        response_model=ProgressResponse,
        tags=["progress"],
        summary="手动标记场景通关",
    )
    async def complete_scenario(
        payload: ScenarioCompleteRequest,
        settings_: Annotated[Settings, Depends(get_settings)],
        app_config_: Annotated[AppConfig, Depends(get_config)],
    ) -> ProgressResponse:
        if payload.lang not in app_config_.language_packs:
            raise _request_error(422, "UNSUPPORTED_LANGUAGE", "暂不支持该语言。")
        if payload.scenario_id not in app_config_.scenarios_by_id:
            raise _request_error(404, "SCENARIO_NOT_FOUND", "场景不存在。")

        progress = await mark_scenario_completed(
            settings_.database_path, payload.lang, payload.scenario_id
        )
        return ProgressResponse(**progress)

    @app.get(
        "/api/vocab/due",
        response_model=DueVocabResponse,
        tags=["vocab"],
        summary="获取今日到期的 FSRS 复习词汇",
    )
    async def vocab_due(
        settings_: Annotated[Settings, Depends(get_settings)],
        lang: Annotated[LangCode, Query(description="ko 或 en")],
        limit: Annotated[int, Query(ge=1, le=100)] = 20,
    ) -> DueVocabResponse:
        items = await get_due_vocab(
            settings_.database_path, lang, limit=limit, now=None
        )
        return DueVocabResponse(
            lang=lang,
            as_of=to_iso(),
            count=len(items),
            items=items,
        )

    @app.get(
        "/api/vocab/terms",
        response_model=VocabTermsResponse,
        tags=["vocab"],
        summary="获取指定语言已进入记忆库的全部词条",
    )
    async def vocab_terms(
        settings_: Annotated[Settings, Depends(get_settings)],
        lang: Annotated[LangCode, Query(description="ko 或 en")],
    ) -> VocabTermsResponse:
        terms = await list_vocab_terms(settings_.database_path, lang)
        items = await list_vocab_statuses(settings_.database_path, lang)
        return VocabTermsResponse(
            lang=lang, count=len(terms), terms=terms, items=items
        )

    @app.post(
        "/api/vocab/master",
        response_model=VocabMasterResponse,
        tags=["vocab"],
        summary="标记词条已掌握并移出今日复习队列",
    )
    async def master_vocab(
        payload: VocabMasterRequest,
        settings_: Annotated[Settings, Depends(get_settings)],
    ) -> VocabMasterResponse:
        result = await mark_vocab_item_mastered(
            settings_.database_path,
            lang=payload.lang,
            term=payload.term,
            meaning_zh=payload.meaning_zh,
            phonetic_hint=payload.phonetic_hint,
            example_sentence=payload.example_sentence,
        )
        return VocabMasterResponse(**result)

    @app.post(
        "/api/vocab/add",
        response_model=VocabAddResponse,
        tags=["vocab"],
        summary="把词库或语法例句加入今日 FSRS 复习",
    )
    async def add_vocab(
        payload: VocabAddRequest,
        settings_: Annotated[Settings, Depends(get_settings)],
    ) -> VocabAddResponse:
        result = await add_vocab_item_now(
            settings_.database_path,
            lang=payload.lang,
            term=payload.term,
            meaning_zh=payload.meaning_zh,
            phonetic_hint=payload.phonetic_hint,
            example_sentence=payload.example_sentence,
        )
        return VocabAddResponse(**result)

    @app.post(
        "/api/vocab/review",
        response_model=VocabReviewResponse,
        tags=["vocab"],
        summary="复习到期词并更新 FSRS 间隔",
    )
    async def review_vocab(
        payload: VocabReviewRequest,
        settings_: Annotated[Settings, Depends(get_settings)],
    ) -> VocabReviewResponse:
        try:
            result = await review_vocab_item(
                settings_.database_path,
                lang=payload.lang,
                item_id=payload.item_id,
                action=payload.action,
            )
        except LookupError as exc:
            raise _request_error(404, "VOCAB_NOT_FOUND", "词条不存在。") from exc
        return VocabReviewResponse(**result)

    @app.post(
        "/api/grammar/practice/generate",
        response_model=GrammarPracticeResponse,
        tags=["grammar"],
        summary="按语法点或学习模块生成 3～5 道新的随堂练习题",
    )
    async def generate_grammar_practice(
        payload: GrammarPracticeRequest,
        llm: Annotated[DeepSeekCoach, Depends(get_llm)],
    ) -> GrammarPracticeResponse:
        if not getattr(llm, "configured", True):
            raise _request_error(
                503,
                "LLM_NOT_CONFIGURED",
                "DEEPSEEK_API_KEY 未配置，无法生成语法练习。",
            )
        try:
            questions = await llm.generate_grammar_practice(
                lang=payload.lang,
                module_title=payload.module_title,
                point_title=payload.point_title,
                point_formula=payload.point_formula,
                point_explanation=payload.point_explanation,
                existing_stems=payload.existing_stems,
                count=payload.count,
            )
        except LLMConfigurationError as exc:
            raise _request_error(503, "LLM_NOT_CONFIGURED", str(exc)) from exc
        except LLMUpstreamError as exc:
            raise _request_error(502, "LLM_UPSTREAM_ERROR", str(exc)) from exc
        except LLMResponseError as exc:
            raise _request_error(502, "LLM_INVALID_RESPONSE", str(exc)) from exc
        return GrammarPracticeResponse(lang=payload.lang, questions=questions)

    @app.post(
        "/api/chat/start",
        response_model=ChatTurnResponse,
        tags=["chat"],
        summary="AI 主动开场：无需用户先输入",
    )
    async def chat_start(
        payload: ChatStartRequest,
        settings_: Annotated[Settings, Depends(get_settings)],
        app_config_: Annotated[AppConfig, Depends(get_config)],
        llm: Annotated[DeepSeekCoach, Depends(get_llm)],
    ) -> ChatTurnResponse:
        if payload.lang not in app_config_.language_packs:
            raise _request_error(422, "UNSUPPORTED_LANGUAGE", "暂不支持该语言。")
        if not getattr(llm, "configured", True):
            raise _request_error(
                503,
                "LLM_NOT_CONFIGURED",
                "DEEPSEEK_API_KEY 未配置，无法生成对话回复。",
            )

        pack = app_config_.language_packs[payload.lang]
        progress = await get_progress(settings_.database_path, payload.lang)
        current_week = min(max(int(progress["current_week"]), 1), 12)
        scenario = _select_scenario(
            app_config_,
            scenario_id=payload.scenario_id,
            current_week=current_week,
            completed_ids=set(progress["completed_scenarios"]),
        )
        due_items = await get_due_vocab(
            settings_.database_path, payload.lang, limit=2
        )

        try:
            reply = await llm.generate_opening(
                pack=pack,
                lang=payload.lang,
                scenario=scenario,
                current_week=current_week,
                due_vocab=due_items,
                template=app_config_.prompt_template,
            )
        except LLMConfigurationError as exc:
            raise _request_error(503, "LLM_NOT_CONFIGURED", str(exc)) from exc
        except LLMUpstreamError as exc:
            raise _request_error(502, "LLM_UPSTREAM_ERROR", str(exc)) from exc
        except LLMResponseError as exc:
            raise _request_error(502, "LLM_INVALID_RESPONSE", str(exc)) from exc

        # The opening has no learner utterance, so a correction is meaningless.
        reply = reply.model_copy(
            update={
                "correction": reply.correction.model_copy(
                    update={
                        "has_error": False,
                        "natural_expression": "",
                        "tip_zh": "",
                    }
                ),
                "new_vocab_extracted": [],
                "scenario_completed": False,
                "completion_summary_zh": "",
            }
        )

        return ChatTurnResponse(
            **reply.model_dump(),
            lang=cast(LangCode, payload.lang),
            scenario_id=scenario.id,
            scenario_title=scenario.title,
            current_week=current_week,
            input_mode="opening",
            user_text="",
            stt_provider=None,
            stt_detected_language=None,
        )

    @app.post(
        "/api/chat/rescue",
        response_model=RescueResponse,
        tags=["chat"],
        summary="用户卡壳时给出继续聊和礼貌道别两条接话建议",
    )
    async def chat_rescue(
        payload: RescueRequest,
        settings_: Annotated[Settings, Depends(get_settings)],
        app_config_: Annotated[AppConfig, Depends(get_config)],
        llm: Annotated[DeepSeekCoach, Depends(get_llm)],
    ) -> RescueResponse:
        if payload.lang not in app_config_.language_packs:
            raise _request_error(422, "UNSUPPORTED_LANGUAGE", "暂不支持该语言。")
        if not getattr(llm, "configured", True):
            raise _request_error(
                503,
                "LLM_NOT_CONFIGURED",
                "DEEPSEEK_API_KEY 未配置，无法生成接话建议。",
            )

        pack = app_config_.language_packs[payload.lang]
        progress = await get_progress(settings_.database_path, payload.lang)
        current_week = min(max(int(progress["current_week"]), 1), 12)
        scenario = _select_scenario(
            app_config_,
            scenario_id=payload.scenario_id,
            current_week=current_week,
            completed_ids=set(progress["completed_scenarios"]),
        )
        turn_count = max(
            1,
            sum(1 for item in payload.history if item.role == "user") + 1,
        )
        try:
            suggestions = await llm.generate_rescue(
                pack=pack,
                scenario=scenario,
                current_week=current_week,
                history=payload.history,
                turn_count=turn_count,
            )
        except LLMConfigurationError as exc:
            raise _request_error(503, "LLM_NOT_CONFIGURED", str(exc)) from exc
        except LLMUpstreamError as exc:
            raise _request_error(502, "LLM_UPSTREAM_ERROR", str(exc)) from exc
        except LLMResponseError as exc:
            raise _request_error(502, "LLM_INVALID_RESPONSE", str(exc)) from exc

        return RescueResponse(suggestions=suggestions)

    @app.post(
        "/api/chat/turn",
        response_model=ChatTurnResponse,
        tags=["chat"],
        summary="完成一轮听说读对话并返回纠错 JSON",
        openapi_extra={
            "requestBody": {
                "required": True,
                "content": {
                    "application/json": {
                        "schema": {
                            "type": "object",
                            "required": ["lang", "user_text"],
                            "properties": {
                                "lang": {"type": "string", "enum": ["ko", "en"]},
                                "scenario_id": {"type": "string"},
                                "user_text": {"type": "string"},
                                "history": {
                                    "type": "array",
                                    "items": {
                                        "type": "object",
                                        "required": ["role", "content"],
                                        "properties": {
                                            "role": {
                                                "type": "string",
                                                "enum": ["user", "assistant"],
                                            },
                                            "content": {"type": "string"},
                                        },
                                    },
                                },
                            },
                        }
                    },
                    "multipart/form-data": {
                        "schema": {
                            "type": "object",
                            "required": ["lang"],
                            "properties": {
                                "lang": {"type": "string", "enum": ["ko", "en"]},
                                "scenario_id": {"type": "string"},
                                "audio": {
                                    "type": "string",
                                    "format": "binary",
                                    "description": "webm/wav/mp3/m4a/ogg/flac，≤15MB",
                                },
                                "user_text": {
                                    "type": "string",
                                    "description": "无音频时可作为文本回退",
                                },
                                "history": {
                                    "type": "string",
                                    "description": "JSON 数组字符串，不含本轮",
                                },
                            },
                        }
                    },
                },
            }
        },
    )
    async def chat_turn(
        request: Request,
        settings_: Annotated[Settings, Depends(get_settings)],
        app_config_: Annotated[AppConfig, Depends(get_config)],
        llm: Annotated[DeepSeekCoach, Depends(get_llm)],
        speech: Annotated[SpeechService, Depends(get_speech)],
    ) -> ChatTurnResponse:
        started = time.perf_counter()
        turn = await parse_turn_request(request, settings_)

        if turn.lang not in app_config_.language_packs:
            raise _request_error(422, "UNSUPPORTED_LANGUAGE", "暂不支持该语言。")

        # Fail before a paid STT call if dialogue generation cannot work.
        if not getattr(llm, "configured", True):
            raise _request_error(
                503,
                "LLM_NOT_CONFIGURED",
                "DEEPSEEK_API_KEY 未配置，无法生成对话回复。",
            )

        pack = app_config_.language_packs[turn.lang]
        progress = await get_progress(settings_.database_path, turn.lang)
        current_week = min(max(int(progress["current_week"]), 1), 12)
        scenario = _select_scenario(
            app_config_,
            scenario_id=turn.scenario_id,
            current_week=current_week,
            completed_ids=set(progress["completed_scenarios"]),
        )

        input_mode: Literal["text", "voice"] = "text"
        stt_provider: str | None = None
        stt_detected_language: str | None = None
        user_text = turn.user_text

        if turn.audio is not None:
            input_mode = "voice"
            try:
                transcription = await speech.transcribe(
                    turn.audio,
                    content_type=turn.audio_content_type or "application/octet-stream",
                    language_hints=[turn.lang, "zh"],
                )
            except SpeechConfigurationError as exc:
                raise _request_error(503, "STT_NOT_CONFIGURED", str(exc)) from exc
            except SpeechInputError as exc:
                raise _request_error(422, "INVALID_AUDIO", str(exc)) from exc
            except SpeechUpstreamError as exc:
                raise _request_error(502, "STT_UPSTREAM_ERROR", str(exc)) from exc

            user_text = transcription.text
            stt_provider = transcription.provider
            stt_detected_language = transcription.detected_language

        if user_text is None:
            raise _request_error(422, "MISSING_USER_TEXT", "缺少用户输入。")
        user_text = _validate_user_text(user_text)

        # Rebuild the validated request so history and text stay consistent.
        validated = ChatTurnRequest.model_validate(
            {
                "lang": turn.lang,
                "scenario_id": scenario.id,
                "user_text": user_text,
                "history": [item.model_dump() for item in turn.history],
            }
        )

        due_items = await get_due_vocab(
            settings_.database_path, turn.lang, limit=2
        )
        turn_count = (
            sum(1 for item in validated.history if item.role == "user") + 1
        )

        try:
            reply = await llm.generate_turn(
                pack=pack,
                lang=turn.lang,
                scenario=scenario,
                current_week=current_week,
                due_vocab=due_items,
                history=validated.history,
                user_text=validated.user_text,
                template=app_config_.prompt_template,
                turn_count=turn_count,
            )
        except LLMConfigurationError as exc:
            raise _request_error(503, "LLM_NOT_CONFIGURED", str(exc)) from exc
        except LLMUpstreamError as exc:
            raise _request_error(502, "LLM_UPSTREAM_ERROR", str(exc)) from exc
        except LLMResponseError as exc:
            raise _request_error(502, "LLM_INVALID_RESPONSE", str(exc)) from exc

        if reply.scenario_completed:
            progress = await mark_scenario_completed(
                settings_.database_path, turn.lang, scenario.id
            )
            logger.info(
                "scenario completed lang=%s scenario=%s total=%s",
                turn.lang,
                scenario.id,
                len(progress["completed_scenarios"]),
            )

        response = ChatTurnResponse(
            **reply.model_dump(),
            lang=cast(LangCode, turn.lang),
            scenario_id=scenario.id,
            scenario_title=scenario.title,
            current_week=current_week,
            input_mode=input_mode,
            user_text=user_text,
            stt_provider=stt_provider,
            stt_detected_language=stt_detected_language,
        )

        await _persist_turn_memory(
            settings_,
            lang=turn.lang,
            scenario_id=scenario.id,
            user_text=user_text,
            response=response,
        )

        logger.info(
            "chat turn ok lang=%s mode=%s scenario=%s elapsed_ms=%s",
            turn.lang,
            input_mode,
            scenario.id,
            round((time.perf_counter() - started) * 1000),
        )
        return response

    return app


app = create_app()
