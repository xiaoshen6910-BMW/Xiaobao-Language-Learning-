"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, ChevronDown, CircleDot, Route } from "lucide-react";

import { LANGUAGE_META } from "@/lib/languages";
import {
  SCENARIOS_BY_WEEK,
  TOTAL_DAYS,
  TOTAL_WEEKS,
  getScenario,
} from "@/lib/scenarios";
import type { Lang } from "@/lib/types";

interface ScenarioMapProps {
  lang: Lang;
  selectedId: string;
  completedIds: string[];
  onSelect: (id: string) => void;
  disabled?: boolean;
}

export function ScenarioMap({
  lang,
  selectedId,
  completedIds,
  onSelect,
  disabled,
}: ScenarioMapProps) {
  const meta = LANGUAGE_META[lang];
  const selectedScenario = getScenario(selectedId);
  const completedSet = useMemo(
    () =>
      new Set(
        Array.isArray(completedIds)
          ? completedIds.filter((id): id is string => typeof id === "string")
          : [],
      ),
    [completedIds],
  );
  const [expandedWeek, setExpandedWeek] = useState(selectedScenario.week);
  const weeks = useMemo(
    () => Array.from({ length: TOTAL_WEEKS }, (_, index) => index + 1),
    [],
  );

  useEffect(() => {
    setExpandedWeek(selectedScenario.week);
  }, [selectedScenario.week, selectedId]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 px-5 pb-4 pt-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="eyebrow">90-DAY MAP</p>
            <h2 className="mt-1 text-[17px] font-bold tracking-tight text-[var(--fg)]">
              生存场景地图
            </h2>
          </div>
          <span
            className="rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-[0.14em]"
            style={{
              color: "var(--accent)",
              borderColor: "rgba(var(--accent-rgb), 0.24)",
              background: "rgba(var(--accent-rgb), 0.08)",
            }}
          >
            {meta.short}
          </span>
        </div>
        <p className="mt-2 text-xs leading-5 text-[rgba(var(--fg-rgb),0.4)]">
          12 周 · 36 个真实任务 · {TOTAL_DAYS} 天开口计划
        </p>
      </div>

      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-3 pb-4">
        {weeks.map((week) => {
          const theme = meta.weekThemes[week - 1] ?? {
            native: `Week ${week}`,
            zh: "",
          };
          const open = expandedWeek === week;
          const scenarios = SCENARIOS_BY_WEEK[week] ?? [];
          const containsSelected = scenarios.some((item) => item.id === selectedId);

          return (
            <div
              key={week}
              className={`week-block overflow-hidden rounded-2xl border transition-colors ${
                open
                  ? "border-[rgba(var(--fg-rgb),0.1)] bg-[rgba(var(--fg-rgb),0.035)]"
                  : "border-transparent bg-transparent"
              }`}
            >
              <button
                type="button"
                onClick={() => setExpandedWeek(open ? -1 : week)}
                className="group flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors hover:bg-[rgba(var(--fg-rgb),0.035)]"
                aria-expanded={open}
              >
                <span
                  className={`week-number flex size-9 shrink-0 items-center justify-center rounded-xl border text-[11px] font-black tracking-wide ${
                    containsSelected ? "week-number-active" : ""
                  }`}
                >
                  {String(week).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold text-[rgba(var(--fg-rgb),0.86)]">
                    {theme.native}
                  </span>
                  <span className="block truncate text-[10px] text-[rgba(var(--fg-rgb),0.38)]">
                    {theme.zh}
                  </span>
                </span>
                <ChevronDown
                  size={15}
                  className={`shrink-0 text-[rgba(var(--fg-rgb),0.3)] transition-transform duration-300 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>

              {open && (
                <div className="space-y-1 px-2 pb-2">
                  {scenarios.map((scenario, index) => {
                    const selected = scenario.id === selectedId;
                    const completed = completedSet.has(scenario.id);
                    return (
                      <button
                        key={scenario.id}
                        type="button"
                        disabled={disabled}
                        onClick={() => onSelect(scenario.id)}
                        className={`scenario-row group relative flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition-all disabled:cursor-not-allowed disabled:opacity-50 ${
                          selected
                            ? "scenario-row-active"
                            : "hover:bg-[rgba(var(--fg-rgb),0.04)]"
                        }`}
                      >
                        <span className="mt-[2px] flex size-5 shrink-0 items-center justify-center">
                          {selected ? (
                            <CircleDot
                              size={14}
                              style={{ color: "var(--accent)" }}
                            />
                          ) : (
                            <span className="text-[10px] font-bold text-[rgba(var(--fg-rgb),0.24)]">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block text-[12.5px] font-semibold leading-5 ${
                              selected ? "text-[var(--fg)]" : "text-[rgba(var(--fg-rgb),0.72)]"
                            }`}
                          >
                            {scenario.title}
                          </span>
                          <span className="mt-0.5 line-clamp-2 block text-[10.5px] leading-4 text-[rgba(var(--fg-rgb),0.34)]">
                            {scenario.goal}
                          </span>
                        </span>
                        {completed && (
                          <span
                            className="scenario-complete-badge mt-0.5"
                            aria-label="已通关"
                            title="已通关"
                          >
                            <Check size={10} strokeWidth={3} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="shrink-0 border-t border-[rgba(var(--fg-rgb),0.06)] px-5 py-4">
        <div className="flex items-center gap-2 text-[10px] leading-4 text-[rgba(var(--fg-rgb),0.32)]">
          <Route size={13} style={{ color: "var(--accent)" }} />
          <span>当前显示 {meta.native} 场景线 · 每周 3 个任务</span>
        </div>
      </div>
    </div>
  );
}
