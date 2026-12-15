import type {
  VocabCategoryId,
  VocabLevel,
  VocabSense,
} from "../vocabularyLibrary";

export interface MultiSenseRow {
  id: string;
  category: VocabCategoryId;
  level: VocabLevel;
  term: string;
  phonetic_hint: string;
  senses: VocabSense[];
}
