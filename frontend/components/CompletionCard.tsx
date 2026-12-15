"use client";

import {
  ArrowRight,
  BookPlus,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Trophy,
  Wrench,
} from "lucide-react";

interface CompletionCardProps {
  scenarioTitle: string;
  summary: string;
  vocabCount: number;
  correctionCount: number;
  hasNext: boolean;
  onNext: () => void;
  onReplay: () => void;
}

export function CompletionCard({
  scenarioTitle,
  summary,
  vocabCount,
  correctionCount,
  hasNext,
  onNext,
  onReplay,
}: CompletionCardProps) {
  return (
    <section
      className="completion-card message-rise relative overflow-hidden rounded-[24px] p-4 sm:p-5"
      aria-live="polite"
    >
      <span className="completion-orb" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-center gap-2">
          <span className="completion-kicker">
            <Trophy size={12} />
            SCENE CLEARED
          </span>
          <span className="completion-meta ml-auto flex items-center gap-1 text-[9px] font-semibold tracking-[0.08em]">
            <CheckCircle2 size={12} />
            已记入通关地图
          </span>
        </div>

        <div className="mt-4 flex items-start gap-3">
          <div className="completion-medal flex size-12 shrink-0 items-center justify-center rounded-2xl">
            <CheckCircle2 size={23} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.12em] text-[rgba(var(--fg-rgb),0.4)]">
              场景通关
            </p>
            <h3 className="mt-1 text-[21px] font-bold tracking-tight text-[var(--fg)] sm:text-[24px]">
              {scenarioTitle}
            </h3>
            <p className="mt-2 text-[12px] leading-6 text-[rgba(var(--fg-rgb),0.58)]">
              {summary}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="completion-stat">
            <BookPlus size={14} />
            <span className="text-[18px] font-bold text-[var(--fg)]">
              {vocabCount}
            </span>
            <span className="text-[9.5px] text-[rgba(var(--fg-rgb),0.4)]">
              新增生词
            </span>
          </div>
          <div className="completion-stat">
            <Wrench size={14} />
            <span className="text-[18px] font-bold text-[var(--fg)]">
              {correctionCount}
            </span>
            <span className="text-[9.5px] text-[rgba(var(--fg-rgb),0.4)]">
              纠错记录
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            className="completion-next flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[12px] font-bold disabled:cursor-not-allowed disabled:opacity-45"
          >
            {hasNext ? "进入下一场景" : "全部场景已通关"}
            <ArrowRight size={15} />
          </button>
          <button
            type="button"
            onClick={onReplay}
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[rgba(var(--fg-rgb),0.12)] bg-[rgba(var(--fg-rgb),0.04)] px-4 py-2.5 text-[11.5px] font-semibold text-[rgba(var(--fg-rgb),0.66)] transition-colors hover:bg-[rgba(var(--fg-rgb),0.08)] hover:text-[var(--fg)]"
          >
            <RotateCcw size={14} />
            重新练习本场景
          </button>
        </div>

        <p className="mt-3 flex items-center gap-1.5 text-[9px] text-[rgba(var(--fg-rgb),0.28)]">
          <Sparkles size={10} />
          下一关会从战前 3 句热身重新开始，不需要从头背规则。
        </p>
      </div>
    </section>
  );
}
