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
import { Composer } from "@/components/Composer";
import { Drawer } from "@/components/Drawer";
import { FollowAlongCard } from "@/components/FollowAlongCard";
import { PronunciationModal } from "@/components/PronunciationModal";
import { ReviewPanel } from "@/components/ReviewPanel";
import { ScenarioMap } from "@/components/ScenarioMap";
import { ScenarioPanel } from "@/components/ScenarioPanel";
import { Toast } from "@/components/Toast";
import { TopBar } from "@/components/TopBar";
import { TypingIndicator } from "@/components/TypingIndicator";
import { WarmupBoard } from "@/components/WarmupBoard";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import {
  ApiError,
  fetchDueVocab,
  reviewVocabItem,
  sendChatTurn,
  startChatScenario,
} from "@/lib/api";
import { createId } from "@/lib/id";
import { LANGUAGE_META } from "@/lib/languages";
import { DEFAULT_SCENARIO_ID, getScenario } from "@/lib/scenarios";
import type {
  ChatHistoryItem,
  ChatMessage as ChatMessageType,
  ChatTurnResponse,
  DueVocabItem,
  Lang,
  ReviewAction,
} from "@/lib/types";

type Conversations = Record<string, ChatMessageType[]>;
type SelectionByLang = Record<Lang, string>;
type Theme = "dark" | "light";

const EMPTY_MESSAGES: ChatMessageType[] = [];

const INITIAL_SELECTION: SelectionByLang = {
  ko: DEFAULT_SCENARIO_ID,
  en: DEFAULT_SCENARIO_ID,
};

function assistantMessageFromResponse(
  response: ChatTurnResponse,
  id: string,
): ChatMessageType {
  return {
    id,
    role: "assistant",
    content: response.reply_target,
    translation: response.reply_zh,
    highlights: response.reading_highlights,
    hint: response.next_prompt_hint_zh,
    suggestedReplyTarget: response.suggested_reply_target,
    suggestedReplyZh: response.suggested_reply_zh,
    newVocab: response.new_vocab_extracted,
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
  const [theme, setTheme] = useState<Theme>("light");
  const [themeReady, setThemeReady] = useState(false);
  const [autoRead, setAutoRead] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [scenarioDrawerOpen, setScenarioDrawerOpen] = useState(false);
  const [reviewDrawerOpen, setReviewDrawerOpen] = useState(false);
  const [pronunciationOpen, setPronunciationOpen] = useState(false);
  const [followOpen, setFollowOpen] = useState(true);
  const [reviewingId, setReviewingId] = useState<number | null>(null);
  const [dueItems, setDueItems] = useState<DueVocabItem[]>([]);
  const [dueLoading, setDueLoading] = useState(true);
  const [dueError, setDueError] = useState<string | null>(null);

  const sendingRef = useRef(false);
  const dueRequestRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const tts = useSpeechSynthesis();
  const { speak, cancel: cancelSpeech, speakingKey, supported: ttsSupported } = tts;

  const meta = LANGUAGE_META[lang];
  const selectedId = selectedByLang[lang];
  const scenario = useMemo(() => getScenario(selectedId), [selectedId]);
  const conversationKey = `${lang}:${scenario.id}`;
  const messages = conversations[conversationKey] ?? EMPTY_MESSAGES;
  const busy = isSending || isStarting;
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
        setDueItems(response.items);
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

  useEffect(() => {
    void loadDue(lang);
    return () => {
      dueRequestRef.current += 1;
    };
  }, [lang, loadDue]);

  useEffect(() => {
    cancelSpeech();
    setFollowOpen(true);
  }, [conversationKey, cancelSpeech]);

  useEffect(() => {
    if (messages.length === 0 && !isSending) {
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({
        behavior: messages.length > 2 ? "smooth" : "auto",
        block: "end",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [conversationKey, messages.length, isSending]);

  const speakText = useCallback(
    (text: string, rate: number, key: string, targetLang: Lang) => {
      if (!ttsSupported) {
        showToast("当前浏览器不支持语音朗读，请换用 Chrome / Edge / Safari。");
        return;
      }
      const started = speak(text, {
        lang: LANGUAGE_META[targetLang].speechLocale,
        rate,
        key,
      });
      if (!started) {
        showToast("语音朗读启动失败，请点击重听再试一次。");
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
    },
    [lang],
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
    },
    [cancelSpeech, lang],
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
        setFollowOpen(true);

        setConversations((current) => {
          const currentMessages = current[requestKey] ?? EMPTY_MESSAGES;
          return {
            ...current,
            [requestKey]: [
              ...currentMessages.map((message) =>
                message.id === userMessageId
                  ? { ...message, correction: response.correction }
                  : message,
              ),
              assistantMessage,
            ],
          };
        });

        if (autoRead && ttsSupported) {
          speak(response.reply_target, {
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

      if (autoRead && ttsSupported) {
        speak(response.reply_target, {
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

  const toggleAutoRead = useCallback(() => {
    const next = !autoRead;
    setAutoRead(next);
    if (!next) {
      cancelSpeech();
    }
    if (next && !ttsSupported) {
      showToast("当前浏览器不支持语音合成，自动朗读不可用。");
    }
  }, [autoRead, cancelSpeech, showToast, ttsSupported]);

  const refreshDue = useCallback(() => {
    void loadDue(lang);
  }, [lang, loadDue]);

  const closeScenarioDrawer = useCallback(() => setScenarioDrawerOpen(false), []);
  const closeReviewDrawer = useCallback(() => setReviewDrawerOpen(false), []);
  const closePronunciation = useCallback(
    () => setPronunciationOpen(false),
    [],
  );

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
        onOpenPronunciation={() => setPronunciationOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
        disabled={busy}
      />

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-[292px] shrink-0 border-r border-[rgba(var(--fg-rgb),0.055)] bg-[rgba(var(--fg-rgb),0.012)] lg:block xl:w-[310px]">
          <ScenarioMap
            lang={lang}
            selectedId={selectedId}
            onSelect={handleScenarioSelect}
            disabled={busy}
          />
        </aside>

        <main className="relative flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="chat-scroll min-h-0 flex-1 overflow-y-auto">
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

                {isSending && <TypingIndicator />}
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

          {followTurn && messages.length > 0 && (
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

          {messages.length > 0 && (
            <Composer
              lang={lang}
              meta={meta}
              disabled={busy}
              onSend={sendMessage}
              onBeforeRecord={cancelSpeech}
              onToast={showToast}
            />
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

      {pronunciationOpen && (
        <PronunciationModal
          initialLang={lang}
          theme={theme}
          speakingKey={speakingKey}
          onClose={closePronunciation}
          onCancelSpeech={cancelSpeech}
          onSpeak={speakText}
        />
      )}

      <Toast message={toast} />
    </div>
  );
}
