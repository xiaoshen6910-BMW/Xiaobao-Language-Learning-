import { ex, m, q } from "../helpers";
import type { GrammarChapter } from "../types";

export const enModule7: GrammarChapter = {
  id: "en-7",
  native: "Questions, Negatives & Comparison",
  title: "第 7 模块 · 疑问句、否定句与比较级",
  summary:
    "疑问靠助动词与 How 疑问短语，否定靠助动词加 not，比较靠 -er / more 和 than，再用简短附和与反义疑问句接住对话。",
  points: [
    {
      id: "en-7-1",
      title: "一般疑问句与特殊疑问句的语序",
      explanation:
        "一般疑问句把 be、情态动词或助动词提到主语前；没有这些词时，借 do/does/did。特殊疑问句的结构是“疑问词 + 助动词 + 主语 + 主要动词？”。如果疑问词本身就是主语（Who called?），后面不再加 do。",
      formula: "Be/助动词/情态动词 + 主语 + ...?｜疑问词 + 助动词 + 主语 + 动词 + ...?",
      speakingTip:
        "先判断句子里有没有 be 或助动词：有就直接提前，没有就借 do/does/did；问“谁做了什么”时，who 直接当主语。",
      mistakes: [
        m("Where you live?", "Where do you live?", "一般现在时特殊疑问句要借 do。" ),
        m("Do you are ready?", "Are you ready?", "有 be 动词时直接把 are 提前，不再借 do。" ),
      ],
      examples: [
        ex("Are you ready?", "你准备好了吗？"),
        ex("Do you like tea?", "你喜欢茶吗？"),
        ex("Where do you live?", "你住在哪里？"),
        ex("Who called you?", "谁给你打电话了？", "who 作主语，不加 did。"),
      ],
      exercises: [
        q(
          "en-7-1-q1",
          "选择正确疑问句：你住在哪里？",
          "___?",
          ["Where do you live", "Where you live", "Where are you live"],
          0,
          "live 是实义动词，一般现在时特殊疑问句要借 do：Where do you live? 第二句没有助动词，第三句把 be 和实义动词混用。",
          "Where do you live?",
          "你住在哪里？",
        ),
        q(
          "en-7-1-q2",
          "选择正确疑问句：你准备好了吗？",
          "___?",
          ["Are you ready", "Do you ready", "You are ready"],
          0,
          "句子里有 be 动词，直接提前：Are you ready? Do you ready 缺少实义动词；You are ready 是陈述句，口语可用升调，但标准疑问句要倒装。",
          "Are you ready?",
          "你准备好了吗？",
        ),
        q(
          "en-7-1-q3",
          "选择正确疑问句：谁给你打电话了？",
          "___?",
          ["Who called you", "Who did called you", "Who you called"],
          0,
          "who 在句子里作主语，直接接过去式 called，不需要 did：Who called you? Who did called you 重复了过去式；Who you called 语序错误，意思也会变成“你给谁打电话了”。",
          "Who called you?",
          "谁给你打电话了？",
        ),
      ],
    },
    {
      id: "en-7-2",
      title: "助动词分工：be / do / have / 情态在疑问与否定中的分工",
      explanation:
        "疑问句和否定句先看句子里有没有“操作员”：be 动词、情态动词（can/should/will）或完成时助动词 have。有就把它提前或加 not（Are you...? / Can you...? / Have you...?）；没有才借 do/does/did（Do you...? / She doesn't...）。助动词承担时态和人称后，后面的主要动词回到原形：doesn't work、didn't go；完成时中 have 后面保留过去分词 finished。不要把 -s 或 -ed 同时留在主要动词上。",
      formula:
        "be/情态/have + 主语 + ...?｜主语 + be/情态/have + not + ...｜do/does/did + 主语 + 动词原形?｜don't/doesn't/didn't + 动词原形",
      speakingTip:
        "开口前先扫一眼句子里有没有 be、情态动词或 have：有就直接搬它，没有才请 do/does/did 出场；助动词承担时态和人称后，主动词恢复原形（完成时用过去分词）。",
      mistakes: [
        m(
          "She doesn't has a car.",
          "She doesn't have a car.",
          "doesn't 已经承担第三人称单数，后面的 have 要回到原形。",
        ),
        m(
          "Can she swims?",
          "Can she swim?",
          "情态动词 can 后面接动词原形，不再加 -s。",
        ),
        m(
          "Have you finish your homework?",
          "Have you finished your homework?",
          "现在完成时疑问把 have 提前，主要动词用过去分词 finished。",
        ),
      ],
      examples: [
        ex("Does she work here?", "她在这里工作吗？", "实义动词借 does，work 回原形。"),
        ex("She isn't ready.", "她还没准备好。", "be 动词否定直接加 not。"),
        ex("Can you help me?", "你能帮我吗？", "情态动词提前构成疑问。"),
        ex("Have you finished your homework?", "你作业写完了吗？", "have 提前，finished 保持过去分词。"),
        ex("I didn't go out yesterday.", "我昨天没出去。", "did 承担过去时，go 回原形。"),
      ],
      exercises: [
        q(
          "en-7-2-q1",
          "选择正确否定句：她不在这里工作。",
          "She ___ here.",
          ["doesn't work", "doesn't works", "not work"],
          0,
          "主语 She 用 doesn't，后面动词回原形 work：She doesn't work here。doesn't works 重复了第三人称单数；not work 缺少助动词。",
          "She doesn't work here.",
          "她不在这里工作。",
        ),
        q(
          "en-7-2-q2",
          "选择正确疑问句：你看到他了吗？",
          "___ him?",
          ["Did you see", "Did you saw", "Do you saw"],
          0,
          "过去时疑问用 Did + 主语 + 动词原形：Did you see him? saw 是过去式，不能跟在 did 后；Do you saw 时态混用。",
          "Did you see him?",
          "你看到他了吗？",
        ),
        q(
          "en-7-2-q3",
          "选择正确否定句：我不喜欢咖啡。",
          "I ___ coffee.",
          ["don't like", "not like", "don't likes"],
          0,
          "主语 I 用 don't，后面接动词原形 like：I don't like coffee。not like 缺少助动词；don't likes 多加了 -s。",
          "I don't like coffee.",
          "我不喜欢咖啡。",
        ),
        q(
          "en-7-2-q4",
          "选择正确疑问句：你作业写完了吗？",
          "___ your homework?",
          ["Have you finished", "Do you finished", "Have you finish"],
          0,
          "现在完成时的疑问把助动词 have 提到主语前，主要动词用过去分词 finished：Have you finished your homework? Do you finished 混用了 do 和过去分词；Have you finish 没有用过去分词。",
          "Have you finished your homework?",
          "你作业写完了吗？",
        ),
      ],
    },
    {
      id: "en-7-3",
      title: "比较级与最高级：-er / more / the -est",
      explanation:
        "短形容词一般加 -er/-est；长形容词用 more/most；以辅音 + y 结尾变 y 为 i 再加 -er/-est；重读闭音节要双写末尾辅音（big → bigger）。比较两者用 than，三者及以上用 the + 最高级。不规则变化要单独记：good-better-best、bad-worse-worst。",
      formula: "比较级 + than｜the + 最高级 + in/of｜more/most + 长形容词",
      speakingTip:
        "比较级前面不要加 more 又加 -er；最高级前面通常要加 the，除非前面有物主代词。",
      mistakes: [
        m("This bag is more cheaper.", "This bag is cheaper.", "cheaper 已经是比较级，不再加 more。" ),
        m("She is the most tall in the class.", "She is the tallest in the class.", "单音节 tall 用 tallest。" ),
      ],
      examples: [
        ex("This bag is cheaper than that one.", "这个包比那个便宜。"),
        ex("She is the tallest in the class.", "她是班里最高的。"),
        ex("This book is more interesting than I expected.", "这本书比我想象的更有趣。", "长形容词用 more。"),
        ex("Today is worse than yesterday.", "今天比昨天更糟。", "bad 的不规则比较级 worse。"),
      ],
      exercises: [
        q(
          "en-7-3-q1",
          "选择正确形式：这个包比那个便宜。",
          "This bag is ___ that one.",
          ["cheaper than", "more cheap than", "cheapest than"],
          0,
          "cheap 是单音节形容词，比较级加 -er，后接 than：cheaper than。more cheap 重复比较；cheapest 是最高级，不能和 than 搭配。",
          "This bag is cheaper than that one.",
          "这个包比那个便宜。",
        ),
        q(
          "en-7-3-q2",
          "选择正确形式：她是我们班最高的。",
          "She is ___ in our class.",
          ["the tallest", "the most tall", "taller"],
          0,
          "tall 是单音节形容词，最高级加 -est，并加 the：the tallest。the most tall 结构错误；taller 是比较级，不能表示“班里最高”。",
          "She is the tallest in our class.",
          "她是我们班最高的。",
        ),
        q(
          "en-7-3-q3",
          "选择正确形式：这家店比那家更有趣。",
          "This store is ___ that one.",
          ["more interesting than", "interestinger than", "most interesting than"],
          0,
          "interesting 是多音节形容词，比较级用 more interesting than。interestinger 不是正确形式；most interesting 是最高级，不能接 than。",
          "This store is more interesting than that one.",
          "这家店比那家更有趣。",
        ),
      ],
    },
    {
      id: "en-7-4",
      title: "as...as / too...to / enough to：同等级与程度",
      explanation:
        "as + 形容词/副词 + as 表示“和……一样”；not as...as 表示“没有……那么”。too + 形容词 + to do 表示“太……以至于不能做”；形容词 + enough + to do 表示“足够……可以做”。enough 修饰名词时放在名词前，修饰形容词时放在形容词后。",
      formula: "as + adj. + as｜too + adj. + to do｜adj. + enough + to do｜enough + noun",
      speakingTip:
        "说“够不够”时先想 enough 的位置：old enough to drive，enough money to buy it。",
      mistakes: [
        m("She is as tall like her brother.", "She is as tall as her brother.", "同级比较用 as...as，不用 like。" ),
        m("He is enough old to drive.", "He is old enough to drive.", "enough 修饰形容词时放在形容词后。" ),
      ],
      examples: [
        ex("She is as tall as her brother.", "她和她哥哥一样高。"),
        ex("This coffee is too hot to drink.", "这咖啡太烫了，喝不了。"),
        ex("He is old enough to drive.", "他年龄够大，可以开车了。"),
      ],
      exercises: [
        q(
          "en-7-4-q1",
          "选择正确形式：她和她哥哥一样高。",
          "She is ___ her brother.",
          ["as tall as", "as tall like", "so tall as"],
          0,
          "同级比较用 as + 形容词 + as：as tall as。like 不是同级比较连接词；so tall as 多用于否定或疑问。",
          "She is as tall as her brother.",
          "她和她哥哥一样高。",
        ),
        q(
          "en-7-4-q2",
          "选择正确形式：这咖啡太烫了，喝不了。",
          "This coffee is ___ to drink.",
          ["too hot", "too much hot", "enough hot"],
          0,
          "“太……以至于不能”用 too + 形容词 + to do：too hot to drink。too much hot 语序错误；enough hot 应该是 hot enough，且语义不对。",
          "This coffee is too hot to drink.",
          "这咖啡太烫了，喝不了。",
        ),
        q(
          "en-7-4-q3",
          "选择正确形式：他年龄够大，可以开车了。",
          "He is ___ to drive.",
          ["old enough", "enough old", "too old"],
          0,
          "enough 修饰形容词时放在形容词后：old enough to drive。enough old 语序错误；too old 是“太老”，语义相反。",
          "He is old enough to drive.",
          "他年龄够大，可以开车了。",
        ),
      ],
    },
    {
      id: "en-7-5",
      title: "比较级程度修饰与常见对比句型",
      explanation:
        "比较级前可以加 much、far、a lot、even、still 来加强程度，但不能用 very 直接修饰比较级；最高级前可用 by far 或序数词强调“最……之一”：one of the most + 形容词 + 复数名词。常见对比句型还有“the + 比较级..., the + 比较级...”表示“越……越……”，以及 prefer A to B、would rather A than B 表示偏好。",
      formula:
        "much/far/a lot/even + 比较级 + than｜by far + the + 最高级｜one of the + 最高级 + 复数名词｜The + 比较级..., the + 比较级...｜prefer A to B",
      speakingTip:
        "想加强比较级先想 much / far / a lot / even，不要用 very；表达“越……越……”直接把两个比较级用 the 提到句首。",
      mistakes: [
        m(
          "This bag is very cheaper.",
          "This bag is much cheaper.",
          "very 不能直接修饰比较级，要用 much/far/a lot 等。",
        ),
        m(
          "She is one of the tallest student.",
          "She is one of the tallest students.",
          "one of the + 最高级后要接复数名词。",
        ),
      ],
      examples: [
        ex("This bag is much cheaper than that one.", "这个包比那个便宜得多。", "much 修饰比较级。"),
        ex("She is by far the best player on the team.", "她显然是队里最好的球员。", "by far 强调最高级。"),
        ex(
          "This is one of the most interesting books I have read.",
          "这是我读过的最有趣的书之一。",
          "one of the + 最高级 + 复数名词。",
        ),
        ex(
          "The more you practice, the more confident you feel.",
          "你练得越多，就越自信。",
          "the + 比较级..., the + 比较级...",
        ),
        ex("I prefer tea to coffee.", "比起咖啡我更喜欢茶。", "prefer A to B。"),
      ],
      exercises: [
        q(
          "en-7-5-q1",
          "选择正确形式：这个包比那个便宜得多。",
          "This bag is ___ cheaper than that one.",
          ["much", "very", "more"],
          0,
          "比较级 cheaper 前可以用 much 加强程度，表示“便宜得多”；very 不能直接修饰比较级；more 会和 cheaper 重复比较级。",
          "This bag is much cheaper than that one.",
          "这个包比那个便宜得多。",
        ),
        q(
          "en-7-5-q2",
          "选择正确说法：她显然是队里最好的球员。",
          "She is ___ the best player on the team.",
          ["by far", "very", "much more"],
          0,
          "by far 可以放在最高级前加强语气，表示“显然/远远”；very 不能直接修饰 the best；much more 用于比较级而不是最高级。",
          "She is by far the best player on the team.",
          "她显然是队里最好的球员。",
        ),
        q(
          "en-7-5-q3",
          "选择正确说法：你练得越多，就越自信。",
          "___ you practice, the more confident you feel.",
          ["The more", "More", "Much more"],
          0,
          "“越……越……”用 the + 比较级..., the + 比较级... 结构，所以选 The more；More 缺少冠词 the，无法构成对应结构；Much more 多加了程度词，结构不完整。",
          "The more you practice, the more confident you feel.",
          "你练得越多，就越自信。",
        ),
      ],
    },
    {
      id: "en-7-6",
      title: "How + 形容词/副词疑问组合：How long / often / far / much",
      explanation:
        "How 可以和形容词或副词组成高频疑问短语：How long 问时间长度（How long does it take?）或物品长度；How often 问频率（How often do you exercise?）；How far 问距离（How far is the station?）；How much 问价格或不可数数量（How much is it? / How much water?）；How many 接可数名词复数问数量。还有 How soon 问“多久以后”、How old 问年龄、How tall 问身高。",
      formula:
        "How long + 时间长度｜How often + 频率｜How far + 距离｜How much + 价格/不可数｜How many + 可数复数",
      speakingTip:
        "先想你要问的是时长、频率、距离、价格还是数量，再选 How long / often / far / much / many，不要所有问题都用 How much。",
      mistakes: [
        m(
          "How much time do you exercise?",
          "How often do you exercise?",
          "问频率用 How often，不用 How much。",
        ),
        m(
          "How many is this coffee?",
          "How much is this coffee?",
          "问价格用 How much is...?，How many 接可数名词复数。",
        ),
      ],
      examples: [
        ex("How long does it take to walk there?", "走到那里要多长时间？", "How long 问时长。"),
        ex("How often do you go swimming?", "你多久去游一次泳？", "How often 问频率。"),
        ex("How far is the station from here?", "车站离这里有多远？", "How far 问距离。"),
        ex("How much is this coffee?", "这杯咖啡多少钱？", "How much 问价格。"),
        ex("How many stops are left?", "还剩几站？", "How many 接可数复数。"),
      ],
      exercises: [
        q(
          "en-7-6-q1",
          "选择正确疑问短语：你多久去游一次泳？",
          "___ do you go swimming?",
          ["How often", "How long", "How far"],
          0,
          "问做某事的频率用 How often，回答可以是 twice a week 等；How long 问持续多久；How far 问距离，均不符合“多久一次”。",
          "How often do you go swimming?",
          "你多久去游一次泳？",
        ),
        q(
          "en-7-6-q2",
          "选择正确疑问短语：车站离这里有多远？",
          "___ is the station from here?",
          ["How far", "How long", "How much"],
          0,
          "问两地之间的距离用 How far；How long 问时间长度；How much 问价格或不可数数量，不能问距离。",
          "How far is the station from here?",
          "车站离这里有多远？",
        ),
        q(
          "en-7-6-q3",
          "选择正确疑问短语：这杯咖啡多少钱？",
          "___ is this coffee?",
          ["How much", "How many", "How long"],
          0,
          "问价格用 How much is...?；How many 后面必须接可数名词复数；How long 问时间长度，不能用于问价格。",
          "How much is this coffee?",
          "这杯咖啡多少钱？",
        ),
      ],
    },
    {
      id: "en-7-7",
      title: "简短附和：Me too / So do I / Neither do I",
      explanation:
        "口语里回应别人的话，常用简短附和而不是重复整句。肯定附和可以用 Me too（我也是，最口语）、So do I / So am I / So can I（我也是，结构是 So + 助动词/be/情态 + 主语）；否定附和用 Me neither（我也是，口语）或 Neither do I / Neither am I / Neither can I（结构是 Neither + 助动词/be/情态 + 主语）。助动词要和前句一致：I like coffee → So do I；I'm tired → So am I；I can swim → So can I。",
      formula:
        "肯定：Me too / So + 助动词/be/情态 + 主语｜否定：Me neither / Neither + 助动词/be/情态 + 主语",
      speakingTip:
        "先抓对方句子的助动词：likes → does，am → am，can → can；再用 So/Neither 倒装，或者直接用最省力的 Me too / Me neither。",
      mistakes: [
        m(
          "I like tea. — So I do.",
          "I like tea. — So do I.",
          "So 开头要用倒装：So + 助动词 + 主语。",
        ),
        m(
          "I can't swim. — Neither I can.",
          "I can't swim. — Neither can I.",
          "Neither 开头也要倒装：Neither + 助动词/情态 + 主语。",
        ),
      ],
      examples: [
        ex("I love this song. — Me too.", "我喜欢这首歌。——我也是。", "Me too 口语肯定附和。"),
        ex("She likes coffee. — So do I.", "她喜欢咖啡。——我也是。", "So + do + I。"),
        ex("I'm tired. — So am I.", "我累了。——我也是。", "So + am + I。"),
        ex("I don't eat meat. — Neither do I.", "我不吃肉。——我也是。", "Neither + do + I。"),
        ex("I can't come. — Me neither.", "我来不了。——我也来不了。", "Me neither 口语否定附和。"),
      ],
      exercises: [
        q(
          "en-7-7-q1",
          "选择正确附和：她喜欢咖啡。——我也是。",
          "She likes coffee. — ___.",
          ["So do I", "So I do", "So am I"],
          0,
          "前句 likes 是实义动词第三人称单数，附和“我也是”用 So do I，助动词根据前句时态和人称选 do，并倒装；So I do 没有倒装；So am I 用于 be 动词或状态句，不能回应 likes coffee。",
          "She likes coffee. — So do I.",
          "她喜欢咖啡。——我也是。",
        ),
        q(
          "en-7-7-q2",
          "选择正确附和：我不吃肉。——我也是。",
          "I don't eat meat. — ___.",
          ["Neither do I", "Neither I do", "So do I"],
          0,
          "前句是否定句 don't eat，附和“我也不”用 Neither do I，Neither 后倒装；Neither I do 语序错误；So do I 用于肯定附和，语义相反。",
          "I don't eat meat. — Neither do I.",
          "我不吃肉。——我也是。",
        ),
        q(
          "en-7-7-q3",
          "选择正确附和：我累了。——我也是。",
          "I'm tired. — ___.",
          ["So am I", "So do I", "So I am"],
          0,
          "前句是 I'm tired，be 动词 am 也要用在附和结构中：So am I；So do I 不能回应 be 动词句；So I am 没有倒装，且容易变成强调“我确实如此”。",
          "I'm tired. — So am I.",
          "我累了。——我也是。",
        ),
      ],
    },
    {
      id: "en-7-8",
      title: "常见反义疑问句：It's nice, isn't it?",
      explanation:
        "反义疑问句是在陈述句后加一个简短问句，用来确认信息或邀请对方回应。前句肯定，后句通常用否定；前句否定，后句用肯定（It's nice, isn't it? / You don't like it, do you?）。后句的助动词、be 或情态要与前句一致，主语用代词。注意 I am... 的反义问句常用 aren't I?；Let's... 用 shall we?；祈使句常用 will you?。",
      formula:
        "肯定陈述, + 否定助动词/be/情态 + 主语?｜否定陈述, + 肯定助动词/be/情态 + 主语?",
      speakingTip:
        "先看前句的动词选助动词，再把肯定/否定反过来；想确认事情用降调，想真正发问用升调。",
      mistakes: [
        m(
          "She is your sister, is she?",
          "She is your sister, isn't she?",
          "前句肯定，反义问句用否定。",
        ),
        m(
          "You like coffee, don't you like?",
          "You like coffee, don't you?",
          "反义问句的主语用代词 you，不再重复宾语。",
        ),
      ],
      examples: [
        ex("It's a nice day, isn't it?", "今天天气真好，不是吗？", "前肯后否。"),
        ex("You don't like spicy food, do you?", "你不喜欢辣的食物，对吧？", "前否后肯。"),
        ex("She can drive, can't she?", "她会开车，不是吗？", "助动词用 can。"),
        ex("Let's take a break, shall we?", "我们休息一下吧，好吗？", "Let's... 用 shall we?。"),
        ex("Close the window, will you?", "把窗户关上，好吗？", "祈使句用 will you?。"),
      ],
      exercises: [
        q(
          "en-7-8-q1",
          "选择正确反义问句：今天天气真好，不是吗？",
          "It's a nice day, ___?",
          ["isn't it", "is it", "doesn't it"],
          0,
          "前句 It's 是肯定句，反义问句要用否定 isn't，主语用代词 it：isn't it? is it 用于前句否定；doesn't it 使用了错误的助动词，前句是 be 动词 is。",
          "It's a nice day, isn't it?",
          "今天天气真好，不是吗？",
        ),
        q(
          "en-7-8-q2",
          "选择正确反义问句：你不喜欢辣的食物，对吧？",
          "You don't like spicy food, ___?",
          ["do you", "don't you", "are you"],
          0,
          "前句 You don't like 是否定句，反义问句用肯定 do you；don't you 会变成双重否定；are you 不能回应实义动词 like，助动词要用 do。",
          "You don't like spicy food, do you?",
          "你不喜欢辣的食物，对吧？",
        ),
        q(
          "en-7-8-q3",
          "选择正确反义问句：她会开车，不是吗？",
          "She can drive, ___?",
          ["can't she", "can she", "doesn't she"],
          0,
          "前句 She can drive 是肯定句，情态动词是 can，所以反义问句用否定 can't，主语 she => can't she? can she 用于前句否定；doesn't she 用了错误的助动词，应该沿用 can。",
          "She can drive, can't she?",
          "她会开车，不是吗？",
        ),
      ],
    },
  ],
};
