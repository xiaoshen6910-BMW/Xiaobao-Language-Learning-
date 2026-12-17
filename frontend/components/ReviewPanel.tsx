"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookOpenCheck,
  Check,
  Eye,
  EyeOff,
  Inbox,
  LoaderCircle,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";

import { LANGUAGE_META } from "@/lib/languages";
import { isRecord } from "@/lib/sanitize";
import type { DueVocabItem, Lang, ReviewAction } from "@/lib/types";

interface ReviewPanelProps {
  lang: Lang;
  items: DueVocabItem[];
  loading: boolean;
  error: string | null;
  speakingKey: string | null;
  reviewingId: number | null;
  onRefresh: () => void;
  onSpeak: (text: string, key: string) => void;
  onReview: (item: DueVocabItem, action: ReviewAction) => void;
}

function SkeletonCard() {
  return (
    <div className="review-card animate-pulse">
      <div className="h-4 w-1/2 rounded bg-[rgba(var(--fg-rgb),0.07)]" />
      <div className="mt-3 h-3 w-3/4 rounded bg-[rgba(var(--fg-rgb),0.05)]" />
      <div className="mt-2 h-3 w-2/3 rounded bg-[rgba(var(--fg-rgb),0.04)]" />
    </div>
  );
}

export function ReviewPanel({
  lang,
  items,
  loading,
  error,
  speakingKey,
  reviewingId,
  onRefresh,
  onSpeak,
  onReview,
}: ReviewPanelProps) {
  const meta = LANGUAGE_META[lang];
  const [revealedIds, setRevealedIds] = useState<Set<number>>(new Set());
  const safeItems = useMemo(
    () =>
      Array.isArray(items)
        ? items.filter(
            (item) =>
              isRecord(item) &&
              typeof item.id === "number" &&
              typeof item.term === "string",
          )
        : [],
    [items],
  );

  useEffect(() => {
    const available = new Set(safeItems.map((item) => item.id));
    setRevealedIds((current) => {
      const next = new Set(
        Array.from(current).filter((id) => available.has(id)),
      );
      return next.size === current.size ? current : next;
    });
  }, [safeItems]);

  const toggleReveal = (itemId: number) => {
    setRevealedIds((current) => {
      const next = new Set(current);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }
      return next;
    });
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-start justify-between gap-3 px-5 pb-4 pt-5">
        <div>
          <p className="eyebrow">MEMORY QUEUE</p>
          <div className="mt-1 flex items-center gap-2">
            <h2 className="text-[17px] font-bold tracking-tight text-[var(--fg)]">今日复习</h2>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-bold"
              style={{
                color: "var(--accent)",
                background: "rgba(var(--accent-rgb), 0.1)",
              }}
            >
              {safeItems.length}
            </span>
          </div>
          <p className="mt-2 text-xs leading-5 text-[rgba(var(--fg-rgb),0.4)]">
            {meta.native} · FSRS 到期词汇
          </p>
        </div>
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="icon-button"
          aria-label="刷新今日复习"
          title="刷新"
        >
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-5">
        {loading && (
          <div className="space-y-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {!loading && error && (
          <div className="review-error rounded-2xl border border-rose-400/15 bg-rose-400/[0.05] p-4">
            <p className="text-xs leading-5 text-rose-100/75">{error}</p>
            <button
              type="button"
              onClick={onRefresh}
              className="mt-3 rounded-full border border-[rgba(var(--fg-rgb),0.1)] px-3 py-1.5 text-[11px] font-semibold text-[rgba(var(--fg-rgb),0.75)] transition-colors hover:bg-[rgba(var(--fg-rgb),0.06)]"
            >
              重新加载
            </button>
          </div>
        )}

        {!loading && !error && safeItems.length === 0 && (
          <div className="empty-review flex flex-col items-center px-4 py-12 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl border border-[rgba(var(--fg-rgb),0.08)] bg-[rgba(var(--fg-rgb),0.035)] text-[rgba(var(--fg-rgb),0.35)]">
              <Inbox size={22} />
            </div>
            <p className="mt-4 text-sm font-semibold text-[rgba(var(--fg-rgb),0.74)]">今日队列已清空</p>
            <p className="mt-2 max-w-[210px] text-[11px] leading-5 text-[rgba(var(--fg-rgb),0.35)]">
              对话里卡壳或说错的词会自动进入记忆库，明天回到这里复习。
            </p>
            <div className="mt-5 flex items-center gap-1.5 text-[10px] text-[rgba(var(--fg-rgb),0.25)]">
              <Sparkles size={12} />
              听、说、读，不背拼写
            </div>
          </div>
        )}

        {!loading && !error && safeItems.length > 0 && (
          <div className="space-y-3">
            {safeItems.map((item) => {
              const key = `due:${item.id}`;
              const isSpeaking = speakingKey === key;
              const isRevealed = revealedIds.has(item.id);
              return (
                <article key={item.id} className="review-card">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="break-words text-[15px] font-bold leading-6 text-[rgba(var(--fg-rgb),0.92)]">
                        {item.term}
                      </h3>
                      {item.phonetic_hint && (
                        <p
                          className="mt-1 break-words text-[10.5px] leading-4"
                          style={{ color: "rgba(var(--accent-rgb), 0.8)" }}
                        >
                          {item.phonetic_hint}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSpeak(item.term, key)}
                      className={`round-play shrink-0 ${
                        isSpeaking ? "round-play-active" : ""
                      }`}
                      aria-label={`朗读 ${item.term}`}
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                  {isRevealed ? (
                    <div className="review-revealed">
                      <p className="text-xs leading-5 text-[rgba(var(--fg-rgb),0.55)]">
                        {item.meaning_zh}
                      </p>
                      {item.example_sentence && (
                        <p className="mt-2 border-l border-[rgba(var(--fg-rgb),0.1)] pl-3 text-[11px] leading-5 text-[rgba(var(--fg-rgb),0.32)]">
                          {item.example_sentence}
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleReveal(item.id)}
                        className="review-reveal"
                        aria-pressed={true}
                      >
                        <EyeOff size={11} />
                        重新遮住，再回忆一次
                      </button>
                    </div>
                  ) : (
                    <div className="review-recall">
                      <div className="review-recall-mark" aria-hidden="true">
                        ?
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold leading-5 text-[rgba(var(--fg-rgb),0.5)]">
                          先在心里回忆它的意思和例句
                        </p>
                        <p className="mt-0.5 text-[9px] leading-4 text-[rgba(var(--fg-rgb),0.3)]">
                          看完单词先别急着点开，主动回忆一次再核对。
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleReveal(item.id)}
                        className="review-reveal review-reveal-primary"
                        aria-pressed={false}
                      >
                        <Eye size={11} />
                        揭晓释义
                      </button>
                    </div>
                  )}

                  <div className="mt-3 grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => onReview(item, "again")}
                      disabled={reviewingId !== null}
                      className="review-action"
                    >
                      {reviewingId === item.id ? (
                        <LoaderCircle size={12} className="animate-spin" />
                      ) : (
                        <RotateCcw size={12} />
                      )}
                      再练一次
                    </button>
                    <button
                      type="button"
                      onClick={() => onReview(item, "remember")}
                      disabled={reviewingId !== null}
                      className="review-action review-action-primary"
                    >
                      {reviewingId === item.id ? (
                        <LoaderCircle size={12} className="animate-spin" />
                      ) : (
                        <Check size={12} />
                      )}
                      已记住
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <div className="shrink-0 border-t border-[rgba(var(--fg-rgb),0.06)] px-5 py-4">
        <div className="flex items-center gap-2 text-[10px] leading-4 text-[rgba(var(--fg-rgb),0.3)]">
          <BookOpenCheck size={13} style={{ color: "var(--accent)" }} />
          按遗忘曲线自动安排下一次出现
        </div>
      </div>
    </div>
  );
}
