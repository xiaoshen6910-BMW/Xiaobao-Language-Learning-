import type {
  ChatHistoryItem,
  ChatTurnResponse,
  DueVocabResponse,
  Lang,
  ReviewAction,
  VocabReviewResponse,
} from "@/lib/types";

const API_PREFIX = process.env.NEXT_PUBLIC_API_PREFIX || "/backend-api";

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
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_PREFIX}${path}`, {
      ...init,
      cache: "no-store",
      headers: {
        Accept: "application/json",
        ...init?.headers,
      },
    });
  } catch {
    throw new ApiError(
      "无法连接后端服务，请确认 FastAPI 已在 127.0.0.1:8000 运行。",
    );
  }

  const payload = (await response.json().catch(() => null)) as unknown;
  if (!response.ok) {
    const { message, code } = extractError(payload);
    throw new ApiError(
      message || `请求失败（HTTP ${response.status}）`,
      response.status,
      code,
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
