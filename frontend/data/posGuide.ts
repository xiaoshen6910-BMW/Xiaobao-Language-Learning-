export type PosExerciseType = "suffix" | "slot" | "multi" | "family" | "ai";

export interface PosExample {
  text: string;
  meaningZh: string;
  note?: string;
}

export interface PosMethodStep {
  id: string;
  title: string;
  description: string;
  examples: PosExample[];
}

export interface PosRule {
  id: string;
  title: string;
  pattern: string;
  explanation: string;
  examples: PosExample[];
}

export interface PosBlock {
  id: string;
  title: string;
  subtitle: string;
  explanation: string;
  rules: PosRule[];
  pitfalls: string[];
}

export interface PosExercise {
  id: string;
  type: PosExerciseType;
  typeLabel: string;
  prompt: string;
  stem: string;
  options: string[];
  answer: number;
  explanation: string;
  reviewTerm: string;
  reviewMeaningZh: string;
}

export const POS_EXERCISE_TYPE_LABELS: Record<PosExerciseType, string> = {
  suffix: "看词尾后缀猜词性",
  slot: "看句子坑位定位词性",
  multi: "一词多性 / 兼类词语境辨析",
  family: "同词族变形与长句综合应用",
  ai: "AI 新题 · 词性判断",
};

export const POS_GUIDE_INTRO = {
  title: "如何判断英语单词词性",
  subtitle: "听句子抓主干、读长句拆修饰：不靠孤立背标签，用词尾、坑位和语境三步判断。",
  valuePoints: [
    "听力：先靠词性和句子坑位抓出“谁 + 做了什么 + 什么”，不被长修饰带偏。",
    "口语：知道空格需要名词、动词还是形容词，才能把词族里的正确形式说出来。",
    "阅读：遇到生词先判断它在句中的角色，再决定要不要查词义，长句更容易切开。",
  ],
};

export const POS_GUIDE_METHOD_STEPS: PosMethodStep[] = [
  {
    id: "step-suffix",
    title: "第一步：看词尾规律",
    description:
      "先看词尾（后缀）给出的“大概率提示”：-tion/-sion、-ment、-ness 常是名词，-ful、-able、-ous 常是形容词，-ize、-ify 常是动词，-ly 常是副词；但词尾只是线索，必须用第二步验证。",
    examples: [
      { text: "decision", meaningZh: "决定", note: "-sion / -tion 常构成名词" },
      { text: "comfortable", meaningZh: "舒适的", note: "-able 常构成形容词" },
      { text: "modernize", meaningZh: "使现代化", note: "-ize 常构成动词" },
      { text: "quickly", meaningZh: "快速地", note: "-ly 常构成副词，但并非绝对" },
    ],
  },
  {
    id: "step-slot",
    title: "第二步：看句子坑位",
    description:
      "把句子想成一排“坑位”：冠词、物主代词、形容词或介词后面通常是名词位；主语后面、情态动词或 to 后面是动词位；名词前、be 动词或感官/变化系动词后是形容词位；修饰动词、形容词、副词或句首常是副词位。",
    examples: [
      { text: "The final decision was difficult to make.", meaningZh: "最后的决定很难做。", note: "the + final 后是名词位" },
      { text: "You should submit the form before Friday.", meaningZh: "你应该在周五前提交表格。", note: "should 后是动词原形坑位" },
      { text: "The soup smells delicious.", meaningZh: "汤闻起来很香。", note: "感官系动词 smells 后是形容词位" },
      { text: "She speaks English fluently.", meaningZh: "她英语说得很流利。", note: "fluently 修饰实义动词 speaks" },
    ],
  },
  {
    id: "step-context",
    title: "第三步：结合语境与搭配",
    description:
      "遇到兼类词（同一词能当名词也能当动词）时，词尾和孤立词义都不够，要看它在句子里和谁搭配、承担什么动作或事物角色；听双音节兼类词时，还要留意重音位置变化。",
    examples: [
      { text: "I need to book a table for two.", meaningZh: "我需要订一张两人桌。", note: "book 在 to 后作动词“预订”" },
      { text: "I borrowed a book from the library.", meaningZh: "我从图书馆借了一本书。", note: "a 后作名词“书”" },
      { text: "She gave me a birthday present.", meaningZh: "她送了我一份生日礼物。", note: "present 名词，重音在第一音节" },
    ],
  },
];

export const POS_GUIDE_BLOCKS: PosBlock[] = [
  {
    id: "suffixes",
    title: "板块 1 · 常见词尾（后缀）速判",
    subtitle: "Noun / Adjective / Verb / Adverb suffixes",
    explanation:
      "后缀像词性的“外包装”：先靠它把范围缩小到一两类，再用句子坑位确认。不要只背单个后缀，要把“后缀 + 例句声音”一起听熟。",
    rules: [
      {
        id: "noun-suffixes",
        title: "高频名词后缀",
        pattern: "-tion / -sion｜-ment｜-ance / -ence｜-ness｜-ity / -ty｜-ship｜-hood｜-er / -or｜-ist｜-ee",
        explanation:
          "这些后缀常把动词或形容词变成名词，表示动作、状态、性质、身份或人。看到它们先猜测是名词，再检查前面是否有冠词、形容词或介词。",
        examples: [
          { text: "action", meaningZh: "行动", note: "-tion 名词后缀" },
          { text: "decision", meaningZh: "决定", note: "-sion 名词后缀" },
          { text: "development", meaningZh: "发展", note: "-ment 名词后缀" },
          { text: "importance", meaningZh: "重要性", note: "-ance 名词后缀" },
          { text: "difference", meaningZh: "差异", note: "-ence 名词后缀" },
          { text: "happiness", meaningZh: "幸福", note: "-ness 名词后缀" },
          { text: "ability", meaningZh: "能力", note: "-ity 名词后缀" },
          { text: "safety", meaningZh: "安全", note: "-ty 名词后缀" },
          { text: "friendship", meaningZh: "友谊", note: "-ship 名词后缀" },
          { text: "childhood", meaningZh: "童年", note: "-hood 名词后缀" },
          { text: "teacher", meaningZh: "老师", note: "-er 表示人" },
          { text: "actor", meaningZh: "演员", note: "-or 表示人" },
          { text: "artist", meaningZh: "艺术家", note: "-ist 表示人/职业" },
          { text: "employee", meaningZh: "员工", note: "-ee 表示被动一方“被雇用的人”" },
        ],
      },
      {
        id: "adjective-suffixes",
        title: "高频形容词后缀",
        pattern: "-ful｜-less｜-ous｜-al｜-ic｜-ive｜-able / -ible｜-ent / -ant",
        explanation:
          "这些后缀常构成形容词，用来修饰名词或在 be 动词、感官系动词后说明性质或状态。",
        examples: [
          { text: "helpful", meaningZh: "有帮助的", note: "-ful：充满……的" },
          { text: "careless", meaningZh: "粗心的", note: "-less：缺少……的" },
          { text: "famous", meaningZh: "著名的", note: "-ous 形容词后缀" },
          { text: "natural", meaningZh: "自然的", note: "-al 形容词后缀" },
          { text: "basic", meaningZh: "基本的", note: "-ic 形容词后缀" },
          { text: "creative", meaningZh: "有创意的", note: "-ive 形容词后缀" },
          { text: "comfortable", meaningZh: "舒适的", note: "-able 形容词后缀" },
          { text: "responsible", meaningZh: "负责任的", note: "-ible 形容词后缀" },
          { text: "different", meaningZh: "不同的", note: "-ent 形容词后缀" },
          { text: "important", meaningZh: "重要的", note: "-ant 形容词后缀" },
          { text: "effective", meaningZh: "有效的", note: "-ive 形容词后缀" },
          { text: "patient", meaningZh: "有耐心的；病人", note: "可作形容词也可作名词，需看坑位" },
        ],
      },
      {
        id: "verb-suffixes",
        title: "高频动词后缀",
        pattern: "-ize / -ise｜-en｜-ify｜-ate",
        explanation:
          "这些后缀常把形容词或名词变成动词，表示“使……化 / 使变得…… / 使……”。在情态动词、to 或主语后看到它们，优先按动词理解。",
        examples: [
          { text: "modernize", meaningZh: "使现代化", note: "-ize 动词后缀" },
          { text: "organize", meaningZh: "组织；整理", note: "-ize 动词后缀" },
          { text: "widen", meaningZh: "拓宽", note: "-en 动词后缀" },
          { text: "strengthen", meaningZh: "加强", note: "-en 动词后缀" },
          { text: "simplify", meaningZh: "简化", note: "-ify 动词后缀" },
          { text: "beautify", meaningZh: "美化", note: "-ify 动词后缀" },
          { text: "create", meaningZh: "创造", note: "-ate 动词后缀" },
          { text: "activate", meaningZh: "激活；启动", note: "-ate 动词后缀" },
        ],
      },
      {
        id: "adverb-suffixes",
        title: "高频副词后缀 -ly",
        pattern: "-ly（多数副词，但有例外）",
        explanation:
          "许多形容词加 -ly 变成副词，常用来修饰实义动词、形容词、副词或整句话。但 -ly 不是副词的绝对保证，必须用句子坑位二次验证。",
        examples: [
          { text: "quickly", meaningZh: "快速地", note: "quick + ly，修饰动作" },
          { text: "carefully", meaningZh: "仔细地", note: "careful + ly，修饰动作" },
          { text: "probably", meaningZh: "可能地", note: "修饰整句话或谓语" },
          { text: "actually", meaningZh: "实际上", note: "常放在句首作话语标记" },
          { text: "fluently", meaningZh: "流利地", note: "修饰 speak 等动词" },
          { text: "suddenly", meaningZh: "突然地", note: "修饰动作发生方式" },
          { text: "fortunately", meaningZh: "幸运的是", note: "句首修饰整句话" },
        ],
      },
      {
        id: "suffix-traps",
        title: "防踩坑：-ly 形容词与跨界词尾",
        pattern: "-ly 未必是副词｜-al / -ic / -ive / -ant / -ent / -en / -er / -ate 也可能跨界",
        explanation:
          "friendly、lovely、lonely、lively、silly 等以 -ly 结尾的词其实是形容词；另外 -al、-ic、-ive、-ant/-ent、-en、-er、-ate 等词尾也可能对应不同词性，需要放回句子坑位验证。",
        examples: [
          { text: "friendly", meaningZh: "友好的", note: "形容词，不是副词" },
          { text: "lovely", meaningZh: "可爱的；美好的", note: "形容词，不是副词" },
          { text: "lonely", meaningZh: "孤独的", note: "形容词，不是副词" },
          { text: "lively", meaningZh: "活泼的；热闹的", note: "形容词，不是副词" },
          { text: "silly", meaningZh: "傻的；愚蠢的", note: "形容词，不是副词" },
          { text: "She is a friendly neighbor.", meaningZh: "她是一位友好的邻居。", note: "名词前用形容词 friendly" },
          { text: "The puppy is lovely.", meaningZh: "这只小狗很可爱。", note: "be 动词后用形容词 lovely" },
          { text: "He felt lonely after moving.", meaningZh: "搬家后他感到很孤独。", note: "感官系动词 felt 后用形容词 lonely" },
          { text: "That was a silly mistake.", meaningZh: "那是个愚蠢的错误。", note: "名词前用形容词 silly" },
          { text: "The party was lively.", meaningZh: "派对很热闹。", note: "be 动词后用形容词 lively" },
          { text: "arrival", meaningZh: "到达", note: "-al 结尾也可能是名词" },
          { text: "approval", meaningZh: "批准", note: "-al 结尾名词" },
          { text: "topic", meaningZh: "话题", note: "-ic 结尾也可能是名词" },
          { text: "music", meaningZh: "音乐", note: "-ic 结尾名词" },
          { text: "assistant", meaningZh: "助手；助理的", note: "既可作名词也可作形容词" },
          { text: "student", meaningZh: "学生", note: "-ent 结尾也可以是名词" },
          { text: "native", meaningZh: "本地的；本地人", note: "-ive 结尾可作形容词或名词" },
          { text: "relative", meaningZh: "亲戚；相对的", note: "可作名词也可作形容词" },
          { text: "wooden", meaningZh: "木制的", note: "-en 结尾也可以是形容词" },
          { text: "broken", meaningZh: "坏掉的", note: "-en 结尾的过去分词可作形容词" },
          { text: "faster", meaningZh: "更快的", note: "-er 结尾也可能是比较级形容词" },
          { text: "weekly", meaningZh: "每周的；每周一次", note: "可作形容词也可作副词" },
          { text: "daily", meaningZh: "每日的；每天", note: "可作形容词也可作副词" },
          { text: "graduate", meaningZh: "毕业生；毕业", note: "可作名词也可作动词" },
          { text: "accurate", meaningZh: "准确的", note: "-ate 结尾也可以是形容词" },
        ],
      },
    ],
    pitfalls: [
      "-ly 结尾不一定是副词：friendly、lovely、lonely、lively、silly 都是形容词，要看它是修饰名词/作表语，还是修饰动作。",
      "后缀只能提供“大概率”，不能代替句子坑位：遇到 arrival、topic、assistant、wooden、weekly 等跨界词，必须看前后词。",
      "同一个词尾可能对应多个词性：-er 既可表示人（teacher），也可表示比较级（faster）；-ate 多为动词，但 accurate、graduate 等需具体判断。",
    ],
  },
  {
    id: "sentence-slots",
    title: "板块 2 · 句子坑位定位（看前后邻居认词性）",
    subtitle: "Use sentence slots to identify unknown words",
    explanation:
      "遇到生词时不要慌着查词典：先看空格前后的“邻居”能容纳什么词性。听句子时抓住槽位，就能在不知道词义的情况下判断它是主干动作、对象还是修饰语。",
    rules: [
      {
        id: "noun-slot",
        title: "名词位：冠词 / 物主代词 / 形容词之后，介词之后",
        pattern: "a / an / the / my / your / this / that / 形容词 + ___｜介词（in / on / at / with / for 等）+ ___",
        explanation:
          "冠词、物主代词、指示代词和形容词后面通常需要一个名词来承接；介词后面也常接名词或动名词。若空格后还有谓语动词，说明这个名词是主语。",
        examples: [
          { text: "a difficult question", meaningZh: "一个困难的问题", note: "a + 形容词后：question 是名词" },
          { text: "my hometown", meaningZh: "我的家乡", note: "物主代词 my 后：hometown 是名词" },
          { text: "in the fridge", meaningZh: "在冰箱里", note: "介词 in + the 后：fridge 是名词" },
          { text: "The meeting starts at nine.", meaningZh: "会议九点开始。", note: "The 后 meeting 是名词，作主语" },
          { text: "The news surprised everyone.", meaningZh: "这个消息让所有人吃惊。", note: "The 后 news 是不可数名词" },
        ],
      },
      {
        id: "verb-slot",
        title: "动词位：主语之后、情态动词或 to 之后",
        pattern: "主语 + ___｜can / must / should / will + 动词原形｜to + 动词原形｜be + doing / done",
        explanation:
          "情态动词和 to（不定式符号）后面必须跟动词原形；主语后如果没有 be 动词，通常需要实义动词作谓语。注意区分不定式 to 和介词 to：介词 to 后面接名词或 doing。",
        examples: [
          { text: "She writes emails every day.", meaningZh: "她每天写邮件。", note: "主语 She 后的谓语动词" },
          { text: "You should apologize.", meaningZh: "你应该道歉。", note: "情态动词 should 后接动词原形" },
          { text: "I want to improve my English.", meaningZh: "我想提高我的英语。", note: "不定式 to 后接动词原形" },
          { text: "They are watching a movie.", meaningZh: "他们正在看电影。", note: "be + doing 中的动词位" },
          { text: "He has finished his homework.", meaningZh: "他已经写完了作业。", note: "助动词 has 后用过去分词" },
        ],
      },
      {
        id: "adjective-slot",
        title: "形容词位：名词之前、be 动词或感官/变化系动词之后",
        pattern: "形容词 + 名词｜be (am/is/are/was/were) + ___｜look / feel / sound / taste / smell / get / become + ___",
        explanation:
          "形容词常修饰名词，或放在 be 动词和感官系动词 look/feel/sound/taste/smell 以及变化系动词 get/become 后作表语，用来说明主语的性质或状态。",
        examples: [
          { text: "a beautiful garden", meaningZh: "一个美丽的花园", note: "名词 garden 前用形容词" },
          { text: "She is tired.", meaningZh: "她很累。", note: "be 动词 is 后用形容词作表语" },
          { text: "The soup tastes delicious.", meaningZh: "汤尝起来很美味。", note: "感官系动词 tastes 后用形容词" },
          { text: "It is getting cold.", meaningZh: "天气变冷了。", note: "变化系动词 getting 后用形容词" },
          { text: "The music sounds relaxing.", meaningZh: "音乐听起来很放松。", note: "sound 后接形容词" },
        ],
      },
      {
        id: "adverb-slot",
        title: "副词位：修饰实义动词、形容词/副词，或放句首修饰整句",
        pattern: "实义动词 + ___｜___ + 形容词/副词｜句首 + ___ + 逗号",
        explanation:
          "副词常回答“怎样、多么、何时、何地”等问题：修饰实义动词说明动作方式，修饰形容词或副词说明程度，放句首可修饰整句话或连接上下文。",
        examples: [
          { text: "He speaks slowly.", meaningZh: "他说话很慢。", note: "slowly 修饰实义动词 speaks" },
          { text: "It is extremely cold.", meaningZh: "天非常冷。", note: "extremely 修饰形容词 cold" },
          { text: "She runs very fast.", meaningZh: "她跑得非常快。", note: "very 修饰副词 fast" },
          { text: "Fortunately, we arrived on time.", meaningZh: "幸运的是，我们准时到了。", note: "句首副词修饰整句" },
          { text: "Luckily, nobody was hurt.", meaningZh: "幸运的是，没有人受伤。", note: "句首副词表达态度" },
        ],
      },
    ],
    pitfalls: [
      "介词后不一定永远是名词：to 作介词时接名词或 doing（look forward to seeing you），作不定式符号时才接动词原形。",
      "感官动词后常用形容词而不是副词：The soup smells good（不是 smells well）；well 作形容词时表示“身体好”。",
      "be 动词后也可能接 doing/done 构成进行时或被动语态，不能只看 be 就认定后面一定是形容词。",
      "副词位置灵活：频率副词常在实义动词前、be 动词后；方式副词多在动词或宾语之后；判断时结合句子节奏。",
    ],
  },
  {
    id: "multiple-pos",
    title: "板块 3 · 一词多性与兼类词辨析（听与读的高频考点）",
    subtitle: "Same word, different roles: noun vs verb & stress shift",
    explanation:
      "英语里大量高频词可以同时是名词和动词。判断的关键不是背“它有哪些词性”，而是看它在句子里是“事物”还是“动作”，以及重音有没有随词性改变。",
    rules: [
      {
        id: "noun-verb-pairs",
        title: "事物 vs 动作：成对语境对比",
        pattern: "冠词/形容词/介词后 → 名词（事物）｜主语后 / 情态动词或 to 后 / 祈使句开头 → 动词（动作）",
        explanation:
          "同一词在“事物”语境里是名词，在“动作”语境里是动词。读句子时先找谓语：如果句子已经有谓语，空格更可能是名词；如果缺谓语或前面有情态动词/to，空格更需要动词。",
        examples: [
          { text: "I borrowed a book from the library.", meaningZh: "我从图书馆借了一本书。", note: "book 名词：书" },
          { text: "I need to book a table for two.", meaningZh: "我需要订一张两人桌。", note: "book 动词：预订" },
          { text: "Our plan changed after the meeting.", meaningZh: "会议后我们的计划变了。", note: "plan 名词：计划" },
          { text: "We plan to leave early tomorrow.", meaningZh: "我们打算明天早点出发。", note: "plan 动词：打算" },
          { text: "I have a lot of work today.", meaningZh: "我今天有很多工作。", note: "work 名词：工作" },
          { text: "They work from home on Fridays.", meaningZh: "他们周五在家办公。", note: "work 动词：工作" },
          { text: "Please drink more water.", meaningZh: "请多喝水。", note: "water 名词：水" },
          { text: "Please water the plants while I'm away.", meaningZh: "我不在时请给植物浇水。", note: "water 动词：浇水" },
          { text: "We had a long talk about our plans.", meaningZh: "我们关于计划长谈了一次。", note: "talk 名词：谈话" },
          { text: "Let's talk after lunch.", meaningZh: "午饭后我们谈谈吧。", note: "talk 动词：谈话" },
          { text: "The park is near my house.", meaningZh: "公园离我家很近。", note: "park 名词：公园" },
          { text: "You can't park here.", meaningZh: "你不能在这里停车。", note: "park 动词：停车" },
        ],
      },
      {
        id: "stress-shift",
        title: "听力加分项：双音节兼类词的重音切换",
        pattern: "名词/形容词重音常在第一音节｜动词重音常在第二音节",
        explanation:
          "record、present、permit、progress 等双音节词从名词/形容词切换到动词时，重音常从第一音节移到第二音节。听的时候抓住重音位置，就能更快判断对方说的是“东西/状态”还是“动作”。",
        examples: [
          { text: "I keep a record of my expenses.", meaningZh: "我记录我的开支。", note: "record 名词，重音在第一音节 /ˈrekərd/" },
          { text: "Please record a short message.", meaningZh: "请录一段简短留言。", note: "record 动词，重音在第二音节 /rɪˈkɔːrd/" },
          { text: "She gave me a birthday present.", meaningZh: "她送了我一份生日礼物。", note: "present 名词，重音在第一音节 /ˈprezənt/" },
          { text: "He will present the plan tomorrow.", meaningZh: "他明天会介绍这个计划。", note: "present 动词，重音在第二音节 /prɪˈzent/" },
          { text: "Do you have a parking permit?", meaningZh: "你有停车许可证吗？", note: "permit 名词，重音在第一音节 /ˈpɜːrmɪt/" },
          { text: "The rules do not permit parking here.", meaningZh: "规定不允许在这里停车。", note: "permit 动词，重音在第二音节 /pərˈmɪt/" },
          { text: "We made great progress this week.", meaningZh: "我们这周取得了很大进步。", note: "progress 名词，重音在第一音节 /ˈprɑːɡres/" },
          { text: "The project is progressing slowly.", meaningZh: "项目正在缓慢推进。", note: "progress 动词，重音在第二音节 /prəˈɡres/" },
        ],
      },
    ],
    pitfalls: [
      "不要只看词形：book、water、plan 这些词既可以当名词也可以当动词，必须看句子坑位和上下文语义。",
      "一个句子通常只有一个谓语动词（并列谓语除外）：先找谓语，缺谓语时空格更可能需要动词；已有谓语时更可能需要名词或修饰语。",
      "重音变化不是绝对规则：部分双音节词作动词时重音不变，遇到不确定的词要结合句意和后续搭配判断。",
      "有些兼类词不止两类：like 可作动词/介词，light 可作名词/形容词/动词，well 可作副词/形容词/名词。",
    ],
  },
  {
    id: "word-families",
    title: "板块 4 · 词族（Word Family）打包记忆",
    subtitle: "Learn word forms and collocations as one sound block",
    explanation:
      "词族把“动词 / 名词 / 形容词 / 副词”四个位置串在一起：先记核心词义，再按句子坑位换词形，并把高频搭配当成一个声音块来听和说。",
    rules: [
      {
        id: "family-act",
        title: "act 词族：act / action / active / actively",
        pattern: "act (v./n.)｜action (n.)｜active (adj.)｜actively (adv.)",
        explanation:
          "act 是核心动作词；action 是名词“行动”；active 是形容词“积极的/活跃的”；actively 是副词“积极地”。搭配块：take action、be active in、actively participate。",
        examples: [
          { text: "act", meaningZh: "行动；表演", note: "动词/名词核心词" },
          { text: "action", meaningZh: "行动", note: "名词：take action" },
          { text: "active", meaningZh: "积极的；活跃的", note: "形容词：be active in" },
          { text: "actively", meaningZh: "积极地", note: "副词：修饰动词" },
          { text: "take action", meaningZh: "采取行动", note: "高频搭配块" },
          { text: "She is active in community events.", meaningZh: "她积极参与社区活动。", note: "be + active" },
          { text: "The team acted quickly and actively.", meaningZh: "团队迅速且积极地采取了行动。", note: "副词 actively 修饰 acted" },
        ],
      },
      {
        id: "family-decide",
        title: "decide 词族：decide / decision / decisive / decisively",
        pattern: "decide (v.)｜decision (n.)｜decisive (adj.)｜decisively (adv.)",
        explanation:
          "decide 是动词“决定”；decision 是名词“决定”，注意拼写从 de 变 s；decisive 是形容词“果断的/决定性的”；decisively 是副词。搭配块：make a decision、a decisive moment、speak decisively。",
        examples: [
          { text: "decide", meaningZh: "决定", note: "动词" },
          { text: "decision", meaningZh: "决定", note: "名词：make a decision" },
          { text: "decisive", meaningZh: "果断的；决定性的", note: "形容词" },
          { text: "decisively", meaningZh: "果断地", note: "副词" },
          { text: "make a decision", meaningZh: "做决定", note: "高频搭配块" },
          { text: "After a long discussion, they made a final decision.", meaningZh: "经过长时间讨论，他们做出了最终决定。", note: "make a + 形容词 + decision" },
          { text: "She spoke decisively during the meeting.", meaningZh: "她在会上果断发言。", note: "副词修饰 spoke" },
        ],
      },
      {
        id: "family-clear",
        title: "clear 词族：clear / clearly / clarity / clarify",
        pattern: "clear (adj./v.)｜clearly (adv.)｜clarity (n.)｜clarify (v.)",
        explanation:
          "clear 可作形容词“清楚的”或动词“清除”；clearly 是副词“清楚地”；clarity 是名词“清晰度”；clarify 是动词“澄清、说明”。搭配块：speak clearly、with clarity、clarify the rule。",
        examples: [
          { text: "clear", meaningZh: "清楚的；清除", note: "形容词/动词" },
          { text: "clearly", meaningZh: "清楚地", note: "副词" },
          { text: "clarity", meaningZh: "清晰；清楚", note: "名词" },
          { text: "clarify", meaningZh: "澄清；说明", note: "动词" },
          { text: "speak clearly", meaningZh: "说清楚", note: "高频搭配块" },
          { text: "Please clarify the rule so everyone understands it clearly.", meaningZh: "请澄清规则，让每个人都能清楚理解。", note: "clarify 动词 + clearly 副词" },
          { text: "The instructions have great clarity.", meaningZh: "这些说明非常清晰。", note: "have + 名词 clarity" },
        ],
      },
      {
        id: "family-succeed",
        title: "succeed 词族：succeed / success / successful / successfully",
        pattern: "succeed (v.)｜success (n.)｜successful (adj.)｜successfully (adv.)",
        explanation:
          "succeed 是动词“成功”；success 是名词；successful 是形容词；successfully 是副词。搭配块：succeed in doing、a successful event、complete successfully。",
        examples: [
          { text: "succeed", meaningZh: "成功", note: "动词：succeed in doing" },
          { text: "success", meaningZh: "成功", note: "名词" },
          { text: "successful", meaningZh: "成功的", note: "形容词" },
          { text: "successfully", meaningZh: "成功地", note: "副词" },
          { text: "a successful event", meaningZh: "一场成功的活动", note: "形容词修饰名词" },
          { text: "They successfully completed the project.", meaningZh: "他们成功完成了项目。", note: "副词修饰 completed" },
          { text: "Hard work leads to success.", meaningZh: "努力带来成功。", note: "介词 to 后接名词 success" },
        ],
      },
      {
        id: "family-create",
        title: "create 词族：create / creation / creative / creatively",
        pattern: "create (v.)｜creation (n.)｜creative (adj.)｜creatively (adv.)",
        explanation:
          "create 是动词“创造”；creation 是名词“创造/作品”；creative 是形容词“有创意的”；creatively 是副词“有创意地”。搭配块：a creative idea、solve creatively。",
        examples: [
          { text: "create", meaningZh: "创造", note: "动词" },
          { text: "creation", meaningZh: "创造；作品", note: "名词" },
          { text: "creative", meaningZh: "有创意的", note: "形容词" },
          { text: "creatively", meaningZh: "有创意地", note: "副词" },
          { text: "a creative idea", meaningZh: "一个有创意的想法", note: "形容词修饰名词" },
          { text: "The team creatively solved the problem.", meaningZh: "团队有创意地解决了问题。", note: "副词修饰 solved" },
          { text: "The creation of the new app took months.", meaningZh: "这个新应用的创建花了几个月。", note: "The + 名词 creation" },
        ],
      },
    ],
    pitfalls: [
      "词族不要只背表格：把四个词放进“名词/动词/形容词/副词”四个句子槽位里循环造句，听和说才会形成条件反射。",
      "注意拼写和重音变化：decide → decision、clear → clarity、explain → explanation、succeed → success/successful。",
      "高频搭配整块记：make a decision、take action、speak clearly、a successful event；听的时候整块识别比逐词翻译快。",
    ],
  },
];

export const POS_GUIDE_EXERCISES: PosExercise[] = [
  {
    id: "pos-1-1",
    type: "suffix",
    typeLabel: POS_EXERCISE_TYPE_LABELS.suffix,
    prompt: "看词尾和句子坑位，选择正确形式：最后的决定很难做。",
    stem: "The final ___ was difficult to make.",
    options: ["decisive", "decision", "decisively", "decide"],
    answer: 1,
    explanation:
      "词尾线索：-sion / -tion 常构成名词，decision 是“决定”。句子坑位：空格前有冠词 the 和形容词 final，后面是谓语 was，空格需要名词作主语。decisive 是形容词，decisively 是副词，decide 是动词，都不能放在 the final 后作主语。听读时注意 decision 重音在第二音节 /dɪˈsɪʒən/。",
    reviewTerm: "The final decision was difficult to make.",
    reviewMeaningZh: "最后的决定很难做。",
  },
  {
    id: "pos-1-2",
    type: "suffix",
    typeLabel: POS_EXERCISE_TYPE_LABELS.suffix,
    prompt: "小心 -ly 陷阱：选择正确形式：她是一个非常友好的人。",
    stem: "She is a very ___ person.",
    options: ["friend", "friendly", "friendliness", "friendlily"],
    answer: 1,
    explanation:
      "陷阱线索：friendly 虽然以 -ly 结尾，但它是形容词（名词 friend + -ly），不是副词；同类还有 lovely、lonely、lively、silly。句子坑位：very 后面、名词 person 前面需要形容词作定语，所以选 friendly。friend 是名词，friendliness 是名词“友好”，friendlily 不是常用词。听读时 friendly 重音在第一音节 /ˈfrendli/。",
    reviewTerm: "She is a very friendly person.",
    reviewMeaningZh: "她是一个非常友好的人。",
  },
  {
    id: "pos-1-3",
    type: "suffix",
    typeLabel: POS_EXERCISE_TYPE_LABELS.suffix,
    prompt: "看形容词后缀与名词前坑位，选择正确形式：这是一部非常有趣的电影。",
    stem: "This is a very ___ movie.",
    options: ["enjoy", "enjoyment", "enjoyable", "enjoyably"],
    answer: 2,
    explanation:
      "词尾线索：-able 常构成形容词，enjoyable 表示“令人愉快的、有趣的”。句子坑位：very 后、名词 movie 前需要形容词修饰，所以选 enjoyable。enjoy 是动词，enjoyment 是名词，enjoyably 是副词，不能直接放在名词 movie 前。听读时注意 enjoyable 重音在第二音节 /ɪnˈdʒɔɪəbl/。",
    reviewTerm: "This is a very enjoyable movie.",
    reviewMeaningZh: "这是一部非常有趣的电影。",
  },
  {
    id: "pos-1-4",
    type: "suffix",
    typeLabel: POS_EXERCISE_TYPE_LABELS.suffix,
    prompt: "看副词后缀 -ly 与动词后坑位，选择正确形式：她快速地回答了问题。",
    stem: "She answered the question ___.",
    options: ["quickly", "quick", "quickness", "quicken"],
    answer: 0,
    explanation:
      "词尾线索：-ly 常构成副词，quickly 是“快速地”。句子坑位：空格修饰实义动词 answered，说明回答的方式，需要副词，所以选 quickly。quick 是形容词，quickness 是名词“迅速”，quicken 是动词“加快”，都不能作方式状语。听读时注意 quickly 的 /k/ 和 /li/ 要连起来读顺。",
    reviewTerm: "She answered the question quickly.",
    reviewMeaningZh: "她快速地回答了问题。",
  },
  {
    id: "pos-1-5",
    type: "suffix",
    typeLabel: POS_EXERCISE_TYPE_LABELS.suffix,
    prompt: "看动词后缀 -ize 与 to 后坑位，选择正确形式：公司计划将其支付系统现代化。",
    stem: "The company plans to ___ its payment system.",
    options: ["modern", "modernly", "modernization", "modernize"],
    answer: 3,
    explanation:
      "词尾线索：-ize 常构成动词，modernize 表示“使现代化”。句子坑位：plans to 后面需要动词原形，构成不定式 to modernize，所以选 modernize。modern 是形容词，modernly 是副词且较少用，modernization 是名词，都不能接在 to 后作动词原形。听读时注意 modernize 末尾 /aɪz/ 的读音。",
    reviewTerm: "The company plans to modernize its payment system.",
    reviewMeaningZh: "公司计划将其支付系统现代化。",
  },
  {
    id: "pos-2-1",
    type: "slot",
    typeLabel: POS_EXERCISE_TYPE_LABELS.slot,
    prompt: "看句子坑位判断生词：她把包裹放在了桌子上。",
    stem: "She put the ___ on the table.",
    options: ["open", "parcel", "quickly", "arrive"],
    answer: 1,
    explanation:
      "坑位线索：空格前有冠词 the，后面是介词短语 on the table，这是典型的名词位，需要一个表示“东西”的名词，所以选 parcel“包裹”。open 是动词/形容词，quickly 是副词，arrive 是动词，都不能直接放在 the 后作 put 的宾语。听读时先抓 put + 宾语 + 地点这一主干。",
    reviewTerm: "She put the parcel on the table.",
    reviewMeaningZh: "她把包裹放在了桌子上。",
  },
  {
    id: "pos-2-2",
    type: "slot",
    typeLabel: POS_EXERCISE_TYPE_LABELS.slot,
    prompt: "看情态动词后坑位，选择正确形式：你应该在周五前提交表格。",
    stem: "You should ___ the form before Friday.",
    options: ["submission", "submissive", "submit", "submissively"],
    answer: 2,
    explanation:
      "词尾线索：submission 的 -sion 是名词后缀，submissive 的 -ive 是形容词后缀，submissively 是副词；submit 是动词。句子坑位：情态动词 should 后必须接动词原形，所以选 submit。听读时注意 should 常弱读，后面紧接动词原形，不要被名词形式带偏。",
    reviewTerm: "You should submit the form before Friday.",
    reviewMeaningZh: "你应该在周五前提交表格。",
  },
  {
    id: "pos-2-3",
    type: "slot",
    typeLabel: POS_EXERCISE_TYPE_LABELS.slot,
    prompt: "看感官系动词后坑位，选择正确形式：汤闻起来很美味。",
    stem: "The soup smells ___.",
    options: ["delicious", "deliciously", "deliciousness", "delight"],
    answer: 0,
    explanation:
      "词尾线索：-ous 是形容词后缀，delicious 是形容词；deliciously 是副词，deliciousness 是名词，delight 可作名词/动词。句子坑位：smell 是感官系动词，后面需要形容词作表语说明汤的性质，所以选 delicious。听读时注意系动词 smell 后接形容词，不是副词。",
    reviewTerm: "The soup smells delicious.",
    reviewMeaningZh: "汤闻起来很美味。",
  },
  {
    id: "pos-2-4",
    type: "slot",
    typeLabel: POS_EXERCISE_TYPE_LABELS.slot,
    prompt: "看句首修饰整句的副词坑位，选择正确形式：幸运的是，她按时完成了报告。",
    stem: "___ , she finished the report on time.",
    options: ["Lucky", "Luck", "Luckily", "Luckiness"],
    answer: 2,
    explanation:
      "词尾线索：-ly 常构成副词，luckily 是“幸运的是”，同类的 fortunately 也常放句首。句子坑位：空格位于句首并用逗号隔开，修饰后面的整句话，需要副词作评注性状语，所以选 Luckily。Lucky 是形容词，Luck 是名词，Luckiness 是名词，都不能这样单独修饰整句。听读时句首副词后常有短暂停顿。",
    reviewTerm: "Luckily, she finished the report on time.",
    reviewMeaningZh: "幸运的是，她按时完成了报告。",
  },
  {
    id: "pos-3-1",
    type: "multi",
    typeLabel: POS_EXERCISE_TYPE_LABELS.multi,
    prompt: "兼类词语境辨析：选择正确形式：你能订一张两人桌吗？",
    stem: "Could you ___ a table for two?",
    options: ["book", "a book", "booking", "booked"],
    answer: 0,
    explanation:
      "语境线索：book 既可以作名词“书”，也可以作动词“预订”。句子坑位：情态动词 Could 后、主语 you 后需要动词原形，book a table 是固定搭配“订桌”，所以选 book。a book 是名词短语，不能放在 could 后作谓语；booking 是动名词/现在分词，booked 是过去式/过去分词，都不符合情态动词后接原形的结构。听力中注意 book 作动词时重音不变，靠位置区分。",
    reviewTerm: "Could you book a table for two?",
    reviewMeaningZh: "你能订一张两人桌吗？",
  },
  {
    id: "pos-3-2",
    type: "multi",
    typeLabel: POS_EXERCISE_TYPE_LABELS.multi,
    prompt: "兼类词语境辨析：选择正确形式：我不在时请给植物浇水。",
    stem: "Please ___ the plants while I'm away.",
    options: ["watered", "watering", "water", "waters"],
    answer: 2,
    explanation:
      "语境线索：water 作名词是“水”，作动词是“浇水”。句子坑位：Please 开头的祈使句需要动词原形，water the plants 表示“给植物浇水”，所以选 water。watered 是过去式/过去分词，watering 是动名词/现在分词，waters 是第三人称单数或复数名词，都不符合祈使句要求。听读时把 water the plants 当成一个动作块。",
    reviewTerm: "Please water the plants while I'm away.",
    reviewMeaningZh: "我不在时请给植物浇水。",
  },
  {
    id: "pos-3-3",
    type: "multi",
    typeLabel: POS_EXERCISE_TYPE_LABELS.multi,
    prompt: "兼类词语境辨析：选择正确形式：我们关于计划长谈了一次。",
    stem: "We had a long ___ about our plans.",
    options: ["talked", "talk", "talking", "talkative"],
    answer: 1,
    explanation:
      "语境线索：talk 可作名词“谈话”或动词“交谈”；talked 是过去式，talking 是动名词/现在分词，talkative 是形容词“健谈的”。句子坑位：had a long 后面需要名词作 had 的宾语，a long talk 表示“一次长谈”，所以选 talk。听读时注意 have a talk 是名词搭配，和动词 talk 的发音相同但位置不同。",
    reviewTerm: "We had a long talk about our plans.",
    reviewMeaningZh: "我们关于计划长谈了一次。",
  },
  {
    id: "pos-3-4",
    type: "multi",
    typeLabel: POS_EXERCISE_TYPE_LABELS.multi,
    prompt: "兼类词语境辨析：选择正确形式：你不能在这里停车，这是公交站。",
    stem: "You can't ___ here. It's a bus stop.",
    options: ["parked", "parking", "a park", "park"],
    answer: 3,
    explanation:
      "语境线索：park 作名词是“公园”，作动词是“停车”。句子坑位：情态动词 can't 后必须接动词原形，park here 表示“在这里停车”，所以选 park。parked 是过去式/过去分词，parking 是动名词/现在分词，a park 是名词短语，都不能直接接在 can't 后。听力中先听 can't，再等动词原形，就能快速锁定 park 的动作义。",
    reviewTerm: "You can't park here. It's a bus stop.",
    reviewMeaningZh: "你不能在这里停车，这是公交站。",
  },
  {
    id: "pos-4-1",
    type: "family",
    typeLabel: POS_EXERCISE_TYPE_LABELS.family,
    prompt: "同词族变形与句子坑位：选择正确形式：她在课堂讨论中非常积极。",
    stem: "She is very ___ in class discussions.",
    options: ["act", "action", "active", "actively"],
    answer: 2,
    explanation:
      "词族：act（动词/名词）→ action（名词）→ active（形容词）→ actively（副词）。句子坑位：be 动词 is 和程度副词 very 后面需要形容词作表语，be active in 是固定搭配“积极参与”，所以选 active。act 是动词/名词，action 是名词，actively 是副词，都不能放在 is very 后作表语。听读时把 be active in 整块记住。",
    reviewTerm: "She is very active in class discussions.",
    reviewMeaningZh: "她在课堂讨论中非常积极。",
  },
  {
    id: "pos-4-2",
    type: "family",
    typeLabel: POS_EXERCISE_TYPE_LABELS.family,
    prompt: "同词族变形与句子坑位：选择正确形式：经过长时间讨论，他们终于做出了决定。",
    stem: "After a long discussion, they finally made a ___.",
    options: ["decide", "decision", "decisive", "decisively"],
    answer: 1,
    explanation:
      "词族：decide（动词）→ decision（名词）→ decisive（形容词）→ decisively（副词）。句子坑位：made a 后面需要名词作宾语，make a decision 是固定搭配“做决定”，所以选 decision。decide 是动词，decisive 是形容词，decisively 是副词，都不能放在 a 后。听读时注意 decide 变 decision 时拼写和重音都发生变化 /dɪˈsɪʒən/。",
    reviewTerm: "After a long discussion, they finally made a decision.",
    reviewMeaningZh: "经过长时间讨论，他们终于做出了决定。",
  },
  {
    id: "pos-4-3",
    type: "family",
    typeLabel: POS_EXERCISE_TYPE_LABELS.family,
    prompt: "同词族变形与句子坑位：选择正确形式：请把规则解释得更清楚一些。",
    stem: "Please explain the rule more ___.",
    options: ["clear", "clearly", "clarity", "clarify"],
    answer: 1,
    explanation:
      "词族：clear（形容词/动词）→ clearly（副词）→ clarity（名词）→ clarify（动词）。句子坑位：空格修饰实义动词 explain，more 后也需要副词构成比较级 more clearly，所以选 clearly。clear 是形容词/动词，clarity 是名词，clarify 是动词“澄清”，都不能修饰 explain 表示方式。听读时注意 clearly 的 -ly 后缀和 /klɪəli/ 的连读。",
    reviewTerm: "Please explain the rule more clearly.",
    reviewMeaningZh: "请把规则解释得更清楚一些。",
  },
  {
    id: "pos-4-4",
    type: "family",
    typeLabel: POS_EXERCISE_TYPE_LABELS.family,
    prompt: "同词族变形与长句应用：选择正确形式：项目提前成功完成了。",
    stem: "The project was ___ completed ahead of schedule.",
    options: ["success", "successful", "successfully", "succeed"],
    answer: 2,
    explanation:
      "词族：succeed（动词）→ success（名词）→ successful（形容词）→ successfully（副词）。句子坑位：空格修饰过去分词/动词 completed，说明完成的方式，需要副词 successfully；successful 是形容词，不能修饰动词 completed；success 是名词，succeed 是动词原形。听读时把 was successfully completed 当成“被动 + 方式副词”的整体节奏来抓。",
    reviewTerm: "The project was successfully completed ahead of schedule.",
    reviewMeaningZh: "项目提前成功完成了。",
  },
];
