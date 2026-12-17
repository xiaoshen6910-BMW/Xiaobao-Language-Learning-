"use client";

import {
  type CSSProperties,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AlertCircle, X } from "lucide-react";

import { ChatMessage } from "@/components/ChatMessage";
import { CompletionCard } from "@/components/CompletionCard";
import { Composer } from "@/components/Composer";
import { Drawer } from "@/components/Drawer";
import { FollowAlongCard } from "@/components/FollowAlongCard";
import { GrammarLab } from "@/components/GrammarLab";
import { ModuleNav, type AppView } from "@/components/ModuleNav";
import { PartsOfSpeechLab } from "@/components/PartsOfSpeechLab";
import { PronunciationLab } from "@/components/PronunciationLab";
import { QuickActions } from "@/components/QuickActions";
import { RescueModal } from "@/components/RescueModal";
import { ReviewPanel } from "@/components/ReviewPanel";
import { ScenarioMap } from "@/components/ScenarioMap";
import { ScenarioPanel } from "@/components/ScenarioPanel";
import { Toast } from "@/components/Toast";
import { TopBar } from "@/components/TopBar";
import { TypingIndicator } from "@/components/TypingIndicator";
import { VocabularyLab } from "@/components/VocabularyLab";
import { WarmupBoard } from "@/components/WarmupBoard";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import {
  addVocabToReview,
  ApiError,
  completeScenario,
  fetchDueVocab,
  fetchProgress,
  fetchRescueSuggestions,
  fetchVocabTerms,
  markVocabMastered,
  reviewVocabItem,
  sendChatTurn,
  startChatScenario,
} from "@/lib/api";
import { createId } from "@/lib/id";
import { LANGUAGE_META } from "@/lib/languages";
import { isRecord, sanitizeStringArray } from "@/lib/sanitize";
import { safeScrollIntoView } from "@/lib/scroll";
import {
  DEFAULT_SCENARIO_ID,
  getScenario,
  nextUncompletedScenario,
} from "@/lib/scenarios";
import type {
  ChatHistoryItem,
  ChatMessage as ChatMessageType,
  ChatTurnResponse,
  Correction,
  DueVocabItem,
  Lang,
  NewVocab,
  ReadingHighlight,
  RescueSuggestion,
  ReviewAction,
  VocabMasteryStatus,
} from "@/lib/types";

type Conversations = Record<string, ChatMessageType[]>;
type SelectionByLang = Record<Lang, string>;
type Theme = "dark" | "light";
type CompletedByLang = Record<Lang, string[]>;
type AddedTermsByLang = Record<Lang, string[]>;
type VocabStatusByLang = Record<Lang, Record<string, VocabMasteryStatus>>;
type ManualCompletions = Record<string, { summary: string }>;

const EMPTY_MESSAGES: ChatMessageType[] = [];

const INITIAL_SELECTION: SelectionByLang = {
  ko: DEFAULT_SCENARIO_ID,
  en: DEFAULT_SCENARIO_ID,
};

function sanitizeHighlights(value: unknown): ReadingHighlight[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .filter(isRecord)
    .map((item) => ({
      word: typeof item.word === "string" ? item.word : "",
      phonetic_hint:
        typeof item.phonetic_hint === "string" ? item.phonetic_hint : "",
      meaning_zh: typeof item.meaning_zh === "string" ? item.meaning_zh : "",
    }))
    .filter((item) => item.word.length > 0);
}

function sanitizeNewVocab(value: unknown): NewVocab[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .filter(isRecord)
    .map((item) => ({
      term: typeof item.term === "string" ? item.term : "",
      meaning_zh: typeof item.meaning_zh === "string" ? item.meaning_zh : "",
      example_sentence:
        typeof item.example_sentence === "string" ? item.example_sentence : "",
    }))
    .filter((item) => item.term.trim().length > 0);
}

function sanitizeCorrection(value: unknown): Correction | undefined {
  if (!isRecord(value)) {
    return undefined;
  }
  return {
    has_error: Boolean(value.has_error),
    user_intent_zh:
      typeof value.user_intent_zh === "string" ? value.user_intent_zh : "",
    natural_expression:
      typeof value.natural_expression === "string"
        ? value.natural_expression
        : "",
    tip_zh: typeof value.tip_zh === "string" ? value.tip_zh : "",
  };
}

function sanitizeDueItems(value: unknown, targetLang: Lang): DueVocabItem[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .filter(
      (item): item is Record<string, unknown> =>
        isRecord(item) &&
        typeof item.id === "number" &&
        typeof item.term === "string" &&
        item.term.trim().length > 0,
    )
    .map((item) => ({
      id: item.id as number,
      lang:
        item.lang === "ko" || item.lang === "en" ? item.lang : targetLang,
      term: item.term as string,
      phonetic_hint:
        typeof item.phonetic_hint === "string" ? item.phonetic_hint : null,
      meaning_zh: typeof item.meaning_zh === "string" ? item.meaning_zh : "",
      example_sentence:
        typeof item.example_sentence === "string" ? item.example_sentence : null,
      stability: typeof item.stability === "number" ? item.stability : 0,
      difficulty: typeof item.difficulty === "number" ? item.difficulty : 5,
      next_review_at:
        typeof item.next_review_at === "string" ? item.next_review_at : "",
      created_at: typeof item.created_at === "string" ? item.created_at : null,
    }));
}

function sanitizeVocabularyStatus(
  value: unknown,
): Record<string, VocabMasteryStatus> {
  if (!isRecord(value)) {
    return {};
  }
  const result: Record<string, VocabMasteryStatus> = {};
  for (const [term, status] of Object.entries(value)) {
    if (status === "learning" || status === "mastered") {
      result[term] = status;
    }
  }
  return result;
}

function assistantMessageFromResponse(
  response: ChatTurnResponse | null | undefined,
  id: string,
): ChatMessageType {
  const record: Record<string, unknown> = isRecord(response) ? response : {};
  return {
    id,
    role: "assistant",
    content: typeof record.reply_target === "string" ? record.reply_target : "",
    translation: typeof record.reply_zh === "string" ? record.reply_zh : "",
    highlights: sanitizeHighlights(record.reading_highlights),
    hint:
      typeof record.next_prompt_hint_zh === "string"
        ? record.next_prompt_hint_zh
        : "",
    suggestedReplyTarget:
      typeof record.suggested_reply_target === "string"
        ? record.suggested_reply_target
        : "",
    suggestedReplyZh:
      typeof record.suggested_reply_zh === "string"
        ? record.suggested_reply_zh
        : "",
    scenarioCompleted: Boolean(record.scenario_completed),
    completionSummaryZh:
      typeof record.completion_summary_zh === "string"
        ? record.completion_summary_zh
        : "",
    newVocab: sanitizeNewVocab(record.new_vocab_extracted),
    createdAt: Date.now(),
  };
}

export function CoachApp() {
  const [lang, setLang] = useState<Lang>("ko");
  const [selectedByLang, setSelectedByLang] =
    useState<SelectionByLang>(INITIAL_SELECTION);
  const [conversations, setConversations] = useState<Conversations>({});
  const [isSending, setIsSending] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const [themeReady, setThemeReady] = useState(false);
  const [autoRead, setAutoRead] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [view, setView] = useState<AppView>("practice");

  useEffect(() => {
    try {
      const capacitor = (
        window as unknown as {
          Capacitor?: {
            isNativePlatform?: () => boolean;
            getPlatform?: () => string;
          };
        }
      ).Capacitor;
      if (
        capacitor &&
        ((typeof capacitor.isNativePlatform === "function" &&
          capacitor.isNativePlatform()) ||
          (typeof capacitor.getPlatform === "function" &&
            capacitor.getPlatform() !== "web"))
      ) {
        document.documentElement.classList.add("capacitor-native");
      }
    } catch {
      // Native bridge detection is best-effort; the inline head script usually sets the class first.
    }
  }, []);
  const [scenarioDrawerOpen, setScenarioDrawerOpen] = useState(false);
  const [reviewDrawerOpen, setReviewDrawerOpen] = useState(false);
  const [followOpen, setFollowOpen] = useState(true);
  const [reviewingId, setReviewingId] = useState<number | null>(null);
  const [dueItems, setDueItems] = useState<DueVocabItem[]>([]);
  const [dueLoading, setDueLoading] = useState(true);
  const [dueError, setDueError] = useState<string | null>(null);
  const [completedByLang, setCompletedByLang] = useState<CompletedByLang>({
    ko: [],
    en: [],
  });
  const [addedTermsByLang, setAddedTermsByLang] = useState<AddedTermsByLang>({
    ko: [],
    en: [],
  });
  const [addingTerm, setAddingTerm] = useState<string | null>(null);
  const [masteringTerm, setMasteringTerm] = useState<string | null>(null);
  const [vocabStatusByLang, setVocabStatusByLang] =
    useState<VocabStatusByLang>({
      ko: {},
      en: {},
    });
  const [manualCompletions, setManualCompletions] =
    useState<ManualCompletions>({});
  const [rescueOpen, setRescueOpen] = useState(false);
  const [rescueLoading, setRescueLoading] = useState(false);
  const [rescueError, setRescueError] = useState<string | null>(null);
  const [rescueSuggestions, setRescueSuggestions] = useState<
    RescueSuggestion[]
  >([]);

  const sendingRef = useRef(false);
  const dueRequestRef = useRef(0);
  const progressRequestRef = useRef(0);
  const vocabTermsRequestRef = useRef(0);
  const rescueRequestRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const tts = useSpeechSynthesis();
  const {
    speak,
    cancel: cancelSpeech,
    speakingKey,
    supported: ttsSupported,
    error: ttsError,
    clearError: clearTtsError,
  } = tts;

  const meta = LANGUAGE_META[lang];
  const selectedId = selectedByLang[lang];
  const scenario = useMemo(() => getScenario(selectedId), [selectedId]);
  const conversationKey = `${lang}:${scenario.id}`;
  const messages = conversations[conversationKey] ?? EMPTY_MESSAGES;
  const busy = isSending || isStarting || isEnding;
  const followTurn = useMemo(() => {
    for (let index = messages.length - 1; index >= 0; index -= 1) {
      const message = messages[index];
      if (
        message.role === "assistant" &&
        (message.hint || message.suggestedReplyTarget)
      ) {
        return message;
      }
    }
    return null;
  }, [messages]);

  const currentCompletion = (() => {
    for (let index = messages.length - 1; index >= 0; index -= 1) {
      const message = messages[index];
      if (message.role === "assistant" && message.scenarioCompleted) {
        return {
          summary:
            message.completionSummaryZh ||
            `太棒了！你完成了「${scenario.title}」的实战任务。`,
        };
      }
    }
    const manual = manualCompletions[conversationKey];
    if (manual) {
      return { summary: manual.summary };
    }
    return null;
  })();

  const completionStats = useMemo(() => {
    const terms = new Set<string>();
    let corrections = 0;
    for (const message of messages) {
      if (message.role === "user" && message.correction?.has_error) {
        corrections += 1;
      }
      if (message.role === "assistant") {
        for (const vocab of message.newVocab ?? []) {
          if (vocab.term.trim()) {
            terms.add(vocab.term.trim().toLocaleLowerCase());
          }
        }
      }
    }
    return { vocabCount: terms.size, correctionCount: corrections };
  }, [messages]);

  const nextScenario = useMemo(
    () =>
      currentCompletion
        ? nextUncompletedScenario(
            scenario.id,
            completedByLang[lang] ?? [],
          )
        : null,
    [completedByLang, currentCompletion, lang, scenario.id],
  );

  const addedTerms = useMemo(
    () =>
      new Set(
        Array.isArray(addedTermsByLang[lang]) ? addedTermsByLang[lang] : [],
      ),
    [addedTermsByLang, lang],
  );
  const masteredTerms = useMemo(() => {
    const statuses = sanitizeVocabularyStatus(vocabStatusByLang[lang]);
    return new Set(
      Object.entries(statuses)
        .filter(([, status]) => status === "mastered")
        .map(([term]) => term),
    );
  }, [lang, vocabStatusByLang]);

  const themeStyle = {
    "--accent": theme === "light" ? meta.lightAccent : meta.accent,
    "--accent-rgb":
      theme === "light" ? meta.lightAccentRgb : meta.accentRgb,
    "--accent-alt":
      theme === "light" ? meta.lightAccentAlt : meta.accentAlt,
  } as CSSProperties;

  useEffect(() => {
    const current =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    setTheme(current);
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) {
      return;
    }
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Private browsing can disable storage; the in-memory theme still works.
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#f5f0e7" : "#071018");
  }, [theme, themeReady]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!ttsError) {
      return;
    }
    showToast(ttsError);
    clearTtsError();
  }, [clearTtsError, showToast, ttsError]);

  const loadDue = useCallback(
    async (targetLang: Lang, showLoading = true) => {
      const requestId = dueRequestRef.current + 1;
      dueRequestRef.current = requestId;
      if (showLoading) {
        setDueLoading(true);
        setDueError(null);
      }

      try {
        const response = await fetchDueVocab(targetLang, 20);
        if (dueRequestRef.current !== requestId) {
          return;
        }
        setDueItems(sanitizeDueItems(response?.items, targetLang));
        setDueError(null);
      } catch (loadError) {
        if (dueRequestRef.current !== requestId) {
          return;
        }
        setDueError(
          loadError instanceof ApiError
            ? loadError.message
            : "今日复习加载失败，请稍后重试。",
        );
        setDueItems([]);
      } finally {
        if (dueRequestRef.current === requestId) {
          setDueLoading(false);
        }
      }
    },
    [],
  );

  const loadProgress = useCallback(async (targetLang: Lang) => {
    const requestId = progressRequestRef.current + 1;
    progressRequestRef.current = requestId;
    try {
      const response = await fetchProgress(targetLang);
      if (progressRequestRef.current !== requestId) {
        return;
      }
      const completedScenarios = sanitizeStringArray(
        response?.completed_scenarios,
      );
      setCompletedByLang((current) => ({
        ...current,
        [targetLang]: completedScenarios,
      }));
    } catch {
      // Progress is also updated optimistically after a completed turn.
    }
  }, []);

  const loadVocabTerms = useCallback(async (targetLang: Lang) => {
    const requestId = vocabTermsRequestRef.current + 1;
    vocabTermsRequestRef.current = requestId;
    try {
      const response = await fetchVocabTerms(targetLang);
      if (vocabTermsRequestRef.current !== requestId) {
        return;
      }
      const terms = sanitizeStringArray(response?.terms);
      const statusRecord: Record<string, VocabMasteryStatus> = {};
      if (Array.isArray(response?.items)) {
        for (const item of response.items) {
          if (!isRecord(item) || typeof item.term !== "string") {
            continue;
          }
          if (item.status !== "learning" && item.status !== "mastered") {
            continue;
          }
          statusRecord[item.term.toLocaleLowerCase()] = item.status;
        }
      }
      setAddedTermsByLang((current) => ({
        ...current,
        [targetLang]: terms.map((term) => term.toLocaleLowerCase()),
      }));
      setVocabStatusByLang((current) => ({
        ...current,
        [targetLang]: statusRecord,
      }));
    } catch {
      // The library remains usable; add actions update the local set.
    }
  }, []);

  useEffect(() => {
    void loadDue(lang);
    void loadProgress(lang);
    void loadVocabTerms(lang);
    return () => {
      dueRequestRef.current += 1;
      progressRequestRef.current += 1;
      vocabTermsRequestRef.current += 1;
    };
  }, [lang, loadDue, loadProgress, loadVocabTerms]);

  useEffect(() => {
    cancelSpeech();
    setFollowOpen(true);
    setRescueOpen(false);
    rescueRequestRef.current += 1;
  }, [conversationKey, cancelSpeech]);

  useEffect(() => {
    if (messages.length === 0 && !isSending) {
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      safeScrollIntoView(messagesEndRef.current, {
        behavior: "smooth",
        block: "end",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [
    conversationKey,
    messages.length,
    isSending,
    currentCompletion?.summary,
  ]);

  useEffect(() => {
    if (messages.length === 0 && chatScrollRef.current) {
      chatScrollRef.current.scrollTop = 0;
    }
  }, [conversationKey, messages.length]);

  const speakText = useCallback(
    (text: string, rate: number, key: string, targetLang: Lang) => {
      if (!ttsSupported) {
        showToast("当前环境暂不支持语音朗读，请检查系统语音设置后重试。");
        return;
      }
      const started = speak(text, {
        lang: LANGUAGE_META[targetLang].speechLocale,
        rate,
        key,
      });
      if (!started) {
        showToast("语音朗读启动失败，请稍后重试。");
      }
    },
    [showToast, speak, ttsSupported],
  );

  const handleLangChange = useCallback(
    (nextLang: Lang) => {
      if (sendingRef.current || nextLang === lang) {
        return;
      }
      setError(null);
      setLang(nextLang);
      if (nextLang !== "en" && view === "pos-guide") {
        setView("grammar");
      }
    },
    [lang, view],
  );

  const handleScenarioSelect = useCallback(
    (id: string) => {
      if (sendingRef.current) {
        return;
      }
      setSelectedByLang((current) => ({ ...current, [lang]: id }));
      setScenarioDrawerOpen(false);
      setError(null);
      cancelSpeech();
      setView("practice");
    },
    [cancelSpeech, lang],
  );

  const handleViewChange = useCallback(
    (nextView: AppView) => {
      if (nextView === view || busy) {
        return;
      }
      cancelSpeech();
      setRescueOpen(false);
      setRescueSuggestions([]);
      rescueRequestRef.current += 1;
      setScenarioDrawerOpen(false);
      setReviewDrawerOpen(false);
      setView(nextView);
    },
    [busy, cancelSpeech, view],
  );

  const sendMessage = useCallback(
    async (rawText: string, inputMode: "voice" | "text") => {
      const text = rawText.trim();
      if (!text || sendingRef.current) {
        return;
      }

      sendingRef.current = true;
      setIsSending(true);
      setError(null);
      cancelSpeech();

      const requestLang = lang;
      const requestScenario = scenario;
      const requestKey = conversationKey;
      const previousMessages = conversations[requestKey] ?? EMPTY_MESSAGES;
      const history: ChatHistoryItem[] = previousMessages
        .filter((message) => message.role === "user" || message.role === "assistant")
        .slice(-20)
        .map((message) => ({
          role: message.role,
          content: message.content,
        }));
      const userMessageId = createId("user");
      const userMessage: ChatMessageType = {
        id: userMessageId,
        role: "user",
        content: text,
        inputMode,
        createdAt: Date.now(),
      };

      setConversations((current) => ({
        ...current,
        [requestKey]: [...(current[requestKey] ?? EMPTY_MESSAGES), userMessage],
      }));

      try {
        const response = await sendChatTurn({
          lang: requestLang,
          scenarioId: requestScenario.id,
          userText: text,
          history,
        });

        const assistantId = createId("ai");
        const assistantMessage = assistantMessageFromResponse(
          response,
          assistantId,
        );
        const correction = sanitizeCorrection(response?.correction);
        setFollowOpen(true);

        setConversations((current) => {
          const currentMessages = current[requestKey] ?? EMPTY_MESSAGES;
          return {
            ...current,
            [requestKey]: [
              ...currentMessages.map((message) =>
                message.id === userMessageId
                  ? { ...message, correction }
                  : message,
              ),
              assistantMessage,
            ],
          };
        });

        if (assistantMessage.scenarioCompleted) {
          setCompletedByLang((current) => {
            const existing = Array.isArray(current[requestLang])
              ? current[requestLang]
              : [];
            return {
              ...current,
              [requestLang]: existing.includes(requestScenario.id)
                ? existing
                : [...existing, requestScenario.id],
            };
          });
          setRescueOpen(false);
          rescueRequestRef.current += 1;
          void loadProgress(requestLang);
        }

        if (autoRead && ttsSupported && assistantMessage.content) {
          speak(assistantMessage.content, {
            lang: LANGUAGE_META[requestLang].speechLocale,
            rate: 1,
            key: `ai:${assistantId}:normal`,
          });
        }

        void loadDue(requestLang, false);
      } catch (sendError) {
        setError(
          sendError instanceof ApiError
            ? sendError.message
            : "这一轮发送失败了，请检查网络与后端服务后重试。",
        );
      } finally {
        sendingRef.current = false;
        setIsSending(false);
      }
    },
    [
      autoRead,
      cancelSpeech,
      conversationKey,
      conversations,
      lang,
      loadDue,
      loadProgress,
      scenario,
      speak,
      ttsSupported,
    ],
  );

  const startScenarioConversation = useCallback(async () => {
    if (sendingRef.current) {
      return;
    }

    sendingRef.current = true;
    setIsStarting(true);
    setError(null);
    cancelSpeech();

    const requestLang = lang;
    const requestKey = conversationKey;
    const requestScenario = scenario;

    try {
      const response = await startChatScenario(requestLang, requestScenario.id);
      const assistantId = createId("ai");
      const assistantMessage = assistantMessageFromResponse(
        response,
        assistantId,
      );

      setConversations((current) => ({
        ...current,
        [requestKey]: [
          ...(current[requestKey] ?? EMPTY_MESSAGES),
          assistantMessage,
        ],
      }));
      setFollowOpen(true);

      if (autoRead && ttsSupported && assistantMessage.content) {
        speak(assistantMessage.content, {
          lang: LANGUAGE_META[requestLang].speechLocale,
          rate: 1,
          key: `ai:${assistantId}:normal`,
        });
      }

      void loadDue(requestLang, false);
    } catch (startError) {
      setError(
        startError instanceof ApiError
          ? startError.message
          : "AI 开场失败，请检查网络与后端服务后重试。",
      );
    } finally {
      sendingRef.current = false;
      setIsStarting(false);
    }
  }, [
    autoRead,
    cancelSpeech,
    conversationKey,
    lang,
    loadDue,
    scenario,
    speak,
    ttsSupported,
  ]);

  const handleReviewVocab = useCallback(
    async (item: DueVocabItem, action: ReviewAction) => {
      if (reviewingId !== null) {
        return;
      }
      setReviewingId(item.id);
      try {
        await reviewVocabItem(lang, item.id, action);
        setDueItems((current) =>
          current.filter((candidate) => candidate.id !== item.id),
        );
        showToast(
          action === "remember"
            ? `已记住「${item.term}」，复习间隔已延长。`
            : `「${item.term}」将在 10 分钟后再次出现。`,
        );
        void loadDue(lang, false);
      } catch (reviewError) {
        showToast(
          reviewError instanceof ApiError
            ? reviewError.message
            : "复习状态更新失败，请稍后重试。",
        );
      } finally {
        setReviewingId(null);
      }
    },
    [lang, loadDue, reviewingId, showToast],
  );

  const handleAddToReview = useCallback(
    async (input: {
      term: string;
      meaningZh: string;
      phoneticHint?: string;
      exampleSentence: string;
    }) => {
      const normalized = input.term.trim().toLocaleLowerCase();
      if (!normalized || addingTerm === normalized) {
        return;
      }
      setAddingTerm(normalized);
      try {
        const response = await addVocabToReview({
          lang,
          term: input.term,
          meaningZh: input.meaningZh,
          phoneticHint: input.phoneticHint,
          exampleSentence: input.exampleSentence,
        });
        setAddedTermsByLang((current) => {
          const existing = current[lang] ?? [];
          return {
            ...current,
            [lang]: existing.includes(normalized)
              ? existing
              : [...existing, normalized],
          };
        });
        setVocabStatusByLang((current) => {
          const existing = current[lang]?.[normalized];
          if (existing === "mastered") {
            return current;
          }
          return {
            ...current,
            [lang]: { ...(current[lang] ?? {}), [normalized]: "learning" },
          };
        });
        const added = Boolean(response?.added);
        showToast(
          added
            ? "已加入今日复习，右侧队列会立即出现。"
            : "这个词已经在记忆库里了。",
        );
        if (added) {
          void loadDue(lang, false);
        }
      } catch (addError) {
        showToast(
          addError instanceof ApiError
            ? addError.message
            : "加入复习失败，请稍后重试。",
        );
      } finally {
        setAddingTerm(null);
      }
    },
    [addingTerm, lang, loadDue, showToast],
  );

  const handleMarkMastered = useCallback(
    async (input: {
      term: string;
      meaningZh: string;
      phoneticHint?: string;
      exampleSentence: string;
    }) => {
      const normalized = input.term.trim().toLocaleLowerCase();
      if (!normalized || masteringTerm !== null) {
        return;
      }
      setMasteringTerm(normalized);
      try {
        await markVocabMastered({
          lang,
          term: input.term,
          meaningZh: input.meaningZh,
          phoneticHint: input.phoneticHint,
          exampleSentence: input.exampleSentence,
        });
        setAddedTermsByLang((current) => {
          const existing = current[lang] ?? [];
          return {
            ...current,
            [lang]: existing.includes(normalized)
              ? existing
              : [...existing, normalized],
          };
        });
        setVocabStatusByLang((current) => ({
          ...current,
          [lang]: { ...(current[lang] ?? {}), [normalized]: "mastered" },
        }));
        setDueItems((current) =>
          current.filter(
            (item) => item.term.trim().toLocaleLowerCase() !== normalized,
          ),
        );
        showToast(`已标记「${input.term}」为掌握，后面的复习会跳过它。`);
      } catch (masterError) {
        showToast(
          masterError instanceof ApiError
            ? masterError.message
            : "标记掌握失败，请稍后重试。",
        );
      } finally {
        setMasteringTerm(null);
      }
    },
    [lang, masteringTerm, showToast],
  );

  const closeRescue = useCallback(() => {
    rescueRequestRef.current += 1;
    setRescueOpen(false);
    setRescueLoading(false);
    setRescueError(null);
    cancelSpeech();
  }, [cancelSpeech]);

  const requestRescue = useCallback(async () => {
    if (
      sendingRef.current ||
      busy ||
      currentCompletion ||
      messages.length === 0
    ) {
      return;
    }

    const requestId = rescueRequestRef.current + 1;
    rescueRequestRef.current = requestId;
    setRescueOpen(true);
    setRescueLoading(true);
    setRescueError(null);
    setRescueSuggestions([]);
    cancelSpeech();

    const history: ChatHistoryItem[] = messages
      .filter((message) => message.role === "user" || message.role === "assistant")
      .slice(-12)
      .map((message) => ({
        role: message.role,
        content: message.content,
      }));

    try {
      const response = await fetchRescueSuggestions(
        lang,
        scenario.id,
        history,
      );
      if (rescueRequestRef.current !== requestId) {
        return;
      }
      const suggestions = Array.isArray(response?.suggestions)
        ? response.suggestions
            .filter(isRecord)
            .map((suggestion) => ({
              target:
                typeof suggestion.target === "string" ? suggestion.target : "",
              meaning_zh:
                typeof suggestion.meaning_zh === "string"
                  ? suggestion.meaning_zh
                  : "",
              tone:
                suggestion.tone === "goodbye"
                  ? ("goodbye" as const)
                  : ("continue" as const),
            }))
            .filter((suggestion) => suggestion.target.trim().length > 0)
        : [];
      setRescueSuggestions(suggestions);
    } catch (rescueFailure) {
      if (rescueRequestRef.current !== requestId) {
        return;
      }
      setRescueError(
        rescueFailure instanceof ApiError
          ? rescueFailure.message
          : "接话建议生成失败，请稍后重试。",
      );
    } finally {
      if (rescueRequestRef.current === requestId) {
        setRescueLoading(false);
      }
    }
  }, [busy, cancelSpeech, currentCompletion, lang, messages, scenario.id]);

  const handleEndScenario = useCallback(async () => {
    if (sendingRef.current || busy || currentCompletion) {
      return;
    }

    setIsEnding(true);
    setError(null);
    cancelSpeech();
    try {
      const progress = await completeScenario(lang, scenario.id);
      const completedScenarios = sanitizeStringArray(
        progress?.completed_scenarios,
      );
      const nextCompleted = completedScenarios.includes(scenario.id)
        ? completedScenarios
        : [...completedScenarios, scenario.id];
      setCompletedByLang((current) => ({
        ...current,
        [lang]: nextCompleted,
      }));
      setManualCompletions((current) => ({
        ...current,
        [conversationKey]: {
          summary: `本轮实战先练到这里。你已经勇敢开口完成了「${scenario.title}」，下一关继续把这条表达用熟。`,
        },
      }));
      setRescueOpen(false);
      setFollowOpen(false);
      rescueRequestRef.current += 1;
    } catch (completionError) {
      showToast(
        completionError instanceof ApiError
          ? completionError.message
          : "结束场景失败，请稍后重试。",
      );
    } finally {
      setIsEnding(false);
    }
  }, [
    busy,
    cancelSpeech,
    conversationKey,
    currentCompletion,
    lang,
    scenario.id,
    scenario.title,
    showToast,
  ]);

  const handleNextScenario = useCallback(() => {
    if (!nextScenario) {
      showToast("全部场景已经通关，可以重新练习喜欢的场景。");
      return;
    }
    cancelSpeech();
    setRescueOpen(false);
    setScenarioDrawerOpen(false);
    setSelectedByLang((current) => ({
      ...current,
      [lang]: nextScenario.id,
    }));
  }, [cancelSpeech, lang, nextScenario, showToast]);

  const handleReplayScenario = useCallback(() => {
    cancelSpeech();
    setRescueOpen(false);
    setManualCompletions((current) => {
      const next = { ...current };
      delete next[conversationKey];
      return next;
    });
    setConversations((current) => ({
      ...current,
      [conversationKey]: [],
    }));
    setFollowOpen(true);
    setError(null);
  }, [cancelSpeech, conversationKey]);

  const toggleAutoRead = useCallback(() => {
    const next = !autoRead;
    setAutoRead(next);
    if (!next) {
      cancelSpeech();
    }
    if (next && !ttsSupported) {
      showToast("当前环境暂不支持语音合成，自动朗读不可用。");
    }
  }, [autoRead, cancelSpeech, showToast, ttsSupported]);

  const refreshDue = useCallback(() => {
    void loadDue(lang);
  }, [lang, loadDue]);

  const closeScenarioDrawer = useCallback(() => setScenarioDrawerOpen(false), []);
  const closeReviewDrawer = useCallback(() => setReviewDrawerOpen(false), []);

  return (
    <div
      className="app-shell app-background flex h-dvh min-h-0 flex-col overflow-hidden"
      style={themeStyle}
      data-lang={lang}
    >
      <TopBar
        lang={lang}
        onLangChange={handleLangChange}
        autoRead={autoRead}
        onToggleAutoRead={toggleAutoRead}
        ttsSupported={ttsSupported}
        dueCount={dueItems.length}
        onOpenScenarios={() => setScenarioDrawerOpen(true)}
        onOpenReview={() => setReviewDrawerOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
        disabled={busy}
      />

      <ModuleNav
        view={view}
        lang={lang}
        onChange={handleViewChange}
        disabled={busy}
      />

      <Toast message={toast} />

      <div className="flex min-h-0 flex-1">
        {view === "practice" && (
          <aside className="hidden w-[292px] shrink-0 border-r border-[rgba(var(--fg-rgb),0.055)] bg-[rgba(var(--fg-rgb),0.012)] lg:block xl:w-[310px]">
            <ScenarioMap
              lang={lang}
              selectedId={selectedId}
              completedIds={completedByLang[lang] ?? []}
              onSelect={handleScenarioSelect}
              disabled={busy}
            />
          </aside>
        )}

        <main className="relative flex min-h-0 min-w-0 flex-1 flex-col">
          {view === "practice" ? (
            <>
          <div
            ref={chatScrollRef}
            className="chat-scroll min-h-0 flex-1 overflow-y-auto"
          >
            <div className="mx-auto w-full max-w-3xl px-3 pb-5 pt-3 sm:px-5 sm:pt-4">
              <ScenarioPanel lang={lang} scenario={scenario} />

              <div className="mt-4 space-y-4 sm:space-y-5">
                {messages.length === 0 ? (
                  <WarmupBoard
                    scenario={scenario}
                    lang={lang}
                    starting={isStarting}
                    speakingKey={speakingKey}
                    onSpeak={speakText}
                    onStart={startScenarioConversation}
                  />
                ) : (
                  messages.map((message) => (
                    <ChatMessage
                      key={message.id}
                      message={message}
                      lang={lang}
                      speakingKey={speakingKey}
                      onSpeak={speakText}
                    />
                  ))
                )}

                {isSending && !currentCompletion && <TypingIndicator />}

                {currentCompletion && (
                  <CompletionCard
                    scenarioTitle={scenario.title}
                    summary={currentCompletion.summary}
                    vocabCount={completionStats.vocabCount}
                    correctionCount={completionStats.correctionCount}
                    hasNext={Boolean(nextScenario)}
                    onNext={handleNextScenario}
                    onReplay={handleReplayScenario}
                  />
                )}

                <div ref={messagesEndRef} className="h-px w-full" />
              </div>
            </div>
          </div>

          {error && (
            <div className="relative z-20 mx-auto w-full max-w-3xl px-3 pt-2 sm:px-5">
              <div className="error-banner flex items-start gap-2.5 rounded-2xl border border-rose-300/15 bg-rose-400/[0.055] px-3 py-2.5 text-[11px] leading-5 text-rose-50/68">
                <AlertCircle size={14} className="mt-0.5 shrink-0 text-rose-200/65" />
                <p className="flex-1">{error}</p>
                <button
                  type="button"
                  onClick={() => setError(null)}
                  className="icon-button size-7 shrink-0"
                  aria-label="关闭错误提示"
                >
                  <X size={13} />
                </button>
              </div>
            </div>
          )}

          {followTurn && messages.length > 0 && !currentCompletion && (
            <FollowAlongCard
              hint={followTurn.hint ?? ""}
              target={followTurn.suggestedReplyTarget ?? ""}
              meaning={followTurn.suggestedReplyZh ?? ""}
              turnId={followTurn.id}
              lang={lang}
              open={followOpen}
              speakingKey={speakingKey}
              onToggle={() => setFollowOpen((open) => !open)}
              onSpeak={speakText}
            />
          )}

          {messages.length > 0 && !currentCompletion && (
            <QuickActions
              disabled={busy}
              ending={isEnding}
              onRescue={requestRescue}
              onEnd={handleEndScenario}
            />
          )}

          {messages.length > 0 && !currentCompletion && (
            <Composer
              lang={lang}
              meta={meta}
              disabled={busy}
              onSend={sendMessage}
              onBeforeRecord={cancelSpeech}
              onToast={showToast}
            />
          )}
            </>
          ) : (
            <div className="chat-scroll min-h-0 flex-1 overflow-y-auto">
              {view === "pronunciation" && (
                <PronunciationLab
                  key={`pronunciation-${lang}`}
                  lang={lang}
                  speakingKey={speakingKey}
                  onSpeak={speakText}
                />
              )}
              {view === "grammar" && (
                <GrammarLab
                  key={`grammar-${lang}`}
                  lang={lang}
                  speakingKey={speakingKey}
                  addedTerms={addedTerms}
                  addingTerm={addingTerm}
                  onSpeak={speakText}
                  onAddToReview={handleAddToReview}
                />
              )}
              {view === "pos-guide" && (
                <PartsOfSpeechLab
                  key="pos-guide-en"
                  lang="en"
                  speakingKey={speakingKey}
                  addedTerms={addedTerms}
                  addingTerm={addingTerm}
                  onSpeak={speakText}
                  onAddToReview={handleAddToReview}
                />
              )}
              {view === "vocabulary" && (
                <VocabularyLab
                  key={`vocabulary-${lang}`}
                  lang={lang}
                  speakingKey={speakingKey}
                  addedTerms={addedTerms}
                  masteredTerms={masteredTerms}
                  addingTerm={addingTerm}
                  masteringTerm={masteringTerm}
                  onSpeak={speakText}
                  onAddToReview={handleAddToReview}
                  onMarkMastered={handleMarkMastered}
                />
              )}
            </div>
          )}
        </main>

        <aside className="hidden w-[310px] shrink-0 border-l border-[rgba(var(--fg-rgb),0.055)] bg-[rgba(var(--fg-rgb),0.012)] xl:block">
          <ReviewPanel
            lang={lang}
            items={dueItems}
            loading={dueLoading}
            error={dueError}
            speakingKey={speakingKey}
            reviewingId={reviewingId}
            onRefresh={refreshDue}
            onReview={handleReviewVocab}
            onSpeak={(text, key) => speakText(text, 0.82, key, lang)}
          />
        </aside>
      </div>

      <Drawer
        open={scenarioDrawerOpen}
        onClose={closeScenarioDrawer}
        title="场景地图"
        side="left"
      >
        <ScenarioMap
          lang={lang}
          selectedId={selectedId}
          completedIds={completedByLang[lang] ?? []}
          onSelect={handleScenarioSelect}
          disabled={busy}
        />
      </Drawer>

      <Drawer
        open={reviewDrawerOpen}
        onClose={closeReviewDrawer}
        title="今日复习"
        side="right"
      >
        <ReviewPanel
          lang={lang}
          items={dueItems}
          loading={dueLoading}
          error={dueError}
          speakingKey={speakingKey}
          reviewingId={reviewingId}
          onRefresh={refreshDue}
          onReview={handleReviewVocab}
          onSpeak={(text, key) => speakText(text, 0.82, key, lang)}
        />
      </Drawer>

      {rescueOpen && (
        <RescueModal
          scenarioTitle={scenario.title}
          lang={lang}
          theme={theme}
          loading={rescueLoading}
          error={rescueError}
          suggestions={rescueSuggestions}
          speakingKey={speakingKey}
          onClose={closeRescue}
          onRetry={requestRescue}
          onCancelSpeech={cancelSpeech}
          onSpeak={speakText}
        />
      )}

    </div>
  );
}
