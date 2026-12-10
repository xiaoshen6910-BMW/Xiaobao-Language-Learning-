import type { Lang, ReadingHighlight } from "@/lib/types";

export interface TextSegment {
  text: string;
  highlight?: ReadingHighlight;
}

function isAsciiWordCharacter(char: string | undefined): boolean {
  return Boolean(char && /[A-Za-z0-9'’_-]/.test(char));
}

export function segmentHighlights(
  text: string,
  highlights: ReadingHighlight[] | undefined,
  lang: Lang,
): TextSegment[] {
  if (!text) {
    return [];
  }
  if (!highlights?.length) {
    return [{ text }];
  }

  const candidates = Array.from(
    new Map(
      highlights
        .filter((item) => item.word.trim().length > 0)
        .map((item) => [item.word.toLocaleLowerCase(), item]),
    ).values(),
  ).sort((a, b) => b.word.length - a.word.length);

  const lowerText = text.toLocaleLowerCase();
  const segments: TextSegment[] = [];
  let buffer = "";
  let index = 0;

  const flushBuffer = () => {
    if (buffer) {
      segments.push({ text: buffer });
      buffer = "";
    }
  };

  while (index < text.length) {
    let match: ReadingHighlight | undefined;

    for (const candidate of candidates) {
      const needle = candidate.word.toLocaleLowerCase();
      if (!lowerText.startsWith(needle, index)) {
        continue;
      }

      if (lang === "en") {
        const before = text[index - 1];
        const after = text[index + candidate.word.length];
        const startsAtBoundary = index === 0 || !isAsciiWordCharacter(before);
        const endsAtBoundary =
          index + candidate.word.length === text.length ||
          !isAsciiWordCharacter(after);
        if (!startsAtBoundary || !endsAtBoundary) {
          continue;
        }
      }

      match = candidate;
      break;
    }

    if (match) {
      flushBuffer();
      segments.push({ text: text.slice(index, index + match.word.length), highlight: match });
      index += match.word.length;
    } else {
      buffer += text[index];
      index += 1;
    }
  }

  flushBuffer();
  return segments;
}
