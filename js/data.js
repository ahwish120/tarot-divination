// 塔罗牌完整数据 - 78张牌
// 22张大阿尔卡纳 + 56张小阿尔卡纳

const TAROT_CARDS = [
  // ========== 大阿尔卡纳 (Major Arcana) ==========
  {
    id: 0, name: '愚者', nameEn: 'The Fool', arcana: 'major', number: 0,
    element: '风', planet: '天王星',
    keywords_upright: ['新的开始', '自由', '天真', '冒险', '无限可能'],
    keywords_reversed: ['鲁莽', '轻率', '犹豫不决', '不计后果', '天真被利用'],
    meaning_upright: '愚者代表一段全新旅程的开始。你正站在人生的十字路口，前方充满未知与可能。这是一张关于信任、勇气和开放的牌——放下过去的包袱，像孩子一样带着好奇心迎接未来。它提示你：不必过度计划，现在是跟随直觉、勇敢迈出第一步的时候。冒险或许有风险，但停滞不前才是最大的损失。',
    meaning_reversed: '逆位的愚者暗示你可能过于冲动，对未来缺乏规划。你可能正在逃避现实，或因为过度乐观而忽视了潜在的风险。现在是停下来审视你的选择的时候——冒险精神可贵，但盲目的行动可能导致损失。问问自己：这样做真的明智吗？',
    symbol: 'sun'
  },
  {
    id: 1, name: '魔术师', nameEn: 'The Magician', arcana: 'major', number: 1,
    element: '风', planet: '水星',
    keywords_upright: ['创造力', '技巧', '意志力', '自信', '掌控'],
    keywords_reversed: ['欺骗', '能力不足', '失控', '滥用权力', '缺乏创造力'],
    meaning_upright: '魔术师手握宇宙的四大元素——他拥有将想法变为现实所需的一切。这张牌代表创造力的巅峰、强大的意志力和掌控局面的能力。你拥有将梦想转化为现实的力量，现在是行动的最佳时机。相信你的能力，运用你的资源，你可以创造奇迹。',
    meaning_reversed: '逆位的魔术师警示着能力的缺失或资源的浪费。你可能在自欺欺人，或有人正在利用你的信任。技能尚未成熟，或你正滥用手中的力量。这也是一个提醒：确认你的意图是否纯粹，你的行动是否正直。',
    symbol: 'infinity'
  },
  {
    id: 2, name: '女祭司', nameEn: 'The High Priestess', arcana: 'major', number: 2,
    element: '水', planet: '月亮',
    keywords_upright: ['直觉', '智慧', '神秘', '潜意识', '内在声音'],
    keywords_reversed: ['忽视直觉', '情感封闭', '秘密揭露', '肤浅', '内心混乱'],
    meaning_upright: '女祭司是神秘智慧的守护者。她坐在两根柱子之间——光明与黑暗的边界，掌握着潜意识的秘密。这张牌邀请你向内探索，倾听内心的声音。答案不在外界，而在你的内心深处。相信你的直觉，关注梦境和暗示，有些真相不需要逻辑来证明。',
    meaning_reversed: '逆位的女祭司表示你可能忽视了内心的声音，或过于依赖理性而排斥直觉。隐藏的秘密可能即将浮出水面。你的内心可能充满喧嚣，无法找到内在的宁静。试着放慢节奏，重新连接你的直觉。',
    symbol: 'moon'
  },
  {
    id: 3, name: '女皇', nameEn: 'The Empress', arcana: 'major', number: 3,
    element: '土', planet: '金星',
    keywords_upright: ['丰盛', '母性', '创造力', '自然', '感官享受'],
    keywords_reversed: ['匮乏', '依赖', '创造力受阻', '忽视自我', '情感枯竭'],
    meaning_upright: '女皇是丰饶与创造的化身。她坐在丰收的田野中，象征着生命的繁荣与美好。这张牌预示着丰盛的收获期——无论是物质上还是精神上。拥抱你的感官，享受生活中的美好事物。如果你正在进行创造性项目，女皇的出现意味着灵感充沛，成果可期。',
    meaning_reversed: '逆位的女皇暗示你可能在情感或创造力方面感到枯竭。过度依赖他人、忽视自我照顾、或创意受阻都是常见的表现。你可能需要更多的时间来滋养自己，重新连接内在的创造力之源。',
    symbol: 'heart'
  },
  {
    id: 4, name: '皇帝', nameEn: 'The Emperor', arcana: 'major', number: 4,
    element: '火', planet: '白羊座',
    keywords_upright: ['权威', '秩序', '领导力', '稳定', '掌控力'],
    keywords_reversed: ['专制', '失控', '缺乏纪律', '滥用权威', '不稳定'],
    meaning_upright: '皇帝是秩序与权威的象征。他坐在稳固的王座上，代表着结构、纪律和领导力。这张牌提醒你在混乱中建立秩序，用规则和系统来达成目标。现在需要以果断和负责的态度面对挑战。发挥你的领导才能，建立稳固的基础。',
    meaning_reversed: '逆位的皇帝暗示权威的滥用或秩序的崩溃。你可能遇到一个专横的人物，或者你自己正变得过于控制欲强。缺乏纪律和结构也可能导致混乱。审视权力的使用方式——你是在领导还是在支配？',
    symbol: 'crown'
  },
  {
    id: 5, name: '教皇', nameEn: 'The Hierophant', arcana: 'major', number: 5,
    element: '土', planet: '金牛座',
    keywords_upright: ['传统', '导师', '信仰', '教导', '精神指引'],
    keywords_reversed: ['打破传统', '教条', '盲从', '非正统', '精神叛逆'],
    meaning_upright: '教皇是精神导师和传统智慧的传递者。他代表着既定的信仰体系、教育和精神指引。这张牌提示你可以向有经验的人寻求指导，或通过传统途径获取知识。有时候，遵循既定的道路比另辟蹊径更能带来稳定和成长。',
    meaning_reversed: '逆位的教皇鼓励你打破传统束缚。你可能需要质疑既有的规则和教条，寻找属于自己的精神道路。不要盲从权威——真正的智慧需要经过个人的思考和体验。这也是一个尝试非传统方法的时机。',
    symbol: 'cross'
  },
  {
    id: 6, name: '恋人', nameEn: 'The Lovers', arcana: 'major', number: 6,
    element: '风', planet: '双子座',
    keywords_upright: ['爱情', '选择', '和谐', '价值观', '结合'],
    keywords_reversed: ['分离', '不和谐', '错误选择', '价值观冲突', '背叛'],
    meaning_upright: '恋人牌不仅代表爱情关系，更象征着人生中的重要选择。你正面临一个基于价值观的抉择——两条路在你面前展开。这张牌鼓励你忠于内心，做出与自己核心价值观一致的选择。在爱情方面，它预示着灵魂层面的深层连接和和谐关系。',
    meaning_reversed: '逆位的恋人暗示你正面临艰难的抉择，或一段关系出现了裂痕。价值观的冲突让你左右为难。可能有一方在隐瞒真相，或双方的目标不再一致。在做决定之前，确保你拥有完整的信息。',
    symbol: 'heart-filled'
  },
  {
    id: 7, name: '战车', nameEn: 'The Chariot', arcana: 'major', number: 7,
    element: '水', planet: '巨蟹座',
    keywords_upright: ['胜利', '决心', '意志力', '前进', '征服'],
    keywords_reversed: ['失控', '失败', '缺乏方向', '攻击性', '犹豫不决'],
    meaning_upright: '战车代表着通过意志力和决心获得的胜利。黑白两匹狮身人面兽象征着对立力量的平衡——唯有驾驭内心的矛盾，你才能朝着目标坚定前进。这张牌预示着你正处于一个快速推进的阶段，克服困难、达成目标指日可待。保持专注，不要偏离方向。',
    meaning_reversed: '逆位的战车警告你可能正在失去控制。内心的冲突和外界的阻力让你无法顺利前进。你可能过于激进，或在关键时刻犹豫不决。此刻需要退后一步，重新找回平衡和方向感。',
    symbol: 'star'
  },
  {
    id: 8, name: '力量', nameEn: 'Strength', arcana: 'major', number: 8,
    element: '火', planet: '狮子座',
    keywords_upright: ['勇气', '内在力量', '耐心', '同情心', '驯服本能'],
    keywords_reversed: ['软弱', '自我怀疑', '失控', '缺乏勇气', '内在脆弱'],
    meaning_upright: '力量牌描绘了一位女性温柔地驯服猛狮的画面——真正的力量不是蛮力，而是耐心、勇气和内在的坚韧。你拥有克服任何困难的内在力量。以温柔和同情心面对挑战，你有能力驯服内心的野兽和外在的障碍。',
    meaning_reversed: '逆位的力量暗示你正感到软弱无力、自我怀疑。你可能被恐惧和焦虑所控制，失去了内在的平衡。也许你正在试图用蛮力解决问题——试着换一种更温和的方式。相信你拥有战胜困难的内在力量，只是需要重新连接它。',
    symbol: 'infinity'
  },
  {
    id: 9, name: '隐士', nameEn: 'The Hermit', arcana: 'major', number: 9,
    element: '土', planet: '处女座',
    keywords_upright: ['内省', '孤独', '智慧', '指引', '沉思'],
    keywords_reversed: ['孤立', '逃避', '恐惧独处', '拒绝反思', '迷失'],
    meaning_upright: '隐士高举明灯，在黑暗中独自前行。这张牌邀请你从喧嚣的世界中抽离，进行深度的内省和反思。答案就在你的内心深处，只是需要安静下来才能听见。现在是独处、冥想和寻求内在智慧的时刻。隐士也代表一位智慧的导师即将出现。',
    meaning_reversed: '逆位的隐士暗示你可能正在逃避孤独，或用忙碌来回避内心的声音。另一方面，过度的孤立也可能导致与社会脱节。找到独处与社交之间的平衡，不要让恐惧阻碍了必要的内省。',
    symbol: 'moon'
  },
  {
    id: 10, name: '命运之轮', nameEn: 'Wheel of Fortune', arcana: 'major', number: 10,
    element: '火', planet: '木星',
    keywords_upright: ['命运转折', '幸运', '周期', '改变', '机遇'],
    keywords_reversed: ['厄运', '阻力', '失控', '坏运气', '负面循环'],
    meaning_upright: '命运之轮永不停歇地转动——好运即将来临。生命由无数个周期组成，你现在正处于上升的阶段。接受改变，拥抱未知。这张牌预示着一个关键的转折点，可能是意料之外的幸运或是命运的馈赠。每个结束都是新开始的前奏。',
    meaning_reversed: '逆位的命运之轮意味着你可能正经历一段不幸的周期。事情似乎无论如何都不顺心。但请记住——轮子不会永远停在一处。接受当前的挑战，从中学习，为下一个上升周期做准备。抗拒改变只会延长困难。',
    symbol: 'circle'
  },
  {
    id: 11, name: '正义', nameEn: 'Justice', arcana: 'major', number: 11,
    element: '风', planet: '天秤座',
    keywords_upright: ['公正', '平衡', '真相', '因果', '责任'],
    keywords_reversed: ['不公', '偏见', '逃避责任', '失衡', '不诚实'],
    meaning_upright: '正义女神手持天平和宝剑——她代表着真理、公平和因果法则。你的行动将带来相应结果，现在是承担责任的时刻。如果你曾诚实行事，正义会为你伸张。在做重要决定时，保持客观和理性。这张牌也可能预示法律事务的有利进展。',
    meaning_reversed: '逆位的正义警示不公平的结果或用偏见做决定。你可能在逃避某种责任，或陷入不诚实的行为中。某个决定的后果可能不如预期。反思你的行为是否合乎道德——因果报应可能会迟到，但不会缺席。',
    symbol: 'diamond'
  },
  {
    id: 12, name: '倒吊人', nameEn: 'The Hanged Man', arcana: 'major', number: 12,
    element: '水', planet: '海王星',
    keywords_upright: ['暂停', '牺牲', '新视角', '放手', '等待'],
    keywords_reversed: ['停滞', '无谓牺牲', '抗拒改变', '固执', '错过机会'],
    meaning_upright: '倒吊人自愿倒挂在树上——这不是惩罚，而是一种有意识的选择。他透过不同的角度看世界。这张牌邀请你暂停行动，换个角度审视当前的处境。有时候，"无为"是最有力的行动。你需要放手某些东西，或做出暂时的牺牲，以获得更深的领悟和更好的未来。',
    meaning_reversed: '逆位的倒吊人暗示你可能在抗拒必要的暂停。你继续盲目行动，拒绝从不同角度看问题。也许你陷入了无谓的自我牺牲，或错过了反思的时机。放下执着，学会放手，才是前进的关键。',
    symbol: 'wave'
  },
  {
    id: 13, name: '死神', nameEn: 'Death', arcana: 'major', number: 13,
    element: '水', planet: '天蝎座',
    keywords_upright: ['蜕变', '结束', '新生', '放下', '不可避免的改变'],
    keywords_reversed: ['抗拒改变', '停滞', '恐惧结束', '腐朽', '无法放手'],
    meaning_upright: '死神牌并不代表肉体的死亡，而是象征深刻的蜕变和重生。旧的必须离去，新的才能诞生。你正经历一个重要的转变期——一段关系、一份工作或一种生活方式的结束。接受这个自然的结束，它是成长的必经之路。像凤凰涅槃，你将从灰烬中重生。',
    meaning_reversed: '逆位的死神暗示你正抗拒不可避免的改变。紧抓着过去不放只会延长痛苦。改变已经来临，你的抵抗只会让过程更加艰难。放下恐惧，允许旧的自我"死亡"，为新生的你腾出空间。',
    symbol: 'skull'
  },
  {
    id: 14, name: '节制', nameEn: 'Temperance', arcana: 'major', number: 14,
    element: '火', planet: '射手座',
    keywords_upright: ['平衡', '调和', '耐心', '适度', '融合'],
    keywords_reversed: ['失衡', '过度', '急躁', '冲突', '缺乏节制'],
    meaning_upright: '节制天使将两个圣杯中的水来回调和——象征着平衡、耐心和融合的艺术。这张牌提醒你寻找生活中的"中庸之道"。不走极端，而是寻找不同力量之间的和谐点。现在是治愈和整合的时期，耐心等待，一切将在正确的时间以正确的方式融合。',
    meaning_reversed: '逆位的节制意味着生活中出现了失衡。你可能过度放纵，或在不同力量之间拉扯。急躁和缺乏耐心可能导致错误的决定。尝试重新找回平衡——调整作息、饮食和心态，让生活恢复和谐。',
    symbol: 'triangle'
  },
  {
    id: 15, name: '恶魔', nameEn: 'The Devil', arcana: 'major', number: 15,
    element: '土', planet: '魔羯座',
    keywords_upright: ['束缚', '欲望', '依赖', '物质主义', '阴影自我'],
    keywords_reversed: ['解脱', '觉醒', '打破枷锁', '克服成瘾', '释放'],
    meaning_upright: '恶魔牌揭示了束缚我们的锁链——但这锁链往往是松的，意味着束缚更多来自于内心的执念。你可能正沉迷于某种物质、关系或思维模式中。面对你的阴影自我，承认那些不健康的欲望和依赖。只有直面黑暗，你才能获得真正的自由。',
    meaning_reversed: '逆位的恶魔是一个积极的信号——你即将挣脱枷锁。你开始意识到那些不健康的依赖和模式，并有力量去打破它们。这是一个觉醒和解放的时刻。黑暗正在退去，光明即将到来。',
    symbol: 'pentagram'
  },
  {
    id: 16, name: '塔', nameEn: 'The Tower', arcana: 'major', number: 16,
    element: '火', planet: '火星',
    keywords_upright: ['突变', '崩溃', '启示', '打破幻象', '天翻地覆'],
    keywords_reversed: ['避免灾难', '缓慢改变', '勉强维持', '恐惧改变', '压抑'],
    meaning_upright: '高塔被闪电击中，人们在坠落——这是最震撼的一张牌。它代表突然的、不可避免的改变。那些建立在虚假基础上的结构即将崩塌。虽然过程痛苦，但这场"灾难"实际上是一种解放。幻象被打破，真相得以显现。当尘埃落定，你将看到废墟之下埋藏的新生。',
    meaning_reversed: '逆位的塔暗示你可能在勉强维持一个即将崩溃的局面。你在延缓不可避免的改变，但这种延缓只会让最终的崩塌更加痛苦。也许你已经经历了最糟糕的部分，正在缓慢重建。接受改变，即使是破坏性的，也为更好的未来铺平了道路。',
    symbol: 'lightning'
  },
  {
    id: 17, name: '星星', nameEn: 'The Star', arcana: 'major', number: 17,
    element: '风', planet: '水瓶座',
    keywords_upright: ['希望', '疗愈', '信念', '灵感', '宁静'],
    keywords_reversed: ['绝望', '失去信念', '灰心', '缺乏灵感', '失望'],
    meaning_upright: '经历过塔的崩塌后，星星带来了希望与疗愈。裸体的女子在星空下将水倒入池中和大地上——她毫不保留地给予。这是一张关于信念、宁静和重生的牌。暴风雨已经过去，现在是疗愈的时刻。对未来保持希望，宇宙正在为你准备美好的事物。相信你值得拥有幸福。',
    meaning_reversed: '逆位的星星表示你可能失去了希望或信念。你感到灰心和失望，难以看到生活中的光明面。但请记住——星星的光芒从未消失，只是暂时被云层遮住了。重新连接你的内在信念，寻找那些微小的美好。疗愈需要时间。',
    symbol: 'star-filled'
  },
  {
    id: 18, name: '月亮', nameEn: 'The Moon', arcana: 'major', number: 18,
    element: '水', planet: '双鱼座',
    keywords_upright: ['幻象', '恐惧', '潜意识', '迷惑', '直觉'],
    keywords_reversed: ['真相浮现', '恐惧消散', '混乱结束', '认清现实', '释怀'],
    meaning_upright: '月光照亮了一条蜿蜒的小路——但路上的景象并非完全真实。这张牌代表幻象、潜意识恐惧和不确定性。你正走在一段迷雾重重的旅程中，无法看清前方的真相。相信你的直觉，即使它无法被逻辑解释。同时警惕自欺欺人的倾向。月亮过后，黎明终将到来。',
    meaning_reversed: '逆位的月亮意味着迷雾正在消散，真相开始浮现。你一直以来的恐惧和焦虑即将得到释放。混乱和迷惑正在结束，你开始看清事物的本来面目。这是一个释怀和醒来的时刻。',
    symbol: 'crescent'
  },
  {
    id: 19, name: '太阳', nameEn: 'The Sun', arcana: 'major', number: 19,
    element: '火', planet: '太阳',
    keywords_upright: ['快乐', '成功', '活力', '光明', '自我实现'],
    keywords_reversed: ['阴霾', '受阻', '缺乏活力', '悲观', '被遮挡的快乐'],
    meaning_upright: '太阳是塔罗牌中最积极、最明亮的一张牌。它代表着纯粹的快乐、成功和生命力。经过了月亮的迷惑，太阳终于升起。你现在处于一个充满活力和自信的阶段。一切都在阳光的照耀下清晰明亮。享受这段美好时光，分享你的光芒。你的内心小孩正在欢欣雀跃。',
    meaning_reversed: '逆位的太阳表示快乐暂时被阴霾遮挡。你可能感到缺乏活力、悲观或挫败。但请记住——太阳从未真正消失，它只是暂时被云层遮住了。小小的挫折不应该抹杀你所有的成就感。寻找生活中那些仍然闪耀的小确幸。',
    symbol: 'sun-filled'
  },
  {
    id: 20, name: '审判', nameEn: 'Judgement', arcana: 'major', number: 20,
    element: '火', planet: '冥王星',
    keywords_upright: ['觉醒', '重生', '召唤', '清算', '宽恕'],
    keywords_reversed: ['自我怀疑', '逃避召唤', '拒绝清算', '悔恨', '无法释怀'],
    meaning_upright: '天使吹响号角，死者从坟墓中苏醒——审判牌象征着一个深刻的觉醒时刻。你被召唤去面对过去的种种，进行彻底的清算和释放。这是一个重新定义自我的机会。宽恕自己和他人，放下所有的遗憾和负担。回应内心深处的召唤，你正被引导走向更高的使命。',
    meaning_reversed: '逆位的审判暗示你在逃避一个重要的内心召唤。你可能陷入了自我怀疑和悔恨的漩涡中，无法释怀过去。不愿面对曾经的错误只会让你停滞不前。是时候勇敢面对内心的声音，做出必要的改变了。',
    symbol: 'triangle-filled'
  },
  {
    id: 21, name: '世界', nameEn: 'The World', arcana: 'major', number: 21,
    element: '土', planet: '土星',
    keywords_upright: ['完成', '圆满', '成就', '整合', '旅程终点'],
    keywords_reversed: ['未完成', '拖延', '缺憾', '闭锁', '功亏一篑'],
    meaning_upright: '世界牌是愚者旅程的终点——也是一个新循环的起点。舞者在花环中翩翩起舞，四周环绕着四大元素的象征。你已完成了一个重要的人生阶段，获得了圆满和成就感。整合你所学到的一切，庆祝你的成长。这一刻，你与宇宙和谐共振。世界在你手中。',
    meaning_reversed: '逆位的世界表示你离完成只差最后一步，但却迟迟无法跨越。可能是出于恐惧、拖延或某种未完成的牵挂。审视是什么在阻碍你的圆满。你几乎已经做到了——只需要再一点努力或放下，就能完成这个循环。',
    symbol: 'circle-filled'
  },

  // ========== 小阿尔卡纳 - 权杖组 (Wands / Fire) ==========
  ...[
    { number: 1, name: '权杖王牌', keywords_upright: ['灵感', '新开始', '激情', '创造力'], keywords_reversed: ['延迟', '缺乏动力', '虚假开始'], meaning_upright: '一个充满激情的新开始。创意和灵感如火一般燃烧，是采取行动的时刻。', meaning_reversed: '新计划的延迟或缺乏动力。你需要重新点燃内心的火焰。' },
    { number: 2, name: '权杖二', keywords_upright: ['规划', '远见', '抉择', '野心'], keywords_reversed: ['犹豫', '计划受阻', '视野狭窄'], meaning_upright: '手握地球仪，眺望远方。你正站在选择的关口，思考未来的方向。', meaning_reversed: '对未来感到迷茫，无法做出决定。可能需要重新审视你的目标。' },
    { number: 3, name: '权杖三', keywords_upright: ['扩展', '探索', '远航', '进步'], keywords_reversed: ['挫折', '延误', '计划受阻', '回撤'], meaning_upright: '你的船只已经出海——计划和努力正在顺利进行中。扩展你的视野。', meaning_reversed: '计划遭遇延迟或挫折。可能需要调整方向或耐心等待。' },
    { number: 4, name: '权杖四', keywords_upright: ['庆祝', '和谐', '稳定', '安居'], keywords_reversed: ['不稳定', '家庭矛盾', '推迟庆祝'], meaning_upright: '四根权杖搭起花环——庆祝的时刻！家庭和谐，生活稳定而愉悦。', meaning_reversed: '家庭或人际关系中的不稳定因素。欢乐的时刻被推迟。' },
    { number: 5, name: '权杖五', keywords_upright: ['竞争', '冲突', '挑战', '角逐'], keywords_reversed: ['和解', '避免冲突', '妥协', '内耗'], meaning_upright: '五个人手持权杖互相较量。竞争和冲突正在升温，但这些挑战可能带来成长。', meaning_reversed: '冲突的缓和或对竞争的逃避。寻找合作的途径而非对抗。' },
    { number: 6, name: '权杖六', keywords_upright: ['胜利', '认可', '自信', '凯旋'], keywords_reversed: ['失败', '自大', '不被认可', '失落'], meaning_upright: '骑着白马戴着桂冠——胜利和公众的认可属于你。享受这一刻的荣耀。', meaning_reversed: '胜利被推迟，或你过于骄傲自满。警惕自大导致的失败。' },
    { number: 7, name: '权杖七', keywords_upright: ['坚持', '防守', '勇气', '抵抗'], keywords_reversed: ['放弃', '压力过大', '被压倒'], meaning_upright: '独自一人对抗六根权杖——你正面临多方压力，但有勇气坚守阵地。', meaning_reversed: '感到不堪重负，想要放弃。也许需要退一步重新评估你的立场。' },
    { number: 8, name: '权杖八', keywords_upright: ['快速行动', '进展', '消息', '势头'], keywords_reversed: ['延迟', '混乱', '停滞', '错过时机'], meaning_upright: '八根权杖在空中飞行——事情正在飞速进展！好消息即将到来。', meaning_reversed: '进展放缓或混乱。信息传达不畅，行动遭遇阻碍。' },
    { number: 9, name: '权杖九', keywords_upright: ['坚持', '韧性', '警戒', '最后一战'], keywords_reversed: ['放弃', '过度防御', '疲惫'], meaning_upright: '战士受伤但仍坚守阵地。你已经走了很远，最后的坚持将带来胜利。', meaning_reversed: '身心俱疲，想要放弃。过度防御让你错过了帮助的机会。' },
    { number: 10, name: '权杖十', keywords_upright: ['负担', '责任', '压力', '坚持到底'], keywords_reversed: ['卸下重担', '过度负荷', '释放'], meaning_upright: '背着十根权杖艰难前行。你承担了过多的责任，但终点已近在眼前。', meaning_reversed: '你终于学会放下过多的负担。学会授权和放手。' },
    { number: 11, name: '权杖侍从', keywords_upright: ['热情', '探索', '新消息', '年轻活力'], keywords_reversed: ['幼稚', '不成熟', '坏消息'], meaning_upright: '年轻热情的探索者，带着好消息而来。拥抱你内心的冒险精神。', meaning_reversed: '不成熟的决定或令人失望的消息。需要深思熟虑再行动。' },
    { number: 12, name: '权杖骑士', keywords_upright: ['行动', '冒险', '冲动', '激情'], keywords_reversed: ['鲁莽', '急躁', '失控', '半途而废'], meaning_upright: '骑士骑着骏马冲向战场——充满激情和行动力的时刻。勇敢去追！', meaning_reversed: '过于冲动和鲁莽。缺乏耐心可能导致项目半途而废。' },
    { number: 13, name: '权杖皇后', keywords_upright: ['自信', '魅力', '温暖', '独立'], keywords_reversed: ['嫉妒', '缺乏自信', '控制欲'], meaning_upright: '优雅而自信的女性形象——独立、温暖、充满魅力。发挥你的领导魅力。', meaning_reversed: '自信心受挫，或变得控制欲强。需要找回内在的力量和温暖。' },
    { number: 14, name: '权杖国王', keywords_upright: ['领导力', '远见', '创业精神', '荣誉'], keywords_reversed: ['专制', '缺乏远见', '滥用权力'], meaning_upright: '成熟而有远见的领导者。以正直和热情引领他人。建立你自己的王国。', meaning_reversed: '权力被滥用或缺乏领导能力。专横的态度让下属疏远。' },
  ].map(c => ({ ...c, id: 22 + c.number - 1, nameEn: `${c.number} of Wands`, arcana: 'minor', suit: 'wands', suitName: '权杖', element: '火' })),

  // ========== 小阿尔卡纳 - 圣杯组 (Cups / Water) ==========
  ...[
    { number: 1, name: '圣杯王牌', keywords_upright: ['爱', '情感', '直觉', '新的感情'], keywords_reversed: ['空虚', '失恋', '情感封闭'], meaning_upright: '圣杯满溢——新的爱情或情感旅程即将开启。敞开心扉，接受爱的流动。', meaning_reversed: '情感空虚或一段新恋情的延迟。你的心门可能紧闭着。' },
    { number: 2, name: '圣杯二', keywords_upright: ['结合', '伙伴关系', '相互吸引', '和谐'], keywords_reversed: ['分离', '失衡', '不信任'], meaning_upright: '两人交换圣杯——一段美好的伙伴关系或恋情正在萌芽。相互的爱与尊重。', meaning_reversed: '关系中的不平衡或分离。沟通不畅导致的不信任。' },
    { number: 3, name: '圣杯三', keywords_upright: ['庆祝', '友谊', '团聚', '欢乐'], keywords_reversed: ['孤立', '过度放纵', '流言'], meaning_upright: '三位女子举杯庆祝——友谊、欢聚和分享喜悦的时刻。享受社交生活。', meaning_reversed: '过度放纵或社交圈中的问题。可能有流言或排斥的情况。' },
    { number: 4, name: '圣杯四', keywords_upright: ['沉思', '不满', '冷漠', '重新评估'], keywords_reversed: ['觉醒', '抓住机会', '新的动力'], meaning_upright: '树下沉思的年轻人对递来的圣杯视而不见。你在忽视眼前的机会吗？', meaning_reversed: '从麻木中醒来，开始注意到身边的机会。新的动力正在涌现。' },
    { number: 5, name: '圣杯五', keywords_upright: ['悲伤', '失落', '遗憾', '聚焦失去'], keywords_reversed: ['接受', '走出悲伤', '向前看'], meaning_upright: '为倒下的三个杯子悲伤，却忽略了身后还有两个。你专注于失去而非拥有。', meaning_reversed: '开始接受失去，看到希望。悲伤正在逐渐消散。' },
    { number: 6, name: '圣杯六', keywords_upright: ['回忆', '怀旧', '纯真', '童年'], keywords_reversed: ['困在过去', '无法成长', '遗忘'], meaning_upright: '回到童年的花园——怀旧和温暖回忆。也许故人会重逢。', meaning_reversed: '被困在过去的美好中，无法面对当下。是时候向前走了。' },
    { number: 7, name: '圣杯七', keywords_upright: ['幻想', '选择', '迷幻', '欲望'], keywords_reversed: ['清醒', '做出选择', '脚踏实地'], meaning_upright: '云雾中漂浮着七个圣杯——面对众多诱惑和幻想。小心空中楼阁。', meaning_reversed: '终于看清现实，做出实际的选择。不再被幻想迷惑。' },
    { number: 8, name: '圣杯八', keywords_upright: ['离开', '寻找更高意义', '抛弃', '转变'], keywords_reversed: ['恐惧改变', '停滞', '回归'], meaning_upright: '转身离开堆积的圣杯，走向未知的远方。为了更深的意义而放弃既有。', meaning_reversed: '害怕离开舒适区。你留在了不再滋养你的环境中。' },
    { number: 9, name: '圣杯九', keywords_upright: ['愿望实现', '满足', '享受', '自得'], keywords_reversed: ['不满', '贪婪', '表面满足'], meaning_upright: '九只圣杯整齐排列——愿望即将实现。享受满足和成就感。', meaning_reversed: '表面满足但内心空虚。物质富足无法填补精神缺口。' },
    { number: 10, name: '圣杯十', keywords_upright: ['圆满家庭', '幸福', '和谐', '情感满足'], keywords_reversed: ['家庭破裂', '不和', '破碎的梦'], meaning_upright: '彩虹下幸福的一家——情感上的终极圆满。家庭和谐与深层幸福。', meaning_reversed: '家庭矛盾或情感上的不圆满。理想与现实的差距让人失望。' },
    { number: 11, name: '圣杯侍从', keywords_upright: ['创意', '直觉', '情感消息', '敏感'], keywords_reversed: ['情绪化', '不切实际', '坏消息'], meaning_upright: '敏感的年轻信使带来情感方面的消息。创意和直觉正在涌现。', meaning_reversed: '过于情绪化或带来令人失望的消息。需要更实际的思考。' },
    { number: 12, name: '圣杯骑士', keywords_upright: ['浪漫', '追求', '魅力', '理想主义'], keywords_reversed: ['空想', '欺骗', '情绪波动'], meaning_upright: '白马上的浪漫骑士——爱情的追求者或理想主义者。优雅而富有魅力。', meaning_reversed: '过度的理想主义或虚假的浪漫承诺。情绪波动不定。' },
    { number: 13, name: '圣杯皇后', keywords_upright: ['同理心', '直觉力', '关怀', '情感深度'], keywords_reversed: ['情绪依赖', '过度敏感', '边界模糊'], meaning_upright: '坐在海边宝座上的慈悲女性——深刻的同理心和直觉。注重情感连接。', meaning_reversed: '过于情绪化或缺乏情感边界。可能过于依赖他人的肯定。' },
    { number: 14, name: '圣杯国王', keywords_upright: ['情感成熟', '宽容', '创造力', '智慧'], keywords_reversed: ['情绪操控', '压抑', '创造力受阻'], meaning_upright: '在汹涌大海中稳坐王座的国王——情感成熟而富有智慧。用同理心领导。', meaning_reversed: '情绪失控或用情感操控他人。创造力受阻，情感压抑。' },
  ].map(c => ({ ...c, id: 36 + c.number - 1, nameEn: `${c.number} of Cups`, arcana: 'minor', suit: 'cups', suitName: '圣杯', element: '水' })),

  // ========== 小阿尔卡纳 - 宝剑组 (Swords / Air) ==========
  ...[
    { number: 1, name: '宝剑王牌', keywords_upright: ['清晰', '真理', '正义', '智慧'], keywords_reversed: ['混乱', '错误判断', '不公平'], meaning_upright: '宝剑高举——真理和清晰的思维。用理智和正义来面对挑战。', meaning_reversed: '思维混乱或错误的判断。信息不清导致决策失误。' },
    { number: 2, name: '宝剑二', keywords_upright: ['抉择', '僵局', '逃避', '平衡'], keywords_reversed: ['打破僵局', '揭露真相', '选择'], meaning_upright: '蒙眼持双剑——你正在回避一个痛苦的抉择。内心的僵局需要打破。', meaning_reversed: '终于面对真相，做出决定。僵局被打破，但也可能面临痛苦。' },
    { number: 3, name: '宝剑三', keywords_upright: ['心碎', '悲伤', '背叛', '释放痛苦'], keywords_reversed: ['愈合', '释怀', '恢复', '压抑痛苦'], meaning_upright: '三把剑刺穿心脏——心碎、背叛或深刻的悲伤。让痛苦自然地流出。', meaning_reversed: '痛苦正在愈合。你开始从悲伤中恢复，但可能仍在压抑某些情绪。' },
    { number: 4, name: '宝剑四', keywords_upright: ['休息', '恢复', '冥想', '撤退'], keywords_reversed: ['不安', '重新投入', '无法休息'], meaning_upright: '骑士在教堂中躺下休息——你需要一段安静的时间来恢复精力。暂停是为了更好地前行。', meaning_reversed: '无法安静下来或过早重新行动。你需要更多的休息。' },
    { number: 5, name: '宝剑五', keywords_upright: ['冲突', '胜利但代价高', '背叛', '空虚的胜利'], keywords_reversed: ['和解', '妥协', '后悔', '放下争执'], meaning_upright: '胜利者得意地看着失败者离去——这是一场代价沉重的胜利。赢了什么，又失去了什么？', meaning_reversed: '寻求和解或对过去冲突的后悔。放下争斗的意愿正在出现。' },
    { number: 6, name: '宝剑六', keywords_upright: ['过渡', '疗愈旅程', '向前看', '离开困境'], keywords_reversed: ['无法离开', '停滞', '回归困境'], meaning_upright: '渡船载着六把剑驶向彼岸——你正在离开困境，踏上疗愈的旅程。', meaning_reversed: '无法脱离困境或回到令人痛苦的环境中。前进的道路被阻碍。' },
    { number: 7, name: '宝剑七', keywords_upright: ['策略', '机智', '诡计', '独自行动'], keywords_reversed: ['暴露', '计划失败', '坦白'], meaning_upright: '偷偷拿走五把剑的人——运用策略和机智。有时需要独自行动才能成功。', meaning_reversed: '诡计被揭穿或策略失败。可能需要更坦诚的方式来处理问题。' },
    { number: 8, name: '宝剑八', keywords_upright: ['束缚', '无助', '自我设限', '困惑'], keywords_reversed: ['自由', '清醒', '突破', '力量'], meaning_upright: '被绑在剑阵中的女子——你感到被困住，但解脱的钥匙就在你手中。', meaning_reversed: '从束缚中解脱出来。你开始看到突破困境的可能。力量回到你手中。' },
    { number: 9, name: '宝剑九', keywords_upright: ['焦虑', '噩梦', '恐惧', '失眠'], keywords_reversed: ['释怀', '恐惧消散', '希望', '康复'], meaning_upright: '深夜从噩梦中惊醒——焦虑和恐惧占据了你的心灵。但这些大多只存在于脑海中。', meaning_reversed: '焦虑正在消退。你开始从恐惧中康复，看到黎明的曙光。' },
    { number: 10, name: '宝剑十', keywords_upright: ['终结', '背叛', '谷底', '彻底的结束'], keywords_reversed: ['恢复', '重生', '最坏的已过', '转机'], meaning_upright: '十把剑刺入背部——这看起来很可怕，但它意味着最糟糕的已经过去。谷底之后只能向上。', meaning_reversed: '从谷底升起。最坏的时刻已经过去，转机即将到来。' },
    { number: 11, name: '宝剑侍从', keywords_upright: ['求知', '警觉', '新思想', '沟通'], keywords_reversed: ['流言', '肤浅', '缺乏思考'], meaning_upright: '手持宝剑的年轻学习者——对新知识的渴求和敏锐的思维。保持警觉。', meaning_reversed: '传播流言或缺乏深入思考。需要更审慎地对待信息。' },
    { number: 12, name: '宝剑骑士', keywords_upright: ['果断', '敏捷', '勇敢', '追求真理'], keywords_reversed: ['鲁莽', '攻击性', '残酷'], meaning_upright: '冲入战场的骑士——果断、快速、勇敢。为了真理勇往直前。', meaning_reversed: '过于激进和鲁莽。言辞可能伤害他人。放慢脚步。' },
    { number: 13, name: '宝剑皇后', keywords_upright: ['理性', '独立', '清晰的判断', '经验'], keywords_reversed: ['冷漠', '苛刻', '偏见', '报复'], meaning_upright: '坐在王座上的理性女性——凭借智慧和经验做出清晰的判断。独立而敏锐。', meaning_reversed: '过于冷酷或苛刻的判断。可能因过去的伤痛而产生偏见。' },
    { number: 14, name: '宝剑国王', keywords_upright: ['权威', '智慧', '道德', '专业'], keywords_reversed: ['滥用权威', '不公', '腐败'], meaning_upright: '智慧的统治者——凭借道德和专业做出公正的决定。值得信赖的权威人物。', meaning_reversed: '权威被滥用或不公正的判断。可能需要挑战现有的权力结构。' },
  ].map(c => ({ ...c, id: 50 + c.number - 1, nameEn: `${c.number} of Swords`, arcana: 'minor', suit: 'swords', suitName: '宝剑', element: '风' })),

  // ========== 小阿尔卡纳 - 钱币组 (Pentacles / Earth) ==========
  ...[
    { number: 1, name: '钱币王牌', keywords_upright: ['财富', '机会', '繁荣', '实质开始'], keywords_reversed: ['错失机会', '财务问题', '贪婪'], meaning_upright: '一只手中托着一枚金币——物质世界的机遇和繁荣。新的财务开始。', meaning_reversed: '错失财务机会或物质上的不安全感。需要更实际的规划。' },
    { number: 2, name: '钱币二', keywords_upright: ['平衡', '适应', '时间管理', '弹性'], keywords_reversed: ['失衡', '不堪重负', '财务混乱'], meaning_upright: '杂耍两个金币的人——你正在多任务之间寻求平衡。保持灵活性。', meaning_reversed: '失去平衡，感到不堪重负。财务或时间管理出现问题。' },
    { number: 3, name: '钱币三', keywords_upright: ['团队合作', '技能', '工艺', '学习'], keywords_reversed: ['不合作', '低质量', '缺乏技能'], meaning_upright: '工匠在教堂中协作——团队合作和专业技能的结合。你的努力被认可。', meaning_reversed: '团队合作不畅或工作质量欠佳。可能需要提升技能。' },
    { number: 4, name: '钱币四', keywords_upright: ['守财', '安全', '控制', '保守'], keywords_reversed: ['放手', '慷慨', '财务风险', '释放'], meaning_upright: '紧紧抓住四个金币的人——小心过度保守和吝啬。恐惧失去导致无法享受。', meaning_reversed: '学会放手和分享。财务上的释放或开始承担更多风险。' },
    { number: 5, name: '钱币五', keywords_upright: ['贫困', '孤立', '艰难', '被排除'], keywords_reversed: ['恢复', '找到归属', '改善', '帮助到来'], meaning_upright: '雪中的两个流浪者——物质或精神上的匮乏。但记住，教堂的灯光始终为你而亮。', meaning_reversed: '走出困境，找到帮助和归属。财务状况正在改善。' },
    { number: 6, name: '钱币六', keywords_upright: ['给予', '接受', '慷慨', '平衡的施与受'], keywords_reversed: ['吝啬', '施舍', '债务', '不平等的给予'], meaning_upright: '富人在天秤上分配金币——施与受的平衡。慷慨和分享带来富足。', meaning_reversed: '施与受的失衡。欠债或不公平的给予关系。审视你的慷慨是否被滥用。' },
    { number: 7, name: '钱币七', keywords_upright: ['耐心', '评估', '收获', '等待'], keywords_reversed: ['急躁', '投资失败', '错误评估'], meaning_upright: '园丁看着生长中的灌木——耐心等待收获。评估你的进展，享受耕耘的果实。', meaning_reversed: '缺乏耐心或对成果的错误评估。可能需要重新考虑你的投资。' },
    { number: 8, name: '钱币八', keywords_upright: ['勤奋', '技能', '专注', '精进'], keywords_reversed: ['懈怠', '缺乏动力', '低质量'], meaning_upright: '工匠专注地雕刻金币——勤奋工作和技能精进。投入到你的技艺中。', meaning_reversed: '工作倦怠或缺乏动力。产出的质量在下降。' },
    { number: 9, name: '钱币九', keywords_upright: ['独立', '富足', '自我价值', '享受成果'], keywords_reversed: ['财务不稳', '依赖', '表面的富足'], meaning_upright: '葡萄园中优雅的女性——物质独立和自我价值的实现。享受你努力创造的成果。', meaning_reversed: '表面的富足掩盖了内心的不安。过度依赖他人提供物质保障。' },
    { number: 10, name: '钱币十', keywords_upright: ['财富', '传承', '家族繁荣', '长久成功'], keywords_reversed: ['财务纷争', '遗产问题', '家族冲突'], meaning_upright: '家族城堡中的三代人——长久的繁荣和财富传承。物质世界的终极成就。', meaning_reversed: '家族财富的纠纷或财务上的不稳定性。遗产问题可能引发冲突。' },
    { number: 11, name: '钱币侍从', keywords_upright: ['学习', '务实', '新机会', '成长'], keywords_reversed: ['缺乏进展', '不切实际', '错过学习'], meaning_upright: '专注学习金币的年轻人——务实的学习态度和成长机会。打好基础。', meaning_reversed: '学习停滞或缺乏实际应用。可能过于好高骛远。' },
    { number: 12, name: '钱币骑士', keywords_upright: ['效率', '责任', '耐心', '务实'], keywords_reversed: ['懒惰', '停滞', '缺乏责任'], meaning_upright: '骑着黑马的稳重骑士——务实、可靠、耐心。一步一个脚印地前进。', meaning_reversed: '懒惰或停滞不前。缺乏对责任的承担。需要更多行动力。' },
    { number: 13, name: '钱币皇后', keywords_upright: ['滋养', '务实', '舒适', '慷慨'], keywords_reversed: ['忽视', '财务混乱', '自私'], meaning_upright: '花园宝座上的丰饶女性——务实而慷慨。创造舒适和美好的生活环境。', meaning_reversed: '对家庭或财务的忽视。可能过于自私或缺乏规划。' },
    { number: 14, name: '钱币国王', keywords_upright: ['财富', '稳健', '成功', '商业头脑'], keywords_reversed: ['贪婪', '腐败', '物质至上'], meaning_upright: '坐拥金币的富裕国王——商业头脑和稳健的领导。物质世界的成功典范。', meaning_reversed: '过度追求物质或贪婪。警惕金钱至上的价值观。' },
  ].map(c => ({ ...c, id: 64 + c.number - 1, nameEn: `${c.number} of Pentacles`, arcana: 'minor', suit: 'pentacles', suitName: '钱币', element: '土' })),
];

// 牌背设计（所有牌统一）
const CARD_BACK = {
  pattern: 'mystic',
  colors: ['#1a0a2e', '#2d1b4e', '#c9a96e'],
};

// 牌阵定义
const SPREADS = {
  single: {
    id: 'single',
    name: '单张占卜',
    description: '快速了解今日运势或某个问题的指引',
    cardCount: 1,
    positions: [
      { id: 0, label: '今日运势', meaning: '当前的核心主题或指引' }
    ],
    layout: 'single'
  },
  three: {
    id: 'three',
    name: '三张牌阵',
    description: '过去、现在、未来的时间线解读',
    cardCount: 3,
    positions: [
      { id: 0, label: '过去', meaning: '影响当前局面的过往因素' },
      { id: 1, label: '现在', meaning: '当前的状况和核心问题' },
      { id: 2, label: '未来', meaning: '未来的发展趋势和可能结果' }
    ],
    layout: 'linear'
  },
  celtic: {
    id: 'celtic',
    name: '凯尔特十字',
    description: '最经典的十张牌深度牌阵，全面解读人生课题',
    cardCount: 10,
    positions: [
      { id: 0, label: '现状', meaning: '当前处境的核心' },
      { id: 1, label: '阻碍', meaning: '横亘在前的挑战或阻碍' },
      { id: 2, label: '基础', meaning: '问题根源或深层基础' },
      { id: 3, label: '过去', meaning: '影响问题的过往经历' },
      { id: 4, label: '目标', meaning: '可能的最高目标或向往' },
      { id: 5, label: '未来', meaning: '短期内的未来发展' },
      { id: 6, label: '自我', meaning: '你当前的态度和状态' },
      { id: 7, label: '环境', meaning: '周围环境和他人影响' },
      { id: 8, label: '希望', meaning: '内心的希望与恐惧' },
      { id: 9, label: '结果', meaning: '综合所有因素的最终结果' }
    ],
    layout: 'celtic-cross'
  },
  love: {
    id: 'love',
    name: '爱情牌阵',
    description: '深入了解感情关系的五个维度',
    cardCount: 5,
    positions: [
      { id: 0, label: '你自己', meaning: '你在关系中的状态和感受' },
      { id: 1, label: '对方', meaning: '对方的状态和真实感受' },
      { id: 2, label: '关系现状', meaning: '当前关系的发展阶段' },
      { id: 3, label: '障碍', meaning: '关系中需要面对的挑战' },
      { id: 4, label: '未来', meaning: '关系未来的发展走向' }
    ],
    layout: 'pentagon'
  },
  career: {
    id: 'career',
    name: '事业牌阵',
    description: '职业发展和事业方向的全面分析',
    cardCount: 5,
    positions: [
      { id: 0, label: '当前状况', meaning: '你目前的职业状态' },
      { id: 1, label: '机会', meaning: '即将出现的发展机遇' },
      { id: 2, label: '挑战', meaning: '需要克服的困难与挑战' },
      { id: 3, label: '建议', meaning: '给你的关键建议' },
      { id: 4, label: '结果', meaning: '未来的事业发展方向' }
    ],
    layout: 'star-shape'
  }
};
