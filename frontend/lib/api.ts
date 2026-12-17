import type {
  ChatHistoryItem,
  ChatTurnResponse,
  DueVocabResponse,
  GrammarPracticeResponse,
  Lang,
  ProgressResponse,
  RescueResponse,
  ReviewAction,
  VocabAddResponse,
  VocabMasterResponse,
  VocabReviewResponse,
  VocabTermsResponse,
} from "@/lib/types";

const configuredApiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "")
  .trim()
  .replace(/\/+$/, "");
const API_BASE = configuredApiBase
  ? configuredApiBase.endsWith("/api")
    ? configuredApiBase
    : `${configuredApiBase}/api`
  : "/api";

export class ApiError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status = 0, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

function extractError(payload: unknown): { message?: string; code?: string } {
  if (!payload || typeof payload !== "object") {
    return {};
  }
  const detail = (payload as { detail?: unknown }).detail;
  if (typeof detail === "string") {
    return { message: detail };
  }
  if (detail && typeof detail === "object") {
    const record = detail as { message?: unknown; code?: unknown };
    return {
      message: typeof record.message === "string" ? record.message : undefined,
      code: typeof record.code === "string" ? record.code : undefined,
    };
  }
  return {};
}

async function requestJson<T>(
  path: string,
  init?: RequestInit,
  timeoutMs?: number,
): Promise<T> {
  let response: Response;
  const timeoutController =
    timeoutMs && timeoutMs > 0 && typeof AbortController !== "undefined"
      ? new AbortController()
      : null;
  const timeoutId = timeoutController
    ? setTimeout(() => timeoutController.abort(), timeoutMs)
    : null;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      cache: "no-store",
      signal: init?.signal ?? timeoutController?.signal,
      headers: {
        Accept: "application/json",
        ...init?.headers,
      },
    });
  } catch {
    if (timeoutController?.signal.aborted) {
      throw new ApiError(
        `请求超时（${Math.round((timeoutMs ?? 0) / 1000)} 秒），请重试。`,
        0,
        "TIMEOUT",
      );
    }
    throw new ApiError(
      "无法连接后端服务，请确认 FastAPI 已在 127.0.0.1:8000 运行。",
    );
  } finally {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
  }

  const payload = (await response.json().catch(() => null)) as unknown;
  if (!response.ok) {
    const { message, code } = extractError(payload);
    const fallback =
      !payload && response.status >= 500
        ? `后端服务暂时不可用（HTTP ${response.status}），请确认 FastAPI 已启动后重试。`
        : `请求失败（HTTP ${response.status}）`;
    throw new ApiError(message || fallback, response.status, code);
  }
  if (
    payload === null ||
    typeof payload !== "object" ||
    Array.isArray(payload)
  ) {
    throw new ApiError(
      "后端返回数据格式异常，请确认服务地址或稍后重试。",
      response.status,
      "INVALID_RESPONSE",
    );
  }
  return payload as T;
}

export interface SendTurnInput {
  lang: Lang;
  scenarioId: string;
  userText: string;
  history: ChatHistoryItem[];
  signal?: AbortSignal;
}

export function sendChatTurn(input: SendTurnInput): Promise<ChatTurnResponse> {
  return requestJson<ChatTurnResponse>("/chat/turn", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      lang: input.lang,
      scenario_id: input.scenarioId,
      user_text: input.userText,
      history: input.history,
    }),
    signal: input.signal,
  });
}

export function startChatScenario(
  lang: Lang,
  scenarioId: string,
): Promise<ChatTurnResponse> {
  return requestJson<ChatTurnResponse>("/chat/start", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ lang, scenario_id: scenarioId }),
  });
}

export function fetchDueVocab(
  lang: Lang,
  limit = 20,
  signal?: AbortSignal,
): Promise<DueVocabResponse> {
  const params = new URLSearchParams({ lang, limit: String(limit) });
  return requestJson<DueVocabResponse>(`/vocab/due?${params.toString()}`, {
    signal,
  });
}

export function reviewVocabItem(
  lang: Lang,
  itemId: number,
  action: ReviewAction,
): Promise<VocabReviewResponse> {
  return requestJson<VocabReviewResponse>("/vocab/review", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ lang, item_id: itemId, action }),
  });
}

export function fetchProgress(
  lang: Lang,
  signal?: AbortSignal,
): Promise<ProgressResponse> {
  const params = new URLSearchParams({ lang });
  return requestJson<ProgressResponse>(`/progress?${params.toString()}`, {
    signal,
  });
}

export function completeScenario(
  lang: Lang,
  scenarioId: string,
): Promise<ProgressResponse> {
  return requestJson<ProgressResponse>("/progress/complete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ lang, scenario_id: scenarioId }),
  });
}

export function fetchRescueSuggestions(
  lang: Lang,
  scenarioId: string,
  history: ChatHistoryItem[],
): Promise<RescueResponse> {
  return requestJson<RescueResponse>("/chat/rescue", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      lang,
      scenario_id: scenarioId,
      history,
    }),
  });
}

export function fetchVocabTerms(
  lang: Lang,
  signal?: AbortSignal,
): Promise<VocabTermsResponse> {
  const params = new URLSearchParams({ lang });
  return requestJson<VocabTermsResponse>(`/vocab/terms?${params.toString()}`, {
    signal,
  });
}

export function addVocabToReview(input: {
  lang: Lang;
  term: string;
  meaningZh: string;
  phoneticHint?: string;
  exampleSentence?: string;
}): Promise<VocabAddResponse> {
  return requestJson<VocabAddResponse>("/vocab/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      lang: input.lang,
      term: input.term,
      meaning_zh: input.meaningZh,
      phonetic_hint: input.phoneticHint ?? "",
      example_sentence: input.exampleSentence ?? "",
    }),
  });
}

export function markVocabMastered(input: {
  lang: Lang;
  term: string;
  meaningZh: string;
  phoneticHint?: string;
  exampleSentence?: string;
}): Promise<VocabMasterResponse> {
  return requestJson<VocabMasterResponse>("/vocab/master", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      lang: input.lang,
      term: input.term,
      meaning_zh: input.meaningZh,
      phonetic_hint: input.phoneticHint ?? "",
      example_sentence: input.exampleSentence ?? "",
    }),
  });
}

export function generateGrammarPractice(input: {
  lang: Lang;
  moduleTitle: string;
  pointTitle: string;
  pointFormula: string;
  pointExplanation: string;
  existingStems: string[];
  count?: number;
}): Promise<GrammarPracticeResponse> {
  return requestJson<GrammarPracticeResponse>(
    "/grammar/practice/generate",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lang: input.lang,
        module_title: input.moduleTitle,
        point_title: input.pointTitle,
        point_formula: input.pointFormula,
        point_explanation: input.pointExplanation,
        existing_stems: input.existingStems,
        count: input.count ?? 3,
      }),
    },
    90000,
  );
}
