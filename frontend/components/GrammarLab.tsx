"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpenText,
  Brain,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  LoaderCircle,
  MessageCircleMore,
  Plus,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";

import {
  GRAMMAR_GUIDES,
  GRAMMAR_MODULE_CARD_EDGES,
  GRAMMAR_MODULE_EDGES,
  GRAMMAR_MODULE_META,
  MODULE_EDGE_ARROWS,
  MODULE_EDGE_DESCRIPTIONS,
  MODULE_EDGE_LABELS,
  NATIVE_MINDSETS,
  type GrammarChapter,
  type GrammarExercise,
  type GrammarExample,
  type GrammarGuide,
  type GrammarModuleEdge,
  type GrammarPoint,
  type ModuleEdgeKind,
} from "@/data/grammar";
import { ApiError, generateGrammarPractice } from "@/lib/api";
import { buildSpokenAnswer } from "@/lib/exerciseSpeech";
import { isRecord } from "@/lib/sanitize";
import { safeScrollIntoView } from "@/lib/scroll";
import type { Lang } from "@/lib/types";

interface GrammarLabProps {
  lang: Lang;
  speakingKey: string | null;
  addedTerms: Set<string>;
  addingTerm: string | null;
  onSpeak: (text: string, rate: number, key: string, lang: Lang) => void;
  onAddToReview: (input: {
    term: string;
    meaningZh: string;
    phoneticHint?: string;
    exampleSentence: string;
  }) => void;
}

function AddToReviewButton({
  added,
  adding,
  onAdd,
}: {
  added: boolean;
  adding: boolean;
  onAdd: () => void;
}) {
  return (
    <button
      type="button"
      disabled={added || adding}
      onClick={onAdd}
      className={`term-add ${added ? "term-add-done" : ""}`}
      aria-label={added ? "已在词库" : "加入今日复习"}
    >
      {adding ? (
        <LoaderCircle size={11} className="animate-spin" />
      ) : added ? (
        <Check size={11} />
      ) : (
        <Plus size={11} />
      )}
      {added ? "已在词库" : "加入今日复习"}
    </button>
  );
}

function scoreLabel(answeredCount: number, correctCount: number, total: number) {
  if (answeredCount === 0) {
    return `0 / ${total} 题`;
  }
  if (answeredCount === total) {
    return `得分 ${correctCount} / ${total}`;
  }
  return `已答 ${answeredCount}/${total} · 对 ${correctCount}`;
}

function stripChapterPrefix(title: string) {
  return title.replace(/^第 \d+ (?:章|模块) · /, "");
}

function edgeTone(kind: ModuleEdgeKind) {
  if (kind === "prerequisite") {
    return "#ff9a86";
  }
  if (kind === "progression") {
    return "#34d399";
  }
  return "#8ea4bd";
}

const NODE_POSITIONS = [
  { x: 125, y: 100 },
  { x: 375, y: 100 },
  { x: 625, y: 100 },
  { x: 875, y: 100 },
  { x: 125, y: 300 },
  { x: 375, y: 300 },
  { x: 625, y: 300 },
  { x: 875, y: 300 },
];

function ModuleOverviewGraph({
  guide,
  lang,
  onOpenModule,
}: {
  guide: GrammarGuide;
  lang: Lang;
  onOpenModule: (chapterId: string) => void;
}) {
  const edges = GRAMMAR_MODULE_EDGES[lang];
  const positions = new Map(
    guide.chapters.map((chapter, index) => [
      chapter.id,
      NODE_POSITIONS[index] ?? { x: 125, y: 100 },
    ]),
  );
  const validEdges = edges.filter(
    (edge) => positions.has(edge.from) && positions.has(edge.to),
  );
  const edgeById = new Map(
    validEdges.map((edge) => [edge.id, edge] as const),
  );
  const chapterIndexById = new Map(
    guide.chapters.map((item, index) => [item.id, index + 1] as const),
  );

  return (
    <section className="grammar-graph-shell mt-4" aria-label="语法模块关联总图">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="eyebrow">GRAMMAR RELATION MAP</p>
          <h2 className="mt-1 text-[18px] font-bold tracking-tight text-[var(--fg)]">
            全局语法关联总图
          </h2>
          <p className="mt-1 text-[10.5px] leading-5 text-[rgba(var(--fg-rgb),0.42)]">
            所有关系均按「起点模块 → 目标模块」方向阅读：前置依赖先学起点，递进组合在起点上叠加，关联应用常配合或易混淆。每张卡片只保留 1～2 条核心关系。
          </p>
        </div>
      </div>

      <div className="grammar-relation-guide">
        {(
          ["prerequisite", "progression", "related"] as ModuleEdgeKind[]
        ).map((kind) => (
          <div
            key={kind}
            className={`grammar-relation-guide-item grammar-relation-guide-${kind}`}
          >
            <span
              className="grammar-relation-guide-arrow"
              style={{ color: edgeTone(kind) }}
            >
              {MODULE_EDGE_ARROWS[kind]}
            </span>
            <div className="min-w-0">
              <p className="text-[9px] font-bold text-[var(--fg)]">
                {MODULE_EDGE_LABELS[kind]}
              </p>
              <p className="mt-0.5 text-[8.5px] leading-4 text-[rgba(var(--fg-rgb),0.45)]">
                {MODULE_EDGE_DESCRIPTIONS[kind]}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grammar-graph-stage">
        <svg
          viewBox="0 0 1000 400"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          aria-hidden="true"
        >
          <defs>
            {(["prerequisite", "progression", "related"] as ModuleEdgeKind[]).map(
              (kind) => (
                <marker
                  key={kind}
                  id={`grammar-arrow-${lang}-${kind}`}
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill={edgeTone(kind)} />
                </marker>
              ),
            )}
          </defs>
          {validEdges.map((edge, index) => {
            const from = positions.get(edge.from);
            const to = positions.get(edge.to);
            if (!from || !to) {
              return null;
            }
            const bend = index % 2 === 0 ? 30 : -30;
            const midX = (from.x + to.x) / 2;
            const midY = (from.y + to.y) / 2 + bend;
            const dashed = edge.kind === "related" ? "6 5" : undefined;
            return (
              <path
                key={`${edge.from}-${edge.to}-${index}`}
                d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
                fill="none"
                stroke={edgeTone(edge.kind)}
                strokeWidth="1.6"
                strokeOpacity="0.45"
                strokeDasharray={dashed}
                markerEnd={`url(#grammar-arrow-${lang}-${edge.kind})`}
              />
            );
          })}
        </svg>

        <div className="grammar-graph-grid">
          {guide.chapters.map((chapter, index) => {
            const meta = GRAMMAR_MODULE_META[lang][chapter.id];
            const cardEdges = (GRAMMAR_MODULE_CARD_EDGES[lang][chapter.id] ?? [])
              .map((edgeId) => edgeById.get(edgeId))
              .filter((edge): edge is GrammarModuleEdge => Boolean(edge));
            const exercises = chapter.points.reduce(
              (sum, point) => sum + point.exercises.length,
              0,
            );
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onOpenModule(chapter.id)}
                className="grammar-graph-node"
                aria-label={`进入模块 ${index + 1}：${stripChapterPrefix(chapter.title)}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="grammar-chapter-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="grammar-stage-badge">{meta?.stage ?? "模块"}</span>
                </div>
                <h3 className="mt-2.5 text-[13px] font-bold leading-5 text-[var(--fg)]">
                  {stripChapterPrefix(chapter.title)}
                </h3>
                <p className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
                  {chapter.native}
                </p>
                <p className="mt-1.5 text-[9.5px] leading-4 text-[rgba(var(--fg-rgb),0.45)]">
                  {meta?.hook ?? chapter.summary}
                </p>
                <div className="grammar-relation-list">
                  {cardEdges.map((edge) => (
                    <div
                      key={edge.id}
                      className={`grammar-relation-chip grammar-relation-${edge.kind}`}
                    >
                      <span className="grammar-relation-direction">
                        {chapterIndexById.get(edge.from) ?? "?"} →{" "}
                        {chapterIndexById.get(edge.to) ?? "?"}
                      </span>
                      <span className="grammar-relation-kind">
                        {MODULE_EDGE_LABELS[edge.kind]}
                      </span>
                      <span className="grammar-relation-hint">{edge.hint}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-[rgba(var(--fg-rgb),0.06)] pt-2 text-[8.5px] text-[rgba(var(--fg-rgb),0.34)]">
                  <span>
                    {chapter.points.length} 个语法点 · {exercises} 题
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-[var(--accent)]">
                    进入模块
                    <ChevronRight size={10} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ModuleDetailMap({
  chapter,
  index,
  onOpenPoint,
}: {
  chapter: GrammarChapter;
  index: number;
  onOpenPoint: (pointId: string) => void;
}) {
  const [activeGroup, setActiveGroup] = useState("全部");
  const groupOptions = Array.from(
    new Set(
      chapter.points
        .map((point) => point.group)
        .filter((group): group is string => Boolean(group)),
    ),
  );
  const effectiveGroup = groupOptions.includes(activeGroup)
    ? activeGroup
    : "全部";
  const visiblePoints = chapter.points
    .map((point, pointIndex) => ({ point, pointIndex }))
    .filter(
      ({ point }) =>
        effectiveGroup === "全部" ||
        point.group === effectiveGroup ||
        !point.group,
    );

  return (
    <section className="mt-4" aria-label={`${chapter.title} 模块细目关联图`}>
      <div className="module-hero relative overflow-hidden rounded-[20px] border border-[rgba(var(--fg-rgb),0.08)] p-4">
        <div className="flex items-start gap-3">
          <span className="grammar-chapter-number">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0 flex-1">
            <p className="eyebrow">{chapter.native}</p>
            <h1 className="mt-1 text-[20px] font-bold tracking-tight text-[var(--fg)]">
              {chapter.title}
            </h1>
            <p className="mt-1.5 text-[11px] leading-5 text-[rgba(var(--fg-rgb),0.46)]">
              {chapter.summary}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="grammar-stat-chip">
                {chapter.points.length} 个语法点
              </span>
              <span className="grammar-stat-chip">
                {chapter.points.reduce(
                  (sum, point) => sum + point.exercises.length,
                  0,
                )}{" "}
                道练习
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 text-[9px] font-semibold text-[rgba(var(--fg-rgb),0.36)]">
        <span className="inline-flex size-5 items-center justify-center rounded-full border border-[rgba(var(--accent-rgb),0.2)] text-[var(--accent)]">
          1
        </span>
        按顺序下钻：每个节点都是下一步的前置，点击进入该语法点的讲解与练习。
      </div>

      {groupOptions.length > 0 && (
        <div
          className="grammar-group-filter"
          role="group"
          aria-label="按表达类型筛选语法点"
        >
          {["全部", ...groupOptions].map((group) => (
            <button
              key={group}
              type="button"
              onClick={() => setActiveGroup(group)}
              className={`grammar-group-chip ${
                effectiveGroup === group ? "grammar-group-chip-active" : ""
              }`}
              aria-pressed={effectiveGroup === group}
            >
              {group}
            </button>
          ))}
        </div>
      )}

      <div className="grammar-point-tree mt-3">
        {visiblePoints.map(({ point, pointIndex }, visibleIndex) => (
          <div key={point.id}>
            {visibleIndex > 0 && (
              <div className="grammar-point-connector" aria-hidden="true">
                <span className="grammar-point-connector-line" />
                <span className="grammar-point-connector-label">
                  {effectiveGroup === "全部" ? "前置 → 递进" : "同组要点"}
                </span>
                <span className="grammar-point-connector-line" />
              </div>
            )}
            <button
              type="button"
              onClick={() => onOpenPoint(point.id)}
              className="grammar-point-node"
              aria-label={`进入语法点：${point.title}`}
            >
              <span className="grammar-point-node-index">
                {String(pointIndex + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1 text-left">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h2 className="text-[13.5px] font-bold text-[var(--fg)]">
                    {point.title}
                  </h2>
                  {pointIndex === 0 && (
                    <span className="grammar-stage-badge">模块起点</span>
                  )}
                  {point.group && (
                    <span className="grammar-point-group-badge">
                      {point.group}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[10px] leading-4 text-[rgba(var(--fg-rgb),0.44)]">
                  {point.explanation.slice(0, 88)}
                  {point.explanation.length > 88 ? "…" : ""}
                </p>
                <div className="grammar-formula mt-2 px-2.5 py-1.5">
                  <p className="text-[10px] font-semibold leading-4 text-[var(--accent)]">
                    {point.formula}
                  </p>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[8.5px] text-[rgba(var(--fg-rgb),0.34)]">
                  <span>{point.examples.length} 句可点读例句</span>
                  <span>·</span>
                  <span>{point.exercises.length} 道随堂题</span>
                  {pointIndex > 0 && (
                    <>
                      <span>·</span>
                      <span>
                        前置：{chapter.points[pointIndex - 1].title}
                      </span>
                    </>
                  )}
                </div>
              </div>
              <ChevronRight
                size={16}
                className="mt-1 shrink-0 text-[rgba(var(--fg-rgb),0.3)]"
              />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GrammarLab({
  lang,
  speakingKey,
  addedTerms,
  addingTerm,
  onSpeak,
  onAddToReview,
}: GrammarLabProps) {
  const guide = GRAMMAR_GUIDES[lang];
  const [moduleId, setModuleId] = useState<string | null>(null);
  const [pointId, setPointId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [generatedByPoint, setGeneratedByPoint] = useState<
    Record<string, GrammarExercise[]>
  >({});
  const [generatingPointId, setGeneratingPointId] = useState<string | null>(
    null,
  );
  const [practiceErrorByPoint, setPracticeErrorByPoint] = useState<
    Record<string, string>
  >({});
  const [practiceNoticeByPoint, setPracticeNoticeByPoint] = useState<
    Record<string, string>
  >({});
  const rootRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);

  const chapter =
    moduleId !== null
      ? guide.chapters.find((item) => item.id === moduleId) ?? null
      : null;
  const chapterIndex = chapter
    ? guide.chapters.findIndex((item) => item.id === chapter.id)
    : -1;
  const point =
    chapter && pointId !== null
      ? chapter.points.find((item) => item.id === pointId) ?? null
      : null;
  const level = !chapter ? 1 : !point ? 2 : 3;
  const allPoints = guide.chapters.flatMap((item) => item.points);
  const totalPoints = allPoints.length;
  const totalExercises = allPoints.reduce(
    (sum, item) => sum + item.exercises.length,
    0,
  );

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    safeScrollIntoView(rootRef.current, { behavior: "smooth", block: "start" });
  }, [moduleId, pointId]);

  const openModule = (targetModuleId: string) => {
    setModuleId(targetModuleId);
    setPointId(null);
  };

  const openPoint = (targetPointId: string) => {
    setPointId(targetPointId);
  };

  const goHome = () => {
    setModuleId(null);
    setPointId(null);
  };

  const goBack = () => {
    if (pointId !== null) {
      setPointId(null);
      return;
    }
    if (moduleId !== null) {
      goHome();
    }
  };

  const renderExample = (targetPoint: GrammarPoint, example: GrammarExample) => {
    const normalized = example.target.toLocaleLowerCase();
    const added = addedTerms.has(normalized);
    const adding = addingTerm !== null && addingTerm === normalized;
    const key = `grammar:${lang}:${targetPoint.id}:${example.target}`;

    return (
      <div
        key={example.target}
        className="grammar-example flex flex-wrap items-center gap-2 rounded-xl border border-[rgba(var(--fg-rgb),0.07)] bg-[rgba(var(--fg-rgb),0.025)] px-3 py-2.5"
      >
        <button
          type="button"
          onClick={() => onSpeak(example.target, 0.9, key, lang)}
          className={`round-play ${speakingKey === key ? "round-play-active" : ""}`}
          aria-label={`点读例句 ${example.target}`}
        >
          <Volume2 size={13} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="break-words text-[13px] font-semibold leading-6 text-[var(--fg)]">
            {example.target}
          </p>
          <p className="mt-0.5 text-[10px] leading-4 text-[rgba(var(--fg-rgb),0.4)]">
            {example.meaning_zh}
            {example.note ? ` · ${example.note}` : ""}
          </p>
        </div>
        <AddToReviewButton
          added={added}
          adding={adding}
          onAdd={() =>
            onAddToReview({
              term: example.target,
              meaningZh: example.meaning_zh,
              exampleSentence: example.target,
            })
          }
        />
      </div>
    );
  };

  const answerExercise = (
    targetPoint: GrammarPoint,
    exercise: GrammarExercise,
    optionIndex: number,
  ) => {
    if (answers[exercise.id] !== undefined) {
      return;
    }
    setAnswers((current) =>
      current[exercise.id] === undefined
        ? { ...current, [exercise.id]: optionIndex }
        : current,
    );
    if (optionIndex !== exercise.answer) {
      onAddToReview({
        term: exercise.reviewTerm,
        meaningZh: `${targetPoint.title} · ${exercise.reviewMeaningZh}`,
        exampleSentence: exercise.reviewTerm,
      });
    }
  };

  const resetPoint = (targetPoint: GrammarPoint) => {
    const exerciseList = [
      ...targetPoint.exercises,
      ...(generatedByPoint[targetPoint.id] ?? []),
    ];
    setAnswers((current) => {
      const next = { ...current };
      for (const exercise of exerciseList) {
        delete next[exercise.id];
      }
      return next;
    });
  };

  const handleGeneratePractice = async (targetPoint: GrammarPoint) => {
    if (!chapter || generatingPointId !== null) {
      return;
    }
    const alreadyGenerated = generatedByPoint[targetPoint.id] ?? [];
    const existingStems = [...targetPoint.exercises, ...alreadyGenerated].map(
      (exercise) => {
        const stem = exercise.stem.trim();
        return stem.startsWith("（") && stem.endsWith("）")
          ? `${exercise.prompt} ${stem}`
          : stem;
      },
    );
    setGeneratingPointId(targetPoint.id);
    setPracticeErrorByPoint((current) => {
      const next = { ...current };
      delete next[targetPoint.id];
      return next;
    });
    setPracticeNoticeByPoint((current) => {
      const next = { ...current };
      delete next[targetPoint.id];
      return next;
    });

    try {
      const response = await generateGrammarPractice({
        lang,
        moduleTitle: chapter.title,
        pointTitle: targetPoint.title,
        pointFormula: targetPoint.formula,
        pointExplanation: targetPoint.explanation,
        existingStems,
      });
      const batchNumber = Math.floor(alreadyGenerated.length / 3) + 1;
      const rawQuestions: unknown[] = Array.isArray(response?.questions)
        ? response.questions
        : [];
      const mapped: GrammarExercise[] = rawQuestions
        .filter(isRecord)
        .map((question, index) => {
          const options = Array.isArray(question.options)
            ? question.options.filter(
                (option): option is string => typeof option === "string",
              )
            : [];
          const stem = typeof question.stem === "string" ? question.stem : "";
          const rawAnswer =
            typeof question.answer === "number" ? question.answer : 0;
          return {
            id: `${targetPoint.id}-ai-${batchNumber}-${
              typeof question.id === "string" && question.id
                ? question.id
                : index + 1
            }`,
            prompt: typeof question.prompt === "string" ? question.prompt : "",
            stem,
            options,
            answer:
              rawAnswer >= 0 && rawAnswer < options.length ? rawAnswer : 0,
            explanation:
              typeof question.explanation === "string"
                ? question.explanation
                : "",
            reviewTerm:
              typeof question.review_term === "string" &&
              question.review_term.trim()
                ? question.review_term
                : stem,
            reviewMeaningZh:
              typeof question.review_meaning_zh === "string"
                ? question.review_meaning_zh
                : "",
            generated: true,
          };
        })
        .filter((question) => question.stem.trim() && question.options.length >= 2);
      if (mapped.length === 0) {
        throw new Error("AI 未返回有效练习题");
      }
      setGeneratedByPoint((current) => ({
        ...current,
        [targetPoint.id]: [...(current[targetPoint.id] ?? []), ...mapped],
      }));
      setPracticeNoticeByPoint((current) => ({
        ...current,
        [targetPoint.id]: "AI 已追加 3 道新练习，可继续作答、查看解析或加入今日复习。",
      }));
    } catch (error) {
      setPracticeErrorByPoint((current) => ({
        ...current,
        [targetPoint.id]:
          error instanceof ApiError
            ? error.message
            : "生成新练习失败，请稍后重试。",
      }));
    } finally {
      setGeneratingPointId(null);
    }
  };

  const renderExercise = (
    targetPoint: GrammarPoint,
    exercise: GrammarExercise,
    questionIndex: number,
  ) => {
    const selected = answers[exercise.id];
    const answered = selected !== undefined;
    const correct = answered && selected === exercise.answer;
    const normalized = exercise.reviewTerm.toLocaleLowerCase();
    const added = addedTerms.has(normalized);
    const adding = addingTerm === normalized;
    const correctKey = `grammar:exercise:${exercise.id}:correct`;
    const spokenAnswer = buildSpokenAnswer(exercise);

    return (
      <div key={exercise.id} className="grammar-question">
        <div className="flex items-start gap-2.5">
          <span className="grammar-question-index">Q{questionIndex + 1}</span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <p className="text-[11.5px] font-semibold leading-5 text-[var(--fg)]">
                {exercise.prompt}
              </p>
              {exercise.generated && (
                <span className="grammar-generated-badge">AI 新题</span>
              )}
            </div>
            <div className="grammar-question-stem">{exercise.stem}</div>
          </div>
          {answered && (
            <span
              className={`grammar-answer-badge ${
                correct
                  ? "grammar-answer-badge-correct"
                  : "grammar-answer-badge-wrong"
              }`}
            >
              {correct ? "正确" : "再想想"}
            </span>
          )}
        </div>

        <div className="mt-2.5 space-y-1.5">
          {exercise.options.map((option, optionIndex) => {
            const isCorrectOption = optionIndex === exercise.answer;
            const isSelectedWrong =
              answered && optionIndex === selected && !isCorrectOption;
            const optionKey = `grammar:exercise:${exercise.id}:option-${optionIndex}`;
            const letter = String.fromCharCode(65 + optionIndex);

            return (
              <div
                key={`${exercise.id}-${option}`}
                className="grammar-option-row"
              >
                <button
                  type="button"
                  disabled={answered}
                  onClick={() =>
                    answerExercise(targetPoint, exercise, optionIndex)
                  }
                  className={`grammar-option ${
                    answered && isCorrectOption
                      ? "grammar-option-correct"
                      : isSelectedWrong
                        ? "grammar-option-wrong"
                        : answered
                          ? "grammar-option-muted"
                          : ""
                  }`}
                >
                  <span className="grammar-option-letter">{letter}</span>
                  <span className="min-w-0 flex-1 text-left">{option}</span>
                  {answered && isCorrectOption && (
                    <Check size={13} className="shrink-0" />
                  )}
                  {isSelectedWrong && (
                    <XCircle size={13} className="shrink-0" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onSpeak(option, 0.9, optionKey, lang)}
                  className={`grammar-option-speak ${
                    speakingKey === optionKey ? "round-play-active" : ""
                  }`}
                  aria-label={`点读选项 ${letter}：${option}`}
                >
                  <Volume2 size={12} />
                </button>
              </div>
            );
          })}
        </div>

        {answered && (
          <div
            className={`grammar-explanation ${
              correct
                ? "grammar-explanation-correct"
                : "grammar-explanation-wrong"
            }`}
          >
            <div className="flex items-start gap-2">
              {correct ? (
                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-[rgb(var(--success-rgb))]"
                />
              ) : (
                <XCircle size={15} className="mt-0.5 shrink-0 text-rose-400" />
              )}
              <div className="min-w-0">
                <p className="text-[10.5px] font-bold text-[var(--fg)]">
                  {correct ? "答对了" : "正确答案"}：
                  {exercise.options[exercise.answer]}
                </p>
                <p className="mt-1 text-[10.5px] leading-5 text-[rgba(var(--fg-rgb),0.55)]">
                  {exercise.explanation}
                </p>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => onSpeak(spokenAnswer, 0.9, correctKey, lang)}
                className={`grammar-mini-action ${
                  speakingKey === correctKey ? "grammar-mini-action-active" : ""
                }`}
                aria-label={`点读正确句：${spokenAnswer}`}
              >
                <Volume2 size={11} />
                点读正确句
              </button>
              <AddToReviewButton
                added={added}
                adding={adding}
                onAdd={() =>
                  onAddToReview({
                    term: exercise.reviewTerm,
                    meaningZh: exercise.reviewMeaningZh,
                    exampleSentence: exercise.reviewTerm,
                  })
                }
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderPointDetail = (targetPoint: GrammarPoint) => {
    const mindset = NATIVE_MINDSETS[lang][targetPoint.id];
    const generated = generatedByPoint[targetPoint.id] ?? [];
    const allExercises = [...targetPoint.exercises, ...generated];
    const answeredCount = allExercises.filter(
      (exercise) => answers[exercise.id] !== undefined,
    ).length;
    const correctCount = allExercises.filter(
      (exercise) => answers[exercise.id] === exercise.answer,
    ).length;
    const total = allExercises.length;
    const allAnswered = answeredCount === total;
    const generating = generatingPointId === targetPoint.id;
    const practiceError = practiceErrorByPoint[targetPoint.id];
    const practiceNotice = practiceNoticeByPoint[targetPoint.id];
    const pointIndex =
      allPoints.findIndex((item) => item.id === targetPoint.id) + 1;

    return (
      <article className="grammar-card">
        <div className="flex items-start gap-3">
          <span className="grammar-index">
            {String(pointIndex).padStart(2, "0")}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="text-[18px] font-bold leading-7 text-[var(--fg)]">
              {targetPoint.title}
            </h1>
            <p className="mt-2 text-[11.5px] leading-6 text-[rgba(var(--fg-rgb),0.55)]">
              {targetPoint.explanation}
            </p>
          </div>
        </div>

        <div className="grammar-mindset mt-3">
          <div className="grammar-mindset-head">
            <Brain size={12} className="text-[var(--accent)]" />
            <span>中式直觉 vs 母语者思维</span>
          </div>
          <div className="grammar-mindset-grid">
            <div className="grammar-mindset-cell grammar-mindset-cn">
              <span className="grammar-mindset-label">中式直觉</span>
              <p>{mindset.chineseIntuition}</p>
            </div>
            <div className="grammar-mindset-cell grammar-mindset-native">
              <span className="grammar-mindset-label">母语者脑内画面</span>
              <p>{mindset.nativeMindset}</p>
            </div>
          </div>
          <div className="grammar-mindset-image">
            <Sparkles size={11} className="shrink-0 text-[var(--accent)]" />
            <p>
              <span className="font-bold">脑内画面：</span>
              {mindset.mentalImage}
            </p>
          </div>
        </div>

        <div className="grammar-formula mt-3">
          <span className="text-[8px] font-bold tracking-[0.14em] text-[rgba(var(--fg-rgb),0.32)]">
            造句公式
          </span>
          <p className="mt-1 text-[12px] font-semibold leading-5 text-[var(--accent)]">
            {targetPoint.formula}
          </p>
        </div>

        <div className="grammar-speaking-tip mt-2.5">
          <MessageCircleMore
            size={12}
            className="mt-0.5 shrink-0 text-[var(--accent)]"
          />
          <p className="text-[10px] leading-4 text-[rgba(var(--fg-rgb),0.46)]">
            <span className="font-bold text-[rgba(var(--fg-rgb),0.62)]">
              口语提醒：
            </span>
            {targetPoint.speakingTip}
          </p>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {targetPoint.mistakes.map((mistake) => (
            <div
              key={`${mistake.wrong}-${mistake.right}`}
              className="grammar-mistake"
            >
              <span className="flex items-center gap-1 text-[8px] font-bold tracking-[0.1em] text-rose-500/70">
                <AlertTriangle size={9} />
                容易说错
              </span>
              <p className="mt-1 line-through decoration-rose-400/35 text-[10px] leading-4 text-[rgba(var(--fg-rgb),0.42)]">
                {mistake.wrong}
              </p>
              <p className="mt-0.5 text-[11px] font-semibold leading-4 text-[rgb(var(--success-rgb))]">
                {mistake.right}
              </p>
              <p className="mt-1 text-[9px] leading-4 text-[rgba(var(--fg-rgb),0.34)]">
                {mistake.why}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-3 space-y-1.5">
          {targetPoint.examples.map((example) =>
            renderExample(targetPoint, example),
          )}
        </div>

        <section
          className="grammar-practice mt-3"
          aria-label={`${targetPoint.title} 随堂巩固练习`}
        >
          <div className="grammar-practice-head">
            <div className="flex items-start gap-2">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.18)] bg-[rgba(var(--accent-rgb),0.07)] text-[var(--accent)]">
                <CircleHelp size={13} />
              </span>
              <div>
                <p className="text-[10.5px] font-bold tracking-[0.06em] text-[var(--fg)]">
                  随堂巩固练习
                </p>
                <p className="mt-0.5 text-[9px] leading-4 text-[rgba(var(--fg-rgb),0.36)]">
                  逐题选择，选完立即展开详细解析；答错会自动加入今日复习。
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`grammar-score ${
                  allAnswered ? "grammar-score-done" : ""
                }`}
                aria-live="polite"
              >
                {scoreLabel(answeredCount, correctCount, total)}
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => resetPoint(targetPoint)}
                  className="grammar-retry"
                >
                  <RotateCcw size={10} />
                  重新练习
                </button>
              )}
              <button
                type="button"
                disabled={generatingPointId !== null}
                onClick={() => handleGeneratePractice(targetPoint)}
                className="grammar-generate-button"
              >
                {generating ? (
                  <LoaderCircle size={11} className="animate-spin" />
                ) : (
                  <Sparkles size={11} />
                )}
                {generating
                  ? "正在生成 3 道新练习…"
                  : generated.length > 0
                    ? "再生成 3 道新练习"
                    : "生成 3 道新练习"}
              </button>
            </div>
          </div>

          {practiceError && (
            <div
              className="grammar-generate-error mt-2 flex flex-wrap items-center justify-between gap-2"
              role="alert"
            >
              <span className="min-w-0 flex-1">{practiceError}</span>
              <button
                type="button"
                disabled={generatingPointId !== null}
                onClick={() => handleGeneratePractice(targetPoint)}
                className="grammar-generate-retry"
              >
                <RotateCcw size={10} />
                重试生成
              </button>
            </div>
          )}
          {practiceNotice && !practiceError && (
            <div className="grammar-generate-notice mt-2" role="status">
              {practiceNotice}
            </div>
          )}

          <div className="mt-2.5 space-y-2">
            {allExercises.map((exercise, questionIndex) =>
              renderExercise(targetPoint, exercise, questionIndex),
            )}
          </div>

          {allAnswered && (
            <div className="grammar-practice-done">
              <Sparkles size={13} className="text-[var(--accent)]" />
              <p>
                本点完成：答对 <strong>{correctCount}</strong> / {total} 题。
                {correctCount === total
                  ? "全部正确，可以返回模块选择下一个语法点。"
                  : "先看错题解析，再点“重新练习”巩固一次。"}
              </p>
            </div>
          )}
        </section>
      </article>
    );
  };

  return (
    <div ref={rootRef} className="mx-auto w-full max-w-6xl px-3 pb-10 pt-4 sm:px-5 sm:pt-5">
      {level === 1 && (
        <>
          <header className="module-hero relative overflow-hidden rounded-[24px] border border-[rgba(var(--fg-rgb),0.08)] p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-[rgba(var(--accent-rgb),0.2)] bg-[rgba(var(--accent-rgb),0.08)] text-[var(--accent)]">
                <BookOpenText size={18} />
              </span>
              <div>
                <p className="eyebrow">GRAMMAR LAB · RELATION MAP</p>
                <h1 className="mt-1 text-[22px] font-bold tracking-tight text-[var(--fg)] sm:text-[27px]">
                  {guide.title}
                </h1>
                <p className="mt-2 max-w-2xl text-[11px] leading-5 text-[rgba(var(--fg-rgb),0.46)] sm:text-[12px]">
                  从全局关联总图出发，点击模块下钻到细目，再进入语法点、母语者思维与随堂练习；每一步都可以返回上一层。
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <span className="grammar-stat-chip">
                    {guide.chapters.length} 个模块
                  </span>
                  <span className="grammar-stat-chip">{totalPoints} 个语法点</span>
                  <span className="grammar-stat-chip">{totalExercises} 道练习</span>
                </div>
              </div>
            </div>
          </header>
          <ModuleOverviewGraph
            guide={guide}
            lang={lang}
            onOpenModule={openModule}
          />
        </>
      )}

      {level > 1 && chapter && (
        <>
          <div className="grammar-nav-bar">
            <button
              type="button"
              onClick={goBack}
              className="grammar-back-button"
            >
              <ArrowLeft size={13} />
              返回上一层
            </button>
            <nav className="grammar-breadcrumb" aria-label="语法层级路径">
              <button type="button" onClick={goHome}>
                语法总图
              </button>
              <ChevronRight size={11} />
              {point ? (
                <>
                  <button type="button" onClick={() => setPointId(null)}>
                    {stripChapterPrefix(chapter.title)}
                  </button>
                  <ChevronRight size={11} />
                  <span aria-current="page">{point.title}</span>
                </>
              ) : (
                <span aria-current="page">
                  {stripChapterPrefix(chapter.title)}
                </span>
              )}
            </nav>
          </div>

          {level === 2 && (
            <ModuleDetailMap
              chapter={chapter}
              index={chapterIndex}
              onOpenPoint={openPoint}
            />
          )}

          {level === 3 && point && (
            <div className="mt-3">{renderPointDetail(point)}</div>
          )}
        </>
      )}
    </div>
  );
}
