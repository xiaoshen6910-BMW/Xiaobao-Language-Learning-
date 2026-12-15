import { ex, m, q } from "../helpers";
import type { GrammarChapter } from "../types";

export const enModule2: GrammarChapter = {
  id: "en-2",
  native: "Be & Tenses",
  title: "第 2 模块 · be 动词与一般现在 / 过去 / 将来时",
  summary:
    "先把 be 动词、一般现在/过去/将来、was/were 与 used to、频率副词和已定安排练顺，再谈复杂时态。",
  points: [
    {
      id: "en-2-1",
      title: "am / is / are：主语决定 be 的形状",
      explanation:
        "be 动词在一般现在时有三张脸：I 用 am，he/she/it 和单数名词用 is，you/we/they 和复数名词用 are。否定直接在 be 后加 not，疑问把 be 提到主语前。它描述身份、状态和位置，不表示具体动作。",
      formula: "I am ｜ he/she/it is ｜ you/we/they are｜否定：be + not｜疑问：Be + 主语 ...?",
      speakingTip:
        "自我介绍时把 I'm 缩读成一拍；确认对方状态时直接问 Are you okay?，不要加 do。",
      mistakes: [
        m("I no am ready.", "I'm not ready.", "否定要放在 be 动词后：am not。" ),
        m("You is from China.", "You are from China.", "you 无论单数复数都搭配 are。" ),
      ],
      examples: [
        ex("I'm from China.", "我来自中国。", "I'm = I am。"),
        ex("She isn't ready yet.", "她还没准备好。", "isn't = is not。"),
        ex("Are you okay?", "你还好吗？", "疑问句把 are 提前。"),
      ],
      exercises: [
        q(
          "en-2-1-q1",
          "选择正确的 be 动词：他们在上班。",
          "They ___ at work.",
          ["am", "is", "are"],
          2,
          "主语 They 是复数，be 动词用 are，所以选 They are at work。am 只跟 I，is 跟 he/she/it 或单数名词。at work 是固定搭配，表示“在上班”。",
          "They are at work.",
          "他们在上班。",
        ),
        q(
          "en-2-1-q2",
          "选择正确否定句：他还没准备好。",
          "He ___ ready yet.",
          ["isn't", "aren't", "don't"],
          0,
          "主语 He 搭配 is，否定是 isn't。aren't 用于 you/we/they；don't 是否定实义动词的助动词，不能直接接形容词 ready。yet 常用于否定句和疑问句，表示“还没”。",
          "He isn't ready yet.",
          "他还没准备好。",
        ),
        q(
          "en-2-1-q3",
          "选择正确疑问句：你来自韩国吗？",
          "___ you from Korea?",
          ["Are", "Do", "Is"],
          0,
          "句子里没有实义动词，只有 be 动词，所以疑问把 are 提前：Are you from Korea? Do 需要后面有实义动词原形；Is 只能搭配 he/she/it。口语中可以用升调确认。",
          "Are you from Korea?",
          "你来自韩国吗？",
        ),
      ],
    },
    {
      id: "en-2-2",
      title: "一般现在时与第三人称单数 -s",
      explanation:
        "一般现在时表示习惯、频率、事实和固定安排。主语是 he/she/it 或单数名词时，动词要变第三人称单数：一般加 -s；以 s/x/ch/sh/o 结尾加 -es；辅音字母 + y 结尾把 y 变 i 再加 -es；have 变 has。",
      formula: "I/you/we/they + 动词原形｜he/she/it + 动词-s/es｜频率副词 + 实义动词",
      speakingTip:
        "说自己的日常用原形，说别人的日常记得加 -s；一开口先想主语，再决定动词形状。",
      mistakes: [
        m("She go to work by bus.", "She goes to work by bus.", "第三人称单数要加 -es。" ),
        m("He watchs TV every night.", "He watches TV every night.", "以 ch 结尾的动词加 -es。" ),
      ],
      examples: [
        ex("She works downtown.", "她在市中心工作。"),
        ex("He watches the news every night.", "他每晚看新闻。"),
        ex("My brother studies English.", "我弟弟学英语。", "study 变 studies。"),
      ],
      exercises: [
        q(
          "en-2-2-q1",
          "选择正确的动词形式：我姐姐在医院工作。",
          "My sister ___ in a hospital.",
          ["work", "works", "working"],
          1,
          "主语 My sister 是第三人称单数，一般现在时动词加 -s，所以选 works。work 用于 I/you/we/they；working 需要 be 动词构成进行时。in a hospital 表示工作场所。",
          "My sister works in a hospital.",
          "我姐姐在医院工作。",
        ),
        q(
          "en-2-2-q2",
          "选择 study 的正确第三人称单数形式。",
          "He ___ English every day.",
          ["studys", "studies", "study"],
          1,
          "study 以辅音字母 d + y 结尾，要把 y 变成 i 再加 -es，所以是 studies。studys 拼写错误；study 是原形，不能跟 He 搭配。口语里 every day 是典型的一般现在时标志。",
          "He studies English every day.",
          "他每天学英语。",
        ),
        q(
          "en-2-2-q3",
          "选择正确疑问句：她喜欢茶吗？",
          "___ she like tea?",
          ["Do", "Does", "Is"],
          1,
          "主语 she 是第三人称单数，一般现在时的疑问要借 Does，后面动词回到原形 like：Does she like tea? Do 用于 I/you/we/they；Is 后面不能直接接实义动词 like。",
          "Does she like tea?",
          "她喜欢茶吗？",
        ),
      ],
    },
    {
      id: "en-2-3",
      title: "一般过去时：规则 -ed 与高频不规则动词",
      explanation:
        "一般过去时表示已经发生并结束的动作，常和 yesterday、last week、two days ago 连用。规则动词加 -ed；以 e 结尾只加 -d；辅音字母 + y 结尾变 i 加 -ed。高频不规则动词要整块记：go-went、have-had、buy-bought、see-saw、eat-ate。",
      formula: "主语 + 过去式动词 + 时间状语｜否定/疑问用 did + 动词原形",
      speakingTip:
        "说过去的事先抓时间词，再把动词换成过去式；否定和疑问里 did 已经承担过去，后面动词回原形。",
      mistakes: [
        m("I go there yesterday.", "I went there yesterday.", "yesterday 要求一般过去时。" ),
        m("She buyed a ticket.", "She bought a ticket.", "buy 是不规则动词，过去式是 bought。" ),
      ],
      examples: [
        ex("I went there yesterday.", "我昨天去了那里。"),
        ex("We had lunch at noon.", "我们中午吃了午饭。"),
        ex("She bought a ticket last week.", "她上周买了一张票。"),
      ],
      exercises: [
        q(
          "en-2-3-q1",
          "选择正确的过去式：我们中午吃了午饭。",
          "We ___ lunch at noon.",
          ["have", "had", "having"],
          1,
          "at noon 指过去发生的午饭，have 的过去式是 had，所以选 had。have 是原形，不能单独表示过去；having 需要 be 动词构成进行时。",
          "We had lunch at noon.",
          "我们中午吃了午饭。",
        ),
        q(
          "en-2-3-q2",
          "选择 buy 的正确过去式：她上周买了一张票。",
          "She ___ a ticket last week.",
          ["buyed", "bought", "buys"],
          1,
          "buy 是不规则动词，过去式是 bought。buyed 是错误规则化；buys 是第三人称单数现在时，不能和 last week 搭配。",
          "She bought a ticket last week.",
          "她上周买了一张票。",
        ),
        q(
          "en-2-3-q3",
          "选择正确的否定句：我昨天没去上班。",
          "I ___ go to work yesterday.",
          ["didn't", "don't", "wasn't"],
          0,
          "实义动词 go 的过去否定用 didn't + 动词原形，所以选 didn't go。don't 是现在时否定；wasn't 后面不能直接接 go，除非说 wasn't able to go。口语里 did 已经承担过去时间，go 不要再变过去式。",
          "I didn't go to work yesterday.",
          "我昨天没去上班。",
        ),
      ],
    },
    {
      id: "en-2-4",
      title: "will 与 be going to：将来的两种说法",
      explanation:
        "will 常用于说话当下做出的决定、承诺和基于经验的预测；be going to 常用于已经计划好的安排，或眼前有明显迹象的预测。两者都能谈将来，但语气和语境不同。临时决定用 will 更自然，已经订好票的计划用 be going to 更准确。",
      formula: "will + 动词原形｜am/is/are + going to + 动词原形",
      speakingTip:
        "电话响了、临时决定帮忙，用 I'll get it；已经安排好周末行程，用 I'm going to visit my parents.",
      mistakes: [
        m(
          "I will go to the doctor tomorrow, I booked it.",
          "I'm going to see the doctor tomorrow.",
          "已经预约好的计划，用 be going to 更自然。",
        ),
        m(
          "I will moving next month.",
          "I'm going to move next month.",
          "will 后接动词原形，不能直接接 -ing。",
        ),
      ],
      examples: [
        ex("I'll call you later.", "我稍后给你打电话。", "当下承诺/决定。"),
        ex("We're going to move next month.", "我们下个月要搬家。", "已经计划好。"),
        ex("Look at those clouds—it's going to rain.", "看那些云，要下雨了。", "有眼前迹象。"),
      ],
      exercises: [
        q(
          "en-2-4-q1",
          "电话响了，你临时决定去接。选择最自然的一句。",
          "The phone is ringing. I ___ answer it.",
          ["will", "am going to", "will answering"],
          0,
          "说话当下临时决定做某事，用 will 最自然：I'll answer it。be going to 更偏向已经计划好的事；will answering 结构错误，will 后必须接动词原形。",
          "I'll answer it.",
          "我去接。",
        ),
        q(
          "en-2-4-q2",
          "周末行程和票都已经订好。选择最自然的一句。",
          "We ___ visit my parents this weekend.",
          ["are going to", "will", "would"],
          0,
          "已经计划并订好票，用 be going to 表示既定安排：We are going to visit。will 也可以表示将来，但更像临时决定或承诺；would 表示过去将来或虚拟，不适合这里。",
          "We are going to visit my parents this weekend.",
          "我们这周末要去看父母。",
        ),
        q(
          "en-2-4-q3",
          "看到乌云，判断马上要下雨。选择最自然的一句。",
          "Look at the sky! It ___ rain.",
          ["is going to", "will", "would"],
          0,
          "眼前有明显迹象（乌云）时，be going to 表示根据证据做出的预测：It is going to rain。will 也能预测，但更像个人判断；would 表示过去将来或虚拟语气。",
          "Look at the sky! It is going to rain.",
          "看天，要下雨了。",
        ),
      ],
    },
    {
      id: "en-2-5",
      title: "过去完成时：先把“更早的过去”放好",
      explanation:
        "过去完成时用 had + 过去分词，表示在过去某个时间点之前已经完成的动作，也就是“过去的过去”。常和 before、after、by the time、already 连用。它不是为了炫技，而是帮听者分清两个过去动作的先后。",
      formula: "had + 过去分词｜before / after / by the time / already",
      speakingTip:
        "讲故事时，如果两个动作都在过去，先把更早的那个用 had done 放好，再说较晚的过去动作，时间线就不会乱。",
      mistakes: [
        m(
          "When I arrived, he already left.",
          "When I arrived, he had already left.",
          "他离开发生在我到达之前，要用 had left。",
        ),
        m("I had went there.", "I had gone there.", "had 后必须用过去分词 gone。" ),
      ],
      examples: [
        ex("The train had left before we arrived.", "我们到之前，火车已经开走了。"),
        ex("She had finished dinner when I called.", "我打电话时，她已经吃完晚饭了。"),
        ex("By the time we got there, the movie had started.", "我们到那里时，电影已经开始了。"),
      ],
      exercises: [
        q(
          "en-2-5-q1",
          "选择正确形式：我们到的时候，电影已经开始了。",
          "The movie ___ when we arrived.",
          ["had started", "started", "has started"],
          0,
          "电影开始发生在我们到达之前，是“过去的过去”，用 had started。started 只说明过去发生，先后关系不清楚；has started 连接到现在，不适合这个过去叙事。",
          "The movie had started when we arrived.",
          "我们到的时候，电影已经开始了。",
        ),
        q(
          "en-2-5-q2",
          "选择正确形式：她在我打电话之前就吃完了。",
          "She ___ dinner before I called.",
          ["had finished", "finished", "has finished"],
          0,
          "吃晚饭在打电话之前完成，用 had finished 标出更早的过去。finished 本身没有错，但两个过去动作的先后不如 had finished 清楚；has finished 连接到 now，不符合 before I called 的过去语境。",
          "She had finished dinner before I called.",
          "她在我打电话之前就吃完了。",
        ),
        q(
          "en-2-5-q3",
          "选择正确形式：我到的时候他已经走了。",
          "He ___ already left when I arrived.",
          ["had", "has", "was"],
          0,
          "left 是过去分词，前面要用 had 构成过去完成时。has 连接到现在；was 不能直接构成完成时。already 常放在 had 和过去分词之间。",
          "He had already left when I arrived.",
          "我到的时候他已经走了。",
        ),
      ],
    },
    {
      id: "en-2-6",
      title: "was / were 与 used to：过去状态和曾经常态",
      explanation:
        "was/were 是 be 动词的过去式：I/he/she/it 用 was，you/we/they 用 were，用来描述过去的状态或位置（I was tired yesterday. / They were at home.）。used to + 动词原形表示“过去常常做，现在已不再这样”或“过去曾经是某种状态”：I used to live in a small town。否定用 didn't use to / used not to，疑问用 Did you use to...?。注意不要和 be used to doing（习惯于做某事）混淆。",
      formula:
        "I/he/she/it was｜you/we/they were｜used to + 动词原形（过去常态）｜be used to + 名词/doing（习惯于）",
      speakingTip:
        "讲过去和现在的变化时，用 used to 一句话就能带出对比：I used to..., but now...；注意 used to 后接动词原形，be used to 后才接 doing。",
      mistakes: [
        m(
          "I were very shy when I was a child.",
          "I was very shy when I was a child.",
          "主语 I 的 be 动词过去式是 was。",
        ),
        m(
          "She used to living in Busan.",
          "She used to live in Busan.",
          "used to 表示过去常态，后接动词原形；be used to 后才接 living。",
        ),
      ],
      examples: [
        ex("I was very shy when I was a child.", "我小时候很害羞。", "was 描述过去状态。"),
        ex("We were at home yesterday evening.", "我们昨天晚上在家。", "we 搭配 were。"),
        ex("I used to live in a small town.", "我以前住在一个小镇上。", "used to + 动词原形。"),
        ex("There used to be a bookstore here.", "这里以前有一家书店。", "There used to be... 过去存在。"),
        ex("She is used to getting up early.", "她习惯早起。", "be used to + doing 习惯于。"),
      ],
      exercises: [
        q(
          "en-2-6-q1",
          "选择正确形式：我小时候很害羞。",
          "I ___ very shy when I was a child.",
          ["was", "were", "am"],
          0,
          "描述过去的状态用 be 动词过去式，主语 I 搭配 was。were 用于 you/we/they；am 是现在时，不能和 when I was a child 这个过去时间对应。",
          "I was very shy when I was a child.",
          "我小时候很害羞。",
        ),
        q(
          "en-2-6-q2",
          "选择正确形式：我以前住在一个小镇上。",
          "I ___ in a small town.",
          ["used to live", "used to living", "use to live"],
          0,
          "used to 表示“过去常常/曾经”，后面必须接动词原形 live；used to living 把 used to 和 be used to doing 混淆了；use to live 缺少过去式的 d。",
          "I used to live in a small town.",
          "我以前住在一个小镇上。",
        ),
        q(
          "en-2-6-q3",
          "选择正确形式：这里以前有一家书店。",
          "There ___ a bookstore here.",
          ["used to be", "used to being", "use to be"],
          0,
          "There used to be... 表示“以前有……”；used to 后接动词原形 be，不是 being；use to be 缺少过去式 d，不能表达过去常态。",
          "There used to be a bookstore here.",
          "这里以前有一家书店。",
        ),
      ],
    },
    {
      id: "en-2-7",
      title: "频率副词位置与已定将来安排",
      explanation:
        "频率副词 always / usually / often / sometimes / seldom / never 常放在实义动词前（I usually walk to work），be 动词后（She is always late），助动词和主要动词之间（I have never been there）。sometimes 也可放句首或句尾。表示已经安排好的将来计划，口语常用现在进行时 + 将来时间：I'm meeting Tom tomorrow. / We're flying to Seoul on Friday。这种安排通常已经定好时间或票，比 will 更确定。",
      formula:
        "频率副词：实义动词前 / be 后 / 助动词与主动词之间｜已定安排：am/is/are + doing + 将来时间",
      speakingTip:
        "说习惯时把 always/usually 放在动词前；说“明天几点见、周五飞哪”这种已定安排，直接用现在进行时，听者就知道计划已经落实。",
      mistakes: [
        m(
          "I go always to work by bus.",
          "I always go to work by bus.",
          "频率副词放在实义动词 go 前。",
        ),
        m(
          "She is late always.",
          "She is always late.",
          "频率副词放在 be 动词 is 后。",
        ),
        m(
          "I'm meet Tom tomorrow.",
          "I'm meeting Tom tomorrow.",
          "现在进行时表已定安排要用 be + doing。",
        ),
      ],
      examples: [
        ex("I usually take the bus to work.", "我通常坐公交上班。", "usually 在实义动词前。"),
        ex("She is always on time.", "她总是很准时。", "always 在 be 动词后。"),
        ex("I have never tried sushi.", "我从来没试过寿司。", "never 在 have 和过去分词之间。"),
        ex("We are meeting at seven tonight.", "我们今晚七点见面。", "现在进行时表已定安排。"),
        ex("They are flying to Jeju tomorrow morning.", "他们明天早上飞济州岛。", "已定行程用现在进行时。"),
      ],
      exercises: [
        q(
          "en-2-7-q1",
          "选择正确语序：我通常坐公交上班。",
          "___",
          [
            "I usually take the bus to work.",
            "I take usually the bus to work.",
            "Usually I take the bus to work always.",
          ],
          0,
          "频率副词 usually 通常放在实义动词 take 前：I usually take the bus to work。take usually 把副词插在动词和宾语之间，位置错误；最后一句同时堆了 usually 和 always，语义重复且不自然。",
          "I usually take the bus to work.",
          "我通常坐公交上班。",
        ),
        q(
          "en-2-7-q2",
          "选择正确说法：她总是很准时。",
          "She ___ on time.",
          ["is always", "always is", "always be"],
          0,
          "频率副词放在 be 动词后：She is always on time。always is 把副词放在 be 前，不符合英语语序；always be 缺少限定动词 is，不能构成完整句子。",
          "She is always on time.",
          "她总是很准时。",
        ),
        q(
          "en-2-7-q3",
          "选择正确说法：我们今晚七点见面（已定安排）。",
          "We ___ at seven tonight.",
          ["are meeting", "meet", "will meeting"],
          0,
          "已定好的将来安排常用现在进行时 am/is/are + doing：We are meeting at seven tonight。meet 是一般现在时，不能清楚表达已定安排；will meeting 结构错误，will 后必须接动词原形。",
          "We are meeting at seven tonight.",
          "我们今晚七点见面。",
        ),
      ],
    },
  ],
};
