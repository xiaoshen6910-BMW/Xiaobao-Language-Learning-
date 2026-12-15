export type GrammarLang = "ko" | "en";

export interface GrammarExample {
  target: string;
  meaning_zh: string;
  note?: string;
}

export interface GrammarMistake {
  wrong: string;
  right: string;
  why: string;
}

export interface GrammarExercise {
  id: string;
  prompt: string;
  stem: string;
  options: string[];
  /** Zero-based index into options. */
  answer: number;
  explanation: string;
  reviewTerm: string;
  reviewMeaningZh: string;
  /** True for questions generated on demand by the AI practice endpoint. */
  generated?: boolean;
}

export interface GrammarPoint {
  id: string;
  title: string;
  explanation: string;
  formula: string;
  speakingTip: string;
  mistakes: GrammarMistake[];
  examples: GrammarExample[];
  exercises: GrammarExercise[];
  /** Optional grouping label for browsing points by function. */
  group?: string;
}

export interface GrammarMindset {
  chineseIntuition: string;
  nativeMindset: string;
  mentalImage: string;
}

export interface GrammarChapter {
  id: string;
  native: string;
  title: string;
  summary: string;
  points: GrammarPoint[];
}

export interface GrammarGuide {
  lang: GrammarLang;
  title: string;
  subtitle: string;
  chapters: GrammarChapter[];
}
