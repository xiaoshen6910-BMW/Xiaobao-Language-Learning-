"use client";

import { Drama, MapPin, Target } from "lucide-react";

import { LANGUAGE_META } from "@/lib/languages";
import { SCENARIOS_BY_WEEK } from "@/lib/scenarios";
import type { Lang, Scenario } from "@/lib/types";

interface ScenarioPanelProps {
  lang: Lang;
  scenario: Scenario;
}

export function ScenarioPanel({ lang, scenario }: ScenarioPanelProps) {
  const meta = LANGUAGE_META[lang];
  const theme = meta.weekThemes[scenario.week - 1] ?? { native: "", zh: "" };
  const index = (SCENARIOS_BY_WEEK[scenario.week] ?? []).findIndex(
    (item) => item.id === scenario.id,
  );

  return (
    <section className="scenario-panel relative overflow-hidden rounded-[24px] border border-[rgba(var(--fg-rgb),0.08)] px-4 py-4 sm:px-5">
      <div className="scenario-panel-glow" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-center gap-2">
          <span className="week-pill">
            WEEK {String(scenario.week).padStart(2, "0")}
          </span>
          <span className="h-3 w-px bg-[rgba(var(--fg-rgb),0.12)]" />
          <span className="text-[10px] font-semibold tracking-[0.12em] text-[rgba(var(--fg-rgb),0.38)]">
            SCENE {String(index + 1).padStart(2, "0")} / 03
          </span>
          <span
            className="ml-auto rounded-full px-2 py-0.5 text-[9px] font-bold tracking-[0.12em]"
            style={{
              color: "var(--accent)",
              background: "rgba(var(--accent-rgb), 0.09)",
            }}
          >
            {meta.short}
          </span>
        </div>

        <div className="mt-3 flex items-start gap-3">
          <div
            className="mt-0.5 hidden size-10 shrink-0 items-center justify-center rounded-2xl border sm:flex"
            style={{
              color: "var(--accent)",
              borderColor: "rgba(var(--accent-rgb), 0.18)",
              background: "rgba(var(--accent-rgb), 0.07)",
            }}
          >
            <Target size={18} />
          </div>
          <div className="min-w-0 flex-1">
            <p
              className="text-[11px] font-semibold tracking-[0.05em]"
              style={{ color: "var(--accent)" }}
            >
              {theme.native} · {theme.zh}
            </p>
            <h1 className="mt-1 text-[21px] font-bold leading-tight tracking-tight text-[var(--fg)] sm:text-[24px]">
              {scenario.title}
            </h1>
            <p className="mt-2 max-w-2xl text-xs leading-6 text-[rgba(var(--fg-rgb),0.5)] sm:text-[13px]">
              {scenario.goal}
            </p>
          </div>
        </div>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          <span className="info-chip">
            <Drama size={12} />
            AI 扮演：{scenario.ai_role}
          </span>
          <span className="info-chip hidden sm:flex">
            <MapPin size={12} />
            {scenario.setting}
          </span>
        </div>
      </div>
    </section>
  );
}
