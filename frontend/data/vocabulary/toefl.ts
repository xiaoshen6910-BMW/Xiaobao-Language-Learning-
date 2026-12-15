import type { VocabCategoryId, VocabSeed } from "../vocabularyLibrary";

/**
 * TOEFL academic tier: words that show up in lectures, readings, and
 * academic discussion, grouped by the learner's survival themes.
 */
export const TOEFL_ROWS: Record<VocabCategoryId, VocabSeed[]> = {
  greetings: [
    ["interpersonal", "/ˌɪntərˈpɜːrsənəl/", "人际的", "Interpersonal skills matter in teamwork.", "人际交往能力在团队合作中很重要。", "toefl", "adj.", "词根 inter-（之间）+ personal；搭配 interpersonal skills"],
    ["courtesy", "/ˈkɜːrtəsi/", "礼貌；礼节", "He thanked them out of courtesy.", "出于礼貌，他向他们道谢。", "toefl", "n.", "词根 court（宫廷）；同义 politeness"],
    ["articulate", "/ɑːrˈtɪkjələt/", "表达清晰的", "She is an articulate speaker.", "她表达清晰。", "toefl", "adj.", "词根 articul（关节；清晰发音）；同义 eloquent"],
    ["demeanor", "/dɪˈmiːnər/", "举止；神态", "His calm demeanor reassured everyone.", "他冷静的举止让大家安心。", "toefl", "n.", "词根 demean（举止）；同义 manner"],
  ],
  numbers: [
    ["statistics", "/stəˈtɪstɪks/", "统计数据；统计学", "The statistics show a clear trend.", "统计数据呈现出明显趋势。", "toefl", "n.", "词根 stat（状态）+ istics；搭配 collect statistics"],
    ["ratio", "/ˈreɪʃioʊ/", "比率", "The ratio of students to teachers is low.", "师生比例很低。", "toefl", "n.", "搭配 the ratio of A to B；同义 proportion"],
    ["estimate", "/ˈestɪmeɪt/", "估计", "We need a rough estimate of the cost.", "我们需要大致估算成本。", "toefl", "v./n.", "词根 estim（价值）；搭配 a rough estimate"],
    ["diminish", "/dɪˈmɪnɪʃ/", "减少；削弱", "Demand tends to diminish after the holidays.", "假期后需求往往会减少。", "toefl", "v.", "词根 min（小）；同义 decrease"],
  ],
  verbs: [
    ["analyze", "/ˈænəlaɪz/", "分析", "Researchers analyzed the survey data.", "研究人员分析了调查数据。", "toefl", "v.", "词根 ana-（分开）+ lys（松开）；搭配 analyze data"],
    ["evaluate", "/ɪˈvæljueɪt/", "评估", "We need to evaluate the results carefully.", "我们需要仔细评估结果。", "toefl", "v.", "词根 valu（价值）；同义 assess"],
    ["hypothesize", "/haɪˈpɑːθəsaɪz/", "假设", "Scientists hypothesize that the climate is changing.", "科学家假设气候正在变化。", "toefl", "v.", "词根 hypo-（在下）+ thesis（放置）；同义 theorize"],
    ["synthesize", "/ˈsɪnθəsaɪz/", "综合；合成", "The report synthesizes findings from several studies.", "该报告综合了多项研究的发现。", "toefl", "v.", "词根 syn-（一起）+ thesis（放置）；搭配 synthesize information"],
  ],
  adjectives: [
    ["substantial", "/səbˈstænʃəl/", "大量的；实质的", "The project requires substantial funding.", "该项目需要大量资金。", "toefl", "adj.", "词根 substance（实质）；同义 considerable"],
    ["preliminary", "/prɪˈlɪməneri/", "初步的", "The preliminary results look promising.", "初步结果看起来不错。", "toefl", "adj.", "词根 pre-（前）+ limin（门槛）；搭配 preliminary results"],
    ["contemporary", "/kənˈtempəreri/", "当代的", "The museum focuses on contemporary art.", "博物馆聚焦当代艺术。", "toefl", "adj.", "词根 tempor（时间）；反义 traditional"],
    ["fundamental", "/ˌfʌndəˈmentəl/", "根本的；基础的", "Trust is fundamental to a healthy relationship.", "信任是健康关系的基础。", "toefl", "adj.", "词根 fund（基础）；同义 basic"],
  ],
  dining: [
    ["agriculture", "/ˈæɡrɪkʌltʃər/", "农业", "Agriculture accounts for much of the local economy.", "农业占当地经济很大一部分。", "toefl", "n.", "词根 agri（田地）+ culture（耕作）"],
    ["nutrition", "/nuːˈtrɪʃən/", "营养", "Good nutrition supports brain development.", "良好营养支持大脑发育。", "toefl", "n.", "词根 nutri（滋养）；搭配 good nutrition"],
    ["consumption", "/kənˈsʌmpʃən/", "消费；摄入", "Meat consumption has declined in some countries.", "一些国家的肉类消费下降了。", "toefl", "n.", "词根 sum（拿取）；搭配 energy consumption"],
    ["sustainable", "/səˈsteɪnəbəl/", "可持续的", "Sustainable farming protects soil quality.", "可持续农业保护土壤质量。", "toefl", "adj.", "词根 sus- + tain（保持）；搭配 sustainable development"],
  ],
  transport: [
    ["urbanization", "/ˌɜːrbənəˈzeɪʃən/", "城市化", "Rapid urbanization has increased housing demand.", "快速城市化增加了住房需求。", "toefl", "n.", "词根 urban（城市）；搭配 rapid urbanization"],
    ["mobility", "/moʊˈbɪləti/", "流动性；出行能力", "The new bus system improves mobility for residents.", "新公交系统改善了居民出行。", "toefl", "n.", "词根 mobile（可移动）；搭配 social mobility"],
    ["emission", "/ɪˈmɪʃən/", "排放", "Electric buses reduce carbon emissions.", "电动公交减少碳排放。", "toefl", "n.", "词根 e- + miss（送）；搭配 carbon emissions"],
    ["logistics", "/ləˈdʒɪstɪks/", "物流", "Efficient logistics lower delivery costs.", "高效物流降低配送成本。", "toefl", "n.", "词根 log（计算/安排）；搭配 supply chain logistics"],
  ],
  shopping: [
    ["consumerism", "/kənˈsuːmərɪzəm/", "消费主义", "The documentary criticizes modern consumerism.", "这部纪录片批评现代消费主义。", "toefl", "n.", "词根 consume（消费）+ ism；搭配 modern consumerism"],
    ["commodity", "/kəˈmɑːdəti/", "商品；大宗商品", "Clean water is a precious commodity.", "清洁水是珍贵资源。", "toefl", "n.", "词根 commod（方便/商品）；搭配 a valuable commodity"],
    ["commercial", "/kəˈmɜːrʃəl/", "商业的", "The area is zoned for commercial use.", "该区域被规划为商业用途。", "toefl", "adj.", "词根 commerce（商业）；搭配 commercial use"],
    ["inflation", "/ɪnˈfleɪʃən/", "通货膨胀", "Inflation has raised the cost of living.", "通胀推高了生活成本。", "toefl", "n.", "词根 in- + flat（吹）；搭配 rising inflation"],
  ],
  hotel: [
    ["tourism", "/ˈtʊrɪzəm/", "旅游业", "Tourism is a major source of income.", "旅游业是主要收入来源。", "toefl", "n.", "词根 tour（旅行）；搭配 the tourism industry"],
    ["occupancy", "/ˈɑːkjəpənsi/", "入住率；占用率", "Hotel occupancy rises during the festival.", "节日期间酒店入住率上升。", "toefl", "n.", "词根 occupy（占用）；搭配 hotel occupancy"],
    ["lodging", "/ˈlɑːdʒɪŋ/", "住宿", "The price includes lodging and meals.", "价格包含住宿和餐食。", "toefl", "n.", "词根 lodge（寄宿）；同义 accommodation"],
    ["overnight", "/ˌoʊvərˈnaɪt/", "过夜的；一夜之间", "We stayed overnight in a small hotel.", "我们在一家小酒店过夜。", "toefl", "adj./adv.", "词根 over + night；搭配 stay overnight"],
  ],
  emergency: [
    ["epidemic", "/ˌepɪˈdemɪk/", "流行病", "The city prepared for a flu epidemic.", "城市为流感流行做准备。", "toefl", "n.", "词根 epi-（在…上）+ dem（人群）；搭配 a flu epidemic"],
    ["precaution", "/prɪˈkɔːʃən/", "预防措施", "Take precautions against food poisoning.", "采取预防食物中毒的措施。", "toefl", "n.", "词根 pre-（前）+ caution（小心）；搭配 take precautions"],
    ["diagnosis", "/ˌdaɪəɡˈnoʊsɪs/", "诊断", "The doctor confirmed the diagnosis.", "医生确认了诊断。", "toefl", "n.", "词根 dia-（穿过）+ gnosis（知道）；搭配 confirm a diagnosis"],
    ["vulnerable", "/ˈvʌlnərəbəl/", "脆弱的；易受影响的", "Older adults are more vulnerable to heat.", "老年人更容易受高温影响。", "toefl", "adj.", "词根 vulner（伤）；搭配 be vulnerable to"],
  ],
  social: [
    ["demographic", "/ˌdeməˈɡræfɪk/", "人口的；人群", "The survey covers a wide demographic.", "调查覆盖广泛人群。", "toefl", "adj./n.", "词根 demo（人）+ graphic（记录）；搭配 demographic change"],
    ["diversity", "/daɪˈvɜːrsəti/", "多样性", "The city is known for its cultural diversity.", "这座城市以文化多样性闻名。", "toefl", "n.", "词根 diverse（多样）；搭配 cultural diversity"],
    ["cohesion", "/koʊˈhiːʒən/", "凝聚力", "Shared traditions strengthen social cohesion.", "共同传统增强社会凝聚力。", "toefl", "n.", "词根 co- + hes（粘）；搭配 social cohesion"],
    ["phenomenon", "/fəˈnɑːmɪnən/", "现象", "Online learning is a global phenomenon.", "在线学习是全球现象。", "toefl", "n.", "词根 phain（显现）；搭配 a global phenomenon"],
  ],
};
