import { ex, m, q } from "../helpers";
import type { GrammarChapter } from "../types";

export const enModule1: GrammarChapter = {
  id: "en-1",
  native: "Sentence Frames",
  title: "第 1 模块 · 句子骨架与基本句型",
  summary:
    "先抓核心动作骨架（谁做什么 / 谁怎么样 / 给谁什么 / 把谁弄得怎样），再往后接时间、地点和修饰细节。",
  points: [
    {
      id: "en-1-1",
      title: "主谓宾：先把“谁做什么”说完整",
      explanation:
        "英语最稳的起手式是“主语 + 动作 + 宾语”。听和说都先抓核心动作骨架：谁对谁做了什么，再把时间、地点、方式作为修饰细节往后接。中文里“我很喜欢”的“很”不能直接塞到动词前，英语要用 really 这类副词。",
      formula: "Subject + Verb + Object +（方式 + 地点 + 时间）",
      speakingTip:
        "卡壳时先只说出“谁 + 动词 + 什么”的骨架，哪怕时间、地点全丢掉，对方也能听懂核心意思；站稳骨架后再往后补细节。",
      mistakes: [
        m(
          "I very like coffee.",
          "I really like coffee.",
          "very 不能直接修饰动词，修饰动词要用 really / really much。",
        ),
        m(
          "I drink every morning coffee.",
          "I drink coffee every morning.",
          "宾语 coffee 要跟在动词后，时间状语放到句尾。",
        ),
      ],
      examples: [
        ex("I drink coffee every morning.", "我每天早上喝咖啡。"),
        ex("She bought a ticket yesterday.", "她昨天买了一张票。"),
        ex("We really like this place.", "我们真的很喜欢这个地方。", "really 放在实义动词前。"),
      ],
      exercises: [
        q(
          "en-1-1-q1",
          "选择正确的动词形式：她每天早上喝咖啡。",
          "She ___ coffee every morning.",
          ["drink", "drinks", "drinking"],
          1,
          "主语 She 是第三人称单数，一般现在时动词要加 -s，所以选 drinks。drink 用于 I/you/we/they；drinking 必须和 be 动词连用构成进行时。口语里 every morning 是频率标志，直接用一般现在时。",
          "She drinks coffee every morning.",
          "她每天早上喝咖啡。",
        ),
        q(
          "en-1-1-q2",
          "选择最自然的说法：我非常喜欢这家店。",
          "I ___ this store.",
          ["very like", "really like", "like very"],
          1,
          "修饰动词 like 要用 really，不能直接用 very，所以选 really like。very 通常修饰形容词或副词，例如 very nice；like very 也不符合英语语序。口语中 really 放在实义动词前最自然。",
          "I really like this store.",
          "我非常喜欢这家店。",
        ),
        q(
          "en-1-1-q3",
          "选择语序正确的一句：我们昨天在车站见了朋友。",
          "（比较三个句子的语序）",
          [
            "We met our friend at the station yesterday.",
            "We met yesterday our friend at the station.",
            "We at the station met our friend yesterday.",
          ],
          0,
          "英语默认顺序是“主语 + 动词 + 宾语 + 地点 + 时间”，所以第一句最自然。第二句把 yesterday 插在动词和宾语之间，第三句把地点放到动词前，都不符合常规语序。口语中时间也可以放句首强调，但初学阶段先用句尾顺序最稳。",
          "We met our friend at the station yesterday.",
          "我们昨天在车站见了朋友。",
        ),
      ],
    },
    {
      id: "en-1-2",
      title: "主系表：用 be 动词说明“是什么、怎么样”",
      explanation:
        "be 动词（am/is/are）像等号，后面接形容词、名词或地点，说明主语的状态。它不能和实义动词原形直接叠用：不能说 I am agree，因为 agree 自己就是动词。主语变了，be 也要跟着变。",
      formula: "Subject + am/is/are + 形容词 / 名词 / 地点",
      speakingTip:
        "描述自己状态时，先把“I am + 形容词”练成条件反射：I am tired / ready / hungry。",
      mistakes: [
        m("I am agree.", "I agree.", "agree 是实义动词，不需要 be 动词。"),
        m(
          "She is work at a bank.",
          "She works at a bank.",
          "work 是实义动词，不能说 is work；第三人称单数用 works。",
        ),
      ],
      examples: [
        ex("I am ready.", "我准备好了。"),
        ex("She is a nurse.", "她是一名护士。", "职业名词前通常加 a/an。"),
        ex("They are at home.", "他们在家里。", "at home 是固定搭配，不加 the。"),
      ],
      exercises: [
        q(
          "en-1-2-q1",
          "选择正确说法：我累了。",
          "I ___ tired.",
          ["am", "is", "are"],
          0,
          "主语 I 搭配 am，所以选 I am tired。is 用于 he/she/it，are 用于 you/we/they。中文“我累了”没有系动词，但英语必须补出 be 动词。",
          "I am tired.",
          "我累了。",
        ),
        q(
          "en-1-2-q2",
          "选择正确说法：她是一名老师。",
          "She is ___ teacher.",
          ["a", "an", "the"],
          0,
          "teacher 是可数名词单数，第一次提到时用不定冠词 a；an 用在元音音素前，teacher 以辅音 /t/ 开头；the 表示双方已知的特定老师。这里只是介绍职业，用 a 最自然。",
          "She is a teacher.",
          "她是一名老师。",
        ),
        q(
          "en-1-2-q3",
          "选择正确说法：他们在家里。",
          "They are ___.",
          ["at home", "in home", "at the home"],
          0,
          "at home 是固定搭配，表示“在家”，不加冠词。in home 不符合英语习惯；at the home 通常指某个特定的养老院或机构。口语里回家说 go home，在家说 be at home。",
          "They are at home.",
          "他们在家里。",
        ),
      ],
    },
    {
      id: "en-1-3",
      title: "时间与地点状语：不要抢动词和宾语的位置",
      explanation:
        "听和说时先抓住“主语 + 动词 + 宾语”的核心动作骨架，再补地点、时间等修饰细节。多个状语同时出现时，常见顺序是“方式 → 地点 → 时间”。时间也可以放句首起强调作用，但不要把时间硬塞进动词和宾语之间。",
      formula: "主语 + 动词 + 宾语 + 方式 + 地点 + 时间",
      speakingTip:
        "先把核心动作骨架说完整，再把地点和时间往后接；不确定顺序时放句尾最安全，想强调时间再提到句首，例如 Yesterday, I met him.",
      mistakes: [
        m(
          "I go every Monday to the gym.",
          "I go to the gym every Monday.",
          "地点 to the gym 先于时间 every Monday。",
        ),
        m(
          "She reads in the evening books.",
          "She reads books in the evening.",
          "宾语 books 要跟在动词 reads 后面。",
        ),
      ],
      examples: [
        ex("I studied at the library yesterday.", "我昨天在图书馆学习。"),
        ex("We met at the cafe last night.", "我们昨晚在咖啡店见面。"),
        ex("She goes to the gym every Monday.", "她每周一去健身房。"),
      ],
      exercises: [
        q(
          "en-1-3-q1",
          "选择语序最自然的一句：我每周一去健身房。",
          "（比较三个句子的语序）",
          [
            "I go to the gym every Monday.",
            "I go every Monday to the gym.",
            "Every Monday I to the gym go.",
          ],
          0,
          "地点 to the gym 紧跟动词，时间 every Monday 放句尾，所以第一句最自然。第二句把时间插在地点前，第三句把动词放到最后，都是中文语序直译。口语中也可以说 Every Monday, I go to the gym，但需要逗号停顿。",
          "I go to the gym every Monday.",
          "我每周一去健身房。",
        ),
        q(
          "en-1-3-q2",
          "选择正确说法：我们昨晚在咖啡店见面。",
          "We met ___ last night.",
          ["at the cafe", "at cafe", "in the cafe at"],
          0,
          "具体场所前用 at the cafe，the 不能省略；at cafe 缺少冠词，in the cafe at 结构重复且不完整。last night 放句尾表示时间。口语里 at the cafe 比 in the cafe 更强调“在店这个点见面”。",
          "We met at the cafe last night.",
          "我们昨晚在咖啡店见面。",
        ),
        q(
          "en-1-3-q3",
          "选择正确语序：她晚上读书。",
          "She reads ___.",
          ["books in the evening", "in the evening books", "books evening in the"],
          0,
          "宾语 books 必须紧跟动词 reads，时间 in the evening 放句尾，所以选 books in the evening。其余两项把宾语和时间顺序打乱，听起来像中文逐字翻译。",
          "She reads books in the evening.",
          "她晚上读书。",
        ),
      ],
    },
    {
      id: "en-1-4",
      title: "祈使句与感叹句：短句也能很有力",
      explanation:
        "祈使句直接以动词原形开头，用来请求、命令或提醒；否定用 Don't + 动词原形。加 please 可以让语气更礼貌。感叹句常见两种：What a + 形容词 + 名词！和 How + 形容词！注意 what 和 how 的位置不要混。",
      formula: "动词原形（+ please）｜Don't + 动词原形｜What a + adj. + n.!｜How + adj.!",
      speakingTip:
        "在店里、路上需要别人帮忙时，用“Please + 动词原形”比直接命令更安全；紧急情况下再省略 please。",
      mistakes: [
        m(
          "You close the door.",
          "Close the door.",
          "祈使句不需要加 you，直接以动词原形开头。",
        ),
        m(
          "How a nice place!",
          "What a nice place!",
          "what 修饰名词 place，用 What a + 形容词 + 名词。",
        ),
      ],
      examples: [
        ex("Please close the door.", "请把门关上。"),
        ex("Don't worry.", "别担心。"),
        ex("What a nice place!", "多好的地方啊！"),
        ex("How beautiful!", "真美啊！"),
      ],
      exercises: [
        q(
          "en-1-4-q1",
          "选择最礼貌自然的说法：请稍等。",
          "___ a moment, please.",
          ["Wait", "Waiting", "You wait"],
          0,
          "祈使句用动词原形开头，所以选 Wait；Waiting 不能单独构成祈使句；You wait 虽然语法上能出现，但语气更像命令，也不如 Wait 自然。加上 please 后语气更礼貌。",
          "Wait a moment, please.",
          "请稍等。",
        ),
        q(
          "en-1-4-q2",
          "选择正确说法：别担心。",
          "___ worry.",
          ["Don't", "Not", "No"],
          0,
          "祈使句的否定用 Don't + 动词原形，所以选 Don't worry。Not worry 缺少助动词，No worry 不是标准祈使句。口语里也可以说 Don't worry about it，意思更完整。",
          "Don't worry.",
          "别担心。",
        ),
        q(
          "en-1-4-q3",
          "选择正确感叹句：多美的城市啊！",
          "___ beautiful city!",
          ["What a", "How a", "What"],
          0,
          "city 是名词，感叹名词短语用 What a + 形容词 + 名词，所以选 What a beautiful city。How 后面直接接形容词或副词，例如 How beautiful；What 后面不能直接跟 a 以外的结构。",
          "What a beautiful city!",
          "多美的城市啊！",
        ),
      ],
    },
    {
      id: "en-1-5",
      title: "双宾语结构：给某人某物",
      explanation:
        "双宾语结构表示“给某人某物 / 告诉某人某事”，常见动词有 give、send、show、tell、buy、make 等。基本顺序是“动词 + 人 + 物”（give me a book）；也可以把物提前，用 to 表示方向转移（give a book to me），或用 for 表示受益（buy a gift for her）。注意 explain、say 等动词不能直接接双宾语：要说 explain the rule to me。",
      formula: "主语 + 动词 + 人 + 物（give me a book）｜主语 + 动词 + 物 + to/for + 人",
      speakingTip:
        "说“给谁什么”时先把“人 + 物”的顺序练顺；如果物更长或要强调物，再用 to/for 把人放到后面。",
      mistakes: [
        m(
          "She gave to me a book.",
          "She gave me a book.",
          "give 接双宾语时先说人再说物；用 to 时要把物提前：gave a book to me。",
        ),
        m(
          "He explained me the rule.",
          "He explained the rule to me.",
          "explain 不能直接接双宾语，要用 explain something to someone。",
        ),
      ],
      examples: [
        ex("She gave me a book.", "她给了我一本书。"),
        ex("Please send him the file.", "请把文件发给他。", "send + 人 + 物。"),
        ex("My mom made me breakfast.", "我妈妈给我做了早餐。", "make + 人 + 物。"),
        ex("He bought a gift for his sister.", "他给妹妹买了一份礼物。", "用 for 表示受益者。"),
      ],
      exercises: [
        q(
          "en-1-5-q1",
          "选择正确语序：她给了我一本书。",
          "She ___ a book.",
          ["gave me", "gave to me", "me gave"],
          0,
          "give 的双宾语顺序是“动词 + 人 + 物”：She gave me a book。gave to me 把介词提前了，若用 to 应说 gave a book to me；me gave 把宾语放到了动词前，不符合英语语序。",
          "She gave me a book.",
          "她给了我一本书。",
        ),
        q(
          "en-1-5-q2",
          "选择正确说法：请把文件发给他。",
          "Please send ___.",
          ["him the file", "the file him", "to him the file"],
          0,
          "send 可以接双宾语：send him the file；也可以用 send the file to him。the file him 缺少介词；to him the file 语序错误。",
          "Please send him the file.",
          "请把文件发给他。",
        ),
        q(
          "en-1-5-q3",
          "选择正确说法：他向我解释了规则。",
          "He explained ___.",
          ["the rule to me", "me the rule", "to me the rule"],
          0,
          "explain 不能像 give 那样直接接“人 + 物”，必须说 explain something to someone，所以选 the rule to me。explain me the rule 是中文语序直译；to me the rule 语序错误。",
          "He explained the rule to me.",
          "他向我解释了规则。",
        ),
      ],
    },
    {
      id: "en-1-6",
      title: "宾语补足语：把某人/某事弄得怎样",
      explanation:
        "宾语补足语放在宾语后面，用来说明宾语的状态、身份或动作结果。常见结构有 make/keep/find/leave + 宾语 + 形容词，call/name + 宾语 + 名词，以及 ask/tell/want + 宾语 + to do。宾语和补语要一起理解成“对象 + 结果”：The news made me happy。描述宾语的状态用形容词，不要用副词。",
      formula: "make/keep/find/leave + 宾语 + 形容词｜call/name + 宾语 + 名词｜ask/tell/want + 宾语 + to do",
      speakingTip:
        "先说出“对象”，再马上补“它被弄得怎样”；听到 make/keep/find 时，在脑内等后面的形容词或名词补全画面。",
      mistakes: [
        m(
          "The news made me happily.",
          "The news made me happy.",
          "宾语补足语描述宾语 me 的状态，要用形容词 happy。",
        ),
        m(
          "We call him as Tom.",
          "We call him Tom.",
          "call + 宾语 + 名词直接相接，不加 as。",
        ),
      ],
      examples: [
        ex("The news made me happy.", "这个消息让我很开心。"),
        ex("Please keep the door open.", "请让门开着。", "keep + 宾语 + 形容词。"),
        ex("We call him Tom.", "我们叫他汤姆。", "call + 宾语 + 名词。"),
        ex("She asked me to wait.", "她让我等一下。", "ask + 宾语 + to do。"),
      ],
      exercises: [
        q(
          "en-1-6-q1",
          "选择正确形式：这个消息让我很开心。",
          "The news made me ___.",
          ["happy", "happily", "happiness"],
          0,
          "make + 宾语 + 形容词，宾语 me 的状态用 happy；happily 是副词，不能作宾语补足语；happiness 是名词，语义会变成“让我成为幸福”。",
          "The news made me happy.",
          "这个消息让我很开心。",
        ),
        q(
          "en-1-6-q2",
          "选择正确说法：请让门开着。",
          "Please keep the door ___.",
          ["open", "opened", "opening"],
          0,
          "keep + 宾语 + 形容词表示“让某物保持某种状态”，所以用 open；opened 是过去分词，强调被打开的动作；opening 是现在分词，结构不自然。",
          "Please keep the door open.",
          "请让门开着。",
        ),
        q(
          "en-1-6-q3",
          "选择正确说法：我们叫他汤姆。",
          "We call ___.",
          ["him Tom", "him as Tom", "to him Tom"],
          0,
          "call 表示“称呼”时用 call + 宾语 + 名词，直接把称呼放在宾语后，不加 as 或 to：We call him Tom。him as Tom 是中文“叫他作为……”的直译；to him Tom 语序错误。",
          "We call him Tom.",
          "我们叫他汤姆。",
        ),
      ],
    },
  ],
};
