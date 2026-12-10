"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { BookOpenText, Gauge, Volume2, X } from "lucide-react";

import {
  PRONUNCIATION_GUIDES,
  type GuideExample,
  type GuideLang,
} from "@/data/pronunciationGuide";
import { LANGUAGE_META } from "@/lib/languages";
import type { Lang } from "@/lib/types";

interface PronunciationModalProps {
  initialLang: Lang;
  theme: "dark" | "light";
  speakingKey: string | null;
  onClose: () => void;
  onCancelSpeech: () => void;
  onSpeak: (text: string, rate: number, key: string, lang: Lang) => void;
}

function ExampleText({ example }: { example: GuideExample }) {
  if (!example.emphasis?.length) {
    return <>{example.text}</>;
  }

  const emphasis = new Set(example.emphasis.map((word) => word.toLowerCase()));
  const tokens = example.text.split(/(\s+)/);

  return (
    <>
      {tokens.map((token, index) => {
        const bare = token.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, "");
        const strong = emphasis.has(bare.toLowerCase());
        return (
          <span
            key={`${token}-${index}`}
            className={strong ? "font-bold text-[var(--fg)]" : "font-normal text-[rgba(var(--fg-rgb),0.48)]"}
          >
            {token}
          </span>
        );
      })}
    </>
  );
}

export function PronunciationModal({
  initialLang,
  theme,
  speakingKey,
  onClose,
  onCancelSpeech,
  onSpeak,
}: PronunciationModalProps) {
  const [guideLang, setGuideLang] = useState<GuideLang>(initialLang);
  const [tabIndex, setTabIndex] = useState(0);
  const [rate, setRate] = useState<1 | 0.75>(1);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  const guide = PRONUNCIATION_GUIDES[guideLang];
  const meta = LANGUAGE_META[guideLang];
  const tab = guide.tabs[tabIndex];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCancelSpeech();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      onCancelSpeech();
    };
  }, [onCancelSpeech, onClose]);

  const handleClose = () => {
    onCancelSpeech();
    onClose();
  };

  const changeLanguage = (next: GuideLang) => {
    if (next === guideLang) {
      return;
    }
    onCancelSpeech();
    setGuideLang(next);
    setTabIndex(0);
  };

  const speakExample = (cardId: string, text: string) => {
    onSpeak(
      text,
      rate,
      `guide:${guideLang}:${cardId}:${text}`,
      guideLang,
    );
  };

  const themedStyle = {
    "--accent": theme === "light" ? meta.lightAccent : meta.accent,
    "--accent-rgb":
      theme === "light" ? meta.lightAccentRgb : meta.accentRgb,
    "--accent-alt":
      theme === "light" ? meta.lightAccentAlt : meta.accentAlt,
  } as CSSProperties;

  return createPortal(
    <div
      className="fixed inset-0 z-[95] flex items-stretch justify-center sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      style={themedStyle}
    >
      <button
        type="button"
        onClick={handleClose}
        className="absolute inset-0 cursor-default modal-overlay backdrop-blur-md"
        aria-label="关闭发音速查"
      />

      <div className="pronunciation-panel relative flex h-full w-full flex-col overflow-hidden border border-[rgba(var(--fg-rgb),0.09)] bg-[rgba(var(--panel-rgb),0.97)] shadow-2xl sm:h-[min(84dvh,840px)] sm:max-w-5xl sm:rounded-[28px]">
        <header className="shrink-0 border-b border-[rgba(var(--fg-rgb),0.065)] px-4 pb-3 pt-[max(12px,env(safe-area-inset-top))] sm:px-6 sm:pb-4 sm:pt-5">
          <div className="flex items-start gap-3">
            <div
              className="hidden size-10 shrink-0 items-center justify-center rounded-2xl border sm:flex"
              style={{
                color: "var(--accent)",
                borderColor: "rgba(var(--accent-rgb), 0.18)",
                background: "rgba(var(--accent-rgb), 0.07)",
              }}
            >
              <BookOpenText size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="eyebrow">LEVEL 0 · PRONUNCIATION LAB</p>
              <h2
                id={titleId}
                className="mt-1 text-[19px] font-bold tracking-tight text-[var(--fg)] sm:text-[23px]"
              >
                第 0 关 · 发音速查
              </h2>
              <p className="mt-1 text-[10.5px] leading-5 text-[rgba(var(--fg-rgb),0.38)] sm:text-[11.5px]">
                {guide.subtitle}
              </p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              className="icon-button shrink-0"
              aria-label="关闭发音速查"
            >
              <X size={17} />
            </button>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <div className="guide-language-switch grid grid-cols-2 rounded-full p-1">
              {(["ko", "en"] as const).map((code) => {
                const language = PRONUNCIATION_GUIDES[code];
                const active = guideLang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => changeLanguage(code)}
                    className={`rounded-full px-3 py-1.5 text-[10.5px] font-bold transition-colors ${
                      active ? "text-[var(--on-accent)]" : "text-[rgba(var(--fg-rgb),0.45)] hover:text-[rgba(var(--fg-rgb),0.75)]"
                    }`}
                    style={active ? { background: "var(--accent)" } : undefined}
                    aria-pressed={active}
                  >
                    {language.label}
                  </button>
                );
              })}
            </div>

            <div className="guide-rate-switch ml-auto flex items-center gap-1 rounded-full p-1">
              {([1, 0.75] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRate(value)}
                  className={`flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition-colors ${
                    rate === value
                      ? "bg-[rgba(var(--fg-rgb),0.09)] text-[rgba(var(--fg-rgb),0.85)]"
                      : "text-[rgba(var(--fg-rgb),0.35)] hover:text-[rgba(var(--fg-rgb),0.65)]"
                  }`}
                  aria-pressed={rate === value}
                >
                  {value === 0.75 && <Gauge size={10} />}
                  {value === 1 ? "1.0x 原速" : "0.75x 慢速"}
                </button>
              ))}
            </div>
          </div>

          <div className="guide-tabs mt-3 flex gap-1.5 overflow-x-auto pb-0.5">
            {guide.tabs.map((item, index) => {
              const active = index === tabIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onCancelSpeech();
                    setTabIndex(index);
                  }}
                  className={`shrink-0 rounded-full border px-3 py-1.5 text-[10.5px] font-semibold transition-all ${
                    active
                      ? "border-[rgba(var(--accent-rgb),0.2)] bg-[rgba(var(--accent-rgb),0.1)] text-[var(--accent)]"
                      : "border-[rgba(var(--fg-rgb),0.06)] bg-[rgba(var(--fg-rgb),0.025)] text-[rgba(var(--fg-rgb),0.38)] hover:text-[rgba(var(--fg-rgb),0.65)]"
                  }`}
                  aria-pressed={active}
                >
                  {index + 1}. {item.label}
                </button>
              );
            })}
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[rgba(var(--fg-rgb),0.86)]">{tab.label}</h3>
              <p className="mt-0.5 text-[10px] leading-5 text-[rgba(var(--fg-rgb),0.32)]">
                {tab.subtitle}
              </p>
            </div>
            <span className="shrink-0 text-[9px] text-[rgba(var(--fg-rgb),0.22)]">
              点击字母 / 词块 / 例句点读
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-2">
            {tab.cards.map((card) => {
              const symbolKey = `guide:${guideLang}:${card.id}:symbol`;
              const symbolActive = speakingKey === symbolKey;
              return (
                <article
                  key={card.id}
                  className={`guide-card ${
                    tab.cards.length === 1 ? "lg:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onSpeak(card.speakText, rate, symbolKey, guideLang)
                      }
                      className={`guide-symbol shrink-0 ${symbolActive ? "guide-symbol-active" : ""}`}
                      aria-label={`点读 ${card.symbol}`}
                    >
                      {card.symbol}
                    </button>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <h4 className="text-[13px] font-bold leading-5 text-[rgba(var(--fg-rgb),0.82)]">
                        {card.title}
                      </h4>
                      <p className="mt-1 text-[10.5px] leading-5 text-[rgba(var(--fg-rgb),0.38)]">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 space-y-1.5">
                    {card.examples.map((example) => {
                      const key = `guide:${guideLang}:${card.id}:${example.text}`;
                      const active = speakingKey === key;
                      return (
                        <div key={example.text}>
                          <button
                            type="button"
                            onClick={() =>
                              speakExample(card.id, example.speakText ?? example.text)
                            }
                            className={`guide-example ${active ? "guide-example-active" : ""}`}
                            aria-label={`点读 ${example.text}`}
                          >
                            <Volume2 size={11} className="shrink-0" />
                            <span className="min-w-0 flex-1">
                              <ExampleText example={example} />
                            </span>
                            {example.meaning_zh && (
                              <span className="shrink-0 text-[9px] text-[rgba(var(--fg-rgb),0.25)]">
                                {example.meaning_zh}
                              </span>
                            )}
                          </button>
                          {example.note && (
                            <p className="mt-1 pl-1 text-[9px] leading-4 text-[rgba(var(--fg-rgb),0.24)]">
                              {example.note}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="shrink-0 border-t border-[rgba(var(--fg-rgb),0.06)] px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 sm:px-6 sm:py-3">
          <p className="flex items-center gap-1.5 text-[9.5px] text-[rgba(var(--fg-rgb),0.25)]">
            <Volume2 size={11} style={{ color: "var(--accent)" }} />
            所有点读使用浏览器原生语音（{meta.speechLocale}），只用耳朵和嘴，不练拼写。
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
