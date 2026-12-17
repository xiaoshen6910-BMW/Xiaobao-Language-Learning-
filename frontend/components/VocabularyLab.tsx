"use client";

import {
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
  type ComponentType,
} from "react";
import {
  BadgeCheck,
  BedDouble,
  BookMarked,
  BookOpenText,
  Bus,
  Check,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Hash,
  Layers3,
  LibraryBig,
  Lightbulb,
  LoaderCircle,
  MessageCircleHeart,
  Plus,
  Search,
  ShieldAlert,
  ShoppingBag,
  Smile,
  Sparkles,
  Target,
  UsersRound,
  Utensils,
  Volume2,
  X,
  Zap,
} from "lucide-react";

import { Drawer } from "@/components/Drawer";
import {
  VOCAB_CATEGORIES,
  VOCAB_LEVELS,
  VOCABULARY,
  type VocabCategoryId,
  type VocabEntry,
  type VocabLevel,
  type VocabSense,
} from "@/data/vocabularyLibrary";
import { getRootById, VOCAB_ROOTS } from "@/data/vocabulary/roots";
import type { Lang } from "@/lib/types";

interface VocabularyLabProps {
  lang: Lang;
  speakingKey: string | null;
  addedTerms: Set<string>;
  masteredTerms: Set<string>;
  addingTerm: string | null;
  masteringTerm: string | null;
  onSpeak: (text: string, rate: number, key: string, lang: Lang) => void;
  onAddToReview: (input: {
    term: string;
    meaningZh: string;
    phoneticHint: string;
    exampleSentence: string;
  }) => void;
  onMarkMastered: (input: {
    term: string;
    meaningZh: string;
    phoneticHint: string;
    exampleSentence: string;
  }) => void;
}

type LevelFilter = VocabLevel | "all";
type CategoryFilter = VocabCategoryId | "all";
type EntryStatus = "unlearned" | "learning" | "mastered";

const CATEGORY_ICONS: Record<
  VocabCategoryId,
  ComponentType<{ size?: number; className?: string }>
> = {
  greetings: MessageCircleHeart,
  numbers: Hash,
  verbs: Zap,
  adjectives: Smile,
  dining: Utensils,
  transport: Bus,
  shopping: ShoppingBag,
  hotel: BedDouble,
  emergency: ShieldAlert,
  social: UsersRound,
};

const PAGE_SIZE = 12;

function normalize(term: string) {
  return term.trim().toLocaleLowerCase();
}

function senseReviewTerm(
  entry: VocabEntry,
  sense: VocabSense,
  senseIndex: number,
) {
  if (!entry.senses || entry.senses.length <= 1) {
    return entry.term;
  }
  const samePosCount = entry.senses.filter(
    (item) => item.pos === sense.pos,
  ).length;
  return samePosCount > 1
    ? `${entry.term} · ${sense.pos} ${senseIndex + 1}`
    : `${entry.term} · ${sense.pos}`;
}

function senseStatus(
  key: string,
  addedTerms: Set<string>,
  masteredTerms: Set<string>,
): EntryStatus {
  const normalized = normalize(key);
  if (masteredTerms.has(normalized)) {
    return "mastered";
  }
  if (addedTerms.has(normalized)) {
    return "learning";
  }
  return "unlearned";
}

function statusOf(
  entry: VocabEntry,
  addedTerms: Set<string>,
  masteredTerms: Set<string>,
): EntryStatus {
  if (entry.senses?.length) {
    const statuses = entry.senses.map((sense, index) =>
      senseStatus(senseReviewTerm(entry, sense, index), addedTerms, masteredTerms),
    );
    if (statuses.every((status) => status === "mastered")) {
      return "mastered";
    }
    if (statuses.some((status) => status !== "unlearned")) {
      return "learning";
    }
    return "unlearned";
  }
  return senseStatus(entry.term, addedTerms, masteredTerms);
}

function VocabActions({
  status,
  adding,
  mastering,
  onAdd,
  onMaster,
}: {
  status: EntryStatus;
  adding: boolean;
  mastering: boolean;
  onAdd: () => void;
  onMaster: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-1.5">
      <button
        type="button"
        disabled={status !== "unlearned" || adding || mastering}
        onClick={onAdd}
        className={`term-add ${status !== "unlearned" ? "term-add-done" : ""}`}
        aria-label={status === "unlearned" ? "加入今日复习" : "已在词库"}
      >
        {adding ? (
          <LoaderCircle size={11} className="animate-spin" />
        ) : status !== "unlearned" ? (
          <Check size={11} />
        ) : (
          <Plus size={11} />
        )}
        {status === "unlearned" ? "加入今日复习" : "已在词库"}
      </button>
      <button
        type="button"
        disabled={status === "mastered" || mastering || adding}
        onClick={onMaster}
        className={`term-add vocab-master-button ${
          status === "mastered" ? "term-add-done" : ""
        }`}
        aria-label={status === "mastered" ? "已掌握" : "标记已掌握"}
      >
        {mastering ? (
          <LoaderCircle size={11} className="animate-spin" />
        ) : (
          <BadgeCheck size={11} />
        )}
        {status === "mastered" ? "已掌握" : "标记已掌握"}
      </button>
    </div>
  );
}

function ExampleSpeak({
  entry,
  example,
  speakingKey,
  onSpeak,
  keyPrefix,
}: {
  entry: VocabEntry;
  example: string;
  speakingKey: string | null;
  onSpeak: VocabularyLabProps["onSpeak"];
  keyPrefix: string;
}) {
  const normalKey = `${keyPrefix}:1x`;
  const slowKey = `${keyPrefix}:0.75x`;
  return (
    <div className="mt-0.5 flex shrink-0 flex-col gap-1">
      <button
        type="button"
        onClick={() => onSpeak(example, 0.9, normalKey, entry.lang)}
        className={`vocab-speed-button ${
          speakingKey === normalKey ? "round-play-active" : ""
        }`}
        aria-label={`1.0 倍速点读例句 ${example}`}
      >
        <Volume2 size={11} />
        1.0x
      </button>
      <button
        type="button"
        onClick={() => onSpeak(example, 0.75, slowKey, entry.lang)}
        className={`vocab-speed-button ${
          speakingKey === slowKey ? "round-play-active" : ""
        }`}
        aria-label={`0.75 倍速点读例句 ${example}`}
      >
        <Volume2 size={11} />
        0.75x
      </button>
    </div>
  );
}

function WordCard({
  entry,
  status,
  rootName,
  speakingKey,
  addedTerms,
  masteredTerms,
  addingTerm,
  masteringTerm,
  onSpeak,
  onAddToReview,
  onMarkMastered,
  onOpenDetail,
  onOpenRoot,
}: {
  entry: VocabEntry;
  status: EntryStatus;
  rootName?: string;
  speakingKey: string | null;
  addedTerms: Set<string>;
  masteredTerms: Set<string>;
  addingTerm: string | null;
  masteringTerm: string | null;
  onSpeak: VocabularyLabProps["onSpeak"];
  onAddToReview: VocabularyLabProps["onAddToReview"];
  onMarkMastered: VocabularyLabProps["onMarkMastered"];
  onOpenDetail: () => void;
  onOpenRoot: () => void;
}) {
  const wordKey = `vocab:${entry.id}:word`;
  const level = VOCAB_LEVELS[entry.lang].find((item) => item.id === entry.level);
  const multiSense = Boolean(entry.senses?.length);

  return (
    <article className={`vocab-card vocab-card-${status}`}>
      <div className="flex items-start gap-2.5">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex flex-wrap items-center gap-1">
            <span className="vocab-level-badge">{level?.short ?? entry.level}</span>
            <span className="vocab-pos-badge">
              {multiSense ? `多义项 · ${entry.senses?.length}` : entry.pos}
            </span>
            {status === "mastered" && (
              <span className="vocab-status-badge vocab-status-mastered">
                <BadgeCheck size={9} />
                已掌握
              </span>
            )}
            {status === "learning" && (
              <span className="vocab-status-badge vocab-status-learning">
                <BookMarked size={9} />
                学习中
              </span>
            )}
            {rootName && (
              <button
                type="button"
                onClick={onOpenRoot}
                className="vocab-root-chip"
                aria-label={`查看词根 ${rootName}`}
              >
                词根 · {rootName}
              </button>
            )}
          </div>
          <h3 className="break-words text-[17px] font-bold leading-6 text-[var(--fg)]">
            {entry.term}
          </h3>
          <p className="mt-0.5 break-words text-[9.5px] leading-4 text-[var(--accent)]">
            {entry.phonetic_hint}
          </p>
          <p className="mt-1.5 text-[11.5px] leading-5 text-[rgba(var(--fg-rgb),0.58)]">
            {entry.meaning_zh}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <button
            type="button"
            onClick={() => onSpeak(entry.term, 0.9, wordKey, entry.lang)}
            className={`round-play ${
              speakingKey === wordKey ? "round-play-active" : ""
            }`}
            aria-label={`点读单词 ${entry.term}`}
          >
            <Volume2 size={14} />
          </button>
          <button
            type="button"
            onClick={onOpenDetail}
            className="vocab-detail-button"
            aria-label={`查看 ${entry.term} 的详细解释`}
          >
            <BookOpenText size={11} />
            详情
          </button>
        </div>
      </div>

      {multiSense ? (
        <div className="vocab-sense-list mt-2.5 space-y-2">
          {entry.senses?.map((sense, senseIndex) => {
            const review = senseReviewTerm(entry, sense, senseIndex);
            const key = normalize(review);
            const senseState = senseStatus(key, addedTerms, masteredTerms);
            return (
              <div key={`${entry.id}-sense-${senseIndex}`} className="vocab-sense-card">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="vocab-pos-badge">{sense.pos}</span>
                  <h4 className="text-[12px] font-bold text-[var(--fg)]">
                    {sense.meaning_zh}
                  </h4>
                  {senseState === "mastered" && (
                    <span className="vocab-status-badge vocab-status-mastered">
                      已掌握
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[10px] leading-4 text-[rgba(var(--fg-rgb),0.5)]">
                  {sense.explanation_zh}
                </p>
                <div className="vocab-memory-hook mt-2">
                  <Lightbulb
                    size={11}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                  />
                  <p className="break-words text-[9.5px] leading-4 text-[rgba(var(--fg-rgb),0.5)]">
                    {sense.memory_hook}
                  </p>
                </div>
                <div className="mt-2 rounded-xl border border-[rgba(var(--fg-rgb),0.06)] bg-[rgba(var(--fg-rgb),0.025)] px-2.5 py-2">
                  <div className="flex items-start gap-2">
                    <ExampleSpeak
                      entry={entry}
                      example={sense.example}
                      speakingKey={speakingKey}
                      onSpeak={onSpeak}
                      keyPrefix={`vocab:${entry.id}:sense-${senseIndex}`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="break-words text-[11px] leading-5 text-[rgba(var(--fg-rgb),0.68)]">
                        {sense.example}
                      </p>
                      <p className="mt-0.5 text-[9.5px] leading-4 text-[rgba(var(--fg-rgb),0.33)]">
                        {sense.example_zh}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-2 flex justify-end">
                  <VocabActions
                    status={senseState}
                    adding={addingTerm === key}
                    mastering={masteringTerm === key}
                    onAdd={() =>
                      onAddToReview({
                        term: review,
                        meaningZh: `${sense.pos} ${sense.meaning_zh}`,
                        phoneticHint: entry.phonetic_hint,
                        exampleSentence: sense.example,
                      })
                    }
                    onMaster={() =>
                      onMarkMastered({
                        term: review,
                        meaningZh: `${sense.pos} ${sense.meaning_zh}`,
                        phoneticHint: entry.phonetic_hint,
                        exampleSentence: sense.example,
                      })
                    }
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <>
          <div className="vocab-memory-hook mt-2.5">
            <Lightbulb
              size={11}
              className="mt-0.5 shrink-0 text-[var(--accent)]"
            />
            <div className="min-w-0">
              <p className="text-[8px] font-bold tracking-[0.1em] text-[rgba(var(--fg-rgb),0.32)]">
                记忆抓手
              </p>
              <p className="mt-0.5 break-words text-[9.5px] leading-4 text-[rgba(var(--fg-rgb),0.5)]">
                {entry.memory_hook}
              </p>
            </div>
          </div>

          <div className="mt-2.5 rounded-xl border border-[rgba(var(--fg-rgb),0.06)] bg-[rgba(var(--fg-rgb),0.025)] px-2.5 py-2">
            <div className="flex items-start gap-2">
              <ExampleSpeak
                entry={entry}
                example={entry.example}
                speakingKey={speakingKey}
                onSpeak={onSpeak}
                keyPrefix={`vocab:${entry.id}:example`}
              />
              <div className="min-w-0 flex-1">
                <p className="break-words text-[11.5px] leading-5 text-[rgba(var(--fg-rgb),0.68)]">
                  {entry.example}
                </p>
                <p className="mt-0.5 text-[9.5px] leading-4 text-[rgba(var(--fg-rgb),0.33)]">
                  {entry.example_zh}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex justify-end">
            <VocabActions
              status={status}
              adding={addingTerm === normalize(entry.term)}
              mastering={masteringTerm === normalize(entry.term)}
              onAdd={() =>
                onAddToReview({
                  term: entry.term,
                  meaningZh: entry.meaning_zh,
                  phoneticHint: entry.phonetic_hint,
                  exampleSentence: entry.example,
                })
              }
              onMaster={() =>
                onMarkMastered({
                  term: entry.term,
                  meaningZh: entry.meaning_zh,
                  phoneticHint: entry.phonetic_hint,
                  exampleSentence: entry.example,
                })
              }
            />
          </div>
        </>
      )}
    </article>
  );
}

function DetailDrawerContent({
  entry,
  root,
  relatedEntries,
  speakingKey,
  onSpeak,
  onSelectEntry,
}: {
  entry: VocabEntry | null;
  root: ReturnType<typeof getRootById>;
  relatedEntries: VocabEntry[];
  speakingKey: string | null;
  onSpeak: VocabularyLabProps["onSpeak"];
  onSelectEntry: (entry: VocabEntry) => void;
}) {
  const level = entry
    ? VOCAB_LEVELS[entry.lang].find((item) => item.id === entry.level)
    : undefined;
  return (
    <div className="h-full overflow-y-auto px-4 pb-8 pt-4">
      {root && (
        <section className="vocab-root-detail">
          <p className="eyebrow">WORD ROOT</p>
          <div className="mt-1 flex flex-wrap items-baseline gap-2">
            <h2 className="text-[20px] font-bold tracking-tight text-[var(--fg)]">
              {root.root}
            </h2>
            <span className="text-[11px] font-semibold text-[var(--accent)]">
              {root.meaning_zh}
            </span>
          </div>
          <p className="mt-2 text-[10.5px] leading-5 text-[rgba(var(--fg-rgb),0.5)]">
            <span className="font-bold text-[rgba(var(--fg-rgb),0.68)]">来源：</span>
            {root.origin}
          </p>
          <p className="mt-1.5 text-[10.5px] leading-5 text-[rgba(var(--fg-rgb),0.5)]">
            <span className="font-bold text-[rgba(var(--fg-rgb),0.68)]">构词逻辑：</span>
            {root.logic}
          </p>
          <div className="mt-3">
            <p className="text-[9px] font-bold tracking-[0.1em] text-[rgba(var(--fg-rgb),0.35)]">
              同根词群 · 共 {relatedEntries.length} 词
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {relatedEntries.slice(0, 48).map((related) => (
                <button
                  key={related.id}
                  type="button"
                  onClick={() => onSelectEntry(related)}
                  className={`vocab-related-chip ${
                    entry?.id === related.id ? "vocab-related-chip-active" : ""
                  }`}
                  aria-label={`查看同根词 ${related.term}`}
                >
                  {related.term}
                </button>
              ))}
            </div>
            {relatedEntries.length > 48 && (
              <p className="mt-1.5 text-[9px] text-[rgba(var(--fg-rgb),0.32)]">
                还有 {relatedEntries.length - 48} 个同根词，可通过词根搜索继续查看。
              </p>
            )}
          </div>
        </section>
      )}

      {entry && (
        <section className={`vocab-word-detail ${root ? "mt-4" : ""}`}>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="vocab-level-badge">{level?.short ?? entry.level}</span>
            <span className="vocab-pos-badge">
              {entry.senses?.length ? `多义项 · ${entry.senses.length}` : entry.pos}
            </span>
            {entry.root_id && root && (
              <span className="vocab-root-chip">词根 · {root.root}</span>
            )}
          </div>
          <h2 className="mt-2 break-words text-[21px] font-bold leading-7 text-[var(--fg)]">
            {entry.term}
          </h2>
          <p className="mt-1 text-[10px] text-[var(--accent)]">
            {entry.phonetic_hint}
          </p>
          <p className="mt-2 text-[12px] leading-5 text-[rgba(var(--fg-rgb),0.62)]">
            {entry.meaning_zh}
          </p>
          {!entry.senses?.length && (
            <div className="vocab-memory-hook mt-3">
              <Lightbulb size={11} className="mt-0.5 shrink-0 text-[var(--accent)]" />
              <div className="min-w-0">
                <p className="text-[8px] font-bold tracking-[0.1em] text-[rgba(var(--fg-rgb),0.32)]">
                  记忆抓手
                </p>
                <p className="mt-0.5 text-[10px] leading-4 text-[rgba(var(--fg-rgb),0.52)]">
                  {entry.memory_hook}
                </p>
              </div>
            </div>
          )}

          <div className="mt-3 space-y-2.5">
            {(entry.senses ?? [
              {
                pos: entry.pos,
                meaning_zh: entry.meaning_zh,
                explanation_zh: entry.memory_hook,
                example: entry.example,
                example_zh: entry.example_zh,
                memory_hook: entry.memory_hook,
              },
            ]).map((sense, senseIndex) => (
              <div
                key={`${entry.id}-detail-sense-${senseIndex}`}
                className="vocab-sense-card"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="vocab-pos-badge">{sense.pos}</span>
                  <h3 className="text-[12.5px] font-bold text-[var(--fg)]">
                    {sense.meaning_zh}
                  </h3>
                </div>
                <p className="mt-1.5 text-[10.5px] leading-5 text-[rgba(var(--fg-rgb),0.5)]">
                  {sense.explanation_zh}
                </p>
                <div className="mt-2 rounded-xl border border-[rgba(var(--fg-rgb),0.06)] bg-[rgba(var(--fg-rgb),0.025)] px-2.5 py-2">
                  <div className="flex items-start gap-2">
                    <ExampleSpeak
                      entry={entry}
                      example={sense.example}
                      speakingKey={speakingKey}
                      onSpeak={onSpeak}
                      keyPrefix={`vocab:detail:${entry.id}:sense-${senseIndex}`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="break-words text-[11px] leading-5 text-[rgba(var(--fg-rgb),0.68)]">
                        {sense.example}
                      </p>
                      <p className="mt-0.5 text-[9.5px] leading-4 text-[rgba(var(--fg-rgb),0.33)]">
                        {sense.example_zh}
                      </p>
                    </div>
                  </div>
                </div>
                {entry.senses?.length ? (
                  <p className="mt-2 text-[9.5px] leading-4 text-[rgba(var(--fg-rgb),0.42)]">
                    {sense.memory_hook}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export function VocabularyLab({
  lang,
  speakingKey,
  addedTerms,
  masteredTerms,
  addingTerm,
  masteringTerm,
  onSpeak,
  onAddToReview,
  onMarkMastered,
}: VocabularyLabProps) {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("all");
  const [categoryId, setCategoryId] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [page, setPage] = useState(1);
  const [detailEntryId, setDetailEntryId] = useState<string | null>(null);
  const [detailRootId, setDetailRootId] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [rootIndexOpen, setRootIndexOpen] = useState(false);

  const allEntries = useMemo(
    () => (Array.isArray(VOCABULARY[lang]) ? VOCABULARY[lang] : []),
    [lang],
  );
  const levelOptions = useMemo(
    () => (Array.isArray(VOCAB_LEVELS[lang]) ? VOCAB_LEVELS[lang] : []),
    [lang],
  );
  const totalEntries = allEntries.length;
  const normalizedQuery = deferredQuery.trim().toLocaleLowerCase();

  const levelEntries = useMemo(
    () =>
      allEntries.filter(
        (entry) => levelFilter === "all" || entry.level === levelFilter,
      ),
    [allEntries, levelFilter],
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<VocabCategoryId, number>();
    for (const entry of levelEntries) {
      counts.set(entry.category, (counts.get(entry.category) ?? 0) + 1);
    }
    return counts;
  }, [levelEntries]);

  const filteredEntries = useMemo(() => {
    return levelEntries.filter((entry) => {
      if (categoryId !== "all" && entry.category !== categoryId) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const root = getRootById(entry.lang, entry.root_id);
      const searchText = [
        entry.term,
        entry.meaning_zh,
        entry.memory_hook,
        entry.pos,
        root?.root ?? "",
        root?.meaning_zh ?? "",
        ...(entry.senses ?? []).flatMap((sense) => [
          sense.pos,
          sense.meaning_zh,
          sense.explanation_zh,
          sense.example,
          sense.example_zh,
          sense.memory_hook,
        ]),
      ]
        .join(" ")
        .toLocaleLowerCase();
      return searchText.includes(normalizedQuery);
    });
  }, [categoryId, levelEntries, normalizedQuery]);

  useEffect(() => {
    setPage(1);
  }, [levelFilter, categoryId, normalizedQuery, lang]);

  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageEntries = filteredEntries.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const stats = useMemo(() => {
    const byLevel = levelOptions.map((level) => {
      const entries = allEntries.filter((entry) => entry.level === level.id);
      let mastered = 0;
      let learning = 0;
      for (const entry of entries) {
        const status = statusOf(entry, addedTerms, masteredTerms);
        if (status === "mastered") {
          mastered += 1;
        } else if (status === "learning") {
          learning += 1;
        }
      }
      return {
        ...level,
        total: entries.length,
        mastered,
        learning,
        unlearned: entries.length - mastered - learning,
      };
    });
    const mastered = byLevel.reduce((sum, item) => sum + item.mastered, 0);
    const learning = byLevel.reduce((sum, item) => sum + item.learning, 0);
    return {
      byLevel,
      mastered,
      learning,
      unlearned: totalEntries - mastered - learning,
      progress: totalEntries
        ? Math.round((mastered / totalEntries) * 1000) / 10
        : 0,
    };
  }, [addedTerms, allEntries, levelOptions, masteredTerms, totalEntries]);

  const activeCategory =
    categoryId === "all"
      ? null
      : VOCAB_CATEGORIES.find((item) => item.id === categoryId) ?? null;
  const detailEntry =
    allEntries.find((entry) => entry.id === detailEntryId) ?? null;
  const detailRoot = getRootById(lang, detailRootId ?? undefined);
  const relatedEntries = detailRoot
    ? allEntries.filter((entry) => entry.root_id === detailRoot.id)
    : [];
  const langRoots = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of allEntries) {
      if (entry.root_id) {
        counts.set(entry.root_id, (counts.get(entry.root_id) ?? 0) + 1);
      }
    }
    return VOCAB_ROOTS.filter((root) => root.lang === lang)
      .map((root) => ({ ...root, count: counts.get(root.id) ?? 0 }))
      .filter((root) => root.count > 0)
      .sort((a, b) => b.count - a.count);
  }, [allEntries, lang]);

  const openEntryDetail = (entry: VocabEntry, rootId?: string | null) => {
    setDetailEntryId(entry.id);
    setDetailRootId(rootId ?? entry.root_id ?? null);
    setDetailOpen(true);
  };

  const openRootIndex = (rootId: string) => {
    const firstEntry = allEntries.find((entry) => entry.root_id === rootId);
    setDetailEntryId(firstEntry?.id ?? null);
    setDetailRootId(rootId);
    setDetailOpen(true);
  };

  const resetFilters = () => {
    setLevelFilter("all");
    setCategoryId("all");
    setQuery("");
    setPage(1);
  };

  const isFiltering =
    levelFilter !== "all" || categoryId !== "all" || query.trim().length > 0;

  return (
    <div className="mx-auto w-full max-w-6xl px-3 pb-10 pt-4 sm:px-5 sm:pt-5">
      <header className="module-hero relative overflow-hidden rounded-[24px] border border-[rgba(var(--fg-rgb),0.08)] p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-[rgba(var(--accent-rgb),0.2)] bg-[rgba(var(--accent-rgb),0.08)] text-[var(--accent)]">
            <LibraryBig size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="eyebrow">SURVIVAL WORD BANK · ROOT GRAPH</p>
            <h1 className="mt-1 text-[22px] font-bold tracking-tight text-[var(--fg)] sm:text-[27px]">
              分级必备词库
            </h1>
            <p className="mt-2 max-w-2xl text-[11px] leading-5 text-[rgba(var(--fg-rgb),0.46)] sm:text-[12px]">
              按等级、主题、词根或关键词检索。点击词根查看词族档案，点击详情查看多词性、多义项与例句。
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <span className="grammar-stat-chip">
                {lang === "ko" ? "韩语" : "English"} · {totalEntries} 条
              </span>
              {levelOptions.map((level) => (
                <span key={level.id} className="grammar-stat-chip">
                  {level.label} ·{" "}
                  {stats.byLevel.find((item) => item.id === level.id)?.total ?? 0}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="vocab-stat-card">
          <span className="vocab-stat-icon">
            <Layers3 size={14} />
          </span>
          <div>
            <p className="vocab-stat-label">词库总量</p>
            <p className="vocab-stat-value">{totalEntries}</p>
          </div>
        </div>
        <div className="vocab-stat-card">
          <span className="vocab-stat-icon vocab-stat-icon-mastered">
            <GraduationCap size={14} />
          </span>
          <div>
            <p className="vocab-stat-label">已掌握</p>
            <p className="vocab-stat-value">{stats.mastered}</p>
          </div>
        </div>
        <div className="vocab-stat-card">
          <span className="vocab-stat-icon vocab-stat-icon-learning">
            <Target size={14} />
          </span>
          <div>
            <p className="vocab-stat-label">学习中</p>
            <p className="vocab-stat-value">{stats.learning}</p>
          </div>
        </div>
        <div className="vocab-stat-card">
          <span className="vocab-stat-icon vocab-stat-icon-unlearned">
            <BookMarked size={14} />
          </span>
          <div>
            <p className="vocab-stat-label">未学习</p>
            <p className="vocab-stat-value">{stats.unlearned}</p>
          </div>
        </div>
      </section>

      <div className="vocab-progress mt-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[9px] font-semibold text-[rgba(var(--fg-rgb),0.42)]">
            掌握进度
          </p>
          <p className="text-[9px] font-bold text-[var(--accent)]">
            {stats.progress}% · {stats.mastered} / {totalEntries}
          </p>
        </div>
        <div className="vocab-progress-track mt-1.5">
          <span
            className="vocab-progress-fill"
            style={{ width: `${stats.progress}%` }}
          />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <div className="hide-scrollbar flex min-w-0 flex-1 gap-1.5 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => setLevelFilter("all")}
            className={`vocab-level-tab ${
              levelFilter === "all" ? "vocab-level-tab-active" : ""
            }`}
            aria-pressed={levelFilter === "all"}
          >
            全部等级
          </button>
          {VOCAB_LEVELS[lang].map((level) => (
            <button
              key={level.id}
              type="button"
              onClick={() => setLevelFilter(level.id)}
              className={`vocab-level-tab ${
                levelFilter === level.id ? "vocab-level-tab-active" : ""
              }`}
              aria-pressed={levelFilter === level.id}
            >
              {level.label}
            </button>
          ))}
        </div>
        <label className="vocab-search">
          <Search size={13} className="shrink-0 text-[rgba(var(--fg-rgb),0.35)]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索单词、释义、词根或搭配"
            aria-label="搜索词库"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="vocab-search-clear"
              aria-label="清空搜索"
            >
              <X size={11} />
            </button>
          )}
        </label>
        <button
          type="button"
          onClick={() => setRootIndexOpen((current) => !current)}
          className={`vocab-root-index-toggle ${
            rootIndexOpen ? "vocab-root-index-toggle-active" : ""
          }`}
          aria-expanded={rootIndexOpen}
          aria-label="按词根浏览"
        >
          <BookOpenText size={13} />
          词根索引 · {langRoots.length}
        </button>
      </div>

      {rootIndexOpen && (
        <div className="vocab-root-index mt-2">
          <p className="text-[9px] font-bold tracking-[0.1em] text-[rgba(var(--fg-rgb),0.38)]">
            按词根浏览 · 点击查看词根档案与同根词
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {langRoots.map((root) => (
              <button
                key={root.id}
                type="button"
                onClick={() => openRootIndex(root.id)}
                className="vocab-related-chip"
                aria-label={`查看词根 ${root.root} 的同根词`}
              >
                {root.root} · {root.count}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[235px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-4 lg:self-start">
          <div className="hide-scrollbar flex gap-1.5 overflow-x-auto pb-1 lg:block lg:space-y-1.5 lg:overflow-visible lg:pb-0">
            <button
              type="button"
              onClick={() => setCategoryId("all")}
              className={`vocab-category-tab ${
                categoryId === "all" ? "vocab-category-tab-active" : ""
              }`}
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-[rgba(var(--fg-rgb),0.07)]">
                <Sparkles size={13} />
              </span>
              <span className="min-w-0 text-left">
                <span className="block text-[11.5px] font-semibold">
                  全部主题
                </span>
                <span className="mt-0.5 block text-[9px] opacity-50">
                  {levelEntries.length} 词
                </span>
              </span>
            </button>
            {VOCAB_CATEGORIES.map((item) => {
              const Icon = CATEGORY_ICONS[item.id];
              const active = item.id === categoryId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategoryId(item.id)}
                  className={`vocab-category-tab ${active ? "vocab-category-tab-active" : ""}`}
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-[rgba(var(--fg-rgb),0.07)]">
                    <Icon size={13} />
                  </span>
                  <span className="min-w-0 text-left">
                    <span className="block text-[11.5px] font-semibold">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-[9px] opacity-50">
                      {item.native[lang]} · {categoryCounts.get(item.id) ?? 0} 词
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold tracking-[0.12em] text-[var(--accent)]">
                {activeCategory?.native[lang] ?? "ALL THEMES"}
              </p>
              <h2 className="mt-1 text-[18px] font-bold tracking-tight text-[var(--fg)]">
                {activeCategory?.title ?? "全部主题"}
              </h2>
              <p className="mt-1 text-[10.5px] leading-5 text-[rgba(var(--fg-rgb),0.4)]">
                {activeCategory?.description ??
                  "按等级和主题浏览，或直接搜索单词、词根与搭配。"}
              </p>
            </div>
            <span
              className="rounded-full border border-[rgba(var(--fg-rgb),0.08)] px-2.5 py-1 text-[9px] text-[rgba(var(--fg-rgb),0.38)]"
              aria-live="polite"
            >
              筛选结果 {filteredEntries.length} 条
            </span>
          </div>

          {pageEntries.length > 0 ? (
            <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {pageEntries.map((entry) => {
                const status = statusOf(entry, addedTerms, masteredTerms);
                const rootName =
                  getRootById(entry.lang, entry.root_id)?.root ?? undefined;
                return (
                  <WordCard
                    key={entry.id}
                    entry={entry}
                    status={status}
                    rootName={rootName}
                    speakingKey={speakingKey}
                    addedTerms={addedTerms}
                    masteredTerms={masteredTerms}
                    addingTerm={addingTerm}
                    masteringTerm={masteringTerm}
                    onSpeak={onSpeak}
                    onAddToReview={onAddToReview}
                    onMarkMastered={onMarkMastered}
                    onOpenDetail={() => openEntryDetail(entry)}
                    onOpenRoot={() => openEntryDetail(entry, entry.root_id)}
                  />
                );
              })}
            </div>
          ) : (
            <div className="vocab-empty mt-3">
              <Search size={20} className="text-[rgba(var(--fg-rgb),0.3)]" />
              <p className="mt-3 text-[12px] font-semibold text-[var(--fg)]">
                没有找到匹配词条
              </p>
              <p className="mt-1 text-[10px] leading-5 text-[rgba(var(--fg-rgb),0.4)]">
                试试更短的关键词，或切换等级 / 主题。
              </p>
              {isFiltering && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-3 rounded-full border border-[rgba(var(--accent-rgb),0.2)] bg-[rgba(var(--accent-rgb),0.06)] px-3 py-1.5 text-[10px] font-semibold text-[var(--accent)]"
                >
                  重置筛选
                </button>
              )}
            </div>
          )}

          {filteredEntries.length > 0 && (
            <div className="vocab-pagination mt-4">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                className="vocab-page-button"
                aria-label="上一页"
              >
                <ChevronLeft size={12} />
                上一页
              </button>
              <div className="vocab-page-center">
                <span>第</span>
                <select
                  value={safePage}
                  onChange={(event) => setPage(Number(event.target.value))}
                  className="vocab-page-select"
                  aria-label="跳转到指定页"
                >
                  {Array.from({ length: totalPages }, (_, index) => (
                    <option key={index + 1} value={index + 1}>
                      {index + 1}
                    </option>
                  ))}
                </select>
                <span>/ {totalPages} 页 · 每页 {PAGE_SIZE} 词</span>
              </div>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() =>
                  setPage((current) => Math.min(totalPages, current + 1))
                }
                className="vocab-page-button"
                aria-label="下一页"
              >
                下一页
                <ChevronRight size={12} />
              </button>
            </div>
          )}
        </div>
      </div>

      <Drawer
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        title="词根与词条详情"
        side="right"
        panelWidthClass="max-w-[460px]"
      >
        <DetailDrawerContent
          entry={detailEntry}
          root={detailRoot}
          relatedEntries={relatedEntries}
          speakingKey={speakingKey}
          onSpeak={onSpeak}
          onSelectEntry={(entry) => {
            setDetailEntryId(entry.id);
            if (entry.root_id) {
              setDetailRootId(entry.root_id);
            }
          }}
        />
      </Drawer>
    </div>
  );
}
