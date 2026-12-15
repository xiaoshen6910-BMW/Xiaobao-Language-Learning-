"use client";

import { useEffect, useId, useRef, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import {
  DoorOpen,
  Gauge,
  Lightbulb,
  LoaderCircle,
  MessageCircleMore,
  RefreshCw,
  Volume2,
  X,
} from "lucide-react";

import { LANGUAGE_META } from "@/lib/languages";
import type { Lang, RescueSuggestion } from "@/lib/types";

interface RescueModalProps {
  scenarioTitle: string;
  lang: Lang;
  theme: "dark" | "light";
  loading: boolean;
  error: string | null;
  suggestions: RescueSuggestion[];
  speakingKey: string | null;
  onClose: () => void;
  onRetry: () => void;
  onCancelSpeech: () => void;
  onSpeak: (text: string, rate: number, key: string, lang: Lang) => void;
}

function toneMeta(tone: RescueSuggestion["tone"]) {
  return tone === "continue"
    ? { label: "继续聊", note: "把话题自然接下去", icon: MessageCircleMore }
    : { label: "礼貌道别", note: "体面地结束对话", icon: DoorOpen };
}

export function RescueModal({
  scenarioTitle,
  lang,
  theme,
  loading,
  error,
  suggestions,
  speakingKey,
  onClose,
  onRetry,
  onCancelSpeech,
  onSpeak,
}: RescueModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const meta = LANGUAGE_META[lang];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCancelSpeech();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      onCancelSpeech();
    };
  }, [onCancelSpeech, onClose]);

  const themedStyle = {
    "--accent": theme === "light" ? meta.lightAccent : meta.accent,
    "--accent-rgb":
      theme === "light" ? meta.lightAccentRgb : meta.accentRgb,
    "--accent-alt":
      theme === "light" ? meta.lightAccentAlt : meta.accentAlt,
  } as CSSProperties;

  return createPortal(
    <div
      className="fixed inset-0 z-[96] flex items-end justify-center p-2 sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      style={themedStyle}
    >
      <button
        type="button"
        className="modal-overlay absolute inset-0 cursor-default backdrop-blur-sm"
        onClick={() => {
          onCancelSpeech();
          onClose();
        }}
        aria-label="关闭接话建议"
      />

      <div className="rescue-panel relative flex max-h-[86dvh] w-full max-w-xl flex-col overflow-hidden rounded-[24px] border border-[rgba(var(--fg-rgb),0.1)] bg-[rgba(var(--panel-rgb),0.98)] shadow-2xl">
        <header className="flex items-start gap-3 border-b border-[rgba(var(--fg-rgb),0.07)] px-4 py-4 sm:px-5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.18)] bg-[rgba(var(--accent-rgb),0.08)] text-[var(--accent)]">
            <Lightbulb size={17} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="eyebrow">QUICK RESCUE</p>
            <h2
              id={titleId}
              className="mt-1 text-[18px] font-bold tracking-tight text-[var(--fg)]"
            >
              没话说了？这样接
            </h2>
            <p className="mt-1 text-[10px] leading-5 text-[rgba(var(--fg-rgb),0.4)]">
              {scenarioTitle} · 选一句读出来就好
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => {
              onCancelSpeech();
              onClose();
            }}
            className="icon-button size-8 shrink-0"
            aria-label="关闭接话建议"
          >
            <X size={15} />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3 sm:px-4">
          {loading && (
            <div className="space-y-2.5">
              {[0, 1].map((index) => (
                <div
                  key={index}
                  className="h-28 animate-pulse rounded-2xl border border-[rgba(var(--fg-rgb),0.06)] bg-[rgba(var(--fg-rgb),0.035)]"
                />
              ))}
              <p className="flex items-center justify-center gap-2 pt-2 text-[10px] text-[rgba(var(--fg-rgb),0.38)]">
                <LoaderCircle size={13} className="animate-spin" />
                正在听你刚才的对话，准备两条自然接话…
              </p>
            </div>
          )}

          {!loading && error && (
            <div className="flex flex-col items-center rounded-2xl border border-rose-400/15 bg-rose-400/[0.055] px-4 py-8 text-center">
              <p className="rescue-error-text text-xs leading-5">{error}</p>
              <button
                type="button"
                onClick={onRetry}
                className="mt-4 flex items-center gap-1.5 rounded-full border border-[rgba(var(--fg-rgb),0.12)] px-4 py-2 text-[10px] font-semibold text-[rgba(var(--fg-rgb),0.72)]"
              >
                <RefreshCw size={12} />
                再帮我想一次
              </button>
            </div>
          )}

          {!loading && !error && (
            <div className="space-y-2.5">
              {suggestions.map((suggestion) => {
                const tone = toneMeta(suggestion.tone);
                const Icon = tone.icon;
                const normalKey = `rescue:${suggestion.tone}:${suggestion.target}:normal`;
                const slowKey = `rescue:${suggestion.tone}:${suggestion.target}:slow`;
                return (
                  <article
                    key={`${suggestion.tone}-${suggestion.target}`}
                    className="rescue-option"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`rescue-tone ${
                          suggestion.tone === "goodbye"
                            ? "rescue-tone-goodbye"
                            : ""
                        }`}
                      >
                        <Icon size={11} />
                        {tone.label}
                      </span>
                      <span className="text-[9px] text-[rgba(var(--fg-rgb),0.3)]">
                        {tone.note}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[16px] font-semibold leading-7 text-[var(--fg)]">
                      {suggestion.target}
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-[rgba(var(--fg-rgb),0.48)]">
                      {suggestion.meaning_zh}
                    </p>
                    <div className="mt-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          onSpeak(suggestion.target, 1, normalKey, lang)
                        }
                        className={`bubble-action ${
                          speakingKey === normalKey
                            ? "bubble-action-active"
                            : ""
                        }`}
                      >
                        <Volume2 size={12} />
                        1.0x 点读
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onSpeak(suggestion.target, 0.75, slowKey, lang)
                        }
                        className={`bubble-action ${
                          speakingKey === slowKey
                            ? "bubble-action-active"
                            : ""
                        }`}
                      >
                        <Gauge size={12} />
                        0.75x
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <footer className="border-t border-[rgba(var(--fg-rgb),0.06)] px-4 py-3">
          <p className="text-center text-[9px] leading-4 text-[rgba(var(--fg-rgb),0.3)]">
            这是语境参考，不是标准答案。读熟后用自己的语气说出来。
          </p>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
