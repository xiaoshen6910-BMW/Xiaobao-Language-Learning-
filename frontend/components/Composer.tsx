"use client";

import {
  FormEvent,
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Keyboard, Mic, Send, Square } from "lucide-react";

import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import type { LanguageMeta } from "@/lib/languages";
import type { Lang } from "@/lib/types";

interface ComposerProps {
  lang: Lang;
  meta: LanguageMeta;
  disabled: boolean;
  onSend: (text: string, mode: "voice" | "text") => void;
  onBeforeRecord: () => void;
  onToast: (message: string) => void;
}

export function Composer({
  lang,
  meta,
  disabled,
  onSend,
  onBeforeRecord,
  onToast,
}: ComposerProps) {
  const [fallbackOpen, setFallbackOpen] = useState(false);
  const [text, setText] = useState("");
  const [holding, setHolding] = useState(false);
  const holdingRef = useRef(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const speech = useSpeechRecognition(meta.speechLocale);
  const {
    supported,
    listening,
    transcript,
    error,
    start,
    stop,
    reset,
    getTranscript,
    clearError,
  } = speech;

  const finishHold = useCallback(() => {
    if (!holdingRef.current) {
      return;
    }
    holdingRef.current = false;
    setHolding(false);

    const spoken = getTranscript().trim();
    stop();

    if (!spoken) {
      onToast("没有捕捉到语音。请靠近麦克风再说一次，或使用键盘输入。");
      return;
    }

    reset();
    onSend(spoken, "voice");
  }, [getTranscript, onSend, onToast, reset, stop]);

  useEffect(() => {
    window.addEventListener("pointerup", finishHold);
    window.addEventListener("pointercancel", finishHold);
    return () => {
      window.removeEventListener("pointerup", finishHold);
      window.removeEventListener("pointercancel", finishHold);
    };
  }, [finishHold]);

  useEffect(() => {
    if (!error) {
      return;
    }
    onToast(error);
    setFallbackOpen(true);
    holdingRef.current = false;
    setHolding(false);
    clearError();
  }, [error, onToast, clearError]);

  useEffect(() => {
    if (disabled) {
      holdingRef.current = false;
      setHolding(false);
      stop();
    }
  }, [disabled, stop]);

  useEffect(() => {
    holdingRef.current = false;
    setHolding(false);
    reset();
    // A language change must discard any recogniser tied to the old locale.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    if (fallbackOpen) {
      window.setTimeout(() => textareaRef.current?.focus(), 60);
    }
  }, [fallbackOpen]);

  const beginHold = useCallback(() => {
    if (disabled || holdingRef.current) {
      return;
    }
    onBeforeRecord();

    if (!supported) {
      setFallbackOpen(true);
      onToast(
        "当前浏览器无法使用原生语音识别。已展开键盘输入，可直接测试对话。",
      );
      return;
    }

    holdingRef.current = true;
    setHolding(true);
    const started = start();
    if (!started) {
      holdingRef.current = false;
      setHolding(false);
      setFallbackOpen(true);
      return;
    }
    navigator.vibrate?.(12);
  }, [disabled, onBeforeRecord, onToast, start, supported]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }
    event.preventDefault();
    beginHold();
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if ((event.key === " " || event.key === "Enter") && !event.repeat) {
      event.preventDefault();
      beginHold();
    }
  };

  const handleKeyUp = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      finishHold();
    }
  };

  const submitText = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || disabled) {
      return;
    }
    setText("");
    onSend(trimmed, "text");
  };

  const handleTextareaKeyDown = (
    event: ReactKeyboardEvent<HTMLTextAreaElement>,
  ) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submitText(event);
    }
  };

  const isLive = holding || listening || Boolean(transcript);
  const toggleFallback = () => {
    setFallbackOpen((open) => !open);
    if (!supported) {
      onToast(
        "当前浏览器不支持原生语音识别，键盘输入已作为兜底方式保留。",
      );
    }
  };

  return (
    <div className="composer-shell relative z-20 shrink-0 border-t border-[rgba(var(--fg-rgb),0.06)] px-3 pb-[max(11px,env(safe-area-inset-bottom))] pt-3 sm:px-5 sm:pb-4">
      <div className="mx-auto w-full max-w-3xl">
        {isLive && (
          <div
            className="speech-live mb-2.5 flex items-start gap-2.5 rounded-2xl border border-[rgba(var(--fg-rgb),0.08)] bg-[rgba(var(--panel-rgb),0.90)] px-3 py-2.5"
            aria-live="polite"
          >
            <span className="mt-1 flex items-end gap-[2px] text-[var(--accent)]">
              <span className="live-bar h-2" />
              <span className="live-bar h-3.5 [animation-delay:120ms]" />
              <span className="live-bar h-2.5 [animation-delay:240ms]" />
              <span className="live-bar h-4 [animation-delay:360ms]" />
            </span>
            <p className="min-w-0 flex-1 text-[12px] leading-5 text-[rgba(var(--fg-rgb),0.7)]">
              {transcript || "正在聆听…请直接开口"}
            </p>
            <span className="mt-0.5 shrink-0 text-[9px] font-bold tracking-[0.08em] text-[var(--accent)]">
              松开发送
            </span>
          </div>
        )}

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={disabled}
            onPointerDown={handlePointerDown}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
            onContextMenu={(event) => event.preventDefault()}
            className={`mic-button touch-none select-none ${holding ? "mic-button-active" : ""}`}
            aria-label={holding ? "松开发送语音" : "按住说话"}
            aria-pressed={holding}
            title="按住说话，松开发送"
          >
            <span className="mic-ring" />
            <span className="mic-core">
              {holding ? <Square size={18} fill="currentColor" /> : <Mic size={22} />}
            </span>
          </button>

          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold text-[rgba(var(--fg-rgb),0.76)]">
              {disabled
                ? "AI 正在组织回复…"
                : holding
                  ? transcript
                    ? "说完了就松开发送"
                    : "正在聆听，请开口"
                  : listening
                    ? "继续说话，松开发送"
                    : "按住说话"}
            </p>
            <p className="mt-0.5 truncate text-[10px] leading-4 text-[rgba(var(--fg-rgb),0.3)]">
              {meta.native} · 不会说的词直接夹中文
            </p>
          </div>

          <button
            type="button"
            onClick={toggleFallback}
            disabled={disabled}
            className={`fallback-toggle ${fallbackOpen ? "fallback-toggle-active" : ""}`}
            aria-expanded={fallbackOpen}
            aria-label="展开键盘输入"
            title="键盘输入"
          >
            <Keyboard size={17} />
            <span className="hidden sm:inline">键盘</span>
          </button>
        </div>

        {fallbackOpen && (
          <form
            onSubmit={submitText}
            className="composer-textarea-wrap mt-2.5 flex items-end gap-2 rounded-2xl border border-[rgba(var(--fg-rgb),0.09)] bg-[rgba(var(--fg-rgb),0.035)] p-2"
          >
            <textarea
              ref={textareaRef}
              rows={1}
              value={text}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={handleTextareaKeyDown}
              disabled={disabled}
              maxLength={2000}
              placeholder={`用${meta.label}说，卡壳时夹中文也可以…`}
              className="max-h-28 min-h-[38px] flex-1 resize-none bg-transparent px-2 py-2 text-[16px] leading-6 text-[rgba(var(--fg-rgb),0.82)] outline-none placeholder:text-[rgba(var(--fg-rgb),0.22)] sm:text-[14px]"
              aria-label="文本输入兜底"
            />
            <button
              type="submit"
              disabled={disabled || !text.trim()}
              className="send-button flex size-10 shrink-0 items-center justify-center rounded-xl disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="发送文本"
            >
              <Send size={16} />
            </button>
          </form>
        )}

        <p className="mt-2 hidden text-center text-[9px] text-[rgba(var(--fg-rgb),0.18)] sm:block">
          使用浏览器原生语音识别 · 语音模式不向本服务上传录音 · 建议在 Chrome / Edge / Safari
          使用
        </p>
      </div>
    </div>
  );
}
