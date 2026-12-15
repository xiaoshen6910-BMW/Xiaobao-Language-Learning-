import type { GrammarLang } from "./types";

export type ModuleEdgeKind = "prerequisite" | "progression" | "related";

export interface GrammarModuleEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  kind: ModuleEdgeKind;
  hint: string;
}

export interface GrammarModuleMeta {
  stage: string;
  hook: string;
}

export const GRAMMAR_MODULE_META: Record<
  GrammarLang,
  Record<string, GrammarModuleMeta>
> = {
  en: {
    "en-1": {
      stage: "地基",
      hook: "先搭出“谁做什么 / 谁怎么样 / 给谁什么 / 把谁弄得怎样”的核心骨架，再补修饰细节。",
    },
    "en-2": {
      stage: "时间轴",
      hook: "be、三大基本时态、was/were 与 used to、频率副词和已定安排，让句子落在时间里。",
    },
    "en-3": {
      stage: "时间轴",
      hook: "进行、完成、过去/完成对比与被动焦点切换，看清动作状态和结果。",
    },
    "en-4": {
      stage: "语气",
      hook: "情态、推测、条件与过去遗憾，控制语气、把握度和现实距离。",
    },
    "en-5": {
      stage: "词法",
      hook: "可数不可数随语境变化、反身代词与 one/it 指代，让指代和数量精确。",
    },
    "en-6": {
      stage: "空间",
      hook: "介词把时间长度、截止点、空间方位和固定搭配放进画面。",
    },
    "en-7": {
      stage: "操作",
      hook: "助动词分工、How 问句、比较、附和与反义疑问，完成自然信息交换。",
    },
    "en-8": {
      stage: "复合",
      hook: "从句、目的/让步、存在句型与口语对话衔接词，把短句串成自然对话。",
    },
  },
  ko: {
    "ko-1": { stage: "地基", hook: "句尾谓词定调、语境省主语：先建立韩语语序骨架。" },
    "ko-2": { stage: "角色", hook: "助词定角色：给名词贴标签，决定谁做什么、在哪里、和谁。" },
    "ko-3": { stage: "变形", hook: "谓词词干、아요/어요/해요 与不规则音变，让句尾变形自然顺口。" },
    "ko-4": { stage: "时间轴", hook: "时态、打算与愿望，把动作放到时间轴上。" },
    "ko-5": { stage: "态度", hook: "否定、能力与许可，表达能做与不能做。" },
    "ko-6": { stage: "连接", hook: "连接词尾把原因、转折、条件串成一句。" },
    "ko-7": { stage: "关系", hook: "해요体 / 습니다体 / 半语与敬语特殊词，校准社交距离与句尾分寸。" },
    "ko-8": { stage: "实战", hook: "请求、进行、尝试与数量句型，直接用于生活。" },
  },
};

export const GRAMMAR_MODULE_EDGES: Record<GrammarLang, GrammarModuleEdge[]> = {
  en: [
    {
      id: "en-edge-1-2",
      from: "en-1",
      to: "en-2",
      label: "句子骨架 → be 与时态",
      kind: "prerequisite",
      hint: "先会用主谓宾/主系表把句子搭完整，再学 be 与三大基本时态更顺。",
    },
    {
      id: "en-edge-1-5",
      from: "en-1",
      to: "en-5",
      label: "句子骨架 → 名词与代词",
      kind: "prerequisite",
      hint: "先能说出完整句子，再补名词、冠词和代词这些局部零件。",
    },
    {
      id: "en-edge-2-3",
      from: "en-2",
      to: "en-3",
      label: "基本时态 → 进行与完成",
      kind: "progression",
      hint: "在一般现在/过去/将来之上，继续进阶到进行与完成的状态表达。",
    },
    {
      id: "en-edge-2-7",
      from: "en-2",
      to: "en-7",
      label: "be/助动词 → 疑问与否定",
      kind: "prerequisite",
      hint: "先掌握 be 与助动词变化，再学疑问、否定和助动词分工会轻松很多。",
    },
    {
      id: "en-edge-3-4",
      from: "en-3",
      to: "en-4",
      label: "动作状态 → 情态语气",
      kind: "related",
      hint: "进行、完成与被动结构常和情态、条件句配合，表达推测、遗憾和礼貌语气。",
    },
    {
      id: "en-edge-4-8",
      from: "en-4",
      to: "en-8",
      label: "语气与条件 → 复合表达",
      kind: "progression",
      hint: "先会用情态和条件表达态度，再把条件、转折和从句组合成复合句。",
    },
    {
      id: "en-edge-5-6",
      from: "en-5",
      to: "en-6",
      label: "名词短语 → 介词搭配",
      kind: "related",
      hint: "名词、冠词和代词学好后，和介词搭配使用能让时间、地点表达更准确。",
    },
    {
      id: "en-edge-5-7",
      from: "en-5",
      to: "en-7",
      label: "数量与代词 → 比较与提问",
      kind: "progression",
      hint: "在数量、代词基础上，进一步学习比较级、程度修饰和疑问表达。",
    },
    {
      id: "en-edge-6-8",
      from: "en-6",
      to: "en-8",
      label: "介词短语 → 复合句补充",
      kind: "related",
      hint: "介词短语在复合句中常作时间、地点和条件补充，可对照着用。",
    },
    {
      id: "en-edge-7-8",
      from: "en-7",
      to: "en-8",
      label: "疑问/比较语序 → 从句与句型",
      kind: "prerequisite",
      hint: "先掌握疑问句、否定句和比较语序，再进入从句、间接引语和复合句型。",
    },
  ],
  ko: [
    {
      id: "ko-edge-1-2",
      from: "ko-1",
      to: "ko-2",
      label: "语序 → 助词",
      kind: "prerequisite",
      hint: "先理解韩语“谓语收尾、语境省主语”的语序，再学助词如何标记角色。",
    },
    {
      id: "ko-edge-2-3",
      from: "ko-2",
      to: "ko-3",
      label: "助词 → 谓词变形",
      kind: "progression",
      hint: "先会用助词标清谁做什么，再进阶到谓词词干与不规则变形。",
    },
    {
      id: "ko-edge-3-4",
      from: "ko-3",
      to: "ko-4",
      label: "变形 → 时态",
      kind: "progression",
      hint: "在谓词变形基础上，继续把动作放到过去、现在和将来的时间轴上。",
    },
    {
      id: "ko-edge-4-5",
      from: "ko-4",
      to: "ko-5",
      label: "时态 → 否定/能力",
      kind: "related",
      hint: "时态和否定、能力表达常一起出现，可对照掌握句型变化。",
    },
    {
      id: "ko-edge-3-6",
      from: "ko-3",
      to: "ko-6",
      label: "词尾变形 → 连接词尾",
      kind: "prerequisite",
      hint: "先掌握谓词词干变化，再学把原因、转折和条件接起来的连接词尾。",
    },
    {
      id: "ko-edge-5-6",
      from: "ko-5",
      to: "ko-6",
      label: "态度 → 连接",
      kind: "related",
      hint: "否定、能力与连接词尾在口语中常配合，用来串起态度和原因。",
    },
    {
      id: "ko-edge-3-7",
      from: "ko-3",
      to: "ko-7",
      label: "谓词结尾 → 语阶",
      kind: "related",
      hint: "谓词词尾变形和语阶敬语紧密相关，可对照练习不同礼貌程度。",
    },
    {
      id: "ko-edge-6-8",
      from: "ko-6",
      to: "ko-8",
      label: "连接 → 生存句型",
      kind: "progression",
      hint: "先掌握连接词尾，再把请求、进行、尝试等生存句型接成完整表达。",
    },
    {
      id: "ko-edge-2-8",
      from: "ko-2",
      to: "ko-8",
      label: "助词 → 生存句型",
      kind: "prerequisite",
      hint: "先掌握助词角色标记，再学高频生存句型会更稳。",
    },
    {
      id: "ko-edge-7-8",
      from: "ko-7",
      to: "ko-8",
      label: "语阶 → 社交分寸",
      kind: "related",
      hint: "语阶与敬语特殊词决定社交分寸，和生存句型配合使用更自然。",
    },
  ],
};

/**
 * Curated 1-2 core relations shown on each module card.
 * Every relation is read from its `from` module to its `to` module.
 */
export const GRAMMAR_MODULE_CARD_EDGES: Record<
  GrammarLang,
  Record<string, string[]>
> = {
  en: {
    "en-1": ["en-edge-1-2", "en-edge-1-5"],
    "en-2": ["en-edge-1-2", "en-edge-2-3"],
    "en-3": ["en-edge-2-3", "en-edge-3-4"],
    "en-4": ["en-edge-3-4", "en-edge-4-8"],
    "en-5": ["en-edge-5-6", "en-edge-5-7"],
    "en-6": ["en-edge-5-6", "en-edge-6-8"],
    "en-7": ["en-edge-2-7", "en-edge-7-8"],
    "en-8": ["en-edge-4-8", "en-edge-7-8"],
  },
  ko: {
    "ko-1": ["ko-edge-1-2"],
    "ko-2": ["ko-edge-1-2", "ko-edge-2-3"],
    "ko-3": ["ko-edge-2-3", "ko-edge-3-4"],
    "ko-4": ["ko-edge-3-4", "ko-edge-4-5"],
    "ko-5": ["ko-edge-4-5", "ko-edge-5-6"],
    "ko-6": ["ko-edge-3-6", "ko-edge-6-8"],
    "ko-7": ["ko-edge-3-7", "ko-edge-7-8"],
    "ko-8": ["ko-edge-6-8", "ko-edge-2-8"],
  },
};

export const MODULE_EDGE_LABELS: Record<ModuleEdgeKind, string> = {
  prerequisite: "前置依赖",
  progression: "递进组合",
  related: "关联应用",
};

export const MODULE_EDGE_DESCRIPTIONS: Record<ModuleEdgeKind, string> = {
  prerequisite:
    "A → B：A 是 B 的基础前提；先学 A，再学 B 更顺，跳过 A 直接学 B 容易卡壳。",
  progression:
    "A → B：在 A 的基础上继续进阶、叠加更复杂的表达结构。",
  related:
    "A → B：A 与 B 在真实听说场景中常配合使用，或容易混淆对比，可对照着学。",
};

export const MODULE_EDGE_ARROWS: Record<ModuleEdgeKind, string> = {
  prerequisite: "A → B",
  progression: "A → B",
  related: "A → B",
};
