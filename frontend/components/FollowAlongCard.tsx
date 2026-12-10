"use client";

import {
  ChevronDown,
  Gauge,
  MessageCircleMore,
  Volume2,
  Waves,
} from "lucide-react";

import type { Lang } from "@/lib/types";

interface FollowAlongCardProps {
  hint: string;
  target: string;
  meaning: string;
  turnId: string;
  lang: Lang;
  open: boolean;
  speakingKey: string | null;
  onToggle: () => void;
  onSpeak: (text: string, rate: number, key: string, lang: Lang) => void;
}

export function FollowAlongCard({
  hint,
  target,
  meaning,
  turnId,
  lang,
  open,
  speakingKey,
  onToggle,
  onSpeak,
}: FollowAlongCardProps) {
  if (!hint && !target) {
    return null;
  }

  const normalKey = `follow:${turnId}:normal`;
  const slowKey = `follow:${turnId}:slow`;
  const normalActive = speakingKey === normalKey;
  const slowActive = speakingKey === slowKey;

  return (
    <div className="follow-card mx-auto w-full max-w-3xl px-3 pt-2 sm:px-5">
      <div className="follow-card-inner overflow-hidden rounded-2xl border border-[rgba(var(--fg-rgb),0.08)] bg-[rgba(var(--panel-rgb),0.82)] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl">
        <button
          type="button"
          onClick={onToggle}
          className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left"
          aria-expanded={open}
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[rgba(var(--accent-rgb),0.1)] text-[var(--accent)]">
            <Waves size={14} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[10px] font-bold tracking-[0.1em] text-[rgba(var(--fg-rgb),0.47)]">
              新手跟读提示
            </span>
            {!open && target && (
              <span className="mt-0.5 block truncate text-[11px] text-[rgba(var(--fg-rgb),0.35)]">
                {target}
              </span>
            )}
          </span>
          <span className="rounded-full border border-[rgba(var(--fg-rgb),0.06)] px-2 py-0.5 text-[8.5px] font-semibold text-[rgba(var(--fg-rgb),0.25)]">
            点读跟练
          </span>
          <ChevronDown
            size={15}
            className={`shrink-0 text-[rgba(var(--fg-rgb),0.3)] transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {open && (
          <div className="border-t border-[rgba(var(--fg-rgb),0.055)] px-3.5 pb-3 pt-2.5">
            {hint && (
              <div className="flex items-start gap-2">
                <MessageCircleMore
                  size={13}
                  className="mt-0.5 shrink-0 text-[var(--accent)] opacity-70"
                />
                <p className="text-[10.5px] leading-5 text-[rgba(var(--fg-rgb),0.5)]">{hint}</p>
              </div>
            )}

            {target && (
              <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-[rgba(var(--accent-rgb),0.13)] bg-[rgba(var(--accent-rgb),0.045)] px-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="break-words text-[14px] font-semibold leading-6 text-[var(--fg)]">
                    {target}
                  </p>
                  {meaning && (
                    <p className="mt-0.5 text-[10px] leading-4 text-[rgba(var(--fg-rgb),0.32)]">
                      {meaning}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onSpeak(target, 1, normalKey, lang)}
                  className={`round-play shrink-0 ${normalActive ? "round-play-active" : ""}`}
                  aria-label={`点读跟读句：${target}`}
                >
                  <Volume2 size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => onSpeak(target, 0.75, slowKey, lang)}
                  className={`round-play shrink-0 ${slowActive ? "round-play-active" : ""}`}
                  aria-label={`0.75 倍速点读：${target}`}
                >
                  <Gauge size={14} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
