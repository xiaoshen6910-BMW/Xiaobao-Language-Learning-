import { EN_BASIC_EXPANSION } from "./vocabulary/basicEnExpansion";
import { EN_BASIC_EXPANSION_2A } from "./vocabulary/basicEnExpansion2A";
import { EN_BASIC_EXPANSION_2B } from "./vocabulary/basicEnExpansion2B";
import { EN_BASIC_EXPANSION_2C } from "./vocabulary/basicEnExpansion2C";
import { EN_BASIC_EXPANSION_2D } from "./vocabulary/basicEnExpansion2D";
import { KO_BASIC_EXPANSION } from "./vocabulary/basicKoExpansion";
import { KO_BASIC_EXPANSION_2A } from "./vocabulary/basicKoExpansion2A";
import { KO_BASIC_EXPANSION_2B } from "./vocabulary/basicKoExpansion2B";
import { KO_BASIC_EXPANSION_2C } from "./vocabulary/basicKoExpansion2C";
import { KO_BASIC_EXPANSION_2D } from "./vocabulary/basicKoExpansion2D";
import { IELTS_ROWS } from "./vocabulary/ielts";
import { IELTS_ROWS_A } from "./vocabulary/ieltsExpansionA";
import { IELTS_ROWS_B } from "./vocabulary/ieltsExpansionB";
import { IELTS_ROWS_C } from "./vocabulary/ieltsExpansionC";
import { IELTS_ROWS_D } from "./vocabulary/ieltsExpansionD";
import { IELTS_ROWS_E } from "./vocabulary/ieltsExpansionE";
import { IELTS_ROWS_F } from "./vocabulary/ieltsExpansionF";
import { IELTS_ROWS_G } from "./vocabulary/ieltsExpansionG";
import { IELTS_ROWS_H } from "./vocabulary/ieltsExpansionH";
import { IELTS_ROWS_I } from "./vocabulary/ieltsExpansionI";
import { IELTS_ROWS_J } from "./vocabulary/ieltsExpansionJ";
import { KO_DAILY_ROWS } from "./vocabulary/koDaily";
import { KO_DAILY_ROWS_A } from "./vocabulary/koDailyExpansionA";
import { KO_DAILY_ROWS_B } from "./vocabulary/koDailyExpansionB";
import { KO_DAILY_ROWS_C } from "./vocabulary/koDailyExpansionC";
import { KO_DAILY_ROWS_D } from "./vocabulary/koDailyExpansionD";
import { KO_DAILY_ROWS_E } from "./vocabulary/koDailyExpansionE";
import { KO_DAILY_ROWS_F } from "./vocabulary/koDailyExpansionF";
import { KO_DAILY_ROWS_G } from "./vocabulary/koDailyExpansionG";
import { KO_DAILY_ROWS_H } from "./vocabulary/koDailyExpansionH";
import { KO_DAILY_ROWS_I } from "./vocabulary/koDailyExpansionI";
import { KO_INTERMEDIATE_ROWS } from "./vocabulary/koIntermediate";
import { KO_INTERMEDIATE_ROWS_A } from "./vocabulary/koIntermediateExpansionA";
import { KO_INTERMEDIATE_ROWS_B } from "./vocabulary/koIntermediateExpansionB";
import { KO_INTERMEDIATE_ROWS_C } from "./vocabulary/koIntermediateExpansionC";
import { KO_INTERMEDIATE_ROWS_D } from "./vocabulary/koIntermediateExpansionD";
import { KO_INTERMEDIATE_ROWS_E } from "./vocabulary/koIntermediateExpansionE";
import { KO_INTERMEDIATE_ROWS_F } from "./vocabulary/koIntermediateExpansionF";
import { KO_INTERMEDIATE_ROWS_G } from "./vocabulary/koIntermediateExpansionG";
import { KO_INTERMEDIATE_ROWS_H } from "./vocabulary/koIntermediateExpansionH";
import { KO_INTERMEDIATE_ROWS_I } from "./vocabulary/koIntermediateExpansionI";
import { MULTI_SENSE_EN } from "./vocabulary/multiSenseEn";
import { MULTI_SENSE_KO } from "./vocabulary/multiSenseKo";
import type { MultiSenseRow } from "./vocabulary/multiSenseTypes";
import { TOEFL_ROWS } from "./vocabulary/toefl";
import { TOEFL_ROWS_A } from "./vocabulary/toeflExpansionA";
import { TOEFL_ROWS_B } from "./vocabulary/toeflExpansionB";
import { TOEFL_ROWS_C } from "./vocabulary/toeflExpansionC";
import { TOEFL_ROWS_D } from "./vocabulary/toeflExpansionD";
import { TOEFL_ROWS_E } from "./vocabulary/toeflExpansionE";
import { TOEFL_ROWS_F } from "./vocabulary/toeflExpansionF";
import { TOEFL_ROWS_G } from "./vocabulary/toeflExpansionG";
import { TOEFL_ROWS_H } from "./vocabulary/toeflExpansionH";
import { TOEFL_ROWS_I } from "./vocabulary/toeflExpansionI";
import { TOEFL_ROWS_J } from "./vocabulary/toeflExpansionJ";
import { resolveRootId } from "./vocabulary/roots";
import { VOCAB_EXTRA } from "./vocabularyExtra";

export type VocabLang = "ko" | "en";

export type VocabLevel =
  | "basic"
  | "ielts"
  | "toefl"
  | "daily"
  | "intermediate";

export type VocabCategoryId =
  | "greetings"
  | "numbers"
  | "verbs"
  | "adjectives"
  | "dining"
  | "transport"
  | "shopping"
  | "hotel"
  | "emergency"
  | "social";

export interface VocabLevelMeta {
  id: VocabLevel;
  label: string;
  short: string;
  description: string;
}

export interface VocabCategory {
  id: VocabCategoryId;
  title: string;
  description: string;
  native: Record<VocabLang, string>;
}

export interface VocabSense {
  pos: string;
  meaning_zh: string;
  explanation_zh: string;
  example: string;
  example_zh: string;
  memory_hook: string;
}

export interface VocabRoot {
  id: string;
  lang: VocabLang;
  root: string;
  meaning_zh: string;
  origin: string;
  logic: string;
  examples: string[];
}

export interface VocabEntry {
  id: string;
  lang: VocabLang;
  category: VocabCategoryId;
  level: VocabLevel;
  term: string;
  phonetic_hint: string;
  pos: string;
  meaning_zh: string;
  memory_hook: string;
  example: string;
  example_zh: string;
  root_id?: string;
  senses?: VocabSense[];
  multi_sense?: boolean;
}

export type VocabSeed = [
  term: string,
  phonetic: string,
  meaning: string,
  example: string,
  exampleZh: string,
  level?: VocabLevel,
  pos?: string,
  memoryHook?: string,
];

const CATEGORY_POS: Record<VocabCategoryId, string> = {
  greetings: "问候语 / 固定表达",
  numbers: "数词 / 时间表达",
  verbs: "动词",
  adjectives: "形容词",
  dining: "餐饮名词 / 表达",
  transport: "交通名词 / 表达",
  shopping: "购物名词 / 表达",
  hotel: "住宿名词 / 表达",
  emergency: "应急名词 / 表达",
  social: "社交表达",
};

export const VOCAB_LEVELS: Record<VocabLang, VocabLevelMeta[]> = {
  en: [
    {
      id: "basic",
      label: "基础生存高频",
      short: "基础",
      description: "日常沟通起步词，先保证吃住行能开口。",
    },
    {
      id: "ielts",
      label: "雅思核心进阶",
      short: "雅思",
      description: "高频同义替换、议论文表达与口语升级词。",
    },
    {
      id: "toefl",
      label: "托福高阶与学术",
      short: "托福",
      description: "高阶词汇、学科背景词与地道学术搭配。",
    },
  ],
  ko: [
    {
      id: "basic",
      label: "基础生存高频",
      short: "基础",
      description: "日常沟通起步词，先保证吃住行能开口。",
    },
    {
      id: "daily",
      label: "日常高频进阶",
      short: "进阶",
      description: "从“能说”到“说得自然”，覆盖生活细节与社交分寸。",
    },
    {
      id: "intermediate",
      label: "中高级常用词汇",
      short: "中高级",
      description: "汉字词、抽象表达与惯用搭配，向更长对话过渡。",
    },
  ],
};

export const VOCAB_CATEGORIES: VocabCategory[] = [
  {
    id: "greetings",
    title: "高频代词与寒暄",
    description: "先能开口叫人、问好、道歉和道别。",
    native: { ko: "인사와 대명사", en: "Pronouns & Greetings" },
  },
  {
    id: "numbers",
    title: "数字、时间、日期",
    description: "价格、几点、哪天，生存沟通的地基。",
    native: { ko: "숫자와 시간", en: "Numbers, Time & Dates" },
  },
  {
    id: "verbs",
    title: "核心动作动词",
    description: "吃、喝、去、买、等——先把动作说出来。",
    native: { ko: "핵심 동사", en: "Core Action Verbs" },
  },
  {
    id: "adjectives",
    title: "常用形容词",
    description: "好用、太贵、很累、有点辣，立刻表达感受。",
    native: { ko: "자주 쓰는 형용사", en: "Everyday Adjectives" },
  },
  {
    id: "dining",
    title: "餐饮点单",
    description: "看菜单、点单、忌口、结账和打包。",
    native: { ko: "카페와 식당", en: "Cafés & Dining" },
  },
  {
    id: "transport",
    title: "交通问路",
    description: "坐车、买票、换乘、问方向。",
    native: { ko: "교통과 길 찾기", en: "Transport & Directions" },
  },
  {
    id: "shopping",
    title: "购物砍价",
    description: "问价、试穿、付款、退换和要袋子。",
    native: { ko: "쇼핑과 가격", en: "Shopping & Prices" },
  },
  {
    id: "hotel",
    title: "住宿酒店",
    description: "入住、房间问题、早餐和寄存行李。",
    native: { ko: "숙소와 호텔", en: "Hotels & Stays" },
  },
  {
    id: "emergency",
    title: "应急求助",
    description: "身体不舒服、丢东西、报警和求助。",
    native: { ko: "응급 상황", en: "Emergencies" },
  },
  {
    id: "social",
    title: "社交表达",
    description: "约时间、聊爱好、祝福和自然收尾。",
    native: { ko: "사교 표현", en: "Social Expressions" },
  },
];

const KO_ROWS: Record<VocabCategoryId, VocabSeed[]> = {
  greetings: [
    ["안녕하세요", "[안녕하세요] 끝을 부드럽게", "你好", "안녕하세요, 만나서 반가워요.", "你好，很高兴见到你。"],
    ["감사합니다", "[감사함니다] ㅂ→ㅁ 비음화", "谢谢", "도와주셔서 감사합니다.", "谢谢你的帮助。"],
    ["죄송합니다", "[죄송함니다] ㅂ→ㅁ 비음화", "对不起", "늦어서 죄송합니다.", "抱歉我迟到了。"],
    ["괜찮아요", "[괜차나요] 연음", "没关系", "괜찮아요, 걱정하지 마세요.", "没关系，别担心。"],
    ["네", "[네]", "是 / 好的", "네, 알겠습니다.", "好的，我明白了。"],
    ["아니요", "[아니요]", "不是", "아니요, 저는 괜찮아요.", "不，我没事。"],
    ["안녕히 계세요", "[안녕히 계세요]", "再见（对留下的人）", "안녕히 계세요, 내일 봐요.", "再见，明天见。"],
    ["안녕히 가세요", "[안녕히 가세요]", "再见（对离开的人）", "조심히 안녕히 가세요.", "路上小心，再见。"],
    ["반가워요", "[반가워요]", "很高兴见到你", "처음 뵙겠습니다, 반가워요.", "初次见面，很高兴见到你。"],
    ["이름이 뭐예요?", "[이르미 뭐예요] 이름이 연음", "你叫什么名字？", "실례지만 이름이 뭐예요?", "请问你叫什么名字？"],
    ["저는 왕이에요", "[저는 왕이에요] 이에요 연음", "我是小王", "저는 왕이에요, 중국에서 왔어요.", "我是小王，来自中国。"],
    ["만나서 반갑습니다", "[만나서 반갑씀니다] ㅂ→ㅁ 비음화", "很高兴见到你", "만나서 반갑습니다, 잘 부탁드려요.", "很高兴见到你，请多关照。"],
    ["잘 부탁드립니다", "[잘 부탁뜨립니다] 경음화", "请多关照", "처음 뵙겠습니다, 잘 부탁드립니다.", "初次见面，请多关照。"],
    ["실례합니다", "[실례함니다] ㅂ→ㅁ 비음화", "打扰一下", "실례합니다, 길 좀 물어봐도 돼요?", "打扰一下，可以问路吗？"],
    ["잠시만요", "[잠시만뇨] ㄴ+ㅁ 비음화", "请稍等", "잠시만요, 금방 갈게요.", "请稍等，我马上来。"],
    ["다시 말해 주세요", "[다시 말해 주세요]", "请再说一遍", "죄송해요, 다시 말해 주세요.", "抱歉，请再说一遍。"],
    ["천천히 말해 주세요", "[천천히 말해 주세요]", "请说慢一点", "조금 천천히 말해 주세요.", "请稍微说慢一点。"],
    ["한국어를 못해요", "[한구거를 모태요] 연음", "我不会韩语", "죄송해요, 한국어를 못해요.", "抱歉，我不会韩语。"],
    ["영어 할 수 있어요?", "[영어 할 수 이써요]", "会说英语吗？", "실례지만 영어 할 수 있어요?", "请问会说英语吗？"],
    ["도와주실 수 있어요?", "[도와주실 수 있어요]", "您能帮我一下吗？", "길을 잃었어요. 도와주실 수 있어요?", "我迷路了，您能帮我一下吗？"],
  ],
  numbers: [
    ["일", "[일] 받침 ㄹ을 살짝", "一", "일 번 출구예요.", "是一号出口。"],
    ["이", "[이]", "二", "이 층에 살아요.", "我住在二楼。"],
    ["삼", "[삼]", "三", "삼 분만 기다려 주세요.", "请等三分钟。"],
    ["사", "[사]", "四", "사 층에 있어요.", "在四楼。"],
    ["오", "[오]", "五", "오 시에 만나요.", "五点见。"],
    ["육", "[육] ㄱ 받침을 짧게", "六", "육 번 줄에 서세요.", "请站在六号队。"],
    ["칠", "[칠]", "七", "칠 층까지 올라가세요.", "请上到七楼。"],
    ["팔", "[팔]", "八", "팔 천 원이에요.", "是八千韩元。"],
    ["구", "[구]", "九", "구 시에 문을 닫아요.", "九点关门。"],
    ["십", "[십] ㅂ 받침을 닫고", "十", "십 분 후에 출발해요.", "十分钟后出发。"],
    ["오늘", "[오늘]", "今天", "오늘 시간 있어요?", "今天有空吗？"],
    ["내일", "[내일]", "明天", "내일 다시 올게요.", "我明天再来。"],
    ["어제", "[어제]", "昨天", "어제 비가 왔어요.", "昨天下雨了。"],
    ["아침", "[아침]", "早上", "아침에 커피를 마셔요.", "早上喝咖啡。"],
    ["점심", "[점심]", "中午 / 午饭", "점심 같이 먹을까요?", "一起吃午饭吗？"],
    ["저녁", "[저녁]", "晚上 / 晚饭", "저녁에 시간 있어요?", "晚上有空吗？"],
    ["지금", "[지금]", "现在", "지금 바로 갈 수 있어요.", "现在马上可以去。"],
    ["몇 시예요?", "[며씨예요] 시 연음", "几点了？", "지금 몇 시예요?", "现在几点了？"],
    ["월요일", "[워료일] 연음", "星期一", "월요일에 만나요.", "星期一见面吧。"],
    ["주말", "[주말]", "周末", "주말에 뭐 해요?", "周末做什么？"],
  ],
  verbs: [
    ["가다", "[가다]", "去", "지금 집에 가요.", "现在回家。"],
    ["오다", "[오다]", "来", "내일 다시 와요.", "明天再来。"],
    ["먹다", "[먹따] 경음화", "吃", "밥을 먹었어요.", "吃饭了。"],
    ["마시다", "[마시다]", "喝", "물을 마셔요.", "喝水。"],
    ["보다", "[보다]", "看", "영화를 봐요.", "看电影。"],
    ["듣다", "[듣따] → 들어요", "听", "음악을 들어요.", "听音乐。"],
    ["말하다", "[말하다]", "说", "천천히 말해 주세요.", "请慢慢说。"],
    ["사다", "[사다]", "买", "커피를 샀어요.", "买了咖啡。"],
    ["팔다", "[팔다]", "卖", "여기서 뭐를 팔아요?", "这里卖什么？"],
    ["주다", "[주다]", "给", "물 좀 주세요.", "请给我水。"],
    ["받다", "[받따] 경음화", "收到", "선물을 받았어요.", "收到礼物了。"],
    ["하다", "[하다]", "做", "숙제를 해요.", "做作业。"],
    ["만나다", "[만나다]", "见面", "내일 만나요.", "明天见。"],
    ["기다리다", "[기다리다]", "等待", "여기서 기다릴게요.", "我在这里等。"],
    ["찾다", "[찾따] 경음화", "找", "길을 찾고 있어요.", "我在找路。"],
    ["열다", "[열다]", "打开", "문을 열어 주세요.", "请开门。"],
    ["닫다", "[닫따] 경음화", "关闭", "문을 닫았어요.", "门关了。"],
    ["타다", "[타다]", "乘坐", "버스를 타요.", "坐公交。"],
    ["내리다", "[내리다]", "下车", "다음 역에서 내려요.", "在下一站下车。"],
    ["알다", "[알다]", "知道", "알겠습니다.", "我明白了。"],
  ],
  adjectives: [
    ["좋다", "[조타] ㅎ 격음화", "好", "이거 정말 좋아요.", "这个真好。"],
    ["싫다", "[실타] ㅎ 격음화", "不喜欢", "저는 매운 음식이 싫어요.", "我不喜欢辣的食物。"],
    ["크다", "[크다]", "大", "조금 큰 사이즈 주세요.", "请给我大一点的尺寸。"],
    ["작다", "[작따] 경음화", "小", "이 가방은 너무 작아요.", "这个包太小了。"],
    ["많다", "[만타] ㅎ 격음화", "多", "사람이 많아요.", "人很多。"],
    ["적다", "[적따] 경음화", "少", "시간이 적어요.", "时间很少。"],
    ["비싸다", "[비싸다]", "贵", "너무 비싸요.", "太贵了。"],
    ["싸다", "[싸다]", "便宜", "이게 더 싸요.", "这个更便宜。"],
    ["맛있다", "[마싣따] 연음+경음화", "好吃", "이 김치 맛있어요.", "这个泡菜很好吃。"],
    ["맛없다", "[마덥따]", "不好吃", "이건 맛없어요.", "这个不好吃。"],
    ["예쁘다", "[예쁘다]", "漂亮", "가방이 예뻐요.", "包很漂亮。"],
    ["재미있다", "[재미읻따]", "有趣", "영화가 재미있어요.", "电影很有趣。"],
    ["바쁘다", "[바쁘다]", "忙", "오늘 너무 바빠요.", "今天很忙。"],
    ["피곤하다", "[피곤하다]", "累", "조금 피곤해요.", "有点累。"],
    ["아프다", "[아프다]", "疼 / 生病", "머리가 아파요.", "我头疼。"],
    ["춥다", "[춥따] 경음화", "冷", "오늘 정말 춥다.", "今天真冷。"],
    ["덥다", "[덥따] 경음화", "热", "여름에는 더워요.", "夏天很热。"],
    ["쉽다", "[쉽따] 경음화", "容易", "이건 쉬워요.", "这个很简单。"],
    ["어렵다", "[어렵따] 경음화", "难", "한국어가 어려워요.", "韩语很难。"],
    ["중요하다", "[중요하다]", "重要", "이게 제일 중요해요.", "这个最重要。"],
  ],
  dining: [
    ["메뉴", "[메뉴]", "菜单", "메뉴 좀 보여 주세요.", "请给我看菜单。"],
    ["주문", "[주문]", "点单", "주문할게요.", "我要点单。"],
    ["물", "[물]", "水", "물 한 잔 주세요.", "请给我一杯水。"],
    ["커피", "[커피]", "咖啡", "아이스 커피 주세요.", "请给我冰咖啡。"],
    ["차", "[차]", "茶", "따뜻한 차 있어요?", "有热茶吗？"],
    ["밥", "[밥] ㅂ 받침을 닫고", "米饭", "밥 두 공기 주세요.", "请给我两碗饭。"],
    ["김치", "[김치]", "泡菜", "김치 더 주세요.", "请再给点泡菜。"],
    ["고기", "[고기]", "肉", "돼지고기는 안 먹어요.", "我不吃猪肉。"],
    ["생선", "[생선]", "鱼", "생선 요리 있어요?", "有鱼料理吗？"],
    ["채소", "[채소]", "蔬菜", "채소는 괜찮아요.", "蔬菜可以。"],
    ["맵다", "[맵따] 경음화", "辣", "이거 많이 매워요?", "这个很辣吗？"],
    ["안 맵게", "[안 맵께] ㄱ 받침", "不要辣", "안 맵게 해 주세요.", "请做不辣的。"],
    ["추천", "[추천]", "推荐", "추천 메뉴가 뭐예요?", "推荐菜是什么？"],
    ["계산서", "[계산서]", "账单", "계산서 주세요.", "请给我账单。"],
    ["포장", "[포장]", "打包", "포장해 주세요.", "请打包。"],
    ["맛집", "[맛찝] 경음화", "好吃的店", "근처 맛집 있어요?", "附近有好吃的店吗？"],
    ["숟가락", "[숟까락] 경음화", "勺子", "숟가락 하나 주세요.", "请给我一个勺子。"],
    ["젓가락", "[젓까락] 경음화", "筷子", "젓가락이 없어요.", "没有筷子。"],
    ["직원", "[지권] 연음", "店员", "직원을 불러 주세요.", "请叫店员。"],
    ["화장실", "[화장실]", "洗手间", "화장실이 어디예요?", "洗手间在哪里？"],
  ],
  transport: [
    ["지하철", "[지하철]", "地铁", "지하철역이 어디예요?", "地铁站在哪里？"],
    ["버스", "[버스]", "公交车", "버스로 갈게요.", "坐公交去。"],
    ["택시", "[택시]", "出租车", "택시를 불러 주세요.", "请帮我叫出租车。"],
    ["기차", "[기차]", "火车", "기차표를 샀어요.", "买了火车票。"],
    ["공항", "[공항]", "机场", "공항까지 얼마나 걸려요?", "到机场要多久？"],
    ["역", "[역] ㄱ 받침", "车站", "어느 역에서 내려요?", "在哪一站下？"],
    ["정류장", "[정류장]", "公交站", "버스 정류장이 어디예요?", "公交站在哪里？"],
    ["표", "[표]", "票", "표 한 장 주세요.", "请给我一张票。"],
    ["교통카드", "[교통카드]", "交通卡", "교통카드로 결제할게요.", "我用交通卡付款。"],
    ["환승", "[환승]", "换乘", "여기서 환승해요?", "在这里换乘吗？"],
    ["몇 정거장", "[몇 정거장]", "几站", "몇 정거장 가요?", "要坐几站？"],
    ["왼쪽", "[왼쪽] ㄱ 받침", "左边", "왼쪽으로 가세요.", "请往左走。"],
    ["오른쪽", "[오른쪽] ㄱ 받침", "右边", "오른쪽에 있어요.", "在右边。"],
    ["직진", "[직찐] 경음화", "直走", "여기서 직진하세요.", "请从这里直走。"],
    ["근처", "[근처]", "附近", "근처에 역이 있어요.", "附近有车站。"],
    ["길", "[길]", "路", "길을 잃었어요.", "我迷路了。"],
    ["지도", "[지도]", "地图", "지도로 보여 주세요.", "请用地图指给我看。"],
    ["여기", "[여기]", "这里", "여기서 세워 주세요.", "请在这里停车。"],
    ["거기", "[거기]", "那里", "거기까지 걸어서 가요.", "走到那里吗？"],
    ["얼마나 걸려요?", "[얼마나 걸려요]", "要多久？", "여기서 얼마나 걸려요?", "从这里要多久？"],
  ],
  shopping: [
    ["얼마예요?", "[얼마예요]", "多少钱？", "이거 얼마예요?", "这个多少钱？"],
    ["비싸요", "[비싸요]", "太贵了", "조금 비싸요.", "有点贵。"],
    ["깎아 주세요", "[까까 주세요] 경음화", "请便宜一点", "조금만 깎아 주세요.", "请便宜一点。"],
    ["할인", "[하린] 연음", "折扣", "할인돼요?", "有折扣吗？"],
    ["카드", "[카드]", "银行卡", "카드로 될까요?", "可以刷卡吗？"],
    ["현금", "[현금]", "现金", "현금으로 낼게요.", "我付现金。"],
    ["사이즈", "[사이즈]", "尺码", "더 큰 사이즈 있어요?", "有大一号的吗？"],
    ["색상", "[색쌍] 경음화", "颜色", "다른 색상 있어요?", "有别的颜色吗？"],
    ["입어 보다", "[이버 보다] 연음", "试穿", "이거 입어 봐도 돼요?", "可以试穿这个吗？"],
    ["다른 것", "[다른 껃] 경음화", "别的", "다른 것 보여 주세요.", "请给我看别的。"],
    ["영수증", "[영수증]", "小票", "영수증 주세요.", "请给我小票。"],
    ["교환", "[교환]", "换货", "교환할 수 있어요?", "可以换货吗？"],
    ["환불", "[환불]", "退款", "환불하고 싶어요.", "我想退款。"],
    ["봉투", "[봉투]", "袋子", "봉투 하나 주세요.", "请给我一个袋子。"],
    ["시장", "[시장]", "市场", "시장에 가 봤어요?", "去过市场吗？"],
    ["가게", "[가게]", "商店", "이 가게 몇 시에 열어요?", "这家店几点开门？"],
    ["세일", "[세일]", "促销", "세일 중이에요?", "在促销吗？"],
    ["제일 싼 것", "[제일 싼 껃]", "最便宜的", "제일 싼 것 주세요.", "请给我最便宜的。"],
    ["계산", "[계산]", "结账", "계산은 저쪽이에요.", "结账在那边。"],
    ["포장하다", "[포장하다]", "包装", "선물용으로 포장해 주세요.", "请包装成礼物。"],
  ],
  hotel: [
    ["예약", "[예약] ㄱ 받침", "预订", "예약했어요.", "我预订了。"],
    ["체크인", "[체크인]", "入住", "체크인하고 싶어요.", "我想办理入住。"],
    ["체크아웃", "[체크아웃]", "退房", "체크아웃은 몇 시예요?", "几点退房？"],
    ["방", "[방]", "房间", "방이 아직 준비 안 됐어요.", "房间还没准备好。"],
    ["키", "[키]", "钥匙 / 房卡", "방 키를 잃어버렸어요.", "我把房卡丢了。"],
    ["와이파이", "[와이파이]", "Wi-Fi", "와이파이 비밀번호가 뭐예요?", "Wi-Fi 密码是什么？"],
    ["비밀번호", "[비밀번호]", "密码", "비밀번호를 잊어버렸어요.", "我忘了密码。"],
    ["수건", "[수건]", "毛巾", "수건 좀 더 주세요.", "请再给我一些毛巾。"],
    ["침대", "[침대]", "床", "침대가 불편해요.", "床不舒服。"],
    ["욕실", "[욕실]", "浴室", "욕실이 깨끗해요.", "浴室很干净。"],
    ["샤워", "[샤워]", "淋浴", "샤워기가 안 돼요.", "淋浴坏了。"],
    ["에어컨", "[에어컨]", "空调", "에어컨을 켜 주세요.", "请打开空调。"],
    ["난방", "[난방]", "暖气", "난방이 너무 세요.", "暖气太强了。"],
    ["조식", "[조식] ㄱ 받침", "早餐", "조식은 몇 시예요?", "早餐几点？"],
    ["짐", "[짐]", "行李", "짐을 맡길 수 있어요?", "可以寄存行李吗？"],
    ["보관", "[보관]", "寄存", "오후까지 보관해 주세요.", "请保管到下午。"],
    ["청소", "[청소]", "打扫", "방 청소 좀 해 주세요.", "请打扫一下房间。"],
    ["고장", "[고장]", "故障", "에어컨이 고장 났어요.", "空调坏了。"],
    ["프런트", "[프런트]", "前台", "프런트에 연락할게요.", "我会联系前台。"],
    ["택시 호출", "[택시 호출]", "叫出租车", "택시 호출해 주세요.", "请帮我叫出租车。"],
  ],
  emergency: [
    ["도와주세요", "[도와주세요]", "请帮帮我", "도와주세요, 급해요.", "请帮帮我，很急。"],
    ["응급", "[응급] ㅂ 받침", "紧急", "응급 환자예요.", "是急诊患者。"],
    ["경찰", "[경찰]", "警察", "경찰을 불러 주세요.", "请叫警察。"],
    ["병원", "[병원]", "医院", "가까운 병원이 어디예요?", "最近的医院在哪里？"],
    ["약국", "[약국] ㄱ 받침", "药店", "약국에 가고 싶어요.", "我想去药店。"],
    ["아파요", "[아파요]", "不舒服 / 疼", "배가 아파요.", "我肚子疼。"],
    ["다쳤어요", "[다처써요] ㅆ 받침", "受伤了", "넘어져서 다쳤어요.", "我摔倒受伤了。"],
    ["잃어버렸어요", "[이러버렸어요] 연음", "弄丢了", "지갑을 잃어버렸어요.", "我钱包丢了。"],
    ["지갑", "[지갑] ㅂ 받침", "钱包", "지갑이 없어요.", "钱包不见了。"],
    ["휴대폰", "[휴대폰]", "手机", "휴대폰을 잃어버렸어요.", "手机丢了。"],
    ["불", "[불]", "火", "불이 났어요!", "着火了！"],
    ["위험", "[위험]", "危险", "여기는 위험해요.", "这里很危险。"],
    ["급해요", "[그패요] ㅂ+ㅎ", "很急", "정말 급해요.", "真的很急。"],
    ["알레르기", "[알레르기]", "过敏", "알레르기가 있어요.", "我有过敏。"],
    ["약", "[약] ㄱ 받침", "药", "이 약을 먹어도 돼요?", "可以吃这个药吗？"],
    ["구급차", "[구급차] ㄱ 받침", "救护车", "구급차를 불러 주세요.", "请叫救护车。"],
    ["신고", "[신고]", "报警 / 申报", "경찰에 신고하고 싶어요.", "我想报警。"],
    ["여권", "[여권]", "护照", "여권을 잃어버렸어요.", "护照丢了。"],
    ["안전", "[안전]", "安全", "여기 안전해요?", "这里安全吗？"],
    ["숨쉬기", "[숨쉬기]", "呼吸", "숨쉬기가 힘들어요.", "呼吸困难。"],
  ],
  social: [
    ["취미", "[취미]", "爱好", "취미가 뭐예요?", "你的爱好是什么？"],
    ["영화", "[영화]", "电影", "영화 보는 걸 좋아해요.", "我喜欢看电影。"],
    ["음악", "[으막] 연음", "音乐", "어떤 음악 좋아해요?", "喜欢什么音乐？"],
    ["운동", "[운동]", "运动", "주말에 운동해요.", "周末运动。"],
    ["여행", "[여행]", "旅行", "여행 좋아해요?", "喜欢旅行吗？"],
    ["주말 계획", "[주말 계획]", "周末计划", "이번 주말 계획이 뭐예요?", "这周末有什么计划？"],
    ["시간 있어요?", "[시간 이써요] 연음", "有空吗？", "내일 시간 있어요?", "明天有空吗？"],
    ["같이", "[같이] → 가치", "一起", "같이 커피 마실래요?", "要一起喝咖啡吗？"],
    ["좋아하다", "[조아하다]", "喜欢", "저는 고양이를 좋아해요.", "我喜欢猫。"],
    ["즐겁다", "[즐겁따]", "愉快 / 开心", "오늘 정말 즐거웠어요.", "今天真的很开心。"],
    ["초대", "[초대]", "邀请", "집에 초대하고 싶어요.", "想邀请你来家里。"],
    ["약속", "[약쏙] 경음화", "约定", "약속이 있어요.", "我有约。"],
    ["다음에", "[다으메] 연음", "下次", "다음에 같이 가요.", "下次一起去吧。"],
    ["만날 약속", "[만날 약속]", "见面的约定", "주말에 만날 약속이 있어요.", "周末有见面的约定。"],
    ["이야기", "[이야기]", "聊天 / 故事", "이야기 좀 해 주세요.", "请聊一聊。"],
    ["친구", "[친구]", "朋友", "정말 좋은 친구예요.", "真是好朋友。"],
    ["생일", "[생일]", "生日", "생일 축하해요.", "生日快乐。"],
    ["축하", "[추카] ㅎ 격음화", "祝贺", "합격을 축하해요.", "祝贺你通过。"],
    ["사진", "[사진]", "照片", "사진 찍어도 돼요?", "可以拍照吗？"],
    ["소셜 미디어", "[소셜 미디어]", "社交媒体", "소셜 미디어 자주 해요?", "常玩社交媒体吗？"],
  ],
};

const EN_ROWS: Record<VocabCategoryId, VocabSeed[]> = {
  greetings: [
    ["hello", "/həˈloʊ/", "你好", "Hello, nice to meet you.", "你好，很高兴见到你。"],
    ["thank you", "/ˈθæŋk juː/", "谢谢", "Thank you for your help.", "谢谢你的帮助。"],
    ["sorry", "/ˈsɑːri/", "对不起", "Sorry, I'm late.", "对不起，我迟到了。"],
    ["it's okay", "/ɪts oʊˈkeɪ/", "没关系", "It's okay, don't worry.", "没关系，别担心。"],
    ["yes", "/jes/", "是 / 好的", "Yes, I understand.", "好的，我明白。"],
    ["no", "/noʊ/", "不是", "No, I'm fine.", "不，我没事。"],
    ["goodbye", "/ˌɡʊdˈbaɪ/", "再见", "Goodbye, see you tomorrow.", "再见，明天见。"],
    ["see you later", "/siː jə ˈleɪtər/", "回头见", "See you later!", "回头见！"],
    ["nice to meet you", "/naɪs tə ˈmiːt juː/", "很高兴见到你", "Hi, nice to meet you.", "嗨，很高兴见到你。"],
    ["what's your name?", "/wʌts jər ˈneɪm/", "你叫什么名字？", "What's your name, please?", "请问你叫什么名字？"],
    ["I'm...", "/aɪm/", "我是……", "I'm Xiaobin.", "我是小斌。"],
    ["excuse me", "/ɪkˈskjuːz mi/", "打扰一下", "Excuse me, could you help me?", "打扰一下，你能帮我吗？"],
    ["just a moment", "/dʒʌst ə ˈmoʊmənt/", "请稍等", "Just a moment, please.", "请稍等。"],
    ["could you say that again?", "/kʊdʒu ˈseɪ ðæt əˈɡen/", "能再说一遍吗？", "Sorry, could you say that again?", "抱歉，能再说一遍吗？"],
    ["please speak slowly", "/pliːz spiːk ˈsloʊli/", "请说慢一点", "Please speak slowly.", "请说慢一点。"],
    ["I don't speak English well", "/aɪ doʊnt spiːk ˈɪŋɡlɪʃ wel/", "我英语说得不好", "I don't speak English well.", "我英语说得不好。"],
    ["do you speak Korean?", "/də jə spiːk kəˈriːən/", "你会说韩语吗？", "Do you speak Korean?", "你会说韩语吗？"],
    ["please help me", "/pliːz help miː/", "请帮帮我", "Please help me find the station.", "请帮我找车站。"],
    ["how are you?", "/haʊ ər jə/", "你好吗？", "Hi, how are you?", "嗨，你好吗？"],
    ["have a nice day", "/hæv ə naɪs deɪ/", "祝你今天愉快", "Thank you, have a nice day.", "谢谢，祝你今天愉快。"],
  ],
  numbers: [
    ["one", "/wʌn/", "一", "One ticket, please.", "请给我一张票。"],
    ["two", "/tuː/", "二", "Two coffees, please.", "请来两杯咖啡。"],
    ["three", "/θriː/", "三", "Three minutes, please.", "请等三分钟。"],
    ["four", "/fɔːr/", "四", "Four people are coming.", "四个人要来。"],
    ["five", "/faɪv/", "五", "Meet me at five.", "五点见我。"],
    ["six", "/sɪks/", "六", "Six stops from here.", "从这里坐六站。"],
    ["seven", "/ˈsevən/", "七", "Room seven is upstairs.", "七号房间在楼上。"],
    ["eight", "/eɪt/", "八", "Eight dollars, please.", "请付八美元。"],
    ["nine", "/naɪn/", "九", "The store closes at nine.", "店九点关门。"],
    ["ten", "/ten/", "十", "Ten minutes later.", "十分钟后。"],
    ["today", "/təˈdeɪ/", "今天", "Are you free today?", "你今天有空吗？"],
    ["tomorrow", "/təˈmɑːroʊ/", "明天", "I'll come back tomorrow.", "我明天再来。"],
    ["yesterday", "/ˈjestərdeɪ/", "昨天", "It rained yesterday.", "昨天下雨了。"],
    ["morning", "/ˈmɔːrnɪŋ/", "早上", "I drink coffee in the morning.", "我早上喝咖啡。"],
    ["afternoon", "/ˌæftərˈnuːn/", "下午", "See you this afternoon.", "下午见。"],
    ["evening", "/ˈiːvnɪŋ/", "晚上", "Are you free this evening?", "今晚有空吗？"],
    ["now", "/naʊ/", "现在", "I'm busy now.", "我现在很忙。"],
    ["what time is it?", "/wʌt taɪm ɪz ɪt/", "几点了？", "Excuse me, what time is it?", "请问几点了？"],
    ["Monday", "/ˈmʌndeɪ/", "星期一", "Let's meet on Monday.", "星期一见面吧。"],
    ["weekend", "/ˈwiːkend/", "周末", "What are you doing this weekend?", "这周末做什么？"],
  ],
  verbs: [
    ["go", "/ɡoʊ/", "去", "I go to work by bus.", "我坐公交上班。"],
    ["come", "/kʌm/", "来", "Come in, please.", "请进。"],
    ["eat", "/iːt/", "吃", "I eat lunch at noon.", "我中午吃午饭。"],
    ["drink", "/drɪŋk/", "喝", "I drink water every day.", "我每天喝水。"],
    ["see", "/siː/", "看见", "I see the station.", "我看见车站了。"],
    ["listen", "/ˈlɪsən/", "听", "Listen carefully, please.", "请仔细听。"],
    ["speak", "/spiːk/", "说", "Could you speak a little louder?", "你能说大声一点吗？"],
    ["buy", "/baɪ/", "买", "I want to buy this.", "我想买这个。"],
    ["sell", "/sel/", "卖", "Do you sell tickets here?", "这里卖票吗？"],
    ["give", "/ɡɪv/", "给", "Give me a second.", "给我一点时间。"],
    ["get", "/ɡet/", "得到 / 拿到", "I got your message.", "我收到你的消息了。"],
    ["do", "/duː/", "做", "What should I do?", "我该怎么做？"],
    ["meet", "/miːt/", "见面", "Nice to meet you.", "很高兴见到你。"],
    ["wait", "/weɪt/", "等", "Please wait here.", "请在这里等。"],
    ["find", "/faɪnd/", "找到", "I can't find my phone.", "我找不到手机。"],
    ["open", "/ˈoʊpən/", "打开", "Open the door, please.", "请开门。"],
    ["close", "/kloʊz/", "关闭", "Please close the window; it's cold.", "请关上窗户，天很冷。"],
    ["take", "/teɪk/", "乘坐 / 拿", "Take the bus.", "坐公交。"],
    ["get off", "/ɡet ɔːf/", "下车", "Get off at the next stop.", "在下一站下车。"],
    ["know", "/noʊ/", "知道", "I know what you mean.", "我明白你的意思。"],
  ],
  adjectives: [
    ["good", "/ɡʊd/", "好的", "This coffee is good.", "这咖啡不错。"],
    ["bad", "/bæd/", "不好的", "The weather is bad today.", "今天天气不好。"],
    ["big", "/bɪɡ/", "大的", "This jacket is too big for me.", "这件夹克对我来说太大了。"],
    ["small", "/smɔːl/", "小的", "This bag is too small.", "这个包太小了。"],
    ["many", "/ˈmeni/", "多的", "There are many people here.", "这里人很多。"],
    ["few", "/fjuː/", "少的", "Only a few seats left.", "只剩几个座位。"],
    ["expensive", "/ɪkˈspensɪv/", "贵的", "It's too expensive.", "太贵了。"],
    ["cheap", "/tʃiːp/", "便宜的", "This one is cheaper.", "这个更便宜。"],
    ["delicious", "/dɪˈlɪʃəs/", "好吃的", "This soup is delicious.", "这汤很好喝。"],
    ["not tasty", "/nɑːt ˈteɪsti/", "不好吃的", "The food is not tasty.", "这食物不好吃。"],
    ["pretty", "/ˈprɪti/", "漂亮的", "The bag is pretty.", "这个包很漂亮。"],
    ["fun", "/fʌn/", "有趣的", "The movie is fun.", "电影很有趣。"],
    ["busy", "/ˈbɪzi/", "忙的", "I'm busy today.", "我今天很忙。"],
    ["tired", "/ˈtaɪərd/", "累的", "I'm a little tired.", "我有点累。"],
    ["sick", "/sɪk/", "生病的", "My stomach hurts; I feel sick.", "我胃疼，感觉不舒服。"],
    ["cold", "/koʊld/", "冷的", "It's cold outside.", "外面很冷。"],
    ["hot", "/hɑːt/", "热的", "It's hot today.", "今天很热。"],
    ["easy", "/ˈiːzi/", "容易的", "This is easy.", "这个很简单。"],
    ["difficult", "/ˈdɪfɪkəlt/", "难的", "Korean is difficult.", "韩语很难。"],
    ["important", "/ɪmˈpɔːrtənt/", "重要的", "This is important.", "这个很重要。"],
  ],
  dining: [
    ["menu", "/ˈmenjuː/", "菜单", "Could I see the menu?", "可以给我看菜单吗？"],
    ["order", "/ˈɔːrdər/", "点单", "I'd like to order.", "我想点单。"],
    ["water", "/ˈwɔːtər/", "水", "A glass of water, please.", "请给我一杯水。"],
    ["coffee", "/ˈkɔːfi/", "咖啡", "An iced coffee, please.", "请给我一杯冰咖啡。"],
    ["tea", "/tiː/", "茶", "Do you have hot tea?", "有热茶吗？"],
    ["rice", "/raɪs/", "米饭", "Rice with vegetables, please.", "请给我蔬菜饭。"],
    ["kimchi", "/ˈkɪmtʃi/", "泡菜", "More kimchi, please.", "请再给点泡菜。"],
    ["meat", "/miːt/", "肉", "I don't eat pork.", "我不吃猪肉。"],
    ["fish", "/fɪʃ/", "鱼", "Do you have fish?", "有鱼吗？"],
    ["vegetables", "/ˈvedʒtəbəlz/", "蔬菜", "I'd like some vegetables.", "我想要一些蔬菜。"],
    ["spicy", "/ˈspaɪsi/", "辣的", "Is this very spicy?", "这个很辣吗？"],
    ["not spicy", "/nɑːt ˈspaɪsi/", "不辣", "Not spicy, please.", "请不要辣。"],
    ["recommendation", "/ˌrekəmenˈdeɪʃən/", "推荐", "What's your recommendation?", "你推荐什么？"],
    ["bill", "/bɪl/", "账单", "Could we get the bill?", "可以结账吗？"],
    ["takeout", "/ˈteɪkaʊt/", "外带", "Can I get this to go?", "这个可以打包吗？"],
    ["good restaurant", "/ɡʊd ˈrestərɑːnt/", "好吃的餐厅", "Do you know a good restaurant nearby?", "你知道附近好吃的餐厅吗？"],
    ["spoon", "/spuːn/", "勺子", "Could I get a spoon?", "可以给我一个勺子吗？"],
    ["chopsticks", "/ˈtʃɑːpstɪks/", "筷子", "Could I get some chopsticks?", "可以给我筷子吗？"],
    ["staff", "/stæf/", "店员", "Could you call the staff?", "可以叫一下店员吗？"],
    ["restroom", "/ˈrestruːm/", "洗手间", "Where is the restroom?", "洗手间在哪里？"],
  ],
  transport: [
    ["subway", "/ˈsʌbweɪ/", "地铁", "Where is the subway station?", "地铁站在哪里？"],
    ["bus", "/bʌs/", "公交车", "I'll take the bus.", "我坐公交去。"],
    ["taxi", "/ˈtæksi/", "出租车", "Could you call me a taxi?", "可以帮我叫出租车吗？"],
    ["train", "/treɪn/", "火车", "I bought a train ticket.", "我买了火车票。"],
    ["airport", "/ˈerpɔːrt/", "机场", "How long does it take to the airport?", "到机场要多久？"],
    ["station", "/ˈsteɪʃən/", "车站", "Which station should I get off at?", "我该在哪个站下？"],
    ["bus stop", "/bʌs stɑːp/", "公交站", "Where's the bus stop?", "公交站在哪里？"],
    ["ticket", "/ˈtɪkɪt/", "票", "I bought a train ticket online.", "我在网上买了一张火车票。"],
    ["transit card", "/ˈtrænzɪt kɑːrd/", "交通卡", "Can I use a transit card?", "可以用交通卡吗？"],
    ["transfer", "/trænsˈfɜːr/", "换乘", "Where do I transfer?", "我在哪里换乘？"],
    ["how many stops", "/haʊ ˈmeni stɑːps/", "几站", "How many stops is it?", "有几站？"],
    ["left", "/left/", "左边", "Turn left here.", "在这里左转。"],
    ["right", "/raɪt/", "右边", "It's on the right.", "在右边。"],
    ["straight", "/streɪt/", "直走", "Go straight for two blocks.", "直走两个街区。"],
    ["nearby", "/ˌnɪrˈbaɪ/", "附近", "Is there a station nearby?", "附近有车站吗？"],
    ["road", "/roʊd/", "路", "This road goes downtown.", "这条路去市中心。"],
    ["map", "/mæp/", "地图", "Could you show me on the map?", "可以在地图上指给我看吗？"],
    ["here", "/hɪr/", "这里", "Please stop here.", "请在这里停。"],
    ["there", "/ðer/", "那里", "Can I walk there?", "我可以走到那里吗？"],
    ["how long", "/haʊ lɔːŋ/", "多久", "How long does it take?", "要多久？"],
  ],
  shopping: [
    ["how much", "/haʊ mʌtʃ/", "多少钱", "How much is this?", "这个多少钱？"],
    ["overpriced", "/ˌoʊvərˈpraɪst/", "价格过高", "This shirt is overpriced.", "这件衬衫价格太高了。"],
    ["discount", "/ˈdɪskaʊnt/", "折扣", "Is there a discount?", "有折扣吗？"],
    ["sale", "/seɪl/", "促销", "Is it on sale?", "这个在促销吗？"],
    ["card", "/kɑːrd/", "银行卡", "Can I pay by card?", "可以刷卡吗？"],
    ["cash", "/kæʃ/", "现金", "I'll pay in cash.", "我付现金。"],
    ["size", "/saɪz/", "尺码", "Do you have a bigger size?", "有大一号的吗？"],
    ["color", "/ˈkʌlər/", "颜色", "Do you have another color?", "有别的颜色吗？"],
    ["try on", "/traɪ ɑːn/", "试穿", "Can I try this on?", "可以试穿吗？"],
    ["another one", "/əˈnʌðər wʌn/", "另一个", "Could I see another one?", "可以给我看另一个吗？"],
    ["receipt", "/rɪˈsiːt/", "小票", "Could I have the receipt?", "可以给我小票吗？"],
    ["exchange", "/ɪksˈtʃeɪndʒ/", "换货", "Can I exchange this?", "可以换货吗？"],
    ["refund", "/ˈriːfʌnd/", "退款", "I'd like a refund.", "我想退款。"],
    ["bag", "/bæɡ/", "袋子", "A bag, please.", "请给我一个袋子。"],
    ["market", "/ˈmɑːrkɪt/", "市场", "Have you been to the market?", "你去过那个市场吗？"],
    ["store", "/stɔːr/", "商店", "What time does the store open?", "商店几点开门？"],
    ["on sale", "/ɑːn seɪl/", "打折", "Is this on sale?", "这个在打折吗？"],
    ["cheapest", "/ˈtʃiːpɪst/", "最便宜的", "I'd like the cheapest one.", "我要最便宜的。"],
    ["pay", "/peɪ/", "付款", "Where do I pay?", "在哪里付款？"],
    ["wrap", "/ræp/", "包装", "Could you wrap it as a gift?", "可以包装成礼物吗？"],
  ],
  hotel: [
    ["reservation", "/ˌrezərˈveɪʃən/", "预订", "I have a reservation.", "我有预订。"],
    ["check in", "/tʃek ɪn/", "入住", "I'd like to check in.", "我想办理入住。"],
    ["check out", "/tʃek aʊt/", "退房", "What time is check-out?", "几点退房？"],
    ["room", "/ruːm/", "房间", "Is the room ready?", "房间准备好了吗？"],
    ["key", "/kiː/", "钥匙 / 房卡", "I lost my room key.", "我把房卡弄丢了。"],
    ["Wi-Fi", "/ˈwaɪ faɪ/", "Wi-Fi", "What's the Wi-Fi password?", "Wi-Fi 密码是什么？"],
    ["password", "/ˈpæswɜːrd/", "密码", "I forgot the password.", "我忘记密码了。"],
    ["towel", "/ˈtaʊəl/", "毛巾", "Could I get more towels?", "可以再给我一些毛巾吗？"],
    ["bed", "/bed/", "床", "The bed is uncomfortable.", "床不舒服。"],
    ["bathroom", "/ˈbæθruːm/", "卫生间", "Where is the bathroom?", "卫生间在哪里？"],
    ["shower", "/ˈʃaʊər/", "淋浴", "The shower isn't working.", "淋浴坏了。"],
    ["air conditioner", "/er kənˈdɪʃənər/", "空调", "Could you turn on the air conditioner?", "可以开空调吗？"],
    ["heating", "/ˈhiːtɪŋ/", "暖气", "The heating is too strong.", "暖气太强了。"],
    ["breakfast", "/ˈbrekfəst/", "早餐", "What time is breakfast?", "早餐几点？"],
    ["luggage", "/ˈlʌɡɪdʒ/", "行李", "Can I leave my luggage here?", "行李可以寄存在这里吗？"],
    ["storage", "/ˈstɔːrɪdʒ/", "寄存", "Is luggage storage available?", "有行李寄存吗？"],
    ["cleaning", "/ˈkliːnɪŋ/", "打扫", "Could I get room cleaning?", "可以打扫房间吗？"],
    ["broken", "/ˈbroʊkən/", "坏掉的", "The air conditioner is broken.", "空调坏了。"],
    ["front desk", "/frʌnt desk/", "前台", "I'll call the front desk.", "我会联系前台。"],
    ["taxi stand", "/ˈtæksi stænd/", "出租车招呼站", "Where is the taxi stand?", "出租车招呼站在哪里？"],
  ],
  emergency: [
    ["help", "/help/", "帮助", "Please help me.", "请帮帮我。"],
    ["emergency", "/ɪˈmɜːrdʒənsi/", "紧急情况", "This is an emergency.", "这是紧急情况。"],
    ["police", "/pəˈliːs/", "警察", "Please call the police.", "请叫警察。"],
    ["hospital", "/ˈhɑːspɪtəl/", "医院", "Where's the nearest hospital?", "最近的医院在哪里？"],
    ["pharmacy", "/ˈfɑːrməsi/", "药店", "I need to go to a pharmacy.", "我需要去药店。"],
    ["hurt", "/hɜːrt/", "疼 / 受伤", "My stomach hurts.", "我肚子疼。"],
    ["injured", "/ˈɪndʒərd/", "受伤的", "I fell and got injured.", "我摔倒受伤了。"],
    ["lost", "/lɔːst/", "丢失的", "I lost my wallet.", "我钱包丢了。"],
    ["wallet", "/ˈwɑːlɪt/", "钱包", "My wallet is missing.", "我的钱包不见了。"],
    ["phone", "/foʊn/", "手机", "I lost my phone.", "我手机丢了。"],
    ["fire", "/ˈfaɪər/", "火", "Fire! Call for help!", "着火了！快求助！"],
    ["danger", "/ˈdeɪndʒər/", "危险", "It's dangerous here.", "这里很危险。"],
    ["urgent", "/ˈɜːrdʒənt/", "紧急的", "It's urgent.", "很紧急。"],
    ["allergy", "/ˈælɜːrdʒi/", "过敏", "I have an allergy.", "我有过敏。"],
    ["medicine", "/ˈmedɪsɪn/", "药", "Can I take this medicine?", "可以吃这个药吗？"],
    ["ambulance", "/ˈæmbjələns/", "救护车", "Please call an ambulance.", "请叫救护车。"],
    ["report", "/rɪˈpɔːrt/", "报案 / 报告", "I'd like to report a theft.", "我想报案失窃。"],
    ["passport", "/ˈpæspɔːrt/", "护照", "I lost my passport.", "我护照丢了。"],
    ["safe", "/seɪf/", "安全的", "Is it safe here?", "这里安全吗？"],
    ["breathe", "/briːð/", "呼吸", "I can't breathe well.", "我呼吸困难。"],
  ],
  social: [
    ["hobby", "/ˈhɑːbi/", "爱好", "What's your hobby?", "你的爱好是什么？"],
    ["movie", "/ˈmuːvi/", "电影", "I like watching movies.", "我喜欢看电影。"],
    ["music", "/ˈmjuːzɪk/", "音乐", "What kind of music do you like?", "你喜欢什么音乐？"],
    ["exercise", "/ˈeksərsaɪz/", "运动", "I exercise on weekends.", "我周末运动。"],
    ["travel", "/ˈtrævəl/", "旅行", "Do you like to travel?", "你喜欢旅行吗？"],
    ["weekend plans", "/ˈwiːkend plænz/", "周末计划", "Do you have weekend plans?", "周末有安排吗？"],
    ["free time", "/friː taɪm/", "空闲时间", "Do you have free time tomorrow?", "明天有空吗？"],
    ["together", "/təˈɡeðər/", "一起", "Let's go together.", "一起去吧。"],
    ["like", "/laɪk/", "喜欢", "I like this place.", "我喜欢这里。"],
    ["enjoyable", "/ɪnˈdʒɔɪəbəl/", "令人愉快的", "The movie was enjoyable.", "电影很愉快。"],
    ["invite", "/ɪnˈvaɪt/", "邀请", "I'd like to invite you over.", "我想邀请你来。"],
    ["plan", "/plæn/", "计划 / 约", "Do you have plans?", "你有安排吗？"],
    ["next time", "/nekst taɪm/", "下次", "Let's do it next time.", "下次再约吧。"],
    ["meet up", "/miːt ʌp/", "碰面", "Let's meet up this weekend.", "这周末碰个面吧。"],
    ["talk", "/tɔːk/", "聊天", "Let's talk later.", "晚点聊。"],
    ["friend", "/frend/", "朋友", "You're a good friend.", "你是个好朋友。"],
    ["birthday", "/ˈbɜːrθdeɪ/", "生日", "Happy birthday!", "生日快乐！"],
    ["congratulations", "/kənˌɡrætʃəˈleɪʃənz/", "恭喜", "Congratulations on your new job!", "恭喜你新工作！"],
    ["photo", "/ˈfoʊtoʊ/", "照片", "Can I take a photo?", "可以拍照吗？"],
    ["social media", "/ˈsoʊʃəl ˈmiːdiə/", "社交媒体", "Do you use social media often?", "你常用社交媒体吗？"],
  ],
};

function buildRows(
  lang: VocabLang,
  level: VocabLevel,
  rows: Record<VocabCategoryId, VocabSeed[]>,
): VocabEntry[] {
  return VOCAB_CATEGORIES.flatMap((category) =>
    rows[category.id].map((row, index) => ({
      id: `${lang}-${level}-${category.id}-${index + 1}`,
      lang,
      category: category.id,
      level: row[5] ?? level,
      term: row[0],
      phonetic_hint: row[1],
      pos: row[6] ?? CATEGORY_POS[category.id],
      meaning_zh: row[2],
      memory_hook: row[7] ?? `场景例句：${row[3]}`,
      example: row[3],
      example_zh: row[4],
      root_id: resolveRootId(lang, row[0]),
    })),
  );
}

function mergeRows(
  ...packs: Array<Record<VocabCategoryId, VocabSeed[]>>
): Record<VocabCategoryId, VocabSeed[]> {
  return Object.fromEntries(
    VOCAB_CATEGORIES.map((category) => [
      category.id,
      packs.flatMap((pack) => pack[category.id] ?? []),
    ]),
  ) as Record<VocabCategoryId, VocabSeed[]>;
}

function buildBasicRows(
  lang: VocabLang,
  rows: Record<VocabCategoryId, VocabSeed[]>,
  ...expansions: Array<Record<VocabCategoryId, VocabSeed[]>>
): VocabEntry[] {
  return buildRows(
    lang,
    "basic",
    mergeRows(rows, VOCAB_EXTRA[lang], ...expansions),
  );
}

function buildMultiSenseRows(
  lang: VocabLang,
  rows: MultiSenseRow[],
): VocabEntry[] {
  return rows.map((row) => {
    const firstSense = row.senses[0];
    return {
      id: `${lang}-multi-${row.id}`,
      lang,
      category: row.category,
      level: row.level,
      term: row.term,
      phonetic_hint: row.phonetic_hint,
      pos: "多义项",
      meaning_zh: row.senses
        .map((sense) => `${sense.pos} ${sense.meaning_zh}`)
        .join("；"),
      memory_hook: `多义项：${row.senses.length} 个常用词性/词义`,
      example: firstSense.example,
      example_zh: firstSense.example_zh,
      root_id: resolveRootId(lang, row.term),
      senses: row.senses,
      multi_sense: true,
    };
  });
}

export const VOCABULARY: Record<VocabLang, VocabEntry[]> = {
  ko: [
    ...buildBasicRows(
      "ko",
      KO_ROWS,
      KO_BASIC_EXPANSION,
      KO_BASIC_EXPANSION_2A,
      KO_BASIC_EXPANSION_2B,
      KO_BASIC_EXPANSION_2C,
      KO_BASIC_EXPANSION_2D,
    ),
    ...buildRows(
      "ko",
      "daily",
      mergeRows(
        KO_DAILY_ROWS,
        KO_DAILY_ROWS_A,
        KO_DAILY_ROWS_B,
        KO_DAILY_ROWS_C,
        KO_DAILY_ROWS_D,
        KO_DAILY_ROWS_E,
        KO_DAILY_ROWS_F,
        KO_DAILY_ROWS_G,
        KO_DAILY_ROWS_H,
        KO_DAILY_ROWS_I,
      ),
    ),
    ...buildRows(
      "ko",
      "intermediate",
      mergeRows(
        KO_INTERMEDIATE_ROWS,
        KO_INTERMEDIATE_ROWS_A,
        KO_INTERMEDIATE_ROWS_B,
        KO_INTERMEDIATE_ROWS_C,
        KO_INTERMEDIATE_ROWS_D,
        KO_INTERMEDIATE_ROWS_E,
        KO_INTERMEDIATE_ROWS_F,
        KO_INTERMEDIATE_ROWS_G,
        KO_INTERMEDIATE_ROWS_H,
        KO_INTERMEDIATE_ROWS_I,
      ),
    ),
    ...buildMultiSenseRows("ko", MULTI_SENSE_KO),
  ],
  en: [
    ...buildBasicRows(
      "en",
      EN_ROWS,
      EN_BASIC_EXPANSION,
      EN_BASIC_EXPANSION_2A,
      EN_BASIC_EXPANSION_2B,
      EN_BASIC_EXPANSION_2C,
      EN_BASIC_EXPANSION_2D,
    ),
    ...buildRows(
      "en",
      "ielts",
      mergeRows(
        IELTS_ROWS,
        IELTS_ROWS_A,
        IELTS_ROWS_B,
        IELTS_ROWS_C,
        IELTS_ROWS_D,
        IELTS_ROWS_E,
        IELTS_ROWS_F,
        IELTS_ROWS_G,
        IELTS_ROWS_H,
        IELTS_ROWS_I,
        IELTS_ROWS_J,
      ),
    ),
    ...buildRows(
      "en",
      "toefl",
      mergeRows(
        TOEFL_ROWS,
        TOEFL_ROWS_A,
        TOEFL_ROWS_B,
        TOEFL_ROWS_C,
        TOEFL_ROWS_D,
        TOEFL_ROWS_E,
        TOEFL_ROWS_F,
        TOEFL_ROWS_G,
        TOEFL_ROWS_H,
        TOEFL_ROWS_I,
        TOEFL_ROWS_J,
      ),
    ),
    ...buildMultiSenseRows("en", MULTI_SENSE_EN),
  ],
};
