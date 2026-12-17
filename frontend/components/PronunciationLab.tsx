"use client";

import { useState } from "react";
import { AudioLines, Gauge, Lightbulb, Sparkles, Volume2 } from "lucide-react";

import {
  PRONUNCIATION_GUIDES,
  type GuideCard,
  type GuideExample,
  type GuideLang,
  type GuideTab,
} from "@/data/pronunciationGuide";
import { LANGUAGE_META } from "@/lib/languages";
import type { Lang } from "@/lib/types";

interface PronunciationLabProps {
  lang: Lang;
  speakingKey: string | null;
  onSpeak: (text: string, rate: number, key: string, lang: Lang) => void;
}

function ExampleText({ example }: { example: GuideExample }) {
  if (!example.emphasis?.length) {
    return <>{example.text}</>;
  }
  const emphasis = new Set(example.emphasis.map((word) => word.toLowerCase()));
  return (
    <>
      {example.text.split(/(\s+)/).map((token, index) => {
        const bare = token.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, "");
        const strong = emphasis.has(bare.toLowerCase());
        return (
          <span
            key={`${token}-${index}`}
            className={strong ? "font-bold text-[var(--fg)]" : "text-[rgba(var(--fg-rgb),0.62)]"}
          >
            {token}
          </span>
        );
      })}
    </>
  );
}

function groupCards(cards: GuideCard[]) {
  const groups: Array<{ name: string; cards: GuideCard[] }> = [];
  const byName = new Map<string, { name: string; cards: GuideCard[] }>();
  for (const card of cards) {
    const name = card.group ?? "";
    let group = byName.get(name);
    if (!group) {
      group = { name, cards: [] };
      byName.set(name, group);
      groups.push(group);
    }
    group.cards.push(card);
  }
  return groups;
}

export function PronunciationLab({
  lang,
  speakingKey,
  onSpeak,
}: PronunciationLabProps) {
  const [tabIndex, setTabIndex] = useState(0);
  const [rate, setRate] = useState<1 | 0.75>(1);
  const guide = PRONUNCIATION_GUIDES[lang as GuideLang];
  const meta = LANGUAGE_META[lang];
  const tabs = Array.isArray(guide?.tabs) ? guide.tabs : [];
  const fallbackTab: GuideTab = {
    id: "empty",
    label: "发音内容",
    subtitle: "暂无发音内容。",
    cards: [],
  };
  const tab = tabs[tabIndex] ?? tabs[0] ?? fallbackTab;
  const groups = groupCards(Array.isArray(tab.cards) ? tab.cards : []);

  const speakExample = (prefix: string, text: string) => {
    onSpeak(text, rate, `lab:${lang}:${prefix}:${text}`, lang);
  };

  return (
    <div className="mx-auto w-full max-w-[1520px] px-3 pb-12 pt-4 sm:px-5 sm:pt-5 lg:px-6">
      <header className="pronunciation-hero relative overflow-hidden rounded-[24px] border border-[rgba(var(--fg-rgb),0.08)] p-4 sm:p-5">
        <span className="pronunciation-hero-orb" aria-hidden="true" />
        <div className="relative flex flex-wrap items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-[rgba(var(--accent-rgb),0.2)] bg-[rgba(var(--accent-rgb),0.08)] text-[var(--accent)]">
            <AudioLines size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="eyebrow">LEVEL 0 · PRONUNCIATION LAB</p>
            <h1 className="mt-1 text-[22px] font-bold tracking-tight text-[var(--fg)] sm:text-[27px]">
              {guide.title}
            </h1>
            <p className="mt-2 max-w-3xl text-[11px] leading-5 text-[rgba(var(--fg-rgb),0.46)] sm:text-[12px]">
              {guide.subtitle} 全部内容只用耳朵和嘴，不练拼写。
            </p>
          </div>
          <span
            className="rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-[0.14em]"
            style={{
              color: "var(--accent)",
              borderColor: "rgba(var(--accent-rgb), 0.22)",
              background: "rgba(var(--accent-rgb), 0.07)",
            }}
          >
            {meta.short}
          </span>
        </div>

        <div className="relative mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[rgba(var(--fg-rgb),0.08)] bg-[rgba(var(--fg-rgb),0.03)] px-3 py-1.5 text-[10px] font-semibold text-[rgba(var(--fg-rgb),0.46)]">
            <Sparkles size={11} className="mr-1 inline" />
            {lang === "ko"
              ? `21 元音 · 19 辅音 · 7 收音 · 6 音变 · 语气节奏 ${tabs[4]?.cards?.length ?? 0} 组`
              : `48 IPA · 拼读 ${tabs[1]?.cards?.length ?? 0} 组 · 重音 ${tabs[2]?.cards?.length ?? 0} 组 · 连读 ${tabs[3]?.cards?.length ?? 0} 组`}
          </span>
          <div className="guide-rate-switch ml-auto flex items-center gap-1 rounded-full p-1">
            {([1, 0.75] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRate(value)}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition-colors ${
                  rate === value
                    ? "bg-[rgba(var(--fg-rgb),0.09)] text-[var(--fg)]"
                    : "text-[rgba(var(--fg-rgb),0.38)] hover:text-[var(--fg)]"
                }`}
                aria-pressed={rate === value}
              >
                {value === 0.75 && <Gauge size={10} />}
                {value === 1 ? "1.0x 原速" : "0.75x 慢速"}
              </button>
            ))}
          </div>
        </div>

        <div className="guide-tabs relative mt-3 flex gap-1.5 overflow-x-auto pb-0.5">
          {tabs.map((item, index) => {
            const active = index === tabIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTabIndex(index)}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-[10.5px] font-semibold transition-all ${
                  active
                    ? "border-[rgba(var(--accent-rgb),0.24)] bg-[rgba(var(--accent-rgb),0.1)] text-[var(--accent)]"
                    : "border-[rgba(var(--fg-rgb),0.07)] bg-[rgba(var(--fg-rgb),0.025)] text-[rgba(var(--fg-rgb),0.4)] hover:text-[var(--fg)]"
                }`}
                aria-pressed={active}
              >
                {index + 1}. {item.label}
              </button>
            );
          })}
        </div>
      </header>

      <div className="mt-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-[16px] font-bold text-[var(--fg)]">{tab.label}</h2>
            <p className="mt-1 text-[10.5px] leading-5 text-[rgba(var(--fg-rgb),0.38)]">
              {tab.subtitle}
            </p>
          </div>
          <span className="shrink-0 text-[9px] text-[rgba(var(--fg-rgb),0.28)]">
            {(tab.cards?.length ?? 0)} 组 · 点击点读
          </span>
        </div>

        <div className="mt-4 space-y-7">
          {groups.map((group, groupIndex) => (
            <section key={`${group.name || "all"}-${groupIndex}`}>
              {group.name && (
                <div className="pronunciation-group-head">
                  <span className="pronunciation-group-bar" aria-hidden="true" />
                  <h3 className="pronunciation-group-title">{group.name}</h3>
                  <span className="pronunciation-group-count">
                    {group.cards.length} 组
                  </span>
                  <span className="pronunciation-group-line" aria-hidden="true" />
                </div>
              )}
              <div className="pronunciation-grid">
                {group.cards.map((card) => {
                  const symbolKey = `lab:${lang}:${card.id}:symbol`;
                  const symbolActive = speakingKey === symbolKey;
                  const notes = Array.from(
                    new Set(
                      card.examples
                        .map((example) => example.note)
                        .filter((note): note is string => Boolean(note)),
                    ),
                  );
                  const displayNotes =
                    notes.length > 0
                      ? notes
                      : ["跟读时先抓住上方核心规律，再逐词模仿重音与节奏。"];
                  return (
                    <article key={card.id} className="pronunciation-card">
                      <div className="pronunciation-card-head">
                        <button
                          type="button"
                          onClick={() =>
                            onSpeak(card.speakText, rate, symbolKey, lang)
                          }
                          className={`guide-symbol shrink-0 ${symbolActive ? "guide-symbol-active" : ""}`}
                          aria-label={`点读 ${card.symbol}`}
                        >
                          {card.symbol}
                        </button>
                        <div className="min-w-0 flex-1 pt-0.5">
                          <p className="pronunciation-card-kicker">核心规律</p>
                          <h3 className="mt-0.5 text-[13px] font-bold leading-5 text-[var(--fg)]">
                            {card.title}
                          </h3>
                          <p className="pronunciation-card-rule">
                            {card.description}
                          </p>
                        </div>
                      </div>

                      <div className="pronunciation-example-zone">
                        <div className="pronunciation-zone-label">
                          <span>点读词 / 短句</span>
                          <span className="pronunciation-rate-hint">
                            1.0x / 0.75x · 当前{" "}
                            {rate === 1 ? "1.0x 原速" : "0.75x 慢速"}
                          </span>
                        </div>
                        <div className="pronunciation-example-list">
                          {card.examples.map((example, exampleIndex) => {
                            const key = `lab:${lang}:${card.id}:${exampleIndex}`;
                            const active = speakingKey === key;
                            return (
                              <button
                                key={`${example.text}-${exampleIndex}`}
                                type="button"
                                onClick={() =>
                                  speakExample(
                                    card.id,
                                    example.speakText ?? example.text,
                                  )
                                }
                                className={`lab-example ${active ? "lab-example-active" : ""}`}
                                aria-label={`点读例词 ${example.text}`}
                              >
                                <Volume2 size={10} />
                                <ExampleText example={example} />
                                {example.meaning_zh && (
                                  <span className="text-[8.5px] opacity-45">
                                    {example.meaning_zh}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="pronunciation-note-zone">
                        <div className="pronunciation-zone-label">
                          <span className="inline-flex items-center gap-1">
                            <Lightbulb size={10} />
                            听感 / 使用要点
                          </span>
                        </div>
                        <div className="pronunciation-note-list">
                          {displayNotes.map((note, noteIndex) => (
                            <p key={`${card.id}-${noteIndex}-note`}>
                              · {note}
                            </p>
                          ))}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
