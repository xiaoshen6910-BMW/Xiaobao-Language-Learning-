import { ex, m, q } from "../helpers";
import type { GrammarChapter } from "../types";

export const enModule6: GrammarChapter = {
  id: "en-6",
  native: "Prepositions",
  title: "第 6 模块 · 介词与方位 / 时间表达",
  summary:
    "用“点、面、范围”“方向、来源、陪伴”以及时间段/方位/固定搭配理解介词，不要逐字翻译。",
  points: [
    {
      id: "en-6-1",
      title: "时间介词 at / on / in：点、天、段",
      explanation:
        "at 用在具体时刻和固定短语（at 7、at noon、at night）；on 用在具体某天和日期（on Monday、on May 1）；in 用在月份、年份、季节和较长的时间段（in August、in 2026、in the morning）。范围从点到段逐渐变大。",
      formula: "at + 时刻/noon/night｜on + 星期/日期｜in + 月/年/季节/上午下午",
      speakingTip:
        "记三个锚点：at 7、on Monday、in August；遇到新表达先判断它是“点、某天、还是一段时间”。",
      mistakes: [
        m("I'll see you in Monday.", "I'll see you on Monday.", "具体某天用 on。" ),
        m("We met at 2026.", "We met in 2026.", "年份是大时间段，用 in。" ),
      ],
      examples: [
        ex("I'll meet you at seven.", "我七点见你。", "具体时刻用 at。"),
        ex("The meeting is on Monday.", "会议在周一。", "具体某天用 on。"),
        ex("We travel in August.", "我们八月旅行。", "月份用 in。"),
        ex("I wake up early in the morning.", "我早上起得早。", "上午用 in the morning。"),
      ],
      exercises: [
        q(
          "en-6-1-q1",
          "选择正确介词：会议在周一。",
          "The meeting is ___ Monday.",
          ["on", "in", "at"],
          0,
          "具体某一天用 on Monday。in 用于月份、年份或较长时段；at 用于具体时刻或点状时间。星期几是最典型的 on 场景。",
          "The meeting is on Monday.",
          "会议在周一。",
        ),
        q(
          "en-6-1-q2",
          "选择正确介词：我七点见你。",
          "I'll meet you ___ seven.",
          ["at", "on", "in"],
          0,
          "具体钟点用 at seven。on 接具体某天，in 接月份、年份或上午下午。口语里 at 7 常读作 at seven。",
          "I'll meet you at seven.",
          "我七点见你。",
        ),
        q(
          "en-6-1-q3",
          "选择正确介词：我们八月旅行。",
          "We travel ___ August.",
          ["in", "on", "at"],
          0,
          "月份用 in August。on 用于具体日期，at 用于时刻。如果是“8 月 1 日”，则说 on August 1。",
          "We travel in August.",
          "我们八月旅行。",
        ),
      ],
    },
    {
      id: "en-6-2",
      title: "地点介词 at / on / in：点、面、空间",
      explanation:
        "in 表示在某个空间或大范围内（in the room、in Shanghai）；on 表示在某个表面上（on the table、on the wall）；at 表示把一个地点当成点（at the entrance、at the bus stop、at work）。同一个地点换介词，强调的画面会不同。",
      formula: "at + 点/场所｜on + 表面｜in + 空间/城市/国家",
      speakingTip:
        "约会碰面常用 at + 入口/车站/店名，强调“到这个点”；说在房间里、在城市里用 in。",
      mistakes: [
        m("I live at Shanghai.", "I live in Shanghai.", "城市是大范围，用 in。" ),
        m("The keys are in the table.", "The keys are on the table.", "桌面是表面，用 on。" ),
      ],
      examples: [
        ex("I live in Shanghai.", "我住在上海。"),
        ex("The keys are on the table.", "钥匙在桌上。"),
        ex("Let's meet at the entrance.", "我们在入口见。", "把入口当成碰头点。"),
        ex("She is in the room.", "她在房间里。", "封闭空间用 in。"),
      ],
      exercises: [
        q(
          "en-6-2-q1",
          "选择正确介词：我住在上海。",
          "I live ___ Shanghai.",
          ["in", "at", "on"],
          0,
          "城市是大范围空间，用 in Shanghai。at 通常接具体点，on 接表面。说住在某个具体地址时可以用 at，例如 at 25 Nanjing Road。",
          "I live in Shanghai.",
          "我住在上海。",
        ),
        q(
          "en-6-2-q2",
          "选择正确介词：钥匙在桌上。",
          "The keys are ___ the table.",
          ["on", "in", "at"],
          0,
          "桌面是表面，用 on the table。in the table 会被理解成在桌子内部；at the table 表示在桌边，不一定是放在桌面上。",
          "The keys are on the table.",
          "钥匙在桌上。",
        ),
        q(
          "en-6-2-q3",
          "选择正确介词：我们在入口见。",
          "Let's meet ___ the entrance.",
          ["at", "in", "on"],
          0,
          "把入口当作碰头的一个点，用 at the entrance。in the entrance 强调在入口内部空间；on the entrance 不自然。",
          "Let's meet at the entrance.",
          "我们在入口见。",
        ),
      ],
    },
    {
      id: "en-6-3",
      title: "方向与关系：to / for / with / from / between / next to",
      explanation:
        "to 指向目的地或接收动作的方向；for 表示为了谁、给谁或用途；with 表示一起、带着或使用工具；from 表示来源或起点；between 表示两者之间；next to 表示紧挨着。把这些词和动词一起记，比单独背中文意思更可靠。",
      formula: "go to + 地点｜for + 受益/目的｜with + 人/工具｜from + 来源｜between A and B｜next to + 地点",
      speakingTip:
        "说“给某人”先用 for，说“去某地”先用 to；说“来自”一定用 from。",
      mistakes: [
        m("This gift is to you.", "This gift is for you.", "表示“给你/为了你”用 for。" ),
        m("I came with China.", "I came from China.", "来源用 from。" ),
      ],
      examples: [
        ex("I'm going to the station.", "我要去车站。", "to 指目的地。"),
        ex("This coffee is for you.", "这杯咖啡给你的。", "for 表示受益者。"),
        ex("I came from China.", "我来自中国。", "from 表示来源。"),
        ex("I'm here with my friend.", "我和朋友一起来的。"),
        ex("The bank is between the cafe and the store.", "银行在咖啡店和商店之间。"),
        ex("Sit next to me.", "坐我旁边。"),
      ],
      exercises: [
        q(
          "en-6-3-q1",
          "选择正确介词：这杯咖啡给你的。",
          "This coffee is ___ you.",
          ["for", "to", "with"],
          0,
          "表示“给某人、为了某人”用 for you。to you 更像“朝向你”或“对你说”；with you 表示和你一起。点单时常用 This is for you。",
          "This coffee is for you.",
          "这杯咖啡给你的。",
        ),
        q(
          "en-6-3-q2",
          "选择正确介词：我来自中国。",
          "I came ___ China.",
          ["from", "with", "to"],
          0,
          "来源用 from：I came from China。with 表示一起或带着；to 表示方向。说“我是中国人”则用 I'm from China。",
          "I came from China.",
          "我来自中国。",
        ),
        q(
          "en-6-3-q3",
          "选择正确介词：银行在咖啡店和商店之间。",
          "The bank is ___ the cafe and the store.",
          ["between", "next to", "from"],
          0,
          "两者之间用 between A and B，所以选 between。next to 表示紧挨着某一处，不能同时接两个地点；from 表示来源。",
          "The bank is between the cafe and the store.",
          "银行在咖啡店和商店之间。",
        ),
      ],
    },
    {
      id: "en-6-4",
      title: "时间段与截止：for / since / by / until",
      explanation:
        "for 后接一段时间（for two hours、for a week），表示持续多久；since 后接时间起点（since 2020、since Monday），常和现在完成时连用；by 表示“不迟于某个截止时间”，强调动作在那之前完成（by Friday、by 9 o'clock）；until 表示某个动作或状态持续到某时为止（until midnight），常和延续性动作连用。注意 by 与 until：by Friday 是“周五前完成”，until Friday 是“一直持续到周五”。",
      formula:
        "for + 时间段｜since + 时间起点｜by + 截止时间（完成）｜until + 终点（持续到）",
      speakingTip:
        "先问自己是在说“持续多久”“从何时开始”“最晚何时完成”还是“持续到几点”，再分别选 for / since / by / until。",
      mistakes: [
        m(
          "I have lived here for 2020.",
          "I have lived here since 2020.",
          "since 后接时间起点，for 后接时间段。",
        ),
        m(
          "Please finish it until Friday.",
          "Please finish it by Friday.",
          "表示“不迟于截止时间完成”用 by。",
        ),
      ],
      examples: [
        ex("I studied English for three years.", "我学了三年英语。", "for + 时间段。"),
        ex("She has lived here since 2020.", "她从 2020 年起就住在这里。", "since + 时间起点。"),
        ex("Please send the report by Friday.", "请在周五前把报告发出去。", "by + 截止时间。"),
        ex("The store stays open until ten.", "这家店营业到十点。", "until + 持续终点。"),
      ],
      exercises: [
        q(
          "en-6-4-q1",
          "选择正确介词：我从 2020 年起就住在这里。",
          "I have lived here ___ 2020.",
          ["since", "for", "by"],
          0,
          "since 后接时间起点 2020，常与现在完成时连用：I have lived here since 2020。for 后接时间段，如 for three years；by 表示截止时间，不表示“从……起”。",
          "I have lived here since 2020.",
          "我从 2020 年起就住在这里。",
        ),
        q(
          "en-6-4-q2",
          "选择正确介词：请在周五前把报告发出去。",
          "Please send the report ___ Friday.",
          ["by", "until", "since"],
          0,
          "by Friday 表示“不迟于周五”，强调动作在截止前完成；until Friday 表示“一直持续到周五”，不强调完成；since 表示“自从”，语义不通。",
          "Please send the report by Friday.",
          "请在周五前把报告发出去。",
        ),
        q(
          "en-6-4-q3",
          "选择正确介词：这家店营业到十点。",
          "The store stays open ___ ten.",
          ["until", "by", "for"],
          0,
          "stays open 是持续状态，until ten 表示一直持续到十点；by ten 强调“十点前完成”，和 open 的状态不搭配；for ten 后面缺少时间段单位，也不能表示持续到某一点。",
          "The store stays open until ten.",
          "这家店营业到十点。",
        ),
      ],
    },
    {
      id: "en-6-5",
      title: "空间方位：above / below / over / under / inside / outside",
      explanation:
        "above / below 表示位置高低，不一定正对，也不接触（above the clouds、below sea level）；over / under 强调正上方或正下方，常带有覆盖或跨越关系（over the river、under the table）；inside / outside 强调在某个空间或范围的内部/外部（inside the building、outside the door）。",
      formula:
        "above / below + 高低位置｜over / under + 正上/正下（常覆盖/跨越）｜inside / outside + 空间边界",
      speakingTip:
        "描述位置时先想“高低、正上下、还是内外”：气球在云层上方用 above，桥在河面上方用 over，猫在桌下用 under。",
      mistakes: [
        m(
          "There is a bridge above the river.",
          "There is a bridge over the river.",
          "桥横跨河面、强调正上方跨越关系，用 over 更自然。",
        ),
        m(
          "Please wait me outside the room.",
          "Please wait for me outside the room.",
          "wait 是不及物动词，等某人要用 wait for；outside the room 表示在房间外。",
        ),
      ],
      examples: [
        ex("The moon is above the horizon.", "月亮在地平线上方。", "above 表示高度高于。"),
        ex("There is a bridge over the river.", "河上有一座桥。", "over 强调跨越/正上方。"),
        ex("The cat is sleeping under the table.", "猫正在桌子下面睡觉。", "under 表示正下方。"),
        ex("The children are playing inside the house.", "孩子们正在屋里玩。", "inside 表示空间内部。"),
        ex("Wait for me outside the door.", "在门外等我。", "outside 表示空间外部。"),
      ],
      exercises: [
        q(
          "en-6-5-q1",
          "选择正确介词：河上有一座桥。",
          "There is a bridge ___ the river.",
          ["over", "below", "inside"],
          0,
          "桥横跨河面，强调正上方跨越关系，用 over the river。below 表示位置低于；inside 表示在内部，都不符合桥与河的方位画面。",
          "There is a bridge over the river.",
          "河上有一座桥。",
        ),
        q(
          "en-6-5-q2",
          "选择正确介词：猫正在桌子下面睡觉。",
          "The cat is sleeping ___ the table.",
          ["under", "above", "outside"],
          0,
          "猫在桌子正下方、被桌面覆盖，用 under the table。above 是上方；outside 是外部，均不符合语境。",
          "The cat is sleeping under the table.",
          "猫正在桌子下面睡觉。",
        ),
        q(
          "en-6-5-q3",
          "选择正确介词：在门外等我。",
          "Wait for me ___ the door.",
          ["outside", "inside", "over"],
          0,
          "表示在门外的空间外部，用 outside the door。inside 是门内；over 是正上方，不能表示门外等候的位置。",
          "Wait for me outside the door.",
          "在门外等我。",
        ),
      ],
    },
    {
      id: "en-6-6",
      title: "高频介词固定搭配：和名词、形容词、动词一起记",
      explanation:
        "很多介词用法来自固定搭配，不能只按中文逐字翻译。时间/地点类：on time（准时）、in time（及时）、at night（在夜里）、on foot（步行）、by bus（乘公交）、at the end of（在……末尾）、in the end（最终）；形容词/动词类：be interested in、be good at、be afraid of、depend on、look for（寻找）、look after（照顾）、arrive at/in（到达）。把整个搭配当成一个声音块来记，听和说都会更快。",
      formula:
        "on time / in time｜at night / on foot / by bus｜be interested in / be good at / be afraid of｜depend on / look for / look after｜arrive at + 小地点 / arrive in + 大地点",
      speakingTip:
        "听读时把“介词 + 名词/动词”整块记住：interested in、good at、depend on；说“乘公交”用 by bus，说“步行”用 on foot。",
      mistakes: [
        m(
          "I go to school by foot.",
          "I go to school on foot.",
          "表示“步行”的固定搭配是 on foot，不用 by。",
        ),
        m(
          "She is interested on music.",
          "She is interested in music.",
          "interested 后固定搭配介词 in。",
        ),
      ],
      examples: [
        ex("I go to school on foot.", "我步行去上学。", "on foot 固定搭配。"),
        ex("She is interested in music.", "她对音乐感兴趣。", "be interested in。"),
        ex("We arrived at the station on time.", "我们准时到达了车站。", "arrive at + 小地点；on time 准时。"),
        ex("Please look after my bag.", "请照看我的包。", "look after 照顾。"),
        ex("It depends on the weather.", "这取决于天气。", "depend on 取决于。"),
      ],
      exercises: [
        q(
          "en-6-6-q1",
          "选择正确搭配：我步行去上学。",
          "I go to school ___ foot.",
          ["on", "by", "in"],
          0,
          "“步行”的固定搭配是 on foot，不用 by 或 in。by 常接交通工具有关表达，如 by bus、by car；in 也不与 foot 搭配。",
          "I go to school on foot.",
          "我步行去上学。",
        ),
        q(
          "en-6-6-q2",
          "选择正确搭配：她对音乐感兴趣。",
          "She is interested ___ music.",
          ["in", "on", "at"],
          0,
          "be interested in 是固定搭配，表示“对……感兴趣”，所以选 in。interested on / at 都不符合英语搭配习惯。",
          "She is interested in music.",
          "她对音乐感兴趣。",
        ),
        q(
          "en-6-6-q3",
          "选择正确搭配：我们准时到达了车站。",
          "We arrived ___ the station on time.",
          ["at", "in", "on"],
          0,
          "arrive at 后接车站、机场等较小地点，arrive in 后接城市、国家等大范围；the station 是具体小地点，用 arrive at。on time 表示“准时”，也是固定搭配。",
          "We arrived at the station on time.",
          "我们准时到达了车站。",
        ),
      ],
    },
  ],
};
