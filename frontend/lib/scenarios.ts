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

export function getScenario(id: string): Scenario {
  return SCENARIO_BY_ID[id] ?? SCENARIO_BY_ID[DEFAULT_SCENARIO_ID];
}

export function weekLabel(week: number): string {
  return `W${String(week).padStart(2, "0")}`;
}
