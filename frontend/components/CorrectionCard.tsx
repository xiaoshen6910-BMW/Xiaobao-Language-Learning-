"use client";

import { ArrowDown, Lightbulb, TriangleAlert, Volume2 } from "lucide-react";

import type { Correction, Lang } from "@/lib/types";
import { LANGUAGE_META } from "@/lib/languages";

interface CorrectionCardProps {
  correction: Correction;
  original: string;
  messageId: string;
  lang: Lang;
  speakingKey: string | null;
  onSpeak: (text: string, rate: number, key: string, lang: Lang) => void;
}

export function CorrectionCard({
  correction,
  original,
  messageId,
  lang,
  speakingKey,
  onSpeak,
}: CorrectionCardProps) {
  if (!correction.has_error || !correction.natural_expression) {
    return null;
  }

  const key = `fix:${messageId}`;
  const isSpeaking = speakingKey === key;
  const meta = LANGUAGE_META[lang];

  return (
    <div className="correction-card mt-2.5 rounded-[20px] border border-amber-200/15 bg-amber-200/[0.045] p-3.5 text-left">
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-lg bg-amber-200/10 text-amber-200/80">
          <TriangleAlert size={13} />
        </span>
        <span className="text-[10px] font-bold tracking-[0.12em] text-amber-100/65">
          纠错诊断
        </span>
        <span className="ml-auto rounded-full border border-amber-200/10 px-2 py-0.5 text-[9px] font-semibold text-amber-100/40">
          1 处可优化
        </span>
      </div>

      <div className="mt-3 rounded-xl bg-[rgba(var(--fg-rgb),0.07)] px-3 py-2.5">
        <p className="text-[9px] font-bold tracking-[0.12em] text-[rgba(var(--fg-rgb),0.25)]">你说了</p>
        <p className="mt-1 break-words text-[13px] leading-6 text-[rgba(var(--fg-rgb),0.51)] line-through decoration-white/20">
          {original}
        </p>
        <ArrowDown size={13} className="my-1.5 text-amber-200/35" />
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-bold tracking-[0.12em] text-amber-100/35">
              更自然
            </p>
            <p className="mt-1 break-words text-[14px] font-semibold leading-6 text-amber-50/90">
              {correction.natural_expression}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onSpeak(correction.natural_expression, 0.76, key, lang)
            }
            className={`round-play mt-1 shrink-0 border-amber-200/15 bg-amber-200/[0.08] text-amber-100/80 ${
              isSpeaking ? "round-play-active" : ""
            }`}
            aria-label="跟读纠错后的表达"
            title="跟读这句"
          >
            <Volume2 size={14} />
          </button>
        </div>
      </div>

      {correction.tip_zh && (
        <div className="mt-2.5 flex items-start gap-2 px-0.5">
          <Lightbulb size={13} className="mt-0.5 shrink-0 text-amber-200/45" />
          <p className="text-[10.5px] leading-5 text-amber-100/46">
            {correction.tip_zh}
          </p>
        </div>
      )}

      <div className="mt-2 flex items-center gap-1.5 text-[9px] text-[rgba(var(--fg-rgb),0.22)]">
        <span className="h-1 w-1 rounded-full bg-amber-200/35" />
        <span>{meta.label} · 点击小喇叭可慢速跟读</span>
      </div>
    </div>
  );
}
