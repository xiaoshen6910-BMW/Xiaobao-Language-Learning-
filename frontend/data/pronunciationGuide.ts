export type GuideLang = "ko" | "en";

export interface GuideExample {
  text: string;
  speakText?: string;
  meaning_zh?: string;
  note?: string;
  emphasis?: string[];
}

export interface GuideCard {
  id: string;
  symbol: string;
  speakText: string;
  title: string;
  description: string;
  examples: GuideExample[];
}

export interface GuideTab {
  id: string;
  label: string;
  subtitle: string;
  cards: GuideCard[];
}

export interface PronunciationGuide {
  language: GuideLang;
  label: string;
  title: string;
  subtitle: string;
  tabs: GuideTab[];
}

const KO_GUIDE: PronunciationGuide = {
  language: "ko",
  label: "韩语拼读",
  title: "韩语 3 天拼读速成",
  subtitle: "先认位置，再拼积木。看字形就能读，不写、不默。",
  tabs: [
    {
      id: "vowels",
      label: "核心元音",
      subtitle: "认清元音写在辅音的右边还是下边",
      cards: [
        {
          id: "a",
          symbol: "ㅏ",
          speakText: "아",
          title: "写在辅音右边",
          description: "开口“啊”，嘴自然张开。",
          examples: [{ text: "아", note: "点读字母示例" }],
        },
        {
          id: "eo",
          symbol: "ㅓ",
          speakText: "어",
          title: "写在辅音右边",
          description: "在“喔 / 呃”之间，嘴型略收。",
          examples: [{ text: "어" }],
        },
        {
          id: "o",
          symbol: "ㅗ",
          speakText: "오",
          title: "写在辅音下边",
          description: "圆唇“哦”，嘴唇向前收圆。",
          examples: [{ text: "오" }],
        },
        {
          id: "u",
          symbol: "ㅜ",
          speakText: "우",
          title: "写在辅音下边",
          description: "圆唇“乌”，嘴唇明显收圆。",
          examples: [{ text: "우" }],
        },
        {
          id: "eu",
          symbol: "ㅡ",
          speakText: "으",
          title: "写在辅音下边",
          description: "扁唇“呃 / 额”，不要嘟嘴。",
          examples: [{ text: "으" }],
        },
        {
          id: "i",
          symbol: "ㅣ",
          speakText: "이",
          title: "写在辅音右边",
          description: "接近“衣”，嘴角微微向两边。",
          examples: [{ text: "이" }],
        },
      ],
    },
    {
      id: "consonants",
      label: "辅音积木",
      subtitle: "左右拼、上下拼，先把音节读出来",
      cards: [
        {
          id: "g",
          symbol: "ㄱ",
          speakText: "가",
          title: "词首偏轻“哥 / 科”之间",
          description: "左右拼：가 ｜ 上下拼：고",
          examples: [{ text: "가" }, { text: "고" }],
        },
        {
          id: "n",
          symbol: "ㄴ",
          speakText: "나",
          title: "舌尖抵上齿龈的“呢”",
          description: "左右拼：나 ｜ 上下拼：노",
          examples: [{ text: "나" }, { text: "노" }],
        },
        {
          id: "d",
          symbol: "ㄷ",
          speakText: "다",
          title: "词首偏轻“得 / 特”之间",
          description: "左右拼：다 ｜ 上下拼：도",
          examples: [{ text: "다" }, { text: "도" }],
        },
        {
          id: "r",
          symbol: "ㄹ",
          speakText: "라",
          title: "词首轻弹舌“勒 / 热”",
          description: "词尾偏“了 / 儿”。左右：라 ｜ 上下：로",
          examples: [{ text: "라" }, { text: "로" }],
        },
        {
          id: "m",
          symbol: "ㅁ",
          speakText: "마",
          title: "双唇闭合鼻音“么”",
          description: "左右拼：마 ｜ 上下拼：모",
          examples: [{ text: "마" }, { text: "모" }],
        },
        {
          id: "b",
          symbol: "ㅂ",
          speakText: "바",
          title: "词首“波 / 坡”之间，不送重气",
          description: "左右拼：바 ｜ 上下拼：보",
          examples: [{ text: "바" }, { text: "보" }],
        },
        {
          id: "s",
          symbol: "ㅅ",
          speakText: "사",
          title: "齿缝摩擦“丝 / 师”",
          description: "配 ㅣ 偏“西”。左右：사 ｜ 上下：소",
          examples: [{ text: "사" }, { text: "소" }],
        },
        {
          id: "ng",
          symbol: "ㅇ",
          speakText: "아",
          title: "开头不发音，词尾发后鼻音",
          description: "开头只占位；末尾发“嗯 / ng”。左右：아 ｜ 上下：오",
          examples: [{ text: "아" }, { text: "오" }],
        },
      ],
    },
    {
      id: "diphthongs",
      label: "双元音与紧音",
      subtitle: "高频滑音和喉部收紧的紧凑辅音",
      cards: [
        {
          id: "ae-e",
          symbol: "ㅐ / ㅔ",
          speakText: "개",
          title: "口语发音接近",
          description: "偏“哎 / 诶”，日常对话里不必刻意区分。",
          examples: [{ text: "개" }, { text: "네" }],
        },
        {
          id: "wa-wo",
          symbol: "ㅘ / ㅝ",
          speakText: "과",
          title: "滑向“哇”和“窝”",
          description: "ㅗ+ㅏ 滑向“哇”；ㅜ+ㅓ 滑向“窝”。",
          examples: [{ text: "과" }, { text: "워" }],
        },
        {
          id: "ui",
          symbol: "의",
          speakText: "의",
          title: "高频弱读",
          description: "作助词或词中常弱读为“이”或“에”。",
          examples: [{ text: "의", note: "先听标准读法，再注意句中的弱读" }],
        },
        {
          id: "tense",
          symbol: "ㄲ / ㄸ / ㅃ / ㅆ / ㅉ",
          speakText: "까",
          title: "紧音：喉部收紧、不送气",
          description: "短、紧、干脆，不要拖长。",
          examples: [
            { text: "까" },
            { text: "따" },
            { text: "빠" },
            { text: "싸" },
            { text: "짜" },
          ],
        },
      ],
    },
    {
      id: "sound-rules",
      label: "必懂变音",
      subtitle: "连音和收音归并，决定你听起来像不像母语者",
      cards: [
        {
          id: "liaison",
          symbol: "连音",
          speakText: "한국어",
          title: "收音滑到下一字的元音位置",
          description:
            "前字末尾有收音、后字以不发音的 ㅇ 开头时，收音直接滑过去作后字声母。",
          examples: [
            {
              text: "한국어",
              note: "字面 한-국-어，实际连读听感接近 하-구-거",
            },
          ],
        },
        {
          id: "final",
          symbol: "收音",
          speakText: "밥",
          title: "词尾或停顿处收住口型",
          description:
            "ㄱ/ㅋ/ㄲ 收成短促“克”感；ㄴ 收成“恩”；ㅁ 收成“姆”；ㅂ/ㅍ 收成闭唇“普”感。",
          examples: [
            { text: "밥", note: "闭住双唇收尾" },
            { text: "집", note: "闭唇后收住" },
            { text: "한국", note: "舌根收住，短促结束" },
          ],
        },
      ],
    },
  ],
};

const EN_GUIDE: PronunciationGuide = {
  language: "en",
  label: "英语发音",
  title: "英语 3 天发音与连读速查",
  subtitle: "从 Magic E 到弱读连读，先听懂节奏，再照着说。",
  tabs: [
    {
      id: "magic-e",
      label: "Magic E",
      subtitle: "词尾不发音的 e，会把前面的元音拉长",
      cards: [
        {
          id: "a-e",
          symbol: "a / a_e",
          speakText: "cape",
          title: "短“啊”变长“诶”",
          description: "词尾 e 不发音，把 a 拉成字母本身的读音。",
          examples: [
            { text: "cap", meaning_zh: "帽子（短音）" },
            { text: "cape", meaning_zh: "披风（长音）" },
          ],
        },
        {
          id: "i-e",
          symbol: "i / i_e",
          speakText: "bite",
          title: "短“衣”变长“爱”",
          description: "有词尾 e 时，i 从短音滑向 /aɪ/。",
          examples: [
            { text: "bit", meaning_zh: "一点点（短音）" },
            { text: "bite", meaning_zh: "咬（长音）" },
            { text: "like", meaning_zh: "喜欢" },
            { text: "time", meaning_zh: "时间" },
          ],
        },
        {
          id: "o-e",
          symbol: "o / o_e",
          speakText: "note",
          title: "短“奥”变长“欧”",
          description: "词尾 e 让 o 读成 /oʊ/。",
          examples: [
            { text: "not", meaning_zh: "不（短音）" },
            { text: "note", meaning_zh: "笔记（长音）" },
            { text: "home", meaning_zh: "家" },
            { text: "phone", meaning_zh: "手机" },
          ],
        },
        {
          id: "u-e",
          symbol: "u / u_e",
          speakText: "cute",
          title: "短“阿”变长“优 / 乌”",
          description: "词尾 e 让 u 读出 /juː/ 或 /uː/。",
          examples: [
            { text: "cut", meaning_zh: "切（短音）" },
            { text: "cute", meaning_zh: "可爱（长音）" },
            { text: "use", meaning_zh: "使用" },
          ],
        },
      ],
    },
    {
      id: "letter-teams",
      label: "字母组合",
      subtitle: "看到组合就直接反应，不用逐字母拆",
      cards: [
        {
          id: "th",
          symbol: "th",
          speakText: "thank",
          title: "轻咬舌尖吹气 / 震动",
          description: "舌尖轻触上下齿之间，不要读成“丝 / z”。",
          examples: [
            { text: "thank" },
            { text: "this" },
            { text: "weather" },
          ],
        },
        {
          id: "sh-ch",
          symbol: "sh / ch",
          speakText: "shop",
          title: "接近“嘘”/“吃”",
          description: "sh 圆唇吹气；ch 先阻塞再释放。",
          examples: [
            { text: "shop" },
            { text: "fish" },
            { text: "check" },
            { text: "lunch" },
          ],
        },
        {
          id: "tion-sion",
          symbol: "tion / sion",
          speakText: "station",
          title: "词尾固定读类似“shen”",
          description: "重音通常在它前面的音节。",
          examples: [
            { text: "station" },
            { text: "information" },
            { text: "decision" },
          ],
        },
        {
          id: "ea-ee",
          symbol: "ea / ee",
          speakText: "coffee",
          title: "绝大多数发长音“衣”",
          description: "看到 ea/ee 先试 /iː/，再听例词确认。",
          examples: [
            { text: "coffee" },
            { text: "please" },
            { text: "meat" },
            { text: "need" },
          ],
        },
        {
          id: "oo",
          symbol: "oo",
          speakText: "food",
          title: "长音或短促“乌”",
          description: "food/room 偏长；good/book 偏短促。",
          examples: [
            { text: "food" },
            { text: "room" },
            { text: "good" },
            { text: "book" },
          ],
        },
        {
          id: "r-colored",
          symbol: "er / or / ir",
          speakText: "water",
          title: "美音卷舌“儿”化音",
          description: "元音后接 r，舌头向后卷，声音不要断开。",
          examples: [
            { text: "water" },
            { text: "work" },
            { text: "first" },
            { text: "order" },
          ],
        },
      ],
    },
    {
      id: "sentence-stress",
      label: "句子节奏",
      subtitle: "重读实词，虚词轻轻掠过",
      cards: [
        {
          id: "stress",
          symbol: "● ● ○",
          speakText: "I want to go home.",
          title: "只重读传递信息的实词",
          description:
            "名词、动词、形容词重读；to、for、of、a、and、can 等虚词轻声一掠而过。",
          examples: [
            {
              text: "I want to go home.",
              emphasis: ["want", "go", "home"],
              note: "to 弱读如轻声“特”",
            },
            {
              text: "This is for you.",
              emphasis: ["This", "you"],
              note: "for 弱读如轻声“弗”",
            },
            {
              text: "A cup of coffee, please.",
              emphasis: ["cup", "coffee", "please"],
              note: "of 弱读如轻声“厄”",
            },
            {
              text: "I can help you.",
              emphasis: ["help"],
              note: "肯定句中 can 弱读如轻声“肯”",
            },
          ],
        },
      ],
    },
    {
      id: "linking",
      label: "连读缩略",
      subtitle: "前词尾辅音 + 后词元音，直接拼起来",
      cards: [
        {
          id: "consonant-vowel",
          symbol: "C + V",
          speakText: "check it out",
          title: "辅音 + 元音连读",
          description: "前词辅音结尾、后词元音开头时，直接拼成一个声音。",
          examples: [
            { text: "check it out" },
            { text: "a lot of" },
            { text: "pick it up" },
          ],
        },
        {
          id: "wanna",
          symbol: "want to → wanna",
          speakText: "I wanna buy this.",
          title: "极高频口语缩略",
          description: "日常口语里 want to 常缩成 wanna。",
          examples: [
            { text: "I wanna buy this.", meaning_zh: "我想买这个。" },
          ],
        },
        {
          id: "gonna",
          symbol: "going to → gonna",
          speakText: "I'm gonna leave.",
          title: "表示“将要”",
          description: "going to 在自然语速里常缩成 gonna。",
          examples: [
            { text: "I'm gonna leave.", meaning_zh: "我要走了。" },
          ],
        },
        {
          id: "gimme-lemme",
          symbol: "give me / let me",
          speakText: "Gimme a second.",
          title: "gimme / lemme",
          description: "极口语的吞音缩略，先听懂，再在轻松场合使用。",
          examples: [
            { text: "Gimme a second.", meaning_zh: "给我一秒。" },
            { text: "Lemme see.", meaning_zh: "让我看看。" },
          ],
        },
      ],
    },
  ],
};

export const PRONUNCIATION_GUIDES: Record<GuideLang, PronunciationGuide> = {
  ko: KO_GUIDE,
  en: EN_GUIDE,
};
