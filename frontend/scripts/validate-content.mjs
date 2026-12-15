import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tsc = join(root, "node_modules", "typescript", "bin", "tsc");

function compile(entry, outputFile) {
  const outDir = mkdtempSync(join(tmpdir(), "mingle-content-"));
  execFileSync(
    process.execPath,
    [
      tsc,
      entry,
      "--outDir",
      outDir,
      "--module",
      "commonjs",
      "--target",
      "es2020",
      "--moduleResolution",
      "node",
      "--esModuleInterop",
      "--skipLibCheck",
    ],
    { cwd: root, stdio: "inherit" },
  );
  return { module: require(join(outDir, outputFile)), outDir };
}

const vocabularyBuild = compile(
  "data/vocabularyLibrary.ts",
  "vocabularyLibrary.js",
);
const grammarBuild = compile("data/grammar/index.ts", "index.js");
const posGuideBuild = compile("data/posGuide.ts", "posGuide.js");
const pronunciationBuild = compile(
  "data/pronunciationGuide.ts",
  "pronunciationGuide.js",
);

const { VOCABULARY, VOCAB_CATEGORIES, VOCAB_LEVELS } =
  vocabularyBuild.module;
const {
  GRAMMAR_GUIDES,
  GRAMMAR_MODULE_CARD_EDGES,
  GRAMMAR_MODULE_EDGES,
  GRAMMAR_MODULE_META,
  MODULE_EDGE_ARROWS,
  MODULE_EDGE_DESCRIPTIONS,
  MODULE_EDGE_LABELS,
  NATIVE_MINDSETS,
} = grammarBuild.module;
const {
  POS_EXERCISE_TYPE_LABELS,
  POS_GUIDE_BLOCKS,
  POS_GUIDE_EXERCISES,
  POS_GUIDE_METHOD_STEPS,
} = posGuideBuild.module;
const { PRONUNCIATION_GUIDES } = pronunciationBuild.module;

const rootsBuild = require(
  join(vocabularyBuild.outDir, "vocabulary", "roots.js"),
);
const { VOCAB_ROOTS, getRootById } = rootsBuild;

const TARGETS = {
  en: {
    total: 5000,
    levels: { basic: 1200, ielts: 2000, toefl: 1800 },
    minimumPerLevelTheme: 120,
  },
  ko: {
    total: 5000,
    levels: { basic: 1200, daily: 2000, intermediate: 1800 },
    minimumPerLevelTheme: 120,
  },
};

const REQUIRED_GRAMMAR_POINTS = {
  ko: {
    "ko-1-1": ["谓语", "收尾"],
    "ko-1-2": ["谓词结尾", "礼貌"],
    "ko-2-1": ["话题", "主体"],
    "ko-3-1": ["아요", "어요", "해요"],
    "ko-6-1": ["原因"],
    "ko-7-1": ["해요体"],
    "ko-7-2": ["습니다"],
    "ko-7-3": ["半语"],
  },
  en: {
    "en-1-5": ["双宾语"],
    "en-1-6": ["宾语补足语"],
    "en-2-6": ["used to"],
    "en-2-7": ["频率副词", "现在进行时"],
    "en-3-5": ["焦点", "被动", "时态"],
    "en-3-6": ["一般过去时", "现在完成时"],
    "en-4-6": ["might", "may", "must be", "can't be"],
    "en-4-7": ["should have", "could have"],
    "en-5-5": ["语境", "可数"],
    "en-5-6": ["反身代词"],
    "en-5-7": ["one", "it"],
    "en-6-4": ["for", "since", "by", "until"],
    "en-6-5": ["above", "below", "over", "under", "inside", "outside"],
    "en-6-6": ["固定搭配"],
    "en-7-2": ["助动词分工"],
    "en-7-5": ["程度修饰", "对比句型"],
    "en-7-6": ["How long", "How often", "How far", "How much"],
    "en-7-7": ["Me too", "Neither"],
    "en-7-8": ["反义疑问句"],
    "en-8-2": ["省略", "听"],
    "en-8-6": ["存在", "评价"],
    "en-8-7": ["so (that)", "目的"],
    "en-8-8": ["though", "句末"],
    "en-8-9": ["Well", "Actually", "You know", "By the way", "Anyway", "话语标记"],
  },
};

const errors = [];

function validateVocabulary(lang) {
  const entries = VOCABULARY[lang];
  const levels = VOCAB_LEVELS[lang];
  const target = TARGETS[lang];
  const levelCounts = Object.fromEntries(levels.map((level) => [level.id, 0]));
  const matrixCounts = {};

  for (const entry of entries) {
    levelCounts[entry.level] = (levelCounts[entry.level] ?? 0) + 1;
    const key = `${entry.level}:${entry.category}`;
    matrixCounts[key] = (matrixCounts[key] ?? 0) + 1;
  }

  console.log(`\n=== ${lang === "en" ? "English" : "Korean"} vocabulary ===`);
  console.log(`Total: ${entries.length}`);
  console.table(
    levels.map((level) => ({
      Level: level.id,
      Label: level.label,
      Count: levelCounts[level.id] ?? 0,
      Target: target.levels[level.id],
    })),
  );
  console.table(
    VOCAB_CATEGORIES.map((category) => {
      const row = { Theme: category.id };
      for (const level of levels) {
        row[level.short] = matrixCounts[`${level.id}:${category.id}`] ?? 0;
      }
      return row;
    }),
  );

  if (entries.length < target.total) {
    errors.push(`${lang}: total ${entries.length} < ${target.total}`);
  }
  for (const level of levels) {
    const count = levelCounts[level.id] ?? 0;
    if (count < target.levels[level.id]) {
      errors.push(
        `${lang}/${level.id}: ${count} < ${target.levels[level.id]}`,
      );
    }
    for (const category of VOCAB_CATEGORIES) {
      const cell = matrixCounts[`${level.id}:${category.id}`] ?? 0;
      if (cell < target.minimumPerLevelTheme) {
        errors.push(
          `${lang}/${level.id}/${category.id}: ${cell} < ${target.minimumPerLevelTheme}`,
        );
      }
    }
  }

  const seen = new Map();
  const seenExamples = new Map();
  const multiSenseEntries = [];
  let senseCount = 0;
  for (const entry of entries) {
    const key = entry.term.trim().toLocaleLowerCase();
    if (seen.has(key)) {
      const previous = seen.get(key);
      errors.push(
        `${lang}: duplicate term "${entry.term}" (${previous.level}/${previous.category} vs ${entry.level}/${entry.category})`,
      );
    }
    seen.set(key, entry);
    const exampleKey = entry.example.trim().toLocaleLowerCase();
    if (!entry.senses?.length) {
      if (seenExamples.has(exampleKey)) {
        errors.push(
          `${lang}: duplicate example "${entry.example}" (${seenExamples.get(exampleKey)} vs ${entry.term})`,
        );
      }
      seenExamples.set(exampleKey, entry.id);
    }
    for (const field of [
      "term",
      "phonetic_hint",
      "pos",
      "meaning_zh",
      "memory_hook",
      "example",
      "example_zh",
      "level",
    ]) {
      if (!String(entry[field] ?? "").trim()) {
        errors.push(`${lang}/${entry.id}: missing ${field}`);
      }
    }
    if (!levels.some((level) => level.id === entry.level)) {
      errors.push(`${lang}/${entry.id}: invalid level ${entry.level}`);
    }
    if (entry.root_id && !getRootById(lang, entry.root_id)) {
      errors.push(`${lang}/${entry.id}: invalid root_id ${entry.root_id}`);
    }
    if (entry.senses?.length) {
      multiSenseEntries.push(entry);
      senseCount += entry.senses.length;
      if (entry.senses.length < 2) {
        errors.push(`${lang}/${entry.id}: multi-sense entry has <2 senses`);
      }
      const distinctSenses = new Set(
        entry.senses.map((sense) => `${sense.pos}|${sense.meaning_zh}`),
      );
      if (distinctSenses.size < 2) {
        errors.push(`${lang}/${entry.id}: senses do not distinguish POS/meaning`);
      }
      for (const sense of entry.senses) {
        for (const field of [
          "pos",
          "meaning_zh",
          "explanation_zh",
          "example",
          "example_zh",
          "memory_hook",
        ]) {
          if (!String(sense[field] ?? "").trim()) {
            errors.push(`${lang}/${entry.id}: sense missing ${field}`);
          }
        }
        const senseExample = sense.example.trim().toLocaleLowerCase();
        const previousSource = seenExamples.get(senseExample);
        if (previousSource && previousSource !== entry.id) {
          errors.push(
            `${lang}: duplicate example "${sense.example}" (${previousSource} vs ${entry.id})`,
          );
        }
        seenExamples.set(senseExample, entry.id);
      }
    }
  }

  const langRoots = VOCAB_ROOTS.filter((root) => root.lang === lang);
  const rootMemberCounts = new Map(
    langRoots.map((root) => [root.id, 0]),
  );
  for (const entry of entries) {
    if (entry.root_id && rootMemberCounts.has(entry.root_id)) {
      rootMemberCounts.set(
        entry.root_id,
        (rootMemberCounts.get(entry.root_id) ?? 0) + 1,
      );
    }
  }
  const linkedEntries = entries.filter((entry) => entry.root_id).length;
  const emptyRoots = langRoots.filter(
    (root) => (rootMemberCounts.get(root.id) ?? 0) === 0,
  );
  console.log(
    `Multi-sense headwords: ${multiSenseEntries.length} · Senses: ${senseCount} · Root archives: ${langRoots.length} · Root-linked entries: ${linkedEntries}`,
  );
  if (emptyRoots.length > 0) {
    console.log(
      `Roots with no linked entry: ${emptyRoots.map((root) => root.id).join(", ")}`,
    );
  }
  if (multiSenseEntries.length < (lang === "en" ? 100 : 70)) {
    errors.push(`${lang}: too few multi-sense headwords ${multiSenseEntries.length}`);
  }
  for (const root of emptyRoots) {
    errors.push(`${lang}: root archive ${root.id} has no linked entries`);
  }
}

function validateGrammar(lang) {
  const guide = GRAMMAR_GUIDES[lang];
  const mindsets = NATIVE_MINDSETS[lang];
  let pointCount = 0;
  let exampleCount = 0;
  let exerciseCount = 0;
  const seenPointIds = new Set();
  const seenExerciseIds = new Set();
  const seenGrammarExamples = new Map();
  const chapterIds = new Set(guide.chapters.map((chapter) => chapter.id));
  const chaptersById = new Map(
    guide.chapters.map((chapter) => [chapter.id, chapter]),
  );

  console.log(`\n=== ${lang === "en" ? "English" : "Korean"} grammar ===`);
  console.table(
    guide.chapters.map((chapter) => {
      const exercises = chapter.points.reduce(
        (sum, point) => sum + point.exercises.length,
        0,
      );
      return {
        Module: chapter.id,
        Points: chapter.points.length,
        Examples: chapter.points.reduce(
          (sum, point) => sum + point.examples.length,
          0,
        ),
        Exercises: exercises,
      };
    }),
  );

  for (const chapter of guide.chapters) {
    if (!chapter.title?.trim() || !chapter.summary?.trim()) {
      errors.push(`${lang}/${chapter.id}: missing chapter title/summary`);
    }
    if (chapter.points.length < 3) {
      errors.push(`${lang}/${chapter.id}: fewer than 3 points`);
    }
    for (const point of chapter.points) {
      pointCount += 1;
      if (seenPointIds.has(point.id)) {
        errors.push(`${lang}/${point.id}: duplicate point id`);
      }
      seenPointIds.add(point.id);
      exampleCount += point.examples.length;
      exerciseCount += point.exercises.length;
      if (!point.title?.trim()) {
        errors.push(`${lang}/${point.id}: missing point title`);
      }
      const mindset = mindsets[point.id];
      if (!mindset) {
        errors.push(`${lang}/${point.id}: missing native mindset`);
      } else {
        for (const field of ["chineseIntuition", "nativeMindset", "mentalImage"]) {
          if (!mindset[field]?.trim()) {
            errors.push(`${lang}/${point.id}: mindset missing ${field}`);
          }
        }
      }
      if (point.examples.length < 3) {
        errors.push(`${lang}/${point.id}: fewer than 3 examples`);
      }
      if (point.exercises.length < 3) {
        errors.push(`${lang}/${point.id}: fewer than 3 exercises`);
      }
      if (
        !point.explanation?.trim() ||
        !point.formula?.trim() ||
        !point.speakingTip?.trim()
      ) {
        errors.push(`${lang}/${point.id}: missing explanation/formula/tip`);
      }
      if (!point.mistakes?.length) {
        errors.push(`${lang}/${point.id}: missing mistakes`);
      }
      if (point.group !== undefined && !point.group?.trim()) {
        errors.push(`${lang}/${point.id}: empty point group`);
      }
      for (const example of point.examples) {
        if (!example.target?.trim() || !example.meaning_zh?.trim()) {
          errors.push(`${lang}/${point.id}: example missing target/meaning_zh`);
          continue;
        }
        const exampleKey = example.target.trim().toLowerCase();
        if (seenGrammarExamples.has(exampleKey)) {
          errors.push(
            `${lang}: duplicate grammar example "${example.target}" (${seenGrammarExamples.get(exampleKey)} vs ${point.id})`,
          );
        }
        seenGrammarExamples.set(exampleKey, point.id);
      }
      for (const mistake of point.mistakes ?? []) {
        if (
          !mistake.wrong?.trim() ||
          !mistake.right?.trim() ||
          !mistake.why?.trim()
        ) {
          errors.push(`${lang}/${point.id}: mistake missing fields`);
        }
      }
      for (const exercise of point.exercises) {
        if (seenExerciseIds.has(exercise.id)) {
          errors.push(`${lang}/${exercise.id}: duplicate exercise id`);
        }
        seenExerciseIds.add(exercise.id);
        if (exercise.options.length < 3 || exercise.options.length > 4) {
          errors.push(`${lang}/${exercise.id}: option count`);
        }
        if (
          new Set(exercise.options).size !== exercise.options.length
        ) {
          errors.push(`${lang}/${exercise.id}: duplicate options`);
        }
        if (exercise.options.some((option) => !String(option ?? "").trim())) {
          errors.push(`${lang}/${exercise.id}: empty option`);
        }
        if (/_{2,}/.test(exercise.reviewTerm)) {
          errors.push(`${lang}/${exercise.id}: reviewTerm contains blank placeholder`);
        }
        const blankCount = (exercise.stem.match(/_{2,}/g) ?? []).length;
        if (blankCount > 1) {
          const correctOption = exercise.options[exercise.answer]?.trim() ?? "";
          const answerParts = correctOption
            .split(/\s*\/\s*/)
            .filter((part) => part.trim());
          if (answerParts.length !== blankCount) {
            errors.push(
              `${lang}/${exercise.id}: multi-blank stem needs matching slash-separated answer parts`,
            );
          }
        }
        if (
          !Number.isInteger(exercise.answer) ||
          exercise.answer < 0 ||
          exercise.answer >= exercise.options.length
        ) {
          errors.push(`${lang}/${exercise.id}: invalid answer index`);
        }
        if (
          !exercise.prompt?.trim() ||
          !exercise.stem?.trim() ||
          !exercise.explanation ||
          exercise.explanation.length < 40 ||
          !exercise.reviewTerm?.trim() ||
          !exercise.reviewMeaningZh?.trim()
        ) {
          errors.push(`${lang}/${exercise.id}: missing/short explanation or review`);
        }
      }
    }
  }

  const pointIds = new Set(
    guide.chapters.flatMap((chapter) =>
      chapter.points.map((point) => point.id),
    ),
  );
  for (const mindsetId of Object.keys(mindsets)) {
    if (!pointIds.has(mindsetId)) {
      errors.push(`${lang}/${mindsetId}: extra native mindset`);
    }
  }

  const pointsById = new Map(
    guide.chapters.flatMap((chapter) =>
      chapter.points.map((point) => [point.id, point]),
    ),
  );
  for (const [pointId, keywords] of Object.entries(
    REQUIRED_GRAMMAR_POINTS[lang] ?? {},
  )) {
    const point = pointsById.get(pointId);
    if (!point) {
      errors.push(`${lang}/${pointId}: required grammar point missing`);
      continue;
    }
    const text = `${point.title} ${point.explanation} ${point.formula}`;
    for (const keyword of keywords) {
      if (!text.includes(keyword)) {
        errors.push(
          `${lang}/${pointId}: required keyword "${keyword}" missing`,
        );
      }
    }
  }

  if (lang === "en") {
    const module8 = chaptersById.get("en-8");
    const allowedGroups = ["从句拼接", "句型框架", "口语衔接"];
    if (!module8) {
      errors.push("en/en-8: required module missing");
    } else {
      for (const point of module8.points) {
        if (!point.group || !allowedGroups.includes(point.group)) {
          errors.push(`${lang}/${point.id}: module 8 point needs valid group label`);
        }
      }
      for (const group of allowedGroups) {
        if (!module8.points.some((point) => point.group === group)) {
          errors.push(`${lang}/en-8: missing grammar group "${group}"`);
        }
      }
    }
  }

  const moduleMeta = GRAMMAR_MODULE_META[lang] ?? {};
  for (const chapter of guide.chapters) {
    const meta = moduleMeta[chapter.id];
    if (!meta?.stage?.trim() || !meta?.hook?.trim()) {
      errors.push(`${lang}/${chapter.id}: missing module meta/hook`);
    }
  }
  for (const moduleId of Object.keys(moduleMeta)) {
    if (!chapterIds.has(moduleId)) {
      errors.push(`${lang}/${moduleId}: extra module meta`);
    }
  }
  if (lang === "ko") {
    const metaText = JSON.stringify(moduleMeta);
    for (const token of ["句尾谓词定调", "助词定角色", "해요体", "습니다体", "半语"]) {
      if (!metaText.includes(token)) {
        errors.push(`ko: module graph meta missing "${token}"`);
      }
    }
  }

  const edges = GRAMMAR_MODULE_EDGES[lang] ?? [];
  const edgeById = new Map();
  const edgePairs = new Set();
  const validKinds = new Set(["prerequisite", "progression", "related"]);
  for (const edge of edges) {
    if (!edge.id?.trim()) {
      errors.push(`${lang}: module edge missing id`);
    } else if (edgeById.has(edge.id)) {
      errors.push(`${lang}/${edge.id}: duplicate module edge id`);
    } else {
      edgeById.set(edge.id, edge);
    }
    if (
      !chapterIds.has(edge.from) ||
      !chapterIds.has(edge.to) ||
      edge.from === edge.to
    ) {
      errors.push(`${lang}/${edge.id}: invalid edge endpoints`);
    }
    if (!validKinds.has(edge.kind)) {
      errors.push(`${lang}/${edge.id}: invalid edge kind ${edge.kind}`);
    }
    if (!edge.label?.trim() || !edge.hint?.trim() || edge.hint.trim().length < 10) {
      errors.push(`${lang}/${edge.id}: missing edge label/hint`);
    }
    const pair = `${edge.from}->${edge.to}`;
    if (edgePairs.has(pair)) {
      errors.push(`${lang}/${edge.id}: duplicate edge direction ${pair}`);
    }
    edgePairs.add(pair);
  }

  const cardEdges = GRAMMAR_MODULE_CARD_EDGES[lang] ?? {};
  for (const moduleId of Object.keys(cardEdges)) {
    if (!chapterIds.has(moduleId)) {
      errors.push(`${lang}/${moduleId}: extra module card relation key`);
    }
  }
  const coveredEdges = new Set();
  let cardEdgeCount = 0;
  for (const chapter of guide.chapters) {
    const edgeIds = cardEdges[chapter.id];
    if (!Array.isArray(edgeIds) || edgeIds.length < 1 || edgeIds.length > 2) {
      errors.push(`${lang}/${chapter.id}: card must keep 1-2 core relations`);
      continue;
    }
    if (new Set(edgeIds).size !== edgeIds.length) {
      errors.push(`${lang}/${chapter.id}: duplicate card relation`);
    }
    for (const edgeId of edgeIds) {
      const edge = edgeById.get(edgeId);
      if (!edge) {
        errors.push(`${lang}/${chapter.id}: unknown card relation ${edgeId}`);
        continue;
      }
      if (edge.from !== chapter.id && edge.to !== chapter.id) {
        errors.push(`${lang}/${chapter.id}: card relation ${edgeId} not incident`);
      }
      coveredEdges.add(edgeId);
      cardEdgeCount += 1;
    }
  }
  for (const edgeId of edgeById.keys()) {
    if (!coveredEdges.has(edgeId)) {
      errors.push(`${lang}/${edgeId}: edge not shown on any module card`);
    }
  }
  for (const kind of validKinds) {
    if (
      !MODULE_EDGE_LABELS[kind] ||
      !MODULE_EDGE_DESCRIPTIONS[kind] ||
      !MODULE_EDGE_ARROWS[kind]
    ) {
      errors.push(`${lang}: missing relation legend for ${kind}`);
    }
    if (
      MODULE_EDGE_ARROWS[kind] !== "A → B" ||
      !MODULE_EDGE_DESCRIPTIONS[kind].includes("A → B") ||
      MODULE_EDGE_DESCRIPTIONS[kind].includes("↔")
    ) {
      errors.push(`${lang}: relation ${kind} must use unified A → B direction`);
    }
  }

  console.log(
    `Modules: ${guide.chapters.length} · Points: ${pointCount} · Examples: ${exampleCount} · Exercises: ${exerciseCount} · Edges: ${edges.length} · Card edges: ${cardEdgeCount}`,
  );
}

function validatePosGuide() {
  let ruleCount = 0;
  let exampleCount = 0;
  const seenExerciseIds = new Set();
  const seenStems = new Map();
  const exampleTexts = [];

  if (!Array.isArray(POS_GUIDE_METHOD_STEPS) || POS_GUIDE_METHOD_STEPS.length < 3) {
    errors.push("pos-guide: fewer than 3 method steps");
  }
  for (const step of POS_GUIDE_METHOD_STEPS ?? []) {
    for (const field of ["id", "title", "description"]) {
      if (!String(step[field] ?? "").trim()) {
        errors.push(`pos-guide/${step.id ?? "step"}: missing ${field}`);
      }
    }
    if (!Array.isArray(step.examples) || step.examples.length < 1) {
      errors.push(`pos-guide/${step.id}: missing examples`);
    }
    for (const example of step.examples ?? []) {
      if (!example.text?.trim() || !example.meaningZh?.trim()) {
        errors.push(`pos-guide/${step.id}: example missing text/meaningZh`);
      }
      exampleTexts.push(example.text);
    }
  }

  if (!Array.isArray(POS_GUIDE_BLOCKS) || POS_GUIDE_BLOCKS.length !== 4) {
    errors.push(`pos-guide: expected 4 blocks, got ${POS_GUIDE_BLOCKS?.length ?? 0}`);
  }
  for (const block of POS_GUIDE_BLOCKS ?? []) {
    for (const field of ["id", "title", "subtitle", "explanation"]) {
      if (!String(block[field] ?? "").trim()) {
        errors.push(`pos-guide/${block.id ?? "block"}: missing ${field}`);
      }
    }
    if (!Array.isArray(block.rules) || block.rules.length < 2) {
      errors.push(`pos-guide/${block.id}: fewer than 2 rules`);
    }
    if (!Array.isArray(block.pitfalls) || block.pitfalls.length < 2) {
      errors.push(`pos-guide/${block.id}: fewer than 2 pitfalls`);
    }
    for (const pitfall of block.pitfalls ?? []) {
      if (!String(pitfall ?? "").trim()) {
        errors.push(`pos-guide/${block.id}: empty pitfall`);
      }
    }
    for (const rule of block.rules ?? []) {
      ruleCount += 1;
      for (const field of ["id", "title", "pattern", "explanation"]) {
        if (!String(rule[field] ?? "").trim()) {
          errors.push(`pos-guide/${rule.id ?? "rule"}: missing ${field}`);
        }
      }
      if (!Array.isArray(rule.examples) || rule.examples.length < 5) {
        errors.push(`pos-guide/${rule.id}: fewer than 5 examples`);
      }
      const ruleTexts = new Set();
      for (const example of rule.examples ?? []) {
        if (!example.text?.trim() || !example.meaningZh?.trim()) {
          errors.push(`pos-guide/${rule.id}: example missing text/meaningZh`);
          continue;
        }
        const key = example.text.trim().toLowerCase();
        if (ruleTexts.has(key)) {
          errors.push(`pos-guide/${rule.id}: duplicate example "${example.text}"`);
        }
        ruleTexts.add(key);
        exampleCount += 1;
        exampleTexts.push(example.text);
      }
    }
  }

  if (exampleCount < 70) {
    errors.push(`pos-guide: too few clickable examples ${exampleCount}`);
  }

  const guideText = JSON.stringify({
    method: POS_GUIDE_METHOD_STEPS,
    blocks: POS_GUIDE_BLOCKS,
  });
  const requiredSuffixTokens = [
    "-tion", "-sion", "-ment", "-ance", "-ence", "-ness", "-ity", "-ty",
    "-ship", "-hood", "-er", "-or", "-ist", "-ee",
    "-ful", "-less", "-ous", "-al", "-ic", "-ive", "-able", "-ible", "-ent", "-ant",
    "-ize", "-ise", "-en", "-ify", "-ate", "-ly",
  ];
  for (const token of requiredSuffixTokens) {
    if (!guideText.includes(token)) {
      errors.push(`pos-guide: missing suffix coverage ${token}`);
    }
  }
  const requiredGuideKeywords = [
    "名词位", "动词位", "形容词位", "副词位",
    "friendly", "lovely", "lonely", "lively", "silly",
    "book", "plan", "work", "water", "talk", "park",
    "record", "present",
    "act", "action", "active", "actively",
    "decide", "decision", "decisive", "decisively",
    "clear", "clearly", "clarity", "clarify",
  ];
  for (const keyword of requiredGuideKeywords) {
    if (!guideText.includes(keyword)) {
      errors.push(`pos-guide: missing required content "${keyword}"`);
    }
  }

  if (!Array.isArray(POS_GUIDE_EXERCISES) || POS_GUIDE_EXERCISES.length < 15) {
    errors.push(`pos-guide: expected at least 15 built-in exercises`);
  }
  const typeCounts = { suffix: 0, slot: 0, multi: 0, family: 0 };
  for (const exercise of POS_GUIDE_EXERCISES ?? []) {
    if (seenExerciseIds.has(exercise.id)) {
      errors.push(`pos-guide/${exercise.id}: duplicate exercise id`);
    }
    seenExerciseIds.add(exercise.id);
    if (
      !Object.prototype.hasOwnProperty.call(POS_EXERCISE_TYPE_LABELS, exercise.type)
    ) {
      errors.push(`pos-guide/${exercise.id}: invalid exercise type ${exercise.type}`);
    } else {
      if (exercise.typeLabel !== POS_EXERCISE_TYPE_LABELS[exercise.type]) {
        errors.push(`pos-guide/${exercise.id}: typeLabel mismatch`);
      }
      if (Object.prototype.hasOwnProperty.call(typeCounts, exercise.type)) {
        typeCounts[exercise.type] += 1;
      }
    }
    for (const field of ["prompt", "stem", "explanation", "reviewTerm", "reviewMeaningZh"]) {
      if (!String(exercise[field] ?? "").trim()) {
        errors.push(`pos-guide/${exercise.id}: missing ${field}`);
      }
    }
    if (exercise.explanation.trim().length < 40) {
      errors.push(`pos-guide/${exercise.id}: explanation too short`);
    }
    if (!Array.isArray(exercise.options) || exercise.options.length < 3 || exercise.options.length > 4) {
      errors.push(`pos-guide/${exercise.id}: option count`);
    }
    if (exercise.options?.some((option) => !String(option ?? "").trim())) {
      errors.push(`pos-guide/${exercise.id}: empty option`);
    }
    if (new Set(exercise.options ?? []).size !== (exercise.options ?? []).length) {
      errors.push(`pos-guide/${exercise.id}: duplicate options`);
    }
    if (
      !Number.isInteger(exercise.answer) ||
      exercise.answer < 0 ||
      exercise.answer >= (exercise.options?.length ?? 0)
    ) {
      errors.push(`pos-guide/${exercise.id}: invalid answer index`);
    }
    if (/_{2,}/.test(exercise.reviewTerm ?? "")) {
      errors.push(`pos-guide/${exercise.id}: reviewTerm contains placeholder`);
    }
    const stemKey = exercise.stem.trim().toLowerCase();
    if (seenStems.has(stemKey)) {
      errors.push(`pos-guide/${exercise.id}: duplicate stem with ${seenStems.get(stemKey)}`);
    }
    seenStems.set(stemKey, exercise.id);
  }
  for (const [type, count] of Object.entries(typeCounts)) {
    if (count < 3) {
      errors.push(`pos-guide: type ${type} has fewer than 3 questions (${count})`);
    }
  }

  console.log("\n=== English POS guide ===");
  console.table([
    {
      Blocks: POS_GUIDE_BLOCKS.length,
      Rules: ruleCount,
      Examples: exampleCount,
      Exercises: POS_GUIDE_EXERCISES.length,
      Suffix: typeCounts.suffix,
      Slot: typeCounts.slot,
      Multi: typeCounts.multi,
      Family: typeCounts.family,
    },
  ]);
}

function validatePronunciation() {
  const requiredEnglishCards = {
    phonics: [
      "ay-ey", "aw-au", "ar", "er-ir-ur", "or", "ck", "ng-phonics",
      "qu", "kn", "wr", "ea-branches", "silent-other",
    ],
    stress: ["weak-forms", "stress-shift", "focus-stress"],
    connected: [
      "vowel-linking", "plosive-weakening", "hafta", "gimme",
      "lemme", "outta", "dunno",
    ],
  };
  const minimumEnglishCounts = { phonics: 25, stress: 5, connected: 13 };

  for (const lang of ["en", "ko"]) {
    const guide = PRONUNCIATION_GUIDES[lang];
    if (!guide) {
      errors.push(`pronunciation/${lang}: guide missing`);
      continue;
    }
    for (const field of ["label", "title", "subtitle"]) {
      if (!String(guide[field] ?? "").trim()) {
        errors.push(`pronunciation/${lang}: missing ${field}`);
      }
    }
    const seenTabIds = new Set();
    const tabSummaries = [];
    for (const tab of guide.tabs ?? []) {
      if (!tab.id?.trim() || seenTabIds.has(tab.id)) {
        errors.push(`pronunciation/${lang}: invalid or duplicate tab id ${tab.id}`);
      }
      seenTabIds.add(tab.id);
      for (const field of ["label", "subtitle"]) {
        if (!String(tab[field] ?? "").trim()) {
          errors.push(`pronunciation/${lang}/${tab.id}: missing ${field}`);
        }
      }
      const seenCardIds = new Set();
      let exampleCount = 0;
      for (const card of tab.cards ?? []) {
        if (!card.id?.trim() || seenCardIds.has(card.id)) {
          errors.push(`pronunciation/${lang}/${tab.id}: duplicate card id ${card.id}`);
        }
        seenCardIds.add(card.id);
        for (const field of ["symbol", "speakText", "title", "description"]) {
          if (!String(card[field] ?? "").trim()) {
            errors.push(`pronunciation/${lang}/${card.id}: missing ${field}`);
          }
        }
        if (!Array.isArray(card.examples) || card.examples.length < 2) {
          errors.push(`pronunciation/${lang}/${card.id}: fewer than 2 examples`);
        }
        const seenCardExamples = new Set();
        for (const example of card.examples ?? []) {
          if (!String(example.text ?? "").trim()) {
            errors.push(`pronunciation/${lang}/${card.id}: example missing text`);
            continue;
          }
          if (
            example.speakText !== undefined &&
            !String(example.speakText).trim()
          ) {
            errors.push(`pronunciation/${lang}/${card.id}: empty speakText`);
          }
          if (example.emphasis && !Array.isArray(example.emphasis)) {
            errors.push(`pronunciation/${lang}/${card.id}: invalid emphasis`);
          }
          const emphasisKey = (example.emphasis ?? [])
            .map((word) => String(word).toLowerCase())
            .join(",");
          const exampleKey = `${example.text.trim().toLowerCase()}|${emphasisKey}`;
          if (seenCardExamples.has(exampleKey)) {
            errors.push(
              `pronunciation/${lang}/${card.id}: duplicate example "${example.text}"`,
            );
          }
          seenCardExamples.add(exampleKey);
          exampleCount += 1;
        }
      }
      tabSummaries.push({
        Tab: tab.id,
        Cards: tab.cards?.length ?? 0,
        Examples: exampleCount,
      });
    }
    console.log(`\n=== ${lang === "en" ? "English" : "Korean"} pronunciation ===`);
    console.table(tabSummaries);

    if (lang === "en") {
      for (const [tabId, minCount] of Object.entries(minimumEnglishCounts)) {
        const tab = guide.tabs.find((item) => item.id === tabId);
        if (!tab || (tab.cards?.length ?? 0) < minCount) {
          errors.push(
            `pronunciation/en/${tabId}: expected at least ${minCount} cards, got ${tab?.cards?.length ?? 0}`,
          );
        }
      }
      for (const [tabId, cardIds] of Object.entries(requiredEnglishCards)) {
        const tab = guide.tabs.find((item) => item.id === tabId);
        const cards = tab?.cards ?? [];
        for (const cardId of cardIds) {
          const card = cards.find((item) => item.id === cardId);
          if (!card) {
            errors.push(`pronunciation/en/${tabId}: missing card ${cardId}`);
          }
        }
      }
      const allEnCards = guide.tabs.flatMap((tab) => tab.cards ?? []);
      const allEnText = JSON.stringify(guide);
      for (const token of [
        "ay / ey", "aw / au", "er / ir / ur", "ck", "ng", "qu", "kn", "wr",
        "/iː/", "/e/", "/eɪ/", "弱读", "强读", "焦点重音",
        "/w/", "/j/", "不完全爆破", "sit down", "good night",
        "hafta", "gimme", "lemme", "outta", "dunno",
        "重音在第 1 个音节", "顺滑带出", "两个元音碰头", "轻的 w", "轻的 y",
      ]) {
        if (!allEnText.includes(token)) {
          errors.push(`pronunciation/en: missing required detail "${token}"`);
        }
      }
      const wordStressCard = allEnCards.find((item) => item.id === "word-stress");
      if (!wordStressCard) {
        errors.push("pronunciation/en/stress: missing card word-stress");
      } else if (/PHO|TOG/.test(JSON.stringify(wordStressCard))) {
        errors.push("pronunciation/en/word-stress: contains abrupt PHO/TOG annotations");
      }
      const weakCard = allEnCards.find((item) => item.id === "weak-forms");
      const weakText = JSON.stringify(weakCard ?? {});
      for (const word of ["to", "for", "of", "can", "and"]) {
        if (!weakText.includes(word)) {
          errors.push(`pronunciation/en/weak-forms: missing weak/strong contrast for ${word}`);
        }
      }
      const focusCard = allEnCards.find((item) => item.id === "focus-stress");
      if (
        !focusCard ||
        !(focusCard.examples ?? []).some(
          (example) => Array.isArray(example.emphasis) && example.emphasis.length > 0,
        )
      ) {
        errors.push("pronunciation/en/focus-stress: missing emphasized example");
      }
    }
    if (lang === "ko") {
      const rhythmTab = guide.tabs.find((item) => item.id === "rhythm");
      const requiredRhythmCards = [
        "haeyo-tone", "seumnida-tone", "banmal-tone", "pause-rhythm",
      ];
      if (!rhythmTab || rhythmTab.cards.length < 4) {
        errors.push("pronunciation/ko/rhythm: expected at least 4 rhythm cards");
      }
      for (const cardId of requiredRhythmCards) {
        const card = rhythmTab?.cards.find((item) => item.id === cardId);
        if (!card) {
          errors.push(`pronunciation/ko/rhythm: missing card ${cardId}`);
        } else if ((card.examples?.length ?? 0) < 3) {
          errors.push(`pronunciation/ko/${cardId}: fewer than 3 examples`);
        }
      }
      const soundRulesTab = guide.tabs.find((item) => item.id === "sound-rules");
      const requiredSoundCards = [
        "liaison", "tensification", "aspiration",
        "nasalization", "liquidization", "palatalization",
      ];
      for (const cardId of requiredSoundCards) {
        const card = soundRulesTab?.cards.find((item) => item.id === cardId);
        if (!card) {
          errors.push(`pronunciation/ko/sound-rules: missing card ${cardId}`);
          continue;
        }
        if ((card.examples?.length ?? 0) < 4) {
          errors.push(`pronunciation/ko/${cardId}: fewer than 4 sound-change examples`);
        }
        const cardText = JSON.stringify(card);
        if (!cardText.includes("字面") || !cardText.includes("听感")) {
          errors.push(`pronunciation/ko/${cardId}: missing literal-vs-listening contrast`);
        }
      }
      const koSeen = new Map();
      for (const tab of guide.tabs) {
        for (const card of tab.cards ?? []) {
          for (const example of card.examples ?? []) {
            const key = String(example.text ?? "").trim().toLowerCase();
            if (!key) continue;
            if (koSeen.has(key)) {
              errors.push(
                `pronunciation/ko: duplicate example "${example.text}" (${koSeen.get(key)} vs ${card.id})`,
              );
            } else {
              koSeen.set(key, card.id);
            }
          }
        }
      }
      const koText = JSON.stringify(guide);
      for (const token of [
        "字面", "听感", "연음", "紧音化", "送气化", "鼻音化", "流音化", "腭音化",
        "해요体", "습니다体", "半语", "停顿",
      ]) {
        if (!koText.includes(token)) {
          errors.push(`pronunciation/ko: missing required detail "${token}"`);
        }
      }
    }
    if (lang === "en") {
      const connectedCards = guide.tabs.find((item) => item.id === "connected")?.cards ?? [];
      const connectedSeen = new Map();
      for (const card of connectedCards) {
        for (const example of card.examples ?? []) {
          const key = String(example.text ?? "").trim().toLowerCase();
          if (!key) continue;
          if (connectedSeen.has(key)) {
            errors.push(
              `pronunciation/en/connected: duplicate example "${example.text}" (${connectedSeen.get(key)} vs ${card.id})`,
            );
          } else {
            connectedSeen.set(key, card.id);
          }
        }
      }
    }
  }
}

validateVocabulary("en");
validateVocabulary("ko");
validateGrammar("en");
validateGrammar("ko");
validatePosGuide();
validatePronunciation();

rmSync(vocabularyBuild.outDir, { recursive: true, force: true });
rmSync(grammarBuild.outDir, { recursive: true, force: true });
rmSync(posGuideBuild.outDir, { recursive: true, force: true });
rmSync(pronunciationBuild.outDir, { recursive: true, force: true });

if (errors.length > 0) {
  console.error(`\nContent validation failed (${errors.length}):`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exitCode = 1;
} else {
  console.log("\nAll content validation checks passed.");
}
