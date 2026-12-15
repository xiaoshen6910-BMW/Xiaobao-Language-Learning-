import type { GrammarGuide, GrammarLang } from "./types";
import { KO_GRAMMAR } from "./ko";
import { EN_GRAMMAR } from "./en";

export { NATIVE_MINDSETS } from "./nativeMindset";
export {
  GRAMMAR_MODULE_CARD_EDGES,
  GRAMMAR_MODULE_EDGES,
  GRAMMAR_MODULE_META,
  MODULE_EDGE_ARROWS,
  MODULE_EDGE_DESCRIPTIONS,
  MODULE_EDGE_LABELS,
  type GrammarModuleEdge,
  type GrammarModuleMeta,
  type ModuleEdgeKind,
} from "./moduleGraph";

export type {
  GrammarChapter,
  GrammarExample,
  GrammarExercise,
  GrammarGuide,
  GrammarLang,
  GrammarMindset,
  GrammarMistake,
  GrammarPoint,
} from "./types";

export const GRAMMAR_GUIDES: Record<GrammarLang, GrammarGuide> = {
  ko: KO_GRAMMAR,
  en: EN_GRAMMAR,
};
