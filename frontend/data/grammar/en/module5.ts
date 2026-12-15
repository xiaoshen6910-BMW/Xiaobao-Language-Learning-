import { ex, m, q } from "../helpers";
import type { GrammarChapter } from "../types";

export const enModule5: GrammarChapter = {
  id: "en-5",
  native: "Nouns, Articles & Pronouns",
  title: "第 5 模块 · 名词、冠词与代词体系",
  summary:
    "先判断可数不可数（还会随语境变化），再决定冠词、反身代词与 one/it 指代，句子就不会缺胳膊少腿。",
  points: [
    {
      id: "en-5-1",
      title: "可数与不可数：a / many 还是 some / much",
      explanation:
        "可数名词能数出一个个个体，有单复数，能和 a/an、many、few 连用；不可数名词通常没有复数，不能直接加 a/an，要和 much、little、some 或量词短语连用。water、money、time、information 都是常见的不可数名词。",
      formula: "可数：a book / two books / many books｜不可数：some water / much time / a bottle of water",
      speakingTip:
        "不确定名词能不能数时，先用 some 或 a piece/bottle/cup of，避免直接加 -s 或 a。",
      mistakes: [
        m("I need some waters.", "I need some water.", "water 是不可数名词，通常不加 -s。" ),
        m("How many money do you have?", "How much money do you have?", "money 不可数，用 how much。" ),
      ],
      examples: [
        ex("I need a bottle of water.", "我需要一瓶水。", "用容器量词表达数量。"),
        ex("There are three apples in the fridge.", "冰箱里有三个苹果。"),
        ex("I don't have much time.", "我没有太多时间。", "time 在此表示时间，不可数。"),
      ],
      exercises: [
        q(
          "en-5-1-q1",
          "选择正确说法：我需要一些水。",
          "I need some ___.",
          ["water", "waters", "a water"],
          0,
          "water 是不可数名词，用 some water 表示“一些水”，不加 -s，也不能直接加 a。要表达一瓶水，说 a bottle of water。",
          "I need some water.",
          "我需要一些水。",
        ),
        q(
          "en-5-1-q2",
          "选择正确说法：冰箱里有三个苹果。",
          "___ three apples in the fridge.",
          ["There are", "There is", "There have"],
          0,
          "three apples 是复数，There be 句型用 There are。There is 只接单数或不可数；There have 不是标准的存在句结构。",
          "There are three apples in the fridge.",
          "冰箱里有三个苹果。",
        ),
        q(
          "en-5-1-q3",
          "选择正确说法：你有多少时间？",
          "How ___ do you have?",
          ["much time", "many time", "many times"],
          0,
          "time 表示“时间”时不可数，用 how much time。many 修饰可数复数；many times 表示“很多次”，不是“多少时间”。",
          "How much time do you have?",
          "你有多少时间？",
        ),
      ],
    },
    {
      id: "en-5-2",
      title: "a / an / the / 零冠词：第一次提还是双方都知道",
      explanation:
        "a/an 用于第一次提到的可数名词单数；an 用在元音音素前。the 表示双方都知道、上文提过、或世界上独一无二的事物。泛指一类可数名词复数或不可数名词时，通常用零冠词。专有名词前一般也不用冠词。",
      formula: "a/an + 单数可数（首次）｜the + 已知/唯一｜零冠词 + 泛指复数/不可数",
      speakingTip:
        "第一次提到用 a/an，第二次再提就用 the；说一类东西时不要习惯性加 the，例如 I like music。",
      mistakes: [
        m("I am a engineer.", "I am an engineer.", "engineer 以元音音素开头，用 an。" ),
        m("I like the music.", "I like music.", "泛指音乐时用零冠词；the music 指特定的音乐。" ),
      ],
      examples: [
        ex("I saw a dog. The dog was friendly.", "我看到一只狗。那只狗很友好。", "首次用 a，再提用 the。"),
        ex("The sun is bright today.", "今天太阳很亮。", "独一无二的事物用 the。"),
        ex("I like music.", "我喜欢音乐。", "泛指不可数名词用零冠词。"),
      ],
      exercises: [
        q(
          "en-5-2-q1",
          "选择正确说法：她是一名工程师。",
          "She is ___ engineer.",
          ["a", "an", "the"],
          1,
          "engineer 以元音音素 /e/ 开头，用 an。a 用在辅音音素前；the 指双方已知的特定工程师。介绍职业时第一次提到用 an 最自然。",
          "She is an engineer.",
          "她是一名工程师。",
        ),
        q(
          "en-5-2-q2",
          "选择正确说法：我看到一个男孩。那个男孩在哭。",
          "I saw a boy. ___ boy was crying.",
          ["The", "A", "An"],
          0,
          "第二句再次提到同一个男孩，双方已知，用 The。A 表示第一次提到的任意一个；An 用在元音音素前，而且这里不是首次提及。",
          "I saw a boy. The boy was crying.",
          "我看到一个男孩。那个男孩在哭。",
        ),
        q(
          "en-5-2-q3",
          "选择正确说法：我喜欢音乐。",
          "I like ___.",
          ["music", "the music", "a music"],
          0,
          "泛指音乐这一类事物时用零冠词：I like music。the music 指特定的音乐；music 不可数，不能加 a。",
          "I like music.",
          "我喜欢音乐。",
        ),
      ],
    },
    {
      id: "en-5-3",
      title: "人称代词、物主代词与指示代词",
      explanation:
        "主语位置用主格（I/he/she），动词或介词后用宾格（me/him/her）；名词前用形容词性物主代词（my/his/her），独立使用用名词性物主代词（mine/his/hers）。this/that 指单数，these/those 指复数；this/these 通常指近处，that/those 指远处。",
      formula: "主格 + 动词 + 宾格｜形容词性物主 + 名词｜名词性物主 = 独立使用｜this/that + 单数｜these/those + 复数",
      speakingTip:
        "先看空格后面有没有名词：有名词用 my，没有名词用 mine；看到复数名词就用 these/those。",
      mistakes: [
        m("Me am tired.", "I am tired.", "主语位置用主格 I。" ),
        m("This books are new.", "These books are new.", "books 是复数，用 These。" ),
      ],
      examples: [
        ex("She called me.", "她给我打了电话。", "动词后用宾格 me。"),
        ex("This is my bag. That one is hers.", "这是我的包，那个是她的。", "hers 独立使用。"),
        ex("These shoes are comfortable.", "这些鞋很舒服。", "复数用 These。"),
      ],
      exercises: [
        q(
          "en-5-3-q1",
          "选择正确说法：她给我打了电话。",
          "She called ___.",
          ["me", "I", "my"],
          0,
          "动词 called 后面用宾格 me。I 是主格，只能作主语；my 是形容词性物主代词，后面必须接名词。",
          "She called me.",
          "她给我打了电话。",
        ),
        q(
          "en-5-3-q2",
          "选择正确说法：这是我的包，那个是她的。",
          "This is my bag. That one is ___.",
          ["hers", "her", "she's"],
          0,
          "空格后没有名词，要用名词性物主代词 hers，等于 her bag。her 是形容词性物主代词，后面必须接名词；she's 是 she is 的缩写，不是物主代词。",
          "This is my bag. That one is hers.",
          "这是我的包，那个是她的。",
        ),
        q(
          "en-5-3-q3",
          "选择正确说法：这些鞋很舒服。",
          "___ shoes are comfortable.",
          ["These", "This", "These shoe"],
          0,
          "shoes 是复数，用 These 修饰：These shoes are comfortable。This 只能修饰单数；These shoe 单复数不一致。",
          "These shoes are comfortable.",
          "这些鞋很舒服。",
        ),
      ],
    },
    {
      id: "en-5-4",
      title: "some / any / no / every 与复合代词",
      explanation:
        "some 多用于肯定句和表示邀请/提供的疑问句；any 多用于否定句和一般疑问句；no 等于 not any；every 表示“每一个都”。它们和 thing/body/one/where 组合成 someone、anything、nowhere 等复合词。复合代词作主语时，谓语通常用单数。",
      formula: "some/any/no/every + thing/body/one/where｜Everyone is...",
      speakingTip:
        "否定句里不要说 don't have nothing，这会是双重否定；用 don't have anything 或 have nothing。",
      mistakes: [
        m("Everyone are ready.", "Everyone is ready.", "everyone 作主语视为单数。" ),
        m("I don't have nothing to do.", "I don't have anything to do.", "否定句用 anything，避免双重否定。" ),
      ],
      examples: [
        ex("Someone is waiting outside.", "有人在外面等你。"),
        ex("I don't have anything to do.", "我没什么可做的。"),
        ex("There is nowhere to sit.", "没有地方坐。"),
        ex("Everyone is ready.", "大家都准备好了。"),
      ],
      exercises: [
        q(
          "en-5-4-q1",
          "选择正确形式：有人在门外等你。",
          "___ is waiting outside.",
          ["Someone", "Anyone", "Everyone"],
          0,
          "肯定句表示“有人”，用 Someone。Anyone 多用于疑问/否定；Everyone 是“每个人”，语义不对。",
          "Someone is waiting outside.",
          "有人在外面等你。",
        ),
        q(
          "en-5-4-q2",
          "选择正确形式：我没什么可做的。",
          "I don't have ___ to do.",
          ["anything", "nothing", "something"],
          0,
          "don't 已经是否定，后面用 anything，避免双重否定。nothing 会和 don't 形成双重否定；something 多用于肯定句。",
          "I don't have anything to do.",
          "我没什么可做的。",
        ),
        q(
          "en-5-4-q3",
          "选择正确形式：大家都准备好了。",
          "___ ready.",
          ["Everyone is", "Everyone are", "Everyone be"],
          0,
          "everyone 作主语视为单数，用 is。are 是复数搭配；be 缺少限定形式，不能直接作谓语。",
          "Everyone is ready.",
          "大家都准备好了。",
        ),
      ],
    },
    {
      id: "en-5-5",
      title: "可数与不可数随语境变化：泛指 vs 具体份数",
      explanation:
        "同一个名词在不同语境里可能既可数又不可数。表示泛指的物质或概念时通常不可数（I like coffee / I need paper）；表示“一份、一杯、一种、几张”等具体份数或种类时可数（two coffees = 两杯咖啡，three papers = 三份报纸/论文）。time 表示“时间”不可数，表示“次数”可数（three times）；chicken 表示“鸡肉”不可数，表示“一只鸡”可数。",
      formula:
        "泛指/物质：不可数（coffee / paper / time）｜一份/种类/次数：可数（two coffees / three papers / three times）",
      speakingTip:
        "先判断你想说“这种东西本身”还是“一份/一杯/几次”；点单说 two coffees，说喜欢咖啡说 I like coffee。",
      mistakes: [
        m(
          "I like coffee, so I drink two coffee every morning.",
          "I like coffee, so I drink two coffees every morning.",
          "表示“两杯咖啡”时 coffee 作可数名词，要用 two coffees。",
        ),
        m(
          "I met him three time.",
          "I met him three times.",
          "表示“三次”时 time 是可数名词，要用复数 times。",
        ),
      ],
      examples: [
        ex("I like coffee.", "我喜欢咖啡。", "泛指咖啡，不可数，不加 -s。"),
        ex("Two coffees, please.", "请给我两杯咖啡。", "点单时用 two coffees 表示两份。"),
        ex("I need some paper.", "我需要一些纸。", "paper 泛指纸张，不可数。"),
        ex("I have three papers to read.", "我有三份论文要读。", "paper 表示份/篇时可数。"),
        ex("I go there three times a week.", "我每周去那里三次。", "time 表示次数时可数。"),
      ],
      exercises: [
        q(
          "en-5-5-q1",
          "选择正确说法：请给我两杯咖啡。",
          "Two ___, please.",
          ["coffees", "coffee", "a coffee"],
          0,
          "这里指两杯咖啡，coffee 作可数名词用复数 coffees；two coffee 缺少复数形式；a coffee 只表示一杯，和 two 冲突。",
          "Two coffees, please.",
          "请给我两杯咖啡。",
        ),
        q(
          "en-5-5-q2",
          "选择正确说法：我需要一些纸。",
          "I need some ___.",
          ["paper", "papers", "a paper"],
          0,
          "泛指纸张这种材料时，paper 不可数，用 some paper；papers 指多份文件或论文；a paper 指一份论文或一张纸，不符合泛指材料的意思。",
          "I need some paper.",
          "我需要一些纸。",
        ),
        q(
          "en-5-5-q3",
          "选择正确说法：我每周去那里三次。",
          "I go there three ___ a week.",
          ["times", "time", "timing"],
          0,
          "表示“次数”时 time 是可数名词，三次用 three times；three time 缺少复数；timing 是“时机/时间安排”，不能表示次数。",
          "I go there three times a week.",
          "我每周去那里三次。",
        ),
      ],
    },
    {
      id: "en-5-6",
      title: "反身代词口语用法：myself / yourself / ourselves",
      explanation:
        "反身代词在主语和宾语是同一个人时使用：I hurt myself（我伤到了自己）；也常用于强调“亲自”：I made it myself。口语高频固定搭配有 enjoy yourself（玩得开心）、help yourself（随便吃/用）、make yourself at home（别客气，像在自己家一样）、by myself（独自）。注意反身代词不能随便替换普通宾格：I feel happy 不说 I feel myself happy。",
      formula:
        "主语 = 宾语：hurt myself / enjoyed ourselves｜强调：I did it myself｜固定搭配：enjoy yourself / help yourself / by myself",
      speakingTip:
        "先看动作是不是回到主语自己身上，再决定用反身代词；邀请客人时直接说 Help yourself / Make yourself at home。",
      mistakes: [
        m(
          "I feel myself tired.",
          "I feel tired.",
          "feel 表示“感觉”时直接接形容词，不需要反身代词。",
        ),
        m(
          "Please help you to some fruit.",
          "Please help yourself to some fruit.",
          "招待客人“随便吃”用固定搭配 help yourself。",
        ),
      ],
      examples: [
        ex("I hurt myself while cooking.", "我做饭时伤到了自己。", "主语和宾语都是 I。"),
        ex("Please help yourself to some fruit.", "请随便吃点水果。", "help yourself 固定搭配。"),
        ex("She made the cake herself.", "她亲自做了这个蛋糕。", "herself 用于强调。"),
        ex("I went there by myself.", "我独自去了那里。", "by myself 独自。"),
        ex("Make yourself at home.", "别客气，就像在自己家一样。", "make yourself at home。"),
      ],
      exercises: [
        q(
          "en-5-6-q1",
          "选择正确说法：我做饭时伤到了自己。",
          "I hurt ___ while cooking.",
          ["myself", "me", "my"],
          0,
          "主语和宾语都是 I，动作回到自己身上，用反身代词 myself。me 是普通宾格，不能表示“自己”；my 是物主代词，后面必须接名词。",
          "I hurt myself while cooking.",
          "我做饭时伤到了自己。",
        ),
        q(
          "en-5-6-q2",
          "选择正确说法：别客气，就像在自己家一样。",
          "Make ___ at home.",
          ["yourself", "you", "your"],
          0,
          "make yourself at home 是固定口语表达，意思是“别客气，像在自己家一样”；主语省略为祈使句 you，反身代词用 yourself。you 和 your 都不符合该固定结构。",
          "Make yourself at home.",
          "别客气，就像在自己家一样。",
        ),
        q(
          "en-5-6-q3",
          "选择正确说法：她亲自做了这个蛋糕。",
          "She made the cake ___.",
          ["herself", "her", "she"],
          0,
          "这里用反身代词 herself 强调“她亲自/她自己”，不是普通宾语；her 是宾格或形容词性物主代词，she 是主格，都不能这样放在句尾表示强调。",
          "She made the cake herself.",
          "她亲自做了这个蛋糕。",
        ),
      ],
    },
    {
      id: "en-5-7",
      title: "one / ones 与 it：指代同类还是同一物",
      explanation:
        "one / ones 用来指代前面提到的同类事物中的“一个/一些”，通常不等于原来那个：I lost my pen. I need to buy a new one（买一支新的，不一定是原来那支）。it 指代前面提到的同一个具体事物：I found your pen. It was under the desk（就是那支笔）。one 代替单数可数名词，ones 代替复数可数名词；不可数名词一般不用 one，而用 some 或重复名词。",
      formula:
        "a/an + 形容词 + one（同类不同物）｜the + 形容词 + one / ones（特定同类）｜it = 前文提到的同一物",
      speakingTip:
        "想表达“再买一个同样的”用 one/ones；想继续说“就是刚才那个东西”用 it。",
      mistakes: [
        m(
          "I lost my phone, so I need to buy a new it.",
          "I lost my phone, so I need to buy a new one.",
          "表示同类中的另一个用 one，不能用 it。",
        ),
        m(
          "These shoes are too small. I need bigger one.",
          "These shoes are too small. I need bigger ones.",
          "shoes 是复数，用 ones 代替。",
        ),
      ],
      examples: [
        ex("I lost my pen. I need to buy a new one.", "我丢了钢笔，需要买一支新的。", "one 代替同类中的另一支。"),
        ex("I found your pen. It was under the desk.", "我找到你的钢笔了，它在桌子下面。", "it 指同一支钢笔。"),
        ex("These shoes are too small. I need bigger ones.", "这双鞋太小了，我需要大一点的。", "ones 代替复数名词 shoes。"),
        ex("The red one is cheaper than the blue one.", "红色的那个比蓝色的便宜。", "the + 形容词 + one。"),
      ],
      exercises: [
        q(
          "en-5-7-q1",
          "选择正确说法：我丢了钢笔，需要买一支新的。",
          "I lost my pen. I need to buy a new ___.",
          ["one", "it", "ones"],
          0,
          "这里指同类中的另一支钢笔，不是原来丢失的那支，用 one 代替 a pen；it 指同一个事物，不能和 a new 搭配表示另买一支；ones 用于复数，而 pen 是单数。",
          "I lost my pen. I need to buy a new one.",
          "我丢了钢笔，需要买一支新的。",
        ),
        q(
          "en-5-7-q2",
          "选择正确说法：我找到你的钢笔了，它在桌子下面。",
          "I found your pen. ___ was under the desk.",
          ["It", "One", "Ones"],
          0,
          "第二句指的就是刚才找到的那支钢笔，是同一个具体事物，用 It；One 表示同类中的另一个；Ones 是复数，都不能指同一支 pen。",
          "I found your pen. It was under the desk.",
          "我找到你的钢笔了，它在桌子下面。",
        ),
        q(
          "en-5-7-q3",
          "选择正确说法：这双鞋太小了，我需要大一点的。",
          "These shoes are too small. I need bigger ___.",
          ["ones", "one", "it"],
          0,
          "shoes 是复数，用 ones 代替复数名词 shoes；one 只代替单数可数名词；it 指同一个事物，而这里想换大一点的同类鞋。",
          "These shoes are too small. I need bigger ones.",
          "这双鞋太小了，我需要大一点的。",
        ),
      ],
    },
  ],
};
