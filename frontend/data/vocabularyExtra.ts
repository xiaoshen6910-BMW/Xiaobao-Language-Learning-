import type { VocabCategoryId, VocabLang } from "./vocabularyLibrary";

type Seed = [string, string, string, string, string];

/**
 * Expansion pack for the survival word bank.
 * Every category keeps its original 20 core entries and gains 5 more
 * high-frequency words or fixed phrases, for 25 entries per category.
 */
export const VOCAB_EXTRA: Record<VocabLang, Record<VocabCategoryId, Seed[]>> = {
  ko: {
    greetings: [
      ["안녕히 주무세요", "[안녕히 주무세요]", "晚安（正式）", "안녕히 주무세요, 내일 봐요.", "晚安，明天见。"],
      ["오랜만이에요", "[오랜만이에요]", "好久不见", "오랜만이에요, 잘 지냈어요?", "好久不见，过得好吗？"],
      ["또 만나요", "[또 만나요]", "再见 / 再见面", "다음에 또 만나요.", "下次再见。"],
      ["미안해요", "[미안해요]", "对不起（日常）", "늦어서 미안해요.", "抱歉我迟到了。"],
      ["괜찮으세요?", "[괜찮으세요]", "您还好吗？", "얼굴이 안 좋아 보여요. 괜찮으세요?", "你脸色不太好，还好吗？"],
    ],
    numbers: [
      ["십일", "[시빌]", "十一", "십일 시에 만나요.", "十一点见。"],
      ["이십", "[이십]", "二十", "이십 분 걸려요.", "要二十分钟。"],
      ["삼십", "[삼십]", "三十", "삼십 분 후에 출발해요.", "三十分钟后出发。"],
      ["몇 개예요?", "[몇 개예요]", "几个？", "이거 몇 개예요?", "这个几个？"],
      ["몇 분 걸려요?", "[몇 분 걸려요]", "要几分钟？", "여기까지 몇 분 걸려요?", "到这里要几分钟？"],
    ],
    verbs: [
      ["사용하다", "[사용하다]", "使用", "이 기계를 사용해도 돼요?", "可以使用这台机器吗？"],
      ["도와주다", "[도와주다]", "帮助", "조금 도와주시겠어요?", "能帮我一下吗？"],
      ["걷다", "[걷따]", "走路", "역까지 걸어서 가요.", "走到车站。"],
      ["쉬다", "[쉬다]", "休息", "주말에는 집에서 쉬어요.", "周末在家休息。"],
      ["배우다", "[배우다]", "学习", "한국어를 배우고 있어요.", "我正在学韩语。"],
    ],
    adjectives: [
      ["새롭다", "[새롭따]", "新的", "이건 새로운 메뉴예요.", "这是新菜单。"],
      ["조용하다", "[조용하다]", "安静", "여기는 조용해서 좋아요.", "这里很安静，很好。"],
      ["시끄럽다", "[시끄럽따]", "吵", "밖이 너무 시끄러워요.", "外面太吵了。"],
      ["따뜻하다", "[따뜻하다]", "温暖", "오늘은 날씨가 따뜻해요.", "今天天气很暖和。"],
      ["시원하다", "[시원하다]", "凉爽 / 痛快", "바람이 시원해요.", "风很凉爽。"],
    ],
    dining: [
      ["포크", "[포크]", "叉子", "포크 하나 더 주세요.", "请再给我一把叉子。"],
      ["컵", "[컵]", "杯子", "물컵 좀 주세요.", "请给我一个水杯。"],
      ["냅킨", "[냅킨]", "餐巾纸", "냅킨 좀 주세요.", "请给我一些餐巾纸。"],
      ["소금", "[소금]", "盐", "소금 좀 주세요.", "请给我一点盐。"],
      ["포장해 주세요", "[포장해 주세요]", "请打包", "남은 음식 포장해 주세요.", "请把剩下的食物打包。"],
    ],
    transport: [
      ["출구", "[출구]", "出口", "3번 출구로 나가세요.", "请从3号出口出去。"],
      ["입구", "[입구]", "入口", "입구에서 만나요.", "在入口见。"],
      ["건너편", "[건너편]", "对面", "길 건너편에 있어요.", "在马路对面。"],
      ["막차", "[막차]", "末班车", "막차가 몇 시예요?", "末班车几点？"],
      ["갈아타다", "[갈아타다]", "换乘", "여기서 2호선으로 갈아타세요.", "请在这里换乘2号线。"],
    ],
    shopping: [
      ["탈의실", "[탈의실]", "试衣间", "탈의실이 어디예요?", "试衣间在哪里？"],
      ["재고", "[재고]", "库存", "이 사이즈 재고 있어요?", "这个尺码有库存吗？"],
      ["배송", "[배송]", "配送", "배송해 주실 수 있어요?", "可以配送吗？"],
      ["가격표", "[가격표]", "价格标签", "가격표를 확인해 주세요.", "请确认一下价格标签。"],
      ["면세점", "[면세점]", "免税店", "면세점에서 샀어요.", "我在免税店买的。"],
    ],
    hotel: [
      ["엘리베이터", "[엘리베이터]", "电梯", "엘리베이터가 어디 있어요?", "电梯在哪里？"],
      ["콘센트", "[콘센트]", "插座", "콘센트를 빌릴 수 있어요?", "可以借一个插座吗？"],
      ["드라이어", "[드라이어]", "吹风机", "드라이어 좀 주세요.", "请给我一个吹风机。"],
      ["조용한 방", "[조용한 방]", "安静的房间", "조용한 방으로 부탁드려요.", "请给我一个安静的房间。"],
      ["늦은 체크아웃", "[늦은 체크아웃]", "延迟退房", "늦은 체크아웃이 가능해요?", "可以延迟退房吗？"],
    ],
    emergency: [
      ["두통", "[두통]", "头痛", "두통이 심해요.", "我头很痛。"],
      ["열", "[열]", "发烧", "열이 나요.", "我发烧了。"],
      ["복통", "[복통]", "腹痛", "복통이 있어요.", "我肚子痛。"],
      ["보험", "[보험]", "保险", "여행자 보험이 있어요.", "我有旅行保险。"],
      ["가까운 병원", "[가까운 병원]", "最近的医院", "가까운 병원에 데려다 주세요.", "请带我去最近的医院。"],
    ],
    social: [
      ["커피 한잔", "[커피 한잔]", "喝杯咖啡", "커피 한잔 어때요?", "喝杯咖啡怎么样？"],
      ["주말에 뭐 해요?", "[주말에 뭐 해요]", "周末做什么？", "이번 주말에 뭐 해요? 시간 되면 같이 영화 봐요.", "这周末做什么？有时间的话一起看电影吧。"],
      ["같이 갈래요?", "[같이 갈래요]", "要一起去吗？", "영화 보러 같이 갈래요?", "要一起去看电影吗？"],
      ["다음에 또 봐요", "[다음에 또 봐요]", "下次再见", "오늘 즐거웠어요. 다음에 또 봐요.", "今天很开心，下次再见。"],
      ["연락해요", "[연락해요]", "联系我", "도착하면 연락해요.", "到了联系我。"],
    ],
  },
  en: {
    greetings: [
      ["good night", "/ɡʊd naɪt/", "晚安", "Good night, see you tomorrow.", "晚安，明天见。"],
      ["long time no see", "/lɔːŋ taɪm noʊ siː/", "好久不见", "Long time no see! How have you been?", "好久不见！你最近怎么样？"],
      ["see you soon", "/siː juː suːn/", "回头见 / 很快见", "See you soon!", "很快见！"],
      ["my apologies", "/maɪ əˈpɑːlədʒiz/", "抱歉（正式）", "My apologies for being late.", "抱歉我迟到了。"],
      ["are you okay?", "/ɑːr juː oʊˈkeɪ/", "你还好吗？", "You look tired. Are you okay?", "你看起来很累，还好吗？"],
    ],
    numbers: [
      ["eleven", "/ɪˈlevən/", "十一", "The train leaves at eleven.", "火车十一点出发。"],
      ["twenty", "/ˈtwenti/", "二十", "It takes twenty minutes.", "要二十分钟。"],
      ["thirty", "/ˈθɜːrti/", "三十", "The bus comes in thirty minutes.", "公交三十分钟后到。"],
      ["how many?", "/haʊ ˈmeni/", "多少个？", "How many do you need?", "你需要几个？"],
      ["half", "/hæf/", "一半", "Half a cup, please.", "请给我半杯。"],
    ],
    verbs: [
      ["use", "/juːz/", "使用", "Can I use this machine?", "我可以使用这台机器吗？"],
      ["borrow", "/ˈbɑːroʊ/", "借入", "Can I borrow a charger?", "我可以借一个充电器吗？"],
      ["walk", "/wɔːk/", "走路", "I walk to the station.", "我走路去车站。"],
      ["rest", "/rest/", "休息", "I need to rest for a minute.", "我需要休息一下。"],
      ["learn", "/lɜːrn/", "学习", "I'm learning English.", "我正在学英语。"],
    ],
    adjectives: [
      ["new", "/nuː/", "新的", "This is a new menu.", "这是新菜单。"],
      ["quiet", "/ˈkwaɪət/", "安静的", "This place is quiet.", "这个地方很安静。"],
      ["loud", "/laʊd/", "吵的", "The street is too loud.", "街上太吵了。"],
      ["warm", "/wɔːrm/", "温暖的", "The weather is warm today.", "今天天气很暖和。"],
      ["cool", "/kuːl/", "凉爽的", "The breeze is cool.", "微风很凉爽。"],
    ],
    dining: [
      ["fork", "/fɔːrk/", "叉子", "Could I get a fork?", "可以给我一把叉子吗？"],
      ["cup", "/kʌp/", "杯子", "A cup of water, please.", "请给我一杯水。"],
      ["napkin", "/ˈnæpkɪn/", "餐巾纸", "Could I have a napkin?", "可以给我一张餐巾纸吗？"],
      ["salt", "/sɔːlt/", "盐", "Could I have some salt?", "可以给我一点盐吗？"],
      ["to go", "/tə ɡoʊ/", "打包", "I'd like this to go, please.", "这个我要打包。"],
    ],
    transport: [
      ["exit", "/ˈeksɪt/", "出口", "Take exit 3.", "从3号出口出去。"],
      ["entrance", "/ˈentrəns/", "入口", "Meet me at the entrance.", "在入口见我。"],
      ["across from", "/əˈkrɔːs frəm/", "在对面", "It's across from the bank.", "在银行对面。"],
      ["last train", "/læst treɪn/", "末班车", "What time is the last train?", "末班车几点？"],
      ["platform", "/ˈplætfɔːrm/", "站台", "Which platform is it?", "是哪个站台？"],
    ],
    shopping: [
      ["fitting room", "/ˈfɪtɪŋ ruːm/", "试衣间", "Where is the fitting room?", "试衣间在哪里？"],
      ["in stock", "/ɪn stɑːk/", "有库存", "Is this size in stock?", "这个尺码有货吗？"],
      ["delivery", "/dɪˈlɪvəri/", "配送", "Do you offer delivery?", "你们提供配送吗？"],
      ["price tag", "/praɪs tæɡ/", "价格标签", "The price tag is missing.", "价格标签不见了。"],
      ["duty-free", "/ˌduːti ˈfriː/", "免税", "I bought this at the duty-free shop.", "我在免税店买的。"],
    ],
    hotel: [
      ["elevator", "/ˈeləveɪtər/", "电梯", "Where is the elevator?", "电梯在哪里？"],
      ["outlet", "/ˈaʊtlet/", "插座", "Is there an outlet near the bed?", "床边有插座吗？"],
      ["hair dryer", "/her draɪər/", "吹风机", "Could I borrow a hair dryer?", "我可以借一个吹风机吗？"],
      ["quiet room", "/ˈkwaɪət ruːm/", "安静的房间", "I'd like a quiet room, please.", "请给我一个安静的房间。"],
      ["late check-out", "/leɪt tʃek aʊt/", "延迟退房", "Is late check-out available?", "可以延迟退房吗？"],
    ],
    emergency: [
      ["headache", "/ˈhedeɪk/", "头痛", "I have a bad headache.", "我头很痛。"],
      ["fever", "/ˈfiːvər/", "发烧", "I have a fever.", "我发烧了。"],
      ["stomachache", "/ˈstʌməkeɪk/", "腹痛", "I have a stomachache.", "我肚子痛。"],
      ["insurance", "/ɪnˈʃʊrəns/", "保险", "I have travel insurance.", "我有旅行保险。"],
      ["nearest hospital", "/ˈnɪrɪst ˈhɑːspɪtl/", "最近的医院", "Where is the nearest hospital?", "最近的医院在哪里？"],
    ],
    social: [
      ["grab a coffee", "/ɡræb ə ˈkɔːfi/", "喝杯咖啡", "How about grabbing a coffee?", "去喝杯咖啡怎么样？"],
      ["what are you up to?", "/wʌt ɑːr juː ʌp tuː/", "最近在忙什么？", "What are you up to this weekend?", "这周末你做什么？"],
      ["want to come?", "/wɑːnt tə kʌm/", "要来吗？", "We're going out. Want to come?", "我们要出去，要来吗？"],
      ["see you next time", "/siː juː nekst taɪm/", "下次见", "See you next time!", "下次见！"],
      ["keep in touch", "/kiːp ɪn tʌtʃ/", "保持联系", "Let's keep in touch.", "保持联系。"],
    ],
  },
};
