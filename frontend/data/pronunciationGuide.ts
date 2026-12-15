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
  group?: string;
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

const e = (
  text: string,
  meaning_zh?: string,
  note?: string,
): GuideExample => ({ text, meaning_zh, note });

const card = (
  id: string,
  group: string,
  symbol: string,
  speakText: string,
  title: string,
  description: string,
  examples: GuideExample[],
): GuideCard => ({ id, group, symbol, speakText, title, description, examples });

const KO_GUIDE: PronunciationGuide = {
  language: "ko",
  label: "韩语发音",
  title: "韩语完整发音实验室",
  subtitle: "21 元音、19 辅音、7 大收音、核心音变与句尾语气节奏，按组听辨，不靠中文谐音。",
  tabs: [
    {
      id: "vowels",
      label: "21 元音",
      subtitle: "先看位置：元音写在辅音右边还是下边",
      cards: [
        card("a", "单元音 · 10", "ㅏ", "아", "辅音右边，开口“啊”", "嘴角自然打开，舌位低。", [e("아"), e("아이")]),
        card("eo", "单元音 · 10", "ㅓ", "어", "辅音右边，嘴型略收", "在“喔 / 呃”之间，不圆唇。", [e("어"), e("어디")]),
        card("o", "单元音 · 10", "ㅗ", "오", "辅音下边，圆唇“哦”", "嘴唇向前收圆，短而稳。", [e("오"), e("오이")]),
        card("u", "单元音 · 10", "ㅜ", "우", "辅音下边，圆唇“乌”", "嘴唇明显收圆，舌后部抬起。", [e("우"), e("우유")]),
        card("eu", "单元音 · 10", "ㅡ", "으", "辅音下边，扁唇“呃”", "嘴角平展，不要嘟嘴。", [e("으"), e("그")]),
        card("i", "单元音 · 10", "ㅣ", "이", "辅音右边，接近“衣”", "嘴角微微向两边拉开。", [e("이"), e("이거")]),
        card("ae", "单元音 · 10", "ㅐ", "개", "偏“哎”", "嘴自然张开，现代口语与 ㅔ 很接近。", [e("개"), e("내")]),
        card("e", "单元音 · 10", "ㅔ", "네", "偏“诶”", "嘴型比 ㅐ 稍收，日常不用刻意夸张区分。", [e("네"), e("세")]),
        card("oe", "单元音 · 10", "ㅚ", "외", "圆唇起步，现代多读 [we]", "标准音有圆唇滑音，现代首尔口语常接近 웨。", [e("외"), e("회사")]),
        card("wi", "单元音 · 10", "ㅟ", "위", "圆唇“위”", "ㅜ 很快滑向 ㅣ，现代口语常接近 위。", [e("위"), e("귀")]),
        card("ya", "双元音 · 11", "ㅑ", "야", "ㅣ 滑向 ㅏ", "先带一点“衣”的起点，再打开到“啊”。", [e("야"), e("양")]),
        card("yeo", "双元音 · 11", "ㅕ", "여", "ㅣ 滑向 ㅓ", "起点轻，迅速滑到“喔 / 呃”之间。", [e("여"), e("여기")]),
        card("yo", "双元音 · 11", "ㅛ", "요", "ㅣ 滑向 ㅗ", "开头短促，结尾圆唇。", [e("요"), e("교실")]),
        card("yu", "双元音 · 11", "ㅠ", "유", "ㅣ 滑向 ㅜ", "从“衣”快速滑到圆唇“乌”。", [e("유"), e("휴지")]),
        card("yae", "双元音 · 11", "ㅒ", "얘", "ㅣ 滑向 ㅐ", "比 ㅒ 的起点更轻，日常高频度较低。", [e("얘"), e("얘기")]),
        card("ye", "双元音 · 11", "ㅖ", "예", "ㅣ 滑向 ㅔ", "先轻后收，注意不要拆成两个完整音节。", [e("예"), e("시계")]),
        card("wa", "双元音 · 11", "ㅘ", "과", "ㅗ 滑向 ㅏ", "嘴唇先圆后打开，滑向“哇”。", [e("과"), e("화")]),
        card("wae", "双元音 · 11", "ㅙ", "왜", "ㅗ 滑向 ㅐ", "起点圆唇，结尾接近“哎”。", [e("왜"), e("돼요")]),
        card("wo", "双元音 · 11", "ㅝ", "워", "ㅜ 滑向 ㅓ", "起点圆唇，滑向“喔 / 呃”。", [e("워"), e("원")]),
        card("we", "双元音 · 11", "ㅞ", "웨", "ㅜ 滑向 ㅔ", "在现代口语中常与 ㅙ/ㅚ 接近。", [e("웨"), e("웬")]),
        card("ui", "双元音 · 11", "ㅢ", "의", "ㅡ 滑向 ㅣ", "作助词或词中常弱读为 이 / 에。", [e("의"), e("주의")]),
      ],
    },
    {
      id: "consonants",
      label: "19 辅音",
      subtitle: "松音、紧音、送气音并排听，抓住气流差异",
      cards: [
        card("g-kk-k", "爆破音三组对比", "ㄱ / ㄲ / ㅋ", "가", "松 / 紧 / 送气", "ㄱ 轻，ㄲ 喉部收紧，ㅋ 送气明显。", [e("가"), e("까"), e("카")]),
        card("d-tt-t", "爆破音三组对比", "ㄷ / ㄸ / ㅌ", "다", "松 / 紧 / 送气", "ㄷ 轻，ㄸ 短紧，ㅌ 明显送气。", [e("다"), e("따"), e("타")]),
        card("b-pp-p", "爆破音三组对比", "ㅂ / ㅃ / ㅍ", "바", "松 / 紧 / 送气", "ㅂ 轻，ㅃ 双唇紧闭，ㅍ 送气更强。", [e("바"), e("빠"), e("파")]),
        card("s-ss", "摩擦音对比", "ㅅ / ㅆ", "사", "松 / 紧", "ㅅ 轻，ㅆ 齿缝更紧、更用力。", [e("사"), e("싸")]),
        card("j-jj-ch", "破擦音三组对比", "ㅈ / ㅉ / ㅊ", "자", "松 / 紧 / 送气", "ㅈ 轻，ㅉ 紧喉，ㅊ 带明显气流。", [e("자"), e("짜"), e("차")]),
        card("n", "鼻音、流音、喉音", "ㄴ", "나", "舌尖鼻音", "舌尖抵上齿龈，气流从鼻腔出。", [e("나"), e("너")]),
        card("m", "鼻音、流音、喉音", "ㅁ", "마", "双唇鼻音", "双唇闭住，声音从鼻腔出来。", [e("마"), e("모")]),
        card("r", "鼻音、流音、喉音", "ㄹ", "라", "轻弹舌", "词首轻弹，词尾收成近似“儿 / 了”。", [e("라"), e("로")]),
        card("ng", "鼻音、流音、喉音", "ㅇ", "안녕", "开头占位，词尾后鼻音", "开头不发音；末尾发后鼻音 ng。看同一个字母在开头和结尾的两种角色。", [e("안녕", "你好", "开头 ㅇ 不发音，末尾 ㅇ 收成后鼻音 ng"), e("영어", "英语", "영 的 ㅇ 收 ng，어 开头的 ㅇ 不发音")]),
        card("h", "鼻音、流音、喉音", "ㅎ", "하", "喉部轻摩擦", "像轻轻呵气，不要摩擦过重。", [e("하"), e("히")]),
      ],
    },
    {
      id: "batchim",
      label: "7 大收音",
      subtitle: "收音字母很多，实际只归并成 7 种收尾口型",
      cards: [
        card("k", "代表收音", "ㄱ", "한국", "[k̚] 舌根收住", "ㄱ/ㅋ/ㄲ 在词尾都收成短促的克感。", [e("한국", "韩国", "국 的 ㄱ 收音收住，不爆破"), e("부엌", "厨房", "ㅋ 在词尾也归并成 ㄱ 收音感")]),
        card("n", "代表收音", "ㄴ", "눈", "[n] 舌尖收住", "ㄴ 收音保持鼻音，舌尖抵上齿龈。", [e("눈"), e("산")]),
        card("t", "代表收音", "ㄷ", "곧", "[t̚] 舌尖收住", "ㄷ/ㅅ/ㅆ/ㅈ/ㅊ/ㅌ/ㅎ 词尾多归并为舌尖收音。", [e("곧"), e("꽃")]),
        card("l", "代表收音", "ㄹ", "물", "[l] 舌侧收住", "ㄹ 收音保持流音，舌头不要弹开。", [e("물"), e("달")]),
        card("m", "代表收音", "ㅁ", "봄", "[m] 双唇闭合", "ㅁ 收音闭住双唇，声音从鼻腔出。", [e("봄"), e("밤")]),
        card("p", "代表收音", "ㅂ", "밥", "[p̚] 双唇闭合", "ㅂ/ㅍ 词尾闭唇收住，不要爆开成“普”。", [e("밥"), e("집")]),
        card("ng", "代表收音", "ㅇ", "강", "[ŋ] 后鼻音", "ㅇ 收音保持后鼻音，舌根抬起。", [e("강"), e("방")]),
      ],
    },
    {
      id: "sound-rules",
      label: "6 大音变",
      subtitle: "字面是一套，实际读出来是另一套",
      cards: [
        card("liaison", "高频音变", "连音化（연음）", "한국어", "收音滑到后字元音", "前字有收音、后字以 ㅇ 开头时，收音滑过去当后字声母；听感上音节边界被重新切开。", [e("한국어", "韩语", "字面 한-국-어 → 实际听感 하-구-거"), e("앉아요", "请坐", "字面 안-자-요 → 实际听感 안-자-요，ㅈ 带紧音感"), e("음악이", "音乐（主格）", "字面 음-악-이 → 实际听感 으-마-기"), e("옷을", "衣服（宾格）", "字面 옷-을 → 实际听感 오-슬")]),
        card("tensification", "高频音变", "紧音化", "학교", "收音后松音变紧音", "前字收音后接 ㄱ/ㄷ/ㅂ/ㅅ/ㅈ 等松音时，后字常收紧成 ㄲ/ㄸ/ㅃ/ㅆ/ㅉ。", [e("학교", "学校", "字面 학-교 → 实际听感 학꾜"), e("식당", "餐厅", "字面 식-당 → 实际听感 식땅"), e("숙제", "作业", "字面 숙-제 → 实际听感 숙쩨"), e("책상", "书桌", "字面 책-상 → 实际听感 책쌍")]),
        card("aspiration", "高频音变", "送气化", "좋다", "ㅎ 遇松音变送气", "ㅎ 与 ㄱ/ㄷ/ㅂ/ㅈ 相遇时合成 ㅋ/ㅌ/ㅍ/ㅊ，听感像多了一口气。", [e("좋다", "好", "字面 좋-다 → 实际听感 조-타"), e("축하", "祝贺", "字面 축-하 → 实际听感 추-카"), e("입학", "入学", "字面 입-학 → 实际听感 이-팍"), e("국화", "菊花", "字面 국-화 → 实际听感 구-콰")]),
        card("nasalization", "高频音变", "鼻音化", "감사합니다", "收音遇鼻音变鼻音", "前字收音在 ㄴ/ㅁ 前常变成同部位鼻音 ㅁ/ㄴ/ㅇ，听感更连贯。", [e("감사합니다", "谢谢", "字面 감-사-합-니-다 → 实际听感 감-사-함-니-다"), e("국물", "汤水", "字面 국-물 → 实际听感 궁-물"), e("한국말", "韩语", "字面 한-국-말 → 实际听感 한-궁-말"), e("입니다", "是（正式体）", "字面 입-니-다 → 实际听感 임-니-다")]),
        card("liquidization", "高频音变", "流音化", "신라", "ㄴ 与 ㄹ 相遇变流音", "ㄴ 与 ㄹ 相接时常变成 ㄹㄹ 听感；ㄹ 后接 ㄴ 时也常读成 ㄹㄹ。", [e("신라", "新罗", "字面 신-라 → 实际听感 실-라"), e("한라산", "汉拿山", "字面 한-라-산 → 实际听感 할-라-산"), e("연락", "联系", "字面 연-락 → 实际听感 열-락"), e("설날", "春节", "字面 설-날 → 实际听感 설-랄")]),
        card("palatalization", "高频音变", "腭音化", "같이", "ㄷ/ㅌ 遇 이 变 ㅈ/ㅊ", "ㄷ/ㅌ 在 이/히 前常变成 ㅈ/ㅊ 的腭音听感。", [e("같이", "一起", "字面 같-이 → 实际听感 가-치"), e("굳이", "非要", "字面 굳-이 → 实际听感 구-지"), e("붙여요", "贴上", "字面 붙-여-요 → 实际听感 부-처-요"), e("해돋이", "日出", "字面 해-돋-이 → 实际听感 해-도-지")]),
      ],
    },
    {
      id: "rhythm",
      label: "语气节奏",
      subtitle: "同一句话，句尾语气和停顿会改变听感与社交分寸",
      cards: [
        card("haeyo-tone", "日常礼貌 · 해요体", "해요 ↗", "안녕하세요?", "해요体：亲和不疏远，句尾轻轻收", "日常礼貌万能档。陈述句尾平稳下落，疑问句尾轻轻上扬；比 습니다 体柔软，比半语安全。", [e("안녕하세요?", "你好", "疑问：句尾轻轻上扬，语气轻快"), e("어디에 가요?", "你要去哪里？", "疑问尾音上扬，不要压平"), e("잠시만 기다려 주세요.", "请稍等一下。", "请求：语速放慢，句尾柔和下落"), e("괜찮아요.", "没关系。", "安慰：句尾平稳，语气放松")]),
        card("seumnida-tone", "正式稳重 · 습니다体", "습니다", "환영합니다.", "습니다体：每个音节站稳，句尾收住", "正式场合、播报或商务介绍常用。句尾收音闭合后干净收住，不要拖长尾音；正式疑问用 습니까? 尾音略扬。", [e("환영합니다.", "欢迎。", "陈述：每个音节站稳，句尾收音收住"), e("처음 뵙겠습니다.", "初次见面。", "正式问候：节奏均匀，语气稳重"), e("잘 먹겠습니다.", "我开动了。", "饭前固定句：清晰稳重，不拖尾音"), e("어디에 가십니까?", "您要去哪里？", "正式疑问：尾音略上扬")]),
        card("banmal-tone", "亲近朋友 · 半语", "반말", "밥 먹었어?", "半语：关系够近才用，节奏短促轻快", "对亲密朋友或比自己小的人使用；句尾短促，疑问上扬明显。对长辈、店员、初次见面的人不要用半语。", [e("밥 먹었어?", "吃饭了吗？", "亲近朋友：短促上扬，语气轻松"), e("뭐 해?", "在干嘛？", "半语疑问：尾音上扬，语速快"), e("같이 가자.", "一起去吧。", "半语提议：句尾轻快下落"), e("정말 고마워!", "真的很谢谢你！", "半语感叹：语气直接，重音更明显")]),
        card("pause-rhythm", "句内停顿与重音", "意群停顿", "저는 커피를 마셔요.", "跟着助词和意群停顿，不要逐字蹦", "读长句时在助词或意群后面轻轻换气，谓语放最后落稳；想强调哪个词，就把重音落在哪里。", [e("저는 커피를 마셔요.", "我喝咖啡。", "저는 后、커피를 后轻轻停顿，마셔요 收尾"), e("오늘은 날씨가 좋아요.", "今天天气很好。", "每个意群稍停，句尾 좋아요 平稳下落"), e("어제 친구를 만났어요.", "昨天见了朋友。", "时间词后可短停，谓语短语连起来读"), { text: "주말에는 보통 친구를 만나요.", meaning_zh: "周末通常见朋友。", note: "重音落在 보통，句尾 만나요 落稳", emphasis: ["보통"] }]),
      ],
    },
  ],
};

const monophthongs: GuideCard[] = [
  card("i-long", "单元音 · 长短对照", "/iː/", "see", "长“衣”", "嘴角向两边拉开，声音拉长。", [e("see"), e("tea")]),
  card("i-short", "单元音 · 长短对照", "/ɪ/", "sit", "短“衣”", "下巴稍松，声音短促。", [e("sit"), e("big")]),
  card("e-short", "单元音 · 长短对照", "/e/", "bed", "短“诶”", "嘴自然张开，舌位中前。", [e("bed"), e("pen")]),
  card("ae", "单元音 · 长短对照", "/æ/", "cat", "大开口“哎”", "下巴放低，嘴张大。", [e("cat"), e("map")]),
  card("a-long", "单元音 · 长短对照", "/ɑː/", "car", "长“啊”", "舌位低而靠后，口腔打开。", [e("car"), e("far")]),
  card("u-short", "单元音 · 长短对照", "/ʌ/", "cup", "短“阿”", "嘴放松，声音短。", [e("cup"), e("bus")]),
  card("o-short", "单元音 · 长短对照", "/ɒ/", "hot", "短“奥”", "英式短音；美式常接近 /ɑː/。", [e("hot"), e("dog")]),
  card("o-long", "单元音 · 长短对照", "/ɔː/", "door", "长“奥”", "嘴唇收圆，声音拉长。", [e("door"), e("four")]),
  card("u-book", "单元音 · 长短对照", "/ʊ/", "book", "短“乌”", "嘴唇微圆，声音短。", [e("book"), e("good")]),
  card("u-long", "单元音 · 长短对照", "/uː/", "food", "长“乌”", "嘴唇明显收圆，声音拉长。", [e("food"), e("blue")]),
  card("er", "单元音 · 长短对照", "/ɜː/", "bird", "卷舌长音", "美音带明显卷舌。", [e("bird"), e("work")]),
  card("schwa", "单元音 · 长短对照", "/ə/", "about", "最轻的弱读元音", "非重读音节轻轻带过。", [e("about"), e("teacher")]),
];

const diphthongs: GuideCard[] = [
  card("ei", "双元音 · 8", "/eɪ/", "day", "从“诶”滑向“衣”", "前重后轻，不要拆成两个音节。", [e("day"), e("name")]),
  card("ai", "双元音 · 8", "/aɪ/", "my", "从“啊”滑向“衣”", "开口大，结尾轻。", [e("my"), e("time")]),
  card("oi", "双元音 · 8", "/ɔɪ/", "boy", "从“奥”滑向“衣”", "嘴唇先圆后展开。", [e("boy"), e("coin")]),
  card("au", "双元音 · 8", "/aʊ/", "now", "从“啊”滑向“乌”", "嘴从大张到收圆。", [e("now"), e("house")]),
  card("ou", "双元音 · 8", "/əʊ/", "go", "从轻“呃”滑向“乌”", "英式常见；美式接近 /oʊ/。", [e("go"), e("home")]),
  card("ia", "双元音 · 8", "/ɪə/", "here", "从“衣”滑向弱读“呃”", "第二个音很轻。", [e("here"), e("near")]),
  card("ea", "双元音 · 8", "/eə/", "there", "从“诶”滑向弱读“呃”", "英式明显，美音常卷舌。", [e("there"), e("hair")]),
  card("ua", "双元音 · 8", "/ʊə/", "sure", "从“乌”滑向弱读“呃”", "现代英音常直接读成 /ɔː/。", [e("sure"), e("tour")]),
];

const consonants: GuideCard[] = [
  card("p", "清浊辅音成对", "/p/", "pen", "清辅音：只出气", "双唇爆破，声带不振动。", [e("pen"), e("map")]),
  card("b", "清浊辅音成对", "/b/", "bag", "浊辅音：声带振动", "双唇爆破，声带振动。", [e("bag"), e("job")]),
  card("t", "清浊辅音成对", "/t/", "tea", "清辅音", "舌尖抵上齿龈后爆破。", [e("tea"), e("sit")]),
  card("d", "清浊辅音成对", "/d/", "dog", "浊辅音", "舌尖爆破并振动声带。", [e("dog"), e("red")]),
  card("k", "清浊辅音成对", "/k/", "cat", "清辅音", "舌根抬起爆破。", [e("cat"), e("book")]),
  card("g", "清浊辅音成对", "/g/", "go", "浊辅音", "舌根爆破，声带振动。", [e("go"), e("bag")]),
  card("f", "清浊辅音成对", "/f/", "fish", "清辅音：上齿轻碰下唇", "持续送气摩擦。", [e("fish"), e("coffee")]),
  card("v", "清浊辅音成对", "/v/", "very", "浊辅音", "上齿轻碰下唇并振动。", [e("very"), e("love")]),
  card("th-voiceless", "清浊辅音成对", "/θ/", "think", "清辅音：轻咬舌尖", "舌尖在齿间吹气，不读“丝”。", [e("think"), e("bath")]),
  card("th-voiced", "清浊辅音成对", "/ð/", "this", "浊辅音：轻咬舌尖振动", "舌尖在齿间振动，不读“z”。", [e("this"), e("mother")]),
  card("s", "清浊辅音成对", "/s/", "sun", "清辅音", "齿龈摩擦，持续送气。", [e("sun"), e("bus")]),
  card("z", "清浊辅音成对", "/z/", "zoo", "浊辅音", "齿龈摩擦并振动声带。", [e("zoo"), e("easy")]),
  card("sh", "清浊辅音成对", "/ʃ/", "she", "清辅音“嘘”", "嘴唇微圆，气流从齿龈后摩擦。", [e("she"), e("fish")]),
  card("zh", "清浊辅音成对", "/ʒ/", "measure", "浊辅音", "与 /ʃ/ 口型相同，但声带振动。", [e("measure"), e("vision")]),
  card("ch", "清浊辅音成对", "/tʃ/", "chair", "清破擦音", "先阻塞再释放，接近“吃”。", [e("chair"), e("watch")]),
  card("j", "清浊辅音成对", "/dʒ/", "job", "浊破擦音", "与 /tʃ/ 相同但声带振动。", [e("job"), e("bridge")]),
  card("m", "鼻音、流音、半元音", "/m/", "man", "双唇鼻音", "双唇闭合，气流从鼻腔出。", [e("man"), e("time")]),
  card("n", "鼻音、流音、半元音", "/n/", "no", "舌尖鼻音", "舌尖抵上齿龈。", [e("no"), e("sun")]),
  card("ng", "鼻音、流音、半元音", "/ŋ/", "sing", "后鼻音", "舌根抬起，声音从鼻腔出。", [e("sing"), e("long")]),
  card("l", "鼻音、流音、半元音", "/l/", "love", "舌侧音", "舌尖抵上齿龈，气流从两侧出。", [e("love"), e("feel")]),
  card("r", "鼻音、流音、半元音", "/r/", "red", "卷舌近音", "舌尖向后卷，不碰齿龈。", [e("red"), e("car")]),
  card("y", "鼻音、流音、半元音", "/j/", "yes", "半元音“衣”", "很快滑向后面的元音。", [e("yes"), e("you")]),
  card("w", "鼻音、流音、半元音", "/w/", "we", "半元音“乌”", "嘴唇先圆，快速滑开。", [e("we"), e("water")]),
  card("h", "鼻音、流音、半元音", "/h/", "hi", "喉部轻送气", "像轻轻呵气，不要摩擦过重。", [e("hi"), e("home")]),
  card("tr", "辅音连缀 · 教材扩展", "/tr/", "tree", "t + r 快速连读", "先短促 t，再接卷舌 r。", [e("tree"), e("try")]),
  card("dr", "辅音连缀 · 教材扩展", "/dr/", "dream", "d + r 快速连读", "声带振动后立即卷舌。", [e("dream"), e("drive")]),
  card("ts", "辅音连缀 · 教材扩展", "/ts/", "cats", "t + s 连读", "常见于名词复数或动词三单词尾。", [e("cats"), e("lots")]),
  card("dz", "辅音连缀 · 教材扩展", "/dz/", "beds", "d + z 连读", "声带振动，常见于复数词尾。", [e("beds"), e("needs")]),
];

const EN_GUIDE: PronunciationGuide = {
  language: "en",
  label: "英语发音",
  title: "英语完整发音实验室",
  subtitle: "48 个 IPA、自然拼读、重音弱读与日常连读，先听清，再照着说。",
  tabs: [
    {
      id: "ipa",
      label: "48 个 IPA",
      subtitle: "按长短元音、双元音和清浊辅音成组听辨",
      cards: [...monophthongs, ...diphthongs, ...consonants],
    },
    {
      id: "phonics",
      label: "自然拼读",
      subtitle: "看到字母组合先猜读音，再用例词确认",
      cards: [
        card("a-e", "Magic E", "a → a_e", "cape", "短“啊”变长“诶”", "词尾 e 不发音，把前面元音拉长。", [e("cap"), e("cape"), e("name")]),
        card("i-e", "Magic E", "i → i_e", "bite", "短“衣”变长“爱”", "词尾 e 让 i 读 /aɪ/。", [e("bit"), e("bite"), e("like"), e("time")]),
        card("o-e", "Magic E", "o → o_e", "note", "短“奥”变长“欧”", "词尾 e 让 o 读 /əʊ/ 或 /oʊ/。", [e("not"), e("note"), e("home")]),
        card("u-e", "Magic E", "u → u_e", "cute", "短“阿”变长“优 / 乌”", "常见 /juː/ 或 /uː/。", [e("cut"), e("cute"), e("use")]),
        card("ee", "元音组合", "ee", "see", "通常读长 /iː/", "ee 组合读音稳定，绝大多数读 /iː/。", [e("see", "看见"), e("tree", "树"), e("green", "绿色"), e("sleep", "睡觉")]),
        card("ea-branches", "元音组合", "ea", "tea", "多读音：/iː/、/e/、/eɪ/、/ɪə/", "ea 最常见读 /iː/，但也有 /e/ 和 /eɪ/ 等分支；遇到生词先试 /iː/，再用典型例词对比确认。", [e("tea", "茶", "/iː/ 分支：tea /tiː/"), e("please", "请", "/iː/ 分支：please /pliːz/"), e("meat", "肉", "/iː/ 分支：meat /miːt/"), e("head", "头", "/e/ 分支：head /hed/"), e("bread", "面包", "/e/ 分支：bread /bred/"), e("weather", "天气", "/e/ 分支：weather /ˈweðər/"), e("great", "很棒的", "/eɪ/ 例外分支：great /ɡreɪt/"), e("break", "打破；休息", "/eɪ/ 例外分支：break /breɪk/"), e("idea", "主意", "少数词中 ea 分开读，接近 /ɪə/：idea /aɪˈdɪə/")]),
        card("ay-ey", "元音组合", "ay / ey", "day", "词尾常读 /eɪ/", "ay 多在词尾读 /eɪ/；ey 多数读 /eɪ/，但 key 等词读 /iː/。", [e("day", "天", "ay 读 /eɪ/"), e("play", "玩", "ay 读 /eɪ/"), e("stay", "停留", "ay 读 /eɪ/"), e("they", "他们", "ey 读 /eɪ/"), e("grey", "灰色", "ey 读 /eɪ/"), e("key", "钥匙", "例外：ey 读 /iː/")]),
        card("aw-au", "元音组合", "aw / au", "saw", "常读 /ɔː/", "aw 常在词尾，au 常在词中；二者多数读 /ɔː/，英音更圆唇，美音常带卷舌或 /ɑː/ 变体。", [e("saw", "看见（过去式）", "aw 读 /ɔː/"), e("draw", "画", "aw 读 /ɔː/"), e("law", "法律", "aw 读 /ɔː/"), e("autumn", "秋天", "au 读 /ɔː/"), e("author", "作者", "au 读 /ɔː/"), e("laugh", "笑", "例外：au 读 /æ/")]),
        card("oo", "元音组合", "oo", "food", "长“乌”或短“乌”", "food/room 偏长；good/book 偏短。", [e("food"), e("room"), e("good"), e("book")]),
        card("ou", "元音组合", "ou", "house", "常见 /aʊ/，也有 /ʌ/、/uː/", "按词记忆，下面三个词对比最清楚。", [e("house"), e("young"), e("soup")]),
        card("ai", "元音组合", "ai", "rain", "多数读 /eɪ/", "与 day 的元音相同。", [e("rain"), e("wait"), e("train")]),
        card("oa", "元音组合", "oa", "boat", "多数读 /əʊ/", "常出现在名词与动词中。", [e("boat"), e("road"), e("coat")]),
        card("ar", "r 音节元音", "ar", "car", "多数读 /ɑː(r)/", "英音长 /ɑː/，美音常卷舌 /ɑːr/；在 w 后常变成 /ɔː(r)/。", [e("car", "汽车", "ar 读 /ɑː(r)/"), e("far", "远的", "ar 读 /ɑː(r)/"), e("park", "公园", "ar 读 /ɑː(r)/"), e("star", "星星", "ar 读 /ɑː(r)/"), e("war", "战争", "w 后 ar 读 /ɔː(r)/"), e("warm", "温暖的", "w 后 ar 读 /ɔː(r)/")]),
        card("er-ir-ur", "r 音节元音", "er / ir / ur", "bird", "重读时读 /ɜː(r)/", "er / ir / ur 在重读音节中常合流为 /ɜː(r)/；词尾 er 常弱读成 /ə(r)/。", [e("bird", "鸟", "ir 读 /ɜː(r)/"), e("girl", "女孩", "ir 读 /ɜː(r)/"), e("first", "第一", "ir 读 /ɜː(r)/"), e("turn", "转弯", "ur 读 /ɜː(r)/"), e("nurse", "护士", "ur 读 /ɜː(r)/"), e("teacher", "老师", "词尾 er 弱读 /ə(r)/")]),
        card("or", "r 音节元音", "or", "fork", "常读 /ɔː(r)/", "多数 or 读 /ɔː(r)/；w 后也可能读 /ɜː(r)/；词尾 or 常弱读为 /ə(r)/。", [e("fork", "叉子", "or 读 /ɔː(r)/"), e("short", "短的", "or 读 /ɔː(r)/"), e("horse", "马", "or 读 /ɔː(r)/"), e("work", "工作", "w 后 or 读 /ɜː(r)/"), e("word", "单词", "w 后 or 读 /ɜː(r)/"), e("doctor", "医生", "词尾 or 弱读 /ə(r)/")]),
        card("th", "辅音组合", "th", "thank", "轻咬舌尖", "清音 /θ/ 与浊音 /ð/ 都可能。", [e("thank"), e("this"), e("weather")]),
        card("sh-ch", "辅音组合", "sh / ch", "shop", "接近“嘘 / 吃”", "sh 圆唇吹气；ch 先阻塞再释放。", [e("shop"), e("fish"), e("check"), e("lunch")]),
        card("ph", "辅音组合", "ph", "phone", "读 /f/", "来自希腊词的拼写。", [e("phone"), e("photo"), e("graph")]),
        card("tion-sion", "辅音组合", "tion / sion", "station", "词尾固定读“shən”感", "重音通常在它前一音节。", [e("station"), e("information"), e("decision")]),
        card("ck", "辅音组合", "ck", "back", "读 /k/", "短元音后常用 ck 收尾，只发一个 /k/，不拆成两个音。", [e("back", "后面；返回"), e("duck", "鸭子"), e("clock", "时钟"), e("pocket", "口袋"), e("black", "黑色")]),
        card("ng-phonics", "辅音组合", "ng", "sing", "读后鼻音 /ŋ/", "词尾 ng 发后鼻音 /ŋ/，不要拆成 /n/+/ɡ/；singer 中 g 不发音，finger 中常读 /ŋɡ/。", [e("sing", "唱歌"), e("long", "长的"), e("ring", "戒指；响"), e("morning", "早晨"), e("singer", "歌手", "ng 读 /ŋ/，g 不发音"), e("finger", "手指", "例外：ng 读 /ŋɡ/")]),
        card("qu", "辅音组合", "qu", "queen", "通常读 /kw/", "q 后几乎总跟 u，合起来读 /kw/；少数来自法语的词读 /k/。", [e("queen", "女王"), e("quick", "快的"), e("quiet", "安静的"), e("question", "问题"), e("quit", "退出；戒掉"), e("unique", "独特的", "例外：qu 读 /k/")]),
        card("kn", "哑音字母", "kn", "know", "k 不发音，读 /n/", "词首 kn 的 k 是哑音字母，只读 /n/。", [e("know", "知道"), e("knee", "膝盖"), e("knife", "刀"), e("knock", "敲门"), e("knot", "结")]),
        card("wr", "哑音字母", "wr", "write", "w 不发音，读 /r/", "词首 wr 的 w 是哑音字母，只读 /r/。", [e("write", "写"), e("wrong", "错误的"), e("wrist", "手腕"), e("wrap", "包裹"), e("wreck", "残骸；撞毁")]),
        card("silent-other", "哑音字母", "mb / gh", "lamb", "常见其他哑音组合", "mb 词尾的 b 常不发音；gh 在 night/light/though 等词中常不发音。", [e("lamb", "羔羊", "词尾 mb：b 不发音"), e("climb", "攀爬", "词尾 mb：b 不发音"), e("comb", "梳子", "词尾 mb：b 不发音"), e("night", "夜晚", "gh 不发音"), e("light", "光；轻的", "gh 不发音"), e("though", "虽然", "gh 不发音")]),
      ],
    },
    {
      id: "stress",
      label: "重音与弱读",
      subtitle: "单词有主重音，句子里虚词要轻轻带过",
      cards: [
        card("word-stress", "词重音", "●○○", "photograph", "一个词只有一个主重音", "重读音节更响、更长，其他音节变轻；先听清重音落在第几个音节，再模仿整词节奏。", [e("photograph", "照片", "重音在第 1 个音节：ˈpho·to·graph /ˈfoʊtəɡræf/"), e("photographer", "摄影师", "重音移到第 2 个音节：phoˈtog·ra·pher /fəˈtɑːɡrəfər/"), e("photographic", "摄影的", "重音移到第 3 个音节：pho·toˈgraph·ic /ˌfoʊtəˈɡræfɪk/")]),
        card("sentence-stress", "句子节奏", "● ● ○", "I want to go home.", "实词重读，虚词快读", "名词、动词、形容词承担信息；to/for/of 等快速掠过。", [e("I want to go home.", "我想回家。", "want/go/home 重读，to 轻读"), e("This is for you.", "这是给你的。", "this/you 重读，for 轻读"), e("A cup of coffee, please.", "请来一杯咖啡。", "cup/coffee/please 重读，of 轻读")]),
        card("weak-forms", "弱读 vs 强读", "to / for / of / can / and", "I want to go to school.", "自然语流弱读，句末/强调强读", "虚词在句中通常弱读成 /ə/ 等轻音；句末、对比或强调时恢复强读。", [e("I want to go to school.", "我想去上学。", "句中 to 弱读 /tə/"), e("Who are you talking to?", "你在跟谁说话？", "句末 to 强读 /tuː/"), e("This is for you.", "这是给你的。", "句中 for 弱读 /fə(r)/"), e("What is this for?", "这是干什么用的？", "句末 for 强读 /fɔː(r)/"), e("a cup of tea", "一杯茶", "句中 of 弱读 /əv/"), e("Think of it!", "想想这件事！", "强调时 of 可强读 /ɒv/"), e("I can swim.", "我会游泳。", "句中 can 弱读 /kən/"), e("Yes, I can!", "是的，我能！", "句末 can 强读 /kæn/"), e("bread and butter", "面包和黄油", "句中 and 弱读 /ən/ 或 /n/"), e("You and I, not you or me.", "是你和我，不是你或我。", "对比强调时 and 强读 /ænd/")]),
        card("stress-shift", "词重音 · 词性变化", "ˈREcord → reˈCORD", "record", "重音移动区分名词/动词", "双音节词作名词/形容词时重音常在前，作动词时常移到后；听重音位置就能判断词性。", [e("a record", "一张唱片；记录", "名词：重音在前 RE-cord /ˈrekərd/"), e("to record", "录制", "动词：重音在后 re-CORD /rɪˈkɔːrd/"), e("a present", "礼物", "名词：重音在前 PRE-sent /ˈprezənt/"), e("to present", "介绍；呈现", "动词：重音在后 pre-SENT /prɪˈzent/"), e("a permit", "许可证", "名词：重音在前 PER-mit /ˈpɜːrmɪt/"), e("to permit", "允许", "动词：重音在后 per-MIT /pərˈmɪt/"), e("progress", "进步（名词）", "名词：重音在前 PRO-gress /ˈprɑːɡres/"), e("to progress", "进展（动词）", "动词：重音在后 pro-GRESS /prəˈɡres/")]),
        card("focus-stress", "句子节奏 · 焦点重音", "FOCUS", "I didn't say he stole the money.", "重读哪个词，焦点就在哪里", "说话人把某个词读得更响、更长，来突出重点或表达对比；听的时候先抓最重的词。", [{ text: "I didn't say he stole the money.", meaning_zh: "我没说他偷了钱（不是我说的）。", note: "重读 didn't：焦点在“不是我说的”", emphasis: ["didn't"] }, { text: "I didn't say he stole the money.", meaning_zh: "我没说是“他”偷了钱。", note: "重读 he：对比“他”而不是别人", emphasis: ["he"] }, { text: "I didn't say he stole the money.", meaning_zh: "我没说他“偷”了钱。", note: "重读 stole：焦点在动作", emphasis: ["stole"] }, { text: "I didn't say he stole the money.", meaning_zh: "我没说他偷了“钱”。", note: "重读 money：焦点在钱而不是别的东西", emphasis: ["money"] }, { text: "I want tea, not coffee.", meaning_zh: "我要茶，不是咖啡。", note: "对比重音落在 tea 和 coffee 上", emphasis: ["tea", "coffee"] }]),
      ],
    },
    {
      id: "connected",
      label: "连读与音变",
      subtitle: "真实语速里，词和词经常粘在一起",
      cards: [
        card("linking", "辅音 + 元音", "C + V", "check it out", "前词辅音接后词元音", "直接拼成一个声音，不中断。", [e("check it out", "来看看；结账", "k + i 连读"), e("a lot of", "很多", "t + o 连读"), e("pick it up", "把它捡起来", "k + i 连读，up 再接上")]),
        card("vowel-linking", "元音遇元音 · 顺滑过渡", "w / y 过渡", "go on", "两个元音碰头：顺滑带出轻 w 或 y 过渡音", "前一个词以圆唇收尾（如 go、how、do）时，后面接元音常顺滑带出很轻的 w 过渡音；以前一个词以“衣/诶”音收尾（如 see、say）时，常带出很轻的 y 过渡音。听感上两个词粘在一起，中间不要断开。", [e("go on", "继续", "两个词粘着读，中间顺滑带出很轻的 w，听起来像 go-won"), e("how are you", "你好吗", "how 后面顺滑带出很轻的 w，再接 are you"), e("do it", "做吧", "do 后面顺滑带出很轻的 w，再接 it"), e("see it", "看到它", "see 后面顺滑带出很轻的 y，再接 it"), e("say it", "说出来", "say 后面顺滑带出很轻的 y，再接 it"), e("I agree", "我同意", "I 后面顺滑带出很轻的 y，再接 agree")]),
        card("assimilation", "同化与省音", "best friend", "best friend", "相邻音互相影响，读起来像合成一个新音", "常见的同化包括 d + y → /dʒ/、t + y → /tʃ/、s + y → /ʃ/；辅音相遇时听感会更顺滑。", [e("best friend", "最好的朋友", "t + f：t 轻化，气流很快过渡到 f"), e("did you", "你……吗", "d + y 常合成 /dʒ/，像 did-ju"), e("this year", "今年", "s + y 常合成 /ʃ/，像 thi-shear")]),
        card("plosive-weakening", "爆破音弱化", "p/t/k/b/d/g", "sit down", "不完全爆破：前音只做口型", "两个爆破音相邻，或爆破音后接鼻音时，前一个常只蓄气不爆破，形成短暂停顿。", [e("sit down", "坐下", "t + d：t 只蓄气不爆破"), e("good night", "晚安", "d + n：d 弱化不爆破"), e("next day", "第二天", "t + d：t 轻化或变成停顿"), e("big bus", "大公交车", "g + b：g 只阻断不爆破"), e("black cat", "黑猫", "k + k 合并成一个长阻塞"), e("help me", "帮帮我", "p + m：p 轻闭唇不爆破")]),
        card("wanna", "高频缩略", "want to → wanna", "I wanna buy this.", "缩略口语 vs 清晰正式对照", "wanna 是 want to 的轻松口语缩略，正式写作仍写 want to。", [e("I wanna buy this.", "我想买这个。", "缩略口语：want to → wanna"), e("I want to buy this.", "我想买这个。", "清晰对照：正式说法"), e("Do you wanna come?", "你想来吗？", "缩略口语"), e("Do you want to come?", "你想来吗？", "清晰对照：正式说法")]),
        card("gonna", "高频缩略", "going to → gonna", "I'm gonna leave.", "缩略口语 vs 清晰正式对照", "gonna 是 going to 的口语缩略，常与 be 动词连用。", [e("I'm gonna leave.", "我要走了。", "缩略口语：going to → gonna"), e("I'm going to leave.", "我要走了。", "清晰对照：正式说法"), e("It's gonna rain.", "要下雨了。", "缩略口语"), e("It's going to rain.", "要下雨了。", "清晰对照：正式说法")]),
        card("kinda", "高频缩略", "kind of → kinda", "It's kinda cold.", "缩略口语 vs 清晰正式对照", "kinda 是 kind of 的口语缩略，表示“有点”。", [e("It's kinda cold.", "有点冷。", "缩略口语：kind of → kinda"), e("It's kind of cold.", "有点冷。", "清晰对照：正式说法"), e("I'm kinda tired.", "我有点累。", "缩略口语"), e("I'm kind of tired.", "我有点累。", "清晰对照：正式说法")]),
        card("hafta", "高频缩略", "have to → hafta", "I hafta go.", "缩略口语 vs 清晰正式对照", "非正式口语中 have to 常弱读成 hafta，正式写作仍写 have to。", [e("I hafta go now.", "我现在得走了。", "缩略口语：have to → hafta"), e("I have to go now.", "我现在得走了。", "清晰对照：正式说法"), e("You hafta try this.", "你一定得试试这个。", "缩略口语"), e("You have to try this.", "你一定得试试这个。", "清晰对照：正式说法")]),
        card("gimme", "高频缩略", "give me → gimme", "Gimme a minute.", "缩略口语 vs 清晰正式对照", "give me 快速连读成 gimme，只用于轻松口语。", [e("Gimme a minute.", "给我一分钟。", "缩略口语：give me → gimme"), e("Give me a minute.", "给我一分钟。", "清晰对照：正式说法"), e("Gimme that pen.", "把那支笔给我。", "缩略口语"), e("Give me that pen.", "把那支笔给我。", "清晰对照：正式说法")]),
        card("lemme", "高频缩略", "let me → lemme", "Lemme check.", "缩略口语 vs 清晰正式对照", "let me 快速弱读成 lemme，正式场合仍说 let me。", [e("Lemme check.", "让我看看。", "缩略口语：let me → lemme"), e("Let me check.", "让我看看。", "清晰对照：正式说法"), e("Lemme help you.", "让我帮你。", "缩略口语"), e("Let me help you.", "让我帮你。", "清晰对照：正式说法")]),
        card("outta", "高频缩略", "out of → outta", "I'm outta time.", "缩略口语 vs 清晰正式对照", "out of 常弱读成 outta，尤其 in I'm outta... / get outta...。", [e("I'm outta time.", "我没时间了。", "缩略口语：out of → outta"), e("I'm out of time.", "我没时间了。", "清晰对照：正式说法"), e("Get outta here!", "别开玩笑了！/ 出去！", "缩略口语"), e("Get out of here!", "出去！/ 别开玩笑了！", "清晰对照：正式说法")]),
        card("dunno", "高频缩略", "don't know → dunno", "I dunno.", "缩略口语 vs 清晰正式对照", "don't know 快速连读成 dunno，正式写作仍写 don't know。", [e("I dunno.", "我不知道。", "缩略口语：don't know → dunno"), e("I don't know.", "我不知道。", "清晰对照：正式说法"), e("I dunno where he is.", "我不知道他在哪。", "缩略口语"), e("I don't know where he is.", "我不知道他在哪。", "清晰对照：正式说法")]),
        card("flap-t", "美音闪音", "water / better", "water", "两个元音之间的 t 变轻快闪音", "听起来接近轻声 d；不用把 t 咬得很重。", [e("water", "水", "两个元音之间的 t 轻快带过，像 wa-der"), e("better", "更好的", "t 在两个元音之间变轻快闪音"), e("city", "城市", "词尾前的 t 也常读得轻快")]),
      ],
    },
  ],
};

export const PRONUNCIATION_GUIDES: Record<GuideLang, PronunciationGuide> = {
  ko: KO_GUIDE,
  en: EN_GUIDE,
};
