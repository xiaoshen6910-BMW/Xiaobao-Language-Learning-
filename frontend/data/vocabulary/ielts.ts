import type { VocabCategoryId, VocabSeed } from "../vocabularyLibrary";

/**
 * IELTS core tier: high-frequency paraphrase vocabulary, opinion language,
 * and topic words that appear across speaking and writing tasks.
 */
export const IELTS_ROWS: Record<VocabCategoryId, VocabSeed[]> = {
  greetings: [
    ["acknowledge", "/əkˈnɑːlɪdʒ/", "承认；回应", "She acknowledged my greeting with a smile.", "她微笑着回应了我的问候。", "ielts", "v.", "词根 ac-（加强）+ knowledge；搭配 acknowledge a message"],
    ["appreciate", "/əˈpriːʃieɪt/", "感激；欣赏", "I really appreciate your help.", "非常感谢你的帮助。", "ielts", "v.", "词根 pretiare（估价）；搭配 appreciate your support"],
    ["apologize", "/əˈpɑːlədʒaɪz/", "道歉", "I apologize for being late.", "抱歉我迟到了。", "ielts", "v.", "词根 apo-（离开）+ log（说）；搭配 apologize for"],
    ["compliment", "/ˈkɑːmplɪmənt/", "赞美；称赞", "He paid me a compliment on my Korean.", "他夸了我的韩语。", "ielts", "n./v.", "搭配 pay someone a compliment；同义 praise"],
    ["rapport", "/ræˈpɔːr/", "融洽关系", "It is important to build rapport with clients.", "和客户建立融洽关系很重要。", "ielts", "n.", "搭配 build rapport with；同义 connection"],
    ["courteous", "/ˈkɜːrtiəs/", "有礼貌的", "The staff were courteous and helpful.", "员工礼貌又乐于助人。", "ielts", "adj.", "词根 court（宫廷）；同义 polite；反义 rude"],
  ],
  numbers: [
    ["approximately", "/əˈprɑːksɪmətli/", "大约", "The journey takes approximately two hours.", "行程大约两小时。", "ielts", "adv.", "词根 proxim（接近）；同义 about / roughly"],
    ["significant", "/sɪɡˈnɪfɪkənt/", "显著的；重要的", "There was a significant increase in demand.", "需求显著增长。", "ielts", "adj.", "词根 sign（标记）；搭配 a significant increase"],
    ["percentage", "/pərˈsentɪdʒ/", "百分比", "The percentage of remote workers has risen.", "远程工作者的比例上升了。", "ielts", "n.", "词根 per cent（每一百）；搭配 a high percentage of"],
    ["average", "/ˈævərɪdʒ/", "平均的；平均数", "On average, I study for two hours a day.", "我平均每天学习两小时。", "ielts", "n./adj.", "搭配 on average；同义 typical"],
    ["fluctuate", "/ˈflʌktʃueɪt/", "波动", "Ticket prices fluctuate during the holidays.", "假期票价会波动。", "ielts", "v.", "词根 fluctus（波浪）；搭配 prices fluctuate"],
    ["proportion", "/prəˈpɔːrʃən/", "比例", "A large proportion of students commute by bus.", "很大比例的学生坐公交通勤。", "ielts", "n.", "词根 pro- + portion（部分）；搭配 a large proportion of"],
  ],
  verbs: [
    ["acquire", "/əˈkwaɪər/", "获得；习得", "Children acquire language through interaction.", "孩子通过互动习得语言。", "ielts", "v.", "词根 quir（寻求）；搭配 acquire a skill"],
    ["demonstrate", "/ˈdemənstreɪt/", "证明；演示", "The teacher demonstrated how to use the app.", "老师演示了如何使用这个应用。", "ielts", "v.", "词根 monstr（展示）；搭配 demonstrate how to"],
    ["establish", "/ɪˈstæblɪʃ/", "建立；确立", "It takes time to establish a new routine.", "建立新习惯需要时间。", "ielts", "v.", "词根 stabl（稳固）；搭配 establish a routine"],
    ["maintain", "/meɪnˈteɪn/", "维持；保养", "It is hard to maintain a work-life balance.", "保持工作生活平衡很难。", "ielts", "v.", "词根 main（手）+ ten（握）；搭配 maintain balance"],
    ["provide", "/prəˈvaɪd/", "提供", "The hotel provides free breakfast.", "酒店提供免费早餐。", "ielts", "v.", "词根 pro- + vid（看）；搭配 provide support"],
    ["require", "/rɪˈkwaɪər/", "需要；要求", "This task requires careful attention.", "这项任务需要细心。", "ielts", "v.", "词根 re- + quir（寻求）；搭配 require attention"],
  ],
  adjectives: [
    ["beneficial", "/ˌbenɪˈfɪʃəl/", "有益的", "Regular exercise is beneficial for health.", "规律运动有益健康。", "ielts", "adj.", "词根 bene（好）+ fic（做）；同义 helpful"],
    ["essential", "/ɪˈsenʃəl/", "必不可少的", "Clean water is essential for life.", "清洁水是生命必需品。", "ielts", "adj.", "词根 essence（本质）；同义 necessary"],
    ["adequate", "/ˈædɪkwət/", "足够的；适当的", "The room has adequate lighting.", "房间采光足够。", "ielts", "adj.", "词根 equ（相等）；同义 sufficient；反义 inadequate"],
    ["complex", "/kəmˈpleks/", "复杂的", "The problem is more complex than it looks.", "问题比看起来复杂。", "ielts", "adj.", "词根 com-（一起）+ plex（编织）；反义 simple"],
    ["reliable", "/rɪˈlaɪəbəl/", "可靠的", "This website is a reliable source of information.", "这个网站是可靠的信息来源。", "ielts", "adj.", "词根 rely + able；搭配 a reliable source"],
    ["efficient", "/ɪˈfɪʃənt/", "高效的", "Public transport is more efficient than driving.", "公共交通比开车更高效。", "ielts", "adj.", "词根 ef-（出）+ fic（做）；搭配 energy-efficient"],
  ],
  dining: [
    ["cuisine", "/kwɪˈziːn/", "菜系；烹饪风格", "I want to try the local cuisine.", "我想尝尝当地菜。", "ielts", "n.", "词根 culina（厨房）；搭配 local cuisine"],
    ["ingredient", "/ɪnˈɡriːdiənt/", "食材；成分", "The dish uses fresh seasonal ingredients.", "这道菜使用新鲜时令食材。", "ielts", "n.", "词根 gred（走）；搭配 fresh ingredients"],
    ["nutritious", "/nuːˈtrɪʃəs/", "有营养的", "Vegetables are nutritious and affordable.", "蔬菜有营养又便宜。", "ielts", "adj.", "词根 nutri（滋养）；同义 healthy"],
    ["beverage", "/ˈbevərɪdʒ/", "饮料（正式）", "Hot beverages are included in the price.", "热饮包含在价格内。", "ielts", "n.", "词根 bever（喝）；同义 drink"],
    ["appetizer", "/ˈæpɪtaɪzər/", "开胃菜", "We shared an appetizer before dinner.", "晚饭前我们分享了一道开胃菜。", "ielts", "n.", "搭配 order an appetizer；同义 starter"],
    ["vegetarian", "/ˌvedʒəˈteriən/", "素食者；素食的", "Do you have a vegetarian option?", "有素食选项吗？", "ielts", "n./adj.", "词根 veget（有生气）；搭配 a vegetarian menu"],
  ],
  transport: [
    ["commute", "/kəˈmjuːt/", "通勤", "I commute by subway every day.", "我每天坐地铁通勤。", "ielts", "v./n.", "词根 com- + mut（改变）；搭配 daily commute"],
    ["congestion", "/kənˈdʒestʃən/", "拥堵", "Traffic congestion is worse during rush hour.", "高峰期交通更拥堵。", "ielts", "n.", "词根 con- + gest（携带）；搭配 traffic congestion"],
    ["infrastructure", "/ˈɪnfrəstrʌktʃər/", "基础设施", "The city is investing in public infrastructure.", "这座城市正在投资公共基础设施。", "ielts", "n.", "词根 infra-（下方）+ structure；搭配 transport infrastructure"],
    ["route", "/ruːt/", "路线", "This is the fastest route to the airport.", "这是去机场最快的路线。", "ielts", "n.", "同义 path；搭配 the fastest route"],
    ["fare", "/fer/", "车费；票价", "The bus fare has increased.", "公交票价上涨了。", "ielts", "n.", "同义 ticket price；搭配 bus fare"],
    ["accessibility", "/əkˌsesəˈbɪləti/", "可达性；无障碍", "The station was redesigned to improve accessibility.", "车站重新设计以提升无障碍通行。", "ielts", "n.", "词根 access（接近）+ ibility；搭配 improve accessibility"],
  ],
  shopping: [
    ["purchase", "/ˈpɜːrtʃəs/", "购买", "You can purchase tickets online.", "你可以在线购票。", "ielts", "v./n.", "词根 pur-（向前）+ chase（追求）；同义 buy"],
    ["retail", "/ˈriːteɪl/", "零售", "The retail price is higher than the online price.", "零售价比网上价格高。", "ielts", "n./adj.", "词根 re- + tail（切）；搭配 retail price"],
    ["affordable", "/əˈfɔːrdəbəl/", "负担得起的", "The city needs more affordable housing.", "城市需要更多可负担住房。", "ielts", "adj.", "词根 afford + able；反义 expensive"],
    ["warranty", "/ˈwɔːrənti/", "保修", "The laptop is still under warranty.", "这台笔记本还在保修期内。", "ielts", "n.", "词根 warrant（保证）；搭配 under warranty"],
    ["budget", "/ˈbʌdʒɪt/", "预算", "I'm traveling on a tight budget.", "我旅行预算很紧。", "ielts", "n./v.", "搭配 on a budget；同义 funding"],
    ["refund policy", "/ˈriːfʌnd ˈpɑːləsi/", "退款政策", "Please check the refund policy before buying.", "购买前请查看退款政策。", "ielts", "n.", "搭配 check the refund policy；同义 return policy"],
  ],
  hotel: [
    ["accommodation", "/əˌkɑːməˈdeɪʃən/", "住宿", "The package includes accommodation and breakfast.", "套餐包含住宿和早餐。", "ielts", "n.", "词根 commod（方便）；同义 housing"],
    ["amenity", "/əˈmenəti/", "便利设施", "The hotel has excellent amenities.", "这家酒店设施很好。", "ielts", "n.", "词根 amoen（宜人）；搭配 hotel amenities"],
    ["availability", "/əˌveɪləˈbɪləti/", "可用性；空房情况", "Please check room availability for next weekend.", "请查下周末是否有房。", "ielts", "n.", "词根 avail（有用）+ ability；搭配 room availability"],
    ["hospitality", "/ˌhɑːspɪˈtæləti/", "好客；酒店服务业", "She works in the hospitality industry.", "她在酒店服务业工作。", "ielts", "n.", "词根 hospit（客人）；搭配 the hospitality industry"],
    ["upgrade", "/ˈʌpɡreɪd/", "升级", "We were upgraded to a larger room.", "我们被升级到了更大的房间。", "ielts", "n./v.", "词根 up + grade（等级）；搭配 room upgrade"],
    ["itinerary", "/aɪˈtɪnəreri/", "行程安排", "Please send me your travel itinerary.", "请把你的行程发给我。", "ielts", "n.", "搭配 a detailed itinerary；同义 travel plan"],
  ],
  emergency: [
    ["assistance", "/əˈsɪstəns/", "帮助；援助", "Please call for assistance.", "请打电话求助。", "ielts", "n.", "词根 sist（站立）；同义 help；搭配 call for assistance"],
    ["critical", "/ˈkrɪtɪkəl/", "危急的；关键的", "The patient is in critical condition.", "病人情况危急。", "ielts", "adj.", "词根 crit（判断）+ ical；同义 serious"],
    ["paramedic", "/ˌpærəˈmedɪk/", "急救人员", "A paramedic arrived within minutes.", "急救人员几分钟内赶到。", "ielts", "n.", "词根 para-（旁边）+ medic（医疗）"],
    ["evacuate", "/ɪˈvækjueɪt/", "疏散；撤离", "Everyone evacuated the building safely.", "所有人都安全撤离了大楼。", "ielts", "v.", "词根 e-（出）+ vacu（空）；搭配 evacuate the building"],
    ["symptom", "/ˈsɪmptəm/", "症状", "Fever is a common symptom.", "发烧是常见症状。", "ielts", "n.", "词根 sym-（一起）+ ptom（落下）；搭配 flu symptoms"],
    ["prescription", "/prɪˈskrɪpʃən/", "处方", "You need a prescription for this medicine.", "这种药需要处方。", "ielts", "n.", "词根 pre-（前）+ script（写）；搭配 fill a prescription"],
  ],
  social: [
    ["acquaintance", "/əˈkweɪntəns/", "熟人", "He is an acquaintance from work.", "他是我工作上的熟人。", "ielts", "n.", "词根 quaint（知道）；搭配 make an acquaintance"],
    ["gathering", "/ˈɡæðərɪŋ/", "聚会", "We're hosting a small gathering this weekend.", "我们这周末办个小聚会。", "ielts", "n.", "词根 gather（聚集）；搭配 a social gathering"],
    ["invitation", "/ˌɪnvɪˈteɪʃən/", "邀请", "Thank you for the invitation.", "谢谢你的邀请。", "ielts", "n.", "词根 invite + ation；搭配 accept an invitation"],
    ["relationship", "/rɪˈleɪʃənʃɪp/", "关系", "It takes time to build a relationship.", "建立关系需要时间。", "ielts", "n.", "词根 relation + ship；搭配 build a relationship"],
    ["volunteer", "/ˌvɑːlənˈtɪr/", "志愿者；自愿做", "She volunteers at a local shelter.", "她在当地收容所做志愿者。", "ielts", "n./v.", "词根 volunt（意愿）；搭配 volunteer at"],
    ["conversation", "/ˌkɑːnvərˈseɪʃən/", "对话；交谈", "It's easy to start a conversation with him.", "和他很容易聊起来。", "ielts", "n.", "词根 con- + vers（转）；搭配 start a conversation"],
  ],
};
