import type {
  GrammarExample,
  GrammarExercise,
  GrammarMistake,
} from "./types";

export const ex = (
  target: string,
  meaning_zh: string,
  note?: string,
): GrammarExample => ({ target, meaning_zh, note });

export const m = (
  wrong: string,
  right: string,
  why: string,
): GrammarMistake => ({ wrong, right, why });

export const q = (
  id: string,
  prompt: string,
  stem: string,
  options: string[],
  answer: number,
  explanation: string,
  reviewTerm: string,
  reviewMeaningZh: string,
): GrammarExercise => ({
  id,
  prompt,
  stem,
  options,
  answer,
  explanation,
  reviewTerm,
  reviewMeaningZh,
});
