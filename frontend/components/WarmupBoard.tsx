"use client";

import { ArrowRight, Flame, Gauge, LoaderCircle, Volume2 } from "lucide-react";

import type { Lang, Scenario } from "@/lib/types";

interface WarmupBoardProps {
  scenario: Scenario;
  lang: Lang;
  starting: boolean;
  speakingKey: string | null;
  onSpeak: (text: string, rate: number, key: string, lang: Lang) => void;
  onStart: () => void;
}

export function WarmupBoard({
  scenario,
  lang,
  starting,
  speakingKey,
  onSpeak,
  onStart,
}: WarmupBoardProps) {
  const rawPhrases = scenario?.warmup_phrases?.[lang];
  const phrases = Array.isArray(rawPhrases)
    ? rawPhrases.filter(
        (phrase) =>
          Boolean(phrase) && typeof phrase.target === "string",
      )
    : [];

  return (
    <section className="warmup-board message-rise px-1 py-6 sm:py-8">
      <div className="flex flex-col items-center text-center">
        <div className="warmup-kicker">
          <Flame size={12} />
          WARM-UP · FIRST 3 PHRASES
        </div>
        <h2 className="mt-3 text-[25px] font-bold tracking-tight text-[var(--fg)] sm:text-[31px]">
          战前 3 句热身
        </h2>
        <p className="mt-2 max-w-xl text-[11.5px] leading-6 text-[rgba(var(--fg-rgb),0.42)] sm:text-[13px]">
          先听熟这 3 句，再让 AI 先开口。现在不用看懂语法，也不用打字。
        </p>
      </div>

      <div className="warmup-strip mt-6 flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
        {phrases.map((phrase, index) => {
          const normalKey = `warmup:${scenario.id}:${lang}:${index}:normal`;
          const slowKey = `warmup:${scenario.id}:${lang}:${index}:slow`;
          const normalActive = speakingKey === normalKey;
          const slowActive = speakingKey === slowKey;

          return (
            <article
              key={phrase.target}
              className="warmup-card group min-w-[82%] snap-center md:min-w-0"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="warmup-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[9px] font-bold tracking-[0.12em] text-[rgba(var(--fg-rgb),0.18)]">
                  SURVIVAL PHRASE
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSpeak(phrase.target, 1, normalKey, lang)
                }
                className="mt-3.5 block w-full text-left"
                aria-label={`朗读热身句：${phrase.target}`}
              >
                <p className="warmup-target">{phrase.target}</p>
              </button>

              <p
                className="mt-2 text-[10px] leading-5"
                style={{ color: "rgba(var(--accent-rgb), 0.76)" }}
              >
                {phrase.phonetic_hint}
              </p>
              <p className="mt-1.5 text-[11.5px] leading-5 text-[rgba(var(--fg-rgb),0.47)]">
                {phrase.meaning_zh}
              </p>

              <div className="mt-3.5 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onSpeak(phrase.target, 1, normalKey, lang)}
                  className={`bubble-action ${normalActive ? "bubble-action-active" : ""}`}
                  aria-label={`1.0 倍速朗读 ${phrase.target}`}
                >
                  <Volume2 size={12} />
                  1.0x
                </button>
                <button
                  type="button"
                  onClick={() => onSpeak(phrase.target, 0.75, slowKey, lang)}
                  className={`bubble-action ${slowActive ? "bubble-action-active" : ""}`}
                  aria-label={`0.75 倍速朗读 ${phrase.target}`}
                >
                  <Gauge size={12} />
                  0.75x
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col items-center">
        <button
          type="button"
          onClick={onStart}
          disabled={starting}
          className="warmup-start flex min-h-12 w-full max-w-md items-center justify-center gap-2 rounded-2xl px-5 py-3 text-[13px] font-bold disabled:cursor-wait disabled:opacity-75 sm:text-sm"
        >
          {starting ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              AI 正在进入场景，准备第一句…
            </>
          ) : (
            <>
              听熟了，让 AI 先开口
              <ArrowRight size={16} />
            </>
          )}
        </button>
        <p className="mt-2.5 text-center text-[9.5px] leading-4 text-[rgba(var(--fg-rgb),0.24)]">
          AI 开口后，底部会出现麦克风和跟读提示。
        </p>
      </div>
    </section>
  );
}
