export interface SpokenExerciseInput {
  stem: string;
  options: string[];
  answer: number;
  reviewTerm: string;
}

export function cleanSpeechText(text: string): string {
  return text
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/_{2,}/g, " ")
    .replace(/[—–]+/g, " ")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.!?;:])/g, "$1")
    .trim();
}

export function buildSpokenAnswer(exercise: SpokenExerciseInput): string {
  const correctOption = (exercise.options[exercise.answer] ?? "").trim();
  const normalizedStem = exercise.stem
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const blankPattern = /_{2,}/g;
  const blankCount = (normalizedStem.match(blankPattern) ?? []).length;
  const reviewText = cleanSpeechText(exercise.reviewTerm);

  if (normalizedStem && blankCount > 0 && correctOption) {
    const answerParts = correctOption
      .split(/\s*\/\s*/)
      .map((part) => part.trim())
      .filter(Boolean);
    let filled = "";
    if (blankCount === 1) {
      filled = normalizedStem.replace(blankPattern, correctOption);
    } else if (answerParts.length === blankCount) {
      let partIndex = 0;
      filled = normalizedStem.replace(
        blankPattern,
        () => answerParts[partIndex++] ?? "",
      );
    }
    if (filled) {
      const cleanedFilled = cleanSpeechText(filled);
      if (cleanedFilled) {
        return cleanedFilled;
      }
    }
  }

  return reviewText || cleanSpeechText(correctOption);
}
