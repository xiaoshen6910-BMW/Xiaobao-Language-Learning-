"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Lightbulb,
  LoaderCircle,
  Plus,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";

import {
  POS_EXERCISE_TYPE_LABELS,
  POS_GUIDE_BLOCKS,
  POS_GUIDE_EXERCISES,
  POS_GUIDE_INTRO,
  POS_GUIDE_METHOD_STEPS,
  type PosExample,
  type PosExercise,
  type PosExerciseType,
} from "@/data/posGuide";
import { ApiError, generateGrammarPractice } from "@/lib/api";
import { buildSpokenAnswer } from "@/lib/exerciseSpeech";
import { isRecord } from "@/lib/sanitize";
import type { Lang } from "@/lib/types";

interface PartsOfSpeechLabProps {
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

const TYPE_ORDER: PosExerciseType[] = [
  "suffix",
  "slot",
  "multi",
  "family",
  "ai",
];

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
      {added ? "已在词库" : "+ 加入今日复习"}
    </button>
  );
}

function ExampleRow({
  example,
  index,
  contextKey,
  lang,
  speakingKey,
  onSpeak,
}: {
  example: PosExample;
  index: number;
  contextKey: string;
  lang: Lang;
  speakingKey: string | null;
  onSpeak: (text: string, rate: number, key: string, lang: Lang) => void;
}) {
  const normalKey = `pos:${contextKey}:${index}:normal`;
  const slowKey = `pos:${contextKey}:${index}:slow`;

  return (
    <div className="pos-example-row">
      <div className="pos-example-text min-w-0 flex-1">
        <p className="text-[11px] font-semibold leading-5 text-[var(--fg)]">
          {example.text}
        </p>
        <p className="mt-0.5 text-[9.5px] leading-4 text-[rgba(var(--fg-rgb),0.48)]">
          {example.meaningZh}
          {example.note ? ` · ${example.note}` : ""}
        </p>
      </div>
      <div className="pos-example-actions flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => onSpeak(example.text, 1, normalKey, lang)}
          className={`pos-speak-btn ${
            speakingKey === normalKey ? "pos-speak-btn-active" : ""
          }`}
          aria-label={`1.0 倍速点读：${example.text}`}
        >
          <Volume2 size={11} />
          1.0x
        </button>
        <button
          type="button"
          onClick={() => onSpeak(example.text, 0.75, slowKey, lang)}
          className={`pos-speak-btn ${
            speakingKey === slowKey ? "pos-speak-btn-active" : ""
          }`}
          aria-label={`0.75 倍速点读：${example.text}`}
        >
          <Volume2 size={11} />
          0.75x
        </button>
      </div>
    </div>
  );
}

export function PartsOfSpeechLab({
  lang,
  speakingKey,
  addedTerms,
  addingTerm,
  onSpeak,
  onAddToReview,
}: PartsOfSpeechLabProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [extraExercises, setExtraExercises] = useState<PosExercise[]>([]);
  const [activeType, setActiveType] = useState<"all" | PosExerciseType>("all");
  const [generating, setGenerating] = useState(false);
  const [practiceError, setPracticeError] = useState<string | null>(null);
  const [practiceNotice, setPracticeNotice] = useState<string | null>(null);

  const allExercises = useMemo(
    () => [...POS_GUIDE_EXERCISES, ...extraExercises],
    [extraExercises],
  );
  const typeOptions = useMemo(
    () =>
      TYPE_ORDER.filter((type) =>
        allExercises.some((exercise) => exercise.type === type),
      ),
    [allExercises],
  );
  const visibleExercises =
    activeType === "all"
      ? allExercises
      : allExercises.filter((exercise) => exercise.type === activeType);
  const answeredCount = allExercises.filter(
    (exercise) => answers[exercise.id] !== undefined,
  ).length;
  const correctCount = allExercises.filter(
    (exercise) => answers[exercise.id] === exercise.answer,
  ).length;
  const totalCount = allExercises.length;
  const progressPercent =
    totalCount > 0 ? Math.round((answeredCount / totalCount) * 100) : 0;
  const allAnswered = totalCount > 0 && answeredCount === totalCount;

  const answerExercise = (exercise: PosExercise, optionIndex: number) => {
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
        meaningZh: exercise.reviewMeaningZh,
        exampleSentence: exercise.reviewTerm,
      });
    }
  };

  const resetExercises = () => {
    setAnswers({});
    setPracticeNotice(null);
    setPracticeError(null);
  };

  const handleGenerate = async () => {
    if (generating) {
      return;
    }
    setGenerating(true);
    setPracticeError(null);
    setPracticeNotice(null);
    const existingStems = allExercises
      .map((exercise) => exercise.stem.trim())
      .filter(Boolean)
      .slice(-35);
    try {
      const response = await generateGrammarPractice({
        lang: "en",
        moduleTitle: POS_GUIDE_INTRO.title,
        pointTitle: "综合词性判断练习（词尾 + 句子坑位 + 语境搭配）",
        pointFormula: "看词尾规律 + 看句子坑位 + 结合语境搭配",
        pointExplanation:
          "请围绕“如何判断英语单词词性”出题，混合覆盖四类题型：1）看词尾后缀猜词性（需包含 -ly 形容词陷阱或跨界词尾）；2）看句子坑位定位词性（冠词/形容词/介词后名词位，情态动词或 to 后动词位，be 或感官系动词后形容词位，修饰动词/形容词或句首副词位）；3）一词多性/兼类词语境辨析（如 book/water/talk/park/plan/work 等）；4）同词族变形与长句综合应用（名词/动词/形容词/副词正确形式）。每题必须提供完整目标语言句子、3～4 个互不重复选项、0-based 正确答案索引、详细中文解析（说明词尾线索、句子坑位线索、干扰项错因以及听/说实战注意点）、review_term（正确完整句）和 review_meaning_zh。",
        existingStems,
        count: 5,
      });
      const batchNumber = Math.floor(extraExercises.length / 5) + 1;
      const rawQuestions: unknown[] = Array.isArray(response?.questions)
        ? response.questions
        : [];
      const mapped: PosExercise[] = rawQuestions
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
            id: `pos-ai-${batchNumber}-${index + 1}-${
              typeof question.id === "string" && question.id
                ? question.id
                : index + 1
            }`,
            type: "ai" as const,
            typeLabel: POS_EXERCISE_TYPE_LABELS.ai,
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
          };
        })
        .filter((question) => question.stem.trim() && question.options.length >= 2);
      if (mapped.length === 0) {
        throw new Error("AI 未返回有效练习题");
      }
      setExtraExercises((current) => [...current, ...mapped]);
      setPracticeNotice(
        "AI 已追加 5 道词性判断练习，可继续作答、查看解析或加入今日复习。",
      );
    } catch (error) {
      setPracticeError(
        error instanceof ApiError
          ? error.message
          : "生成新练习失败，请稍后重试。",
      );
    } finally {
      setGenerating(false);
    }
  };

  const renderExercise = (exercise: PosExercise, questionIndex: number) => {
    const selected = answers[exercise.id];
    const answered = selected !== undefined;
    const correct = answered && selected === exercise.answer;
    const normalized = exercise.reviewTerm.toLocaleLowerCase();
    const added = addedTerms.has(normalized);
    const adding = addingTerm === normalized;
    const spokenAnswer = buildSpokenAnswer({
      stem: exercise.stem,
      options: exercise.options,
      answer: exercise.answer,
      reviewTerm: exercise.reviewTerm,
    });
    const normalKey = `pos:${exercise.id}:sentence:normal`;
    const slowKey = `pos:${exercise.id}:sentence:slow`;

    return (
      <article key={exercise.id} className="pos-question">
        <div className="flex items-start gap-2.5">
          <span className="grammar-question-index">
            Q{questionIndex + 1}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="pos-type-badge">{exercise.typeLabel}</span>
              {exercise.type === "ai" && (
                <span className="grammar-generated-badge">AI 新题</span>
              )}
            </div>
            <p className="mt-1 text-[11.5px] font-semibold leading-5 text-[var(--fg)]">
              {exercise.prompt}
            </p>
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

        <div className="pos-sentence-audio mt-2.5">
          <span className="text-[9px] font-bold uppercase tracking-[0.08em] text-[rgba(var(--fg-rgb),0.4)]">
            完整句点读
          </span>
          <button
            type="button"
            onClick={() => onSpeak(spokenAnswer, 1, normalKey, lang)}
            className={`pos-sentence-speak ${
              speakingKey === normalKey ? "pos-sentence-speak-active" : ""
            }`}
            aria-label={`1.0 倍速点读完整句：${spokenAnswer}`}
          >
            <Volume2 size={11} />
            1.0x
          </button>
          <button
            type="button"
            onClick={() => onSpeak(spokenAnswer, 0.75, slowKey, lang)}
            className={`pos-sentence-speak ${
              speakingKey === slowKey ? "pos-sentence-speak-active" : ""
            }`}
            aria-label={`0.75 倍速点读完整句：${spokenAnswer}`}
          >
            <Volume2 size={11} />
            0.75x
          </button>
        </div>

        <div className="mt-2.5 space-y-1.5">
          {exercise.options.map((option, optionIndex) => {
            const isCorrectOption = optionIndex === exercise.answer;
            const isSelectedWrong =
              answered && optionIndex === selected && !isCorrectOption;
            const letter = String.fromCharCode(65 + optionIndex);
            return (
              <div key={`${exercise.id}-${option}`} className="grammar-option-row">
                <button
                  type="button"
                  disabled={answered}
                  onClick={() => answerExercise(exercise, optionIndex)}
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
              </div>
            );
          })}
        </div>

        {answered && (
          <div
            className={`pos-explanation ${
              correct ? "pos-explanation-correct" : "pos-explanation-wrong"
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
                <p className="pos-full-sentence mt-1">{spokenAnswer}</p>
                <p className="mt-0.5 text-[9.5px] leading-4 text-[rgba(var(--fg-rgb),0.45)]">
                  {exercise.reviewMeaningZh}
                </p>
                <p className="mt-1.5 text-[10.5px] leading-5 text-[rgba(var(--fg-rgb),0.55)]">
                  {exercise.explanation}
                </p>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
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
      </article>
    );
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-3 pb-14 pt-4 sm:px-5 sm:pt-5">
      <header className="module-hero relative overflow-hidden rounded-[24px] border border-[rgba(var(--fg-rgb),0.08)] p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-[rgba(var(--accent-rgb),0.2)] bg-[rgba(var(--accent-rgb),0.08)] text-[var(--accent)]">
            <Lightbulb size={18} />
          </span>
          <div>
            <p className="eyebrow">ENGLISH POS GUIDE · LISTEN · SPEAK · READ</p>
            <h1 className="mt-1 text-[22px] font-bold tracking-tight text-[var(--fg)] sm:text-[27px]">
              {POS_GUIDE_INTRO.title}
            </h1>
            <p className="mt-2 max-w-3xl text-[11px] leading-5 text-[rgba(var(--fg-rgb),0.46)] sm:text-[12px]">
              {POS_GUIDE_INTRO.subtitle}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <span className="grammar-stat-chip">4 大系统板块</span>
              <span className="grammar-stat-chip">
                {POS_GUIDE_EXERCISES.length}+ 道内置梯度练习
              </span>
              <span className="grammar-stat-chip">每次可再生成 5 道新题</span>
            </div>
          </div>
        </div>
        <div className="mt-3 grid gap-1.5 md:grid-cols-3">
          {POS_GUIDE_INTRO.valuePoints.map((point) => (
            <div key={point} className="pos-hero-note">
              {point}
            </div>
          ))}
        </div>
      </header>

      <section className="pos-section mt-4" aria-label="核心心法">
        <div className="pos-section-heading">
          <p className="eyebrow">CORE METHOD</p>
          <h2>核心心法：三步判断词性</h2>
          <p>
            不靠死记孤立词性标签：先看词尾规律，再看句子坑位，最后结合语境搭配验证。听的时候抓主干动作与对象，读长句时先切出修饰关系。
          </p>
        </div>
        <div className="pos-method-grid mt-3">
          {POS_GUIDE_METHOD_STEPS.map((step, stepIndex) => (
            <div key={step.id} className="pos-method-card">
              <div className="flex items-center gap-2">
                <span className="grammar-chapter-number">
                  {String(stepIndex + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[13px] font-bold text-[var(--fg)]">
                  {step.title}
                </h3>
              </div>
              <p className="mt-2 text-[10px] leading-5 text-[rgba(var(--fg-rgb),0.5)]">
                {step.description}
              </p>
              <div className="mt-2 space-y-1.5">
                {step.examples.map((example, exampleIndex) => (
                  <ExampleRow
                    key={`${step.id}-${example.text}`}
                    example={example}
                    index={exampleIndex}
                    contextKey={step.id}
                    lang={lang}
                    speakingKey={speakingKey}
                    onSpeak={onSpeak}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-4 space-y-4">
        {POS_GUIDE_BLOCKS.map((block, blockIndex) => (
          <section
            key={block.id}
            className="pos-block"
            aria-label={block.title}
          >
            <div className="flex items-start gap-3">
              <span className="grammar-chapter-number">
                {String(blockIndex + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="eyebrow">{block.subtitle}</p>
                <h2 className="mt-1 text-[17px] font-bold tracking-tight text-[var(--fg)]">
                  {block.title}
                </h2>
                <p className="mt-1.5 text-[10.5px] leading-5 text-[rgba(var(--fg-rgb),0.48)]">
                  {block.explanation}
                </p>
              </div>
            </div>

            <div className="mt-3 space-y-3">
              {block.rules.map((rule, ruleIndex) => (
                <div key={rule.id} className="pos-rule">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="pos-rule-index">
                      {blockIndex + 1}.{ruleIndex + 1}
                    </span>
                    <h3 className="text-[12.5px] font-bold text-[var(--fg)]">
                      {rule.title}
                    </h3>
                  </div>
                  <p className="pos-pattern mt-1.5">{rule.pattern}</p>
                  <p className="mt-1.5 text-[10px] leading-5 text-[rgba(var(--fg-rgb),0.48)]">
                    {rule.explanation}
                  </p>
                  <div className="mt-2 space-y-1.5">
                    {rule.examples.map((example, exampleIndex) => (
                      <ExampleRow
                        key={`${rule.id}-${example.text}`}
                        example={example}
                        index={exampleIndex}
                        contextKey={rule.id}
                        lang={lang}
                        speakingKey={speakingKey}
                        onSpeak={onSpeak}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pos-pitfalls mt-3">
              <div className="flex items-center gap-1.5">
                <AlertTriangle size={12} className="text-amber-400" />
                <p className="text-[10px] font-bold text-[var(--fg)]">
                  防踩坑提醒
                </p>
              </div>
              <ul className="mt-1.5 space-y-1">
                {block.pitfalls.map((pitfall) => (
                  <li
                    key={pitfall}
                    className="text-[9.5px] leading-4 text-[rgba(var(--fg-rgb),0.52)]"
                  >
                    · {pitfall}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <section className="pos-practice mt-5" aria-label="词性判断练习">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="eyebrow">PRACTICE · 4 QUESTION TYPES</p>
            <h2 className="mt-1 text-[19px] font-bold tracking-tight text-[var(--fg)]">
              词性判断梯度练习
            </h2>
            <p className="mt-1 text-[10.5px] leading-5 text-[rgba(var(--fg-rgb),0.46)]">
              内置 {POS_GUIDE_EXERCISES.length} 道题，覆盖词尾后缀、句子坑位、兼类词辨析和词族变形；选完立即批改并展开详细解析，答错自动加入今日复习。
            </p>
          </div>
          <button
            type="button"
            onClick={handleGenerate}
            disabled={generating}
            className="pos-generate-btn"
          >
            {generating ? (
              <LoaderCircle size={13} className="animate-spin" />
            ) : (
              <Sparkles size={13} />
            )}
            {generating ? "正在生成 5 道新练习…" : "再生成 5 道新练习"}
          </button>
        </div>

        <div className="pos-progress-card mt-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold text-[rgba(var(--fg-rgb),0.52)]">
              <span>
                已答 {answeredCount} / {totalCount} 题
              </span>
              <span>·</span>
              <span>
                正确 {correctCount} 题
              </span>
              <span>·</span>
              <span>进度 {progressPercent}%</span>
            </div>
            <button
              type="button"
              onClick={resetExercises}
              className="pos-reset-btn"
              disabled={answeredCount === 0}
            >
              <RotateCcw size={11} />
              重新练习
            </button>
          </div>
          <div className="pos-progress-track mt-2">
            <div
              className="pos-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          {allAnswered && (
            <div className="grammar-practice-done mt-2">
              <Sparkles size={13} className="text-[var(--accent)]" />
              <p>
                全部完成：答对 <strong>{correctCount}</strong> / {totalCount}{" "}
                题。
                {correctCount === totalCount
                  ? "四类题型都掌握得很稳，可以点击“再生成 5 道新练习”继续挑战。"
                  : "先看错题解析，把词尾线索和句子坑位线索对照一次，再点“重新练习”。"}
              </p>
            </div>
          )}
        </div>

        {typeOptions.length > 0 && (
          <div
            className="pos-type-filter mt-3"
            role="group"
            aria-label="按题型筛选练习"
          >
            <button
              type="button"
              onClick={() => setActiveType("all")}
              className={`pos-type-chip ${
                activeType === "all" ? "pos-type-chip-active" : ""
              }`}
              aria-pressed={activeType === "all"}
            >
              全部 {allExercises.length}
            </button>
            {typeOptions.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setActiveType(type)}
                className={`pos-type-chip ${
                  activeType === type ? "pos-type-chip-active" : ""
                }`}
                aria-pressed={activeType === type}
              >
                {POS_EXERCISE_TYPE_LABELS[type]}{" "}
                {allExercises.filter((exercise) => exercise.type === type).length}
              </button>
            ))}
          </div>
        )}

        {practiceError && (
          <div className="pos-generate-error mt-3" role="alert">
            <AlertTriangle size={13} className="mt-0.5 shrink-0" />
            <span className="min-w-0 flex-1">{practiceError}</span>
            <button
              type="button"
              disabled={generating}
              onClick={handleGenerate}
              className="pos-generate-retry"
            >
              <RotateCcw size={10} />
              重试生成
            </button>
          </div>
        )}
        {practiceNotice && !practiceError && (
          <div className="grammar-generate-notice mt-3" role="status">
            {practiceNotice}
          </div>
        )}

        <div className="mt-3 space-y-2.5">
          {visibleExercises.map((exercise) =>
            renderExercise(
              exercise,
              allExercises.findIndex((item) => item.id === exercise.id),
            ),
          )}
        </div>
      </section>
    </div>
  );
}
