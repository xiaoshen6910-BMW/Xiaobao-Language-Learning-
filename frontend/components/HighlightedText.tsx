"use client";

import { segmentHighlights } from "@/lib/highlight";
import type { Lang, ReadingHighlight } from "@/lib/types";

interface HighlightedTextProps {
  text: string;
  highlights: ReadingHighlight[];
  lang: Lang;
  activeWord: string | null;
  onSelect: (highlight: ReadingHighlight) => void;
}

export function HighlightedText({
  text,
  highlights,
  lang,
  activeWord,
  onSelect,
}: HighlightedTextProps) {
  const segments = segmentHighlights(text, highlights, lang);

  return (
    <>
      {segments.map((segment, index) => {
        if (!segment.highlight) {
          return <span key={`text-${index}`}>{segment.text}</span>;
        }
        const highlight = segment.highlight;
        const active = activeWord === highlight.word;
        return (
          <button
            key={`word-${index}`}
            type="button"
            className={`reading-word ${active ? "reading-word-active" : ""}`}
            onClick={() => onSelect(highlight)}
            aria-pressed={active}
            aria-label={`朗读 ${highlight.word}，查看发音提示`}
          >
            {segment.text}
          </button>
        );
      })}
    </>
  );
}
