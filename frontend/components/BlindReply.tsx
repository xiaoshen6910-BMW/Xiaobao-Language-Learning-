"use client";

import { useEffect, useRef, useState } from "react";
import {
  Ear,
  Eye,
  EyeOff,
  Gauge,
  LockKeyhole,
  Volume2,
  X,
} from "lucide-react";

import { HighlightedText } from "@/components/HighlightedText";
import { safeScrollIntoView } from "@/lib/scroll";
import type { ChatMessage, Lang, ReadingHighlight } from "@/lib/types";

interface BlindReplyProps {
  message: ChatMessage;
  lang: Lang;
  speakingKey: string | null;
  onSpeak: (text: string, rate: number, key: string, lang: Lang) => void;
}

export function BlindReply({
  message,
  lang,
  speakingKey,
  onSpeak,
}: BlindReplyProps) {
  const [revealed, setRevealed] = useState(false);
  const [activeWord, setActiveWord] = useState<ReadingHighlight | null>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeWord) {
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      safeScrollIntoView(popoverRef.current, {
        behavior: "smooth",
        block: "nearest",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeWord]);

  const normalKey = `ai:${message.id}:normal`;
  const slowKey = `ai:${message.id}:slow`;
  const isNormalSpeaking = speakingKey === normalKey;
  const isSlowSpeaking = speakingKey === slowKey;
  const highlights = message.highlights ?? [];

  const toggleReveal = () => {
    setRevealed((current) => {
      if (current) {
        setActiveWord(null);
      }
      return !current;
    });
  };

  const selectWord = (highlight: ReadingHighlight) => {
    setActiveWord((current) =>
      current?.word === highlight.word ? null : highlight,
    );
    onSpeak(
      highlight.word,
      0.68,
      `word:${message.id}:${highlight.word}`,
      lang,
    );
  };

  const wordSpeakingKey = activeWord
    ? `word:${message.id}:${activeWord.word}`
    : null;
  const isWordSpeaking = Boolean(
    wordSpeakingKey && speakingKey === wordSpeakingKey,
  );

  return (
    <div>
      <div className="relative">
        <div
          aria-hidden={!revealed}
          inert={!revealed}
          className={`select-text transition-[filter,opacity] duration-500 ${
            revealed
              ? "opacity-100 blur-0"
              : "pointer-events-none select-none opacity-55 blur-[7px]"
          }`}
        >
          <p className="whitespace-pre-wrap text-[16.5px] font-medium leading-[1.8] tracking-[-0.012em] text-[var(--fg)] sm:text-[18px]">
            {revealed ? (
              <HighlightedText
                text={message.content}
                highlights={highlights}
                lang={lang}
                activeWord={activeWord?.word ?? null}
                onSelect={selectWord}
              />
            ) : (
              message.content
            )}
          </p>

          {message.translation && (
            <div className="mt-3 border-t border-[rgba(var(--fg-rgb),0.07)] pt-2.5">
              <p className="text-[9px] font-bold tracking-[0.14em] text-[rgba(var(--fg-rgb),0.24)]">
                中文核对
              </p>
              <p className="mt-1 whitespace-pre-wrap text-[11.5px] leading-5 text-[rgba(var(--fg-rgb),0.42)]">
                {message.translation}
              </p>
            </div>
          )}
        </div>

        {!revealed && (
          <button
            type="button"
            onClick={toggleReveal}
            className="blind-cover group absolute inset-0 flex flex-col items-center justify-center rounded-[18px] border border-[rgba(var(--fg-rgb),0.08)] px-4 text-center"
            aria-label="揭开 AI 回复文字"
          >
            <span className="blind-orbit relative flex size-10 items-center justify-center rounded-full border border-[rgba(var(--fg-rgb),0.1)] bg-[rgba(var(--fg-rgb),0.06)] text-[rgba(var(--fg-rgb),0.6)]">
              <LockKeyhole size={16} />
              <span className="blind-ping" />
            </span>
            <span className="mt-2.5 text-[10px] font-bold tracking-[0.14em] text-[rgba(var(--fg-rgb),0.53)]">
              盲听模式
            </span>
            <span className="mt-1 text-[10px] text-[rgba(var(--fg-rgb),0.29)]">
              文字已隐藏 · 先听懂，再揭开
            </span>
            <span className="mt-2 flex items-center gap-1 text-[9px] font-semibold text-[var(--accent)] opacity-75 transition-opacity group-hover:opacity-100">
              <Ear size={11} />
              点击揭开文字
            </span>
          </button>
        )}
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onSpeak(message.content, 1, normalKey, lang)}
          className={`bubble-action ${isNormalSpeaking ? "bubble-action-active" : ""}`}
          aria-label="以正常速度重听"
        >
          <Volume2 size={13} />
          重听
        </button>
        <button
          type="button"
          onClick={() => onSpeak(message.content, 0.75, slowKey, lang)}
          className={`bubble-action ${isSlowSpeaking ? "bubble-action-active" : ""}`}
          aria-label="以 0.75 倍速慢读"
        >
          <Gauge size={13} />
          0.75x 慢速
        </button>
        <button
          type="button"
          onClick={toggleReveal}
          className="bubble-action"
          aria-label={revealed ? "重新遮住文字" : "揭开文字"}
        >
          {revealed ? <EyeOff size={13} /> : <Eye size={13} />}
          {revealed ? "重新遮住" : "揭开文字"}
        </button>
      </div>

      {revealed && highlights.length > 0 && (
        <p className="mt-2.5 text-[9.5px] leading-4 text-[rgba(var(--fg-rgb),0.26)]">
          点击高亮词，单独听发音 · 查看音变 / 重音提示
        </p>
      )}

      {revealed && activeWord && (
        <div
          ref={popoverRef}
          className="highlight-popover mt-3 rounded-2xl border border-[rgba(var(--fg-rgb),0.1)] bg-[rgba(var(--panel-rgb),0.85)] p-3.5"
        >
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={() =>
                onSpeak(
                  activeWord.word,
                  0.68,
                  `word:${message.id}:${activeWord.word}`,
                  lang,
                )
              }
              className={`round-play mt-0.5 shrink-0 ${
                isWordSpeaking ? "round-play-active" : ""
              }`}
              aria-label={`再次朗读 ${activeWord.word}`}
            >
              <Volume2 size={14} />
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.1em] text-[rgba(var(--fg-rgb),0.3)]">
                    点读
                  </p>
                  <h4
                    className="mt-1 break-words text-[15px] font-bold leading-6"
                    style={{ color: "var(--accent)" }}
                  >
                    {activeWord.word}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveWord(null)}
                  className="icon-button size-7"
                  aria-label="关闭发音提示"
                >
                  <X size={13} />
                </button>
              </div>
              {activeWord.phonetic_hint && (
                <p className="mt-2 break-words text-[10.5px] leading-5 text-sky-100/65">
                  <span className="mr-1.5 text-[9px] font-bold tracking-[0.1em] text-[rgba(var(--fg-rgb),0.25)]">
                    发音
                  </span>
                  {activeWord.phonetic_hint}
                </p>
              )}
              <p className="mt-1.5 break-words text-[12px] leading-5 text-[rgba(var(--fg-rgb),0.6)]">
                {activeWord.meaning_zh}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
