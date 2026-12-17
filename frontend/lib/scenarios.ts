import scenarioData from "@/data/scenarios.json";
import type { Scenario, ScenarioFile } from "@/lib/types";

const catalog = scenarioData as ScenarioFile;

export const TOTAL_WEEKS = catalog.total_weeks;
export const TOTAL_DAYS = catalog.total_days;
export const SCENARIOS: Scenario[] = catalog.scenarios;
export const SCENARIO_BY_ID: Record<string, Scenario> = Object.fromEntries(
  SCENARIOS.map((scenario) => [scenario.id, scenario]),
);
export const SCENARIOS_BY_WEEK: Record<number, Scenario[]> = Object.fromEntries(
  Array.from({ length: TOTAL_WEEKS }, (_, index) => {
    const week = index + 1;
    return [week, SCENARIOS.filter((scenario) => scenario.week === week)];
  }),
);

export const DEFAULT_SCENARIO_ID = "w01_s01";

const FALLBACK_SCENARIO: Scenario = {
  id: "fallback",
  week: 1,
  title: "自由对话练习",
  goal: "用目标语言完成一段日常交流。",
  ai_role: "友好的语伴",
  setting: "日常交流",
  warmup_phrases: { ko: [], en: [] },
};

export function getScenario(id: string | null | undefined): Scenario {
  return (
    (id ? SCENARIO_BY_ID[id] : undefined) ??
    SCENARIO_BY_ID[DEFAULT_SCENARIO_ID] ??
    FALLBACK_SCENARIO
  );
}

export function weekLabel(week: number): string {
  return `W${String(week).padStart(2, "0")}`;
}

export function nextUncompletedScenario(
  currentId: string,
  completedIds: Iterable<string>,
): Scenario | null {
  const completed = new Set(completedIds);
  const currentIndex = SCENARIOS.findIndex((item) => item.id === currentId);
  const start = currentIndex >= 0 ? currentIndex + 1 : 0;

  for (let offset = 0; offset < SCENARIOS.length; offset += 1) {
    const candidate = SCENARIOS[(start + offset) % SCENARIOS.length];
    if (!completed.has(candidate.id)) {
      return candidate;
    }
  }
  return null;
}
