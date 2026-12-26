import heroPortraitSrc from '../assets/images/hero_portrait_extended_1798184075808.jpg';

export type SectionKey = 'hero' | 'redbook' | 'story' | 'project' | 'info';

export type ProjectCategory = 'all' | 'concept' | 'exhibition' | 'packaging' | 'editorial';

export interface ProjectItem {
  id: string;
  index: string;
  shortLabel: string;
  heroLabel: string;
  title: string;
  modalTitle?: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  period: string;
  role: string;
  location: string;
  outcome: string;
  featured: boolean;
  summary: string;
  highlights: string[];
  deliverables: string[];
  tools: string[];
  process: { step: string; detail: string }[];
  flowerColor: string;
  flowerAccent: string;
  artworkVariant: 'suv' | 'wood' | 'packaging' | 'lightstar' | 'magazine' | 'onecity' | 'goa';
}

export interface RedbookNote {
  id: string;
  tag: string;
  title: string;
  coverVariant: 'portrait' | 'suv' | 'wood' | 'packaging' | 'lightstar' | 'caa' | 'zhijiang' | 'onecity';
  likes: number;
  collected: number;
  date: string;
  location: string;
  content: string[];
  highlights: string[];
  linkedProjectId?: string;
}

export interface CapabilityCard {
  index: string;
  title: string;
  question: string;
  description: string;
  proof: string;
  methods: string[];
}

export const HERO_ARTWORK_SRC = heroPortraitSrc;

export const DESIGNER_PROFILE = {
  name: '江书妍',
  englishName: 'Jiang Shuyan',
  title: '视觉设计师',
  positioning: 'Concept × Identity × Packaging',
  city: '杭州 · 西湖区',
  school: '中国美术学院',
  email: '3200501037@caa.edu.cn',
  phone: '15990117515',
  redbookId: '618819300',
  redbookUrl:
    'https://www.xiaohongshu.com/user/profile/5c4d7d4000000000120088c3?xsec_token=YB1ywQD9-EYiPn7JHUvYzCLx-elXe_OrquCtIA9wOyUdE=&xsec_source=app_share&xhsshare=WeixinSession&appuid=5c4d7d4000000000120088c3&apptime=1798187343&share_id=13731966656d4f42a4797009e9ad0bf3&track_code=5OSZkWCoHLj&wechatWid=032b37e475ede73564c0b2a94aa7a559&wechatOrigin=menu',
  bioShort:
    '建筑艺术设计背景，兼具造型构成训练与跨媒介视觉实践。擅长从概念策划到视觉落地的完整表达。',
  bioFull:
    '建筑艺术设计背景，兼具造型构成训练与跨媒介视觉实践，覆盖汽车外观概念、展览主视觉、产品包装与新媒体视觉宣发，擅长从概念策划到视觉落地的完整表达。曾参与国际项目并以英文作为工作语言协同推进；连续四年兼任班长、团支书及校艺心协会负责人，筹办 40+ 场校级活动（参与人次 18000+），沟通协作与抗压能力突出，期望以视觉设计为长期方向深耕。',
  education: [
    {
      school: '中国美术学院',
      degree: '建筑学 / 建筑艺术与理论 · 学硕',
      period: '2025.09 – 2028.07',
      note: '持续拓展空间叙事与跨媒介视觉语言研究',
    },
    {
      school: '中国美术学院',
      degree: '建筑学 / 建筑艺术设计 · 本科',
      period: '2020.09 – 2025.07',
      note: '一、二等学业奖学金及“三好学生”\n“未来杯”创新创业大赛二等奖',
    },
  ],
  honors: [
    '中国美术学院一、二等学业奖学金',
    '中国美术学院“三好学生”',
    '“未来杯”互联网创新创业大赛二等奖（2023，中国生产力协会）',
    '连续四年任班长、团支书及校艺心协会负责人',
  ],
  internships: [
    {
      index: '01',
      company: '浙江浙谷礼商务服务有限公司',
      role: '产品视觉设计师',
      period: '2025.06 — 2025.10',
      detail:
        '负责「衢州人请你 XX」系列礼盒包装视觉设计，统筹地域文化元素、品牌视觉、版式及材质工艺，并跟进打样与生产落地，其中粉干礼盒累计销量达 3w+。',
    },
    {
      index: '02',
      company: '零壹城市建筑事务所',
      role: '建筑设计实习生',
      period: '2023.07 — 2023.09',
      detail:
        '参与国际建筑项目设计管理与方案推进，以英文作为工作语言开展跨文化协作，运用 Rhino、SketchUp 进行方案建模及 D5 效果渲染，并根据反馈迭代优化设计。',
    },
    {
      index: '03',
      company: 'GOA 大象设计建筑事务所',
      role: '建筑设计实习生',
      period: '2024.05 — 2024.09',
      detail:
        '参与建筑方案设计与驻场落地，运用 Rhino、SketchUp 完成方案建模，结合 CAD 施工图绘制及 D5 效果渲染，协同团队解决现场问题并优化设计方案。',
    },
    {
      index: '04',
      company: '杭州之江创意园开发有限公司',
      role: '新媒体运营',
      period: '2022.06 — 2024.06',
      detail:
        '负责园区公众号「艺创于此」内容策划及活动视觉宣发，独立完成文案、采访、摄影摄像与推送排版，单篇阅读量 2w+，日均粉丝增长 100+。',
    },
  ],
  languages: [
    { name: '英语', level: 'CET-6 · 可作为工作语言' },
    { name: '普通话', level: '一级乙等' },
  ],
  skillGroups: [
    {
      title: '平面与视觉',
      items: ['Illustrator', 'Photoshop', 'InDesign', 'Premiere', 'Midjourney', 'Nano Banana', 'GPT Image'],
      displayText: 'Illustrator / Photoshop / InDesign / Premiere /\nMidjourney / Nano Banana / GPT Image',
    },
    {
      title: '三维与渲染',
      items: ['Blender', 'Rhino', 'SketchUp', 'Auto CAD', 'UE', 'D5', 'Twinmotion', 'Enscape'],
      displayText: 'Blender / Rhino / SketchUp / Auto CAD /\nUE / D5 / Twinmotion / Enscape',
    },
    {
      title: '内容与运营',
      items: ['主视觉海报', '产品包装', '版式与视觉物料设计', '新媒体运营', '摄影摄像', '提案汇报', '双语协作'],
      displayText: '主视觉海报 / 产品包装 / 版式与视觉物料设计 /\n新媒体运营 / 摄影摄像 / 提案汇报 / 双语协作',
    },
  ] as { title: string; items: string[]; displayText?: string }[],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gac-toyota-suv',
    index: '01',
    shortLabel: '01 广丰 SUV 外观设计',
    heroLabel: 'GAC TOYOTA × CAA SUV',
    title: '广汽丰田 × CAA SUV设计竞赛',
    modalTitle: '广汽丰田 × CAA\nSUV设计竞赛',
    subtitle: '从形态推演到实体油泥模型的概念提案',
    category: 'concept',
    categoryLabel: '汽车概念 / 外观设计',
    period: '2026.08 – 2026.12',
    role: '概念策划 · 造型与外观设计',
    location: '杭州 / 广州',
    outcome: '方案获选 · 进入实体模型制作',
    featured: true,
    summary:
      '立足建筑造型构成方法论，围绕新能源 SUV 的体量雕塑感与城市呼吸感展开外观概念推演，完成从比例草图、数字曲面表达到实体模型评审的全流程提案。',
    highlights: [
      '独立负责车型外观的概念策划与造型设计，建立鲜明的体块穿插与光影棱线语言。',
      '完成从草图推演、三维比例验证到完整视觉提案的闭环表达。',
      '方案从评审中获选，获得汽车实体模型制作机会，推进概念向实物转化。',
    ],
    deliverables: ['造型概念策划书', '多视角外观手绘与渲染', '体量与比例推演图', '实体模型制作对接方案'],
    tools: ['Blender', 'UE', 'Figma', 'Rhino', 'Illustrator'],
    process: [
      { step: '命题拆解', detail: '提炼都市穿梭与自然肌理之间的张力，锚定克制而富有力量的车身比例。' },
      { step: '形态推演', detail: '以建筑削切与曲面衔接思路重构肩线、D 柱与前脸光语结构。' },
      { step: '提案表达', detail: '构建统一的汇报板式与色彩材质板，强化方案的辨识度与完成度。' },
      { step: '实物转化', detail: '配合模型团队梳理关键特征线与断面数据，确保设计意图精准落地。' },
    ],
    flowerColor: '#F36BA9',
    flowerAccent: '#FFE2EE',
    artworkVariant: 'suv',
  },
  {
    id: 'wood-traces-exhibition',
    index: '02',
    shortLabel: '02 《痕迹木语》展览',
    heroLabel: 'TRACES IN WOOD EXHIBITION',
    title: '《痕迹木语》系列展览 钱云可个展及青年群展',
    modalTitle: '《痕迹木语》系列展览\n钱云可个展及青年群展',
    subtitle: '以时间年轮与刀刻手作肌理建立视觉语言',
    category: 'exhibition',
    categoryLabel: '展览主视觉 / 空间物料',
    period: '2026.03 – 2026.06',
    role: '主视觉策划 · 平面与展陈统筹',
    location: '杭州',
    outcome: '双展视觉系统完整落地',
    featured: true,
    summary:
      '为《痕迹木语》系列群展与个展构建连贯且有层次的主视觉系统。以木纹肌理、手作温度与当代画廊克制排版为核心，打通海报、导视及线上宣发的视觉一致性。',
    highlights: [
      '同时负责群展与个展两场展览的主视觉策划与设计，建立统一而具备变化张力的识别系统。',
      '将主视觉延展至主海报、导览折页、展签、现场桁架与线上推文物料。',
      '统筹印刷材质选型与现场安装呈现，保障线下展陈与线上传播高度一致。',
    ],
    deliverables: ['双展主视觉海报', '展陈导视与展签系统', '宣传折页与邀请函', '线上宣发长图与封面'],
    tools: ['InDesign', 'Illustrator', 'Photoshop', '摄影'],
    process: [
      { step: '策展转译', detail: '提炼“痕迹”与“木语”的材质线索，将触觉经验转化为平面图形节奏。' },
      { step: '字体秩序', detail: '平衡衬线标题的艺文气质与无衬线正文的清晰度，构建画廊级阅读体验。' },
      { step: '双展变奏', detail: '群展强调群体对话的叠合层次，个展转向聚焦克制的留白张力。' },
      { step: '印制监修', detail: '把控纸张肌理与油墨饱和度，使平面物料自然融入展厅木质光影环境。' },
    ],
    flowerColor: '#FBF8F1',
    flowerAccent: '#C61A18',
    artworkVariant: 'wood',
  },
  {
    id: 'zhe-gu-li-packaging',
    index: '03',
    shortLabel: '03 浙谷礼 · 包装设计',
    heroLabel: 'URBAN HERITAGE GIFT BOX',
    title: '城市风物系列礼盒设计',
    subtitle: '“衢州人请你 XX”地域礼盒的商业化视觉实践',
    category: 'packaging',
    categoryLabel: '品牌包装 / 商业转化',
    period: '2025.06 – 2025.10',
    role: '包装视觉设计 · 制作落地跟进',
    location: '杭州 / 衢州',
    outcome: '单款粉干礼盒累计售出 30,000+ 份',
    featured: true,
    summary:
      '负责“衢州人请你 XX”系列农文旅礼盒的包装视觉设计与印制落地。打破传统土特产刻板印象，用轻盈克制的插画构成与清晰信息层级兼顾品牌调性与开箱体验。',
    highlights: [
      '完成系列礼盒的结构配合、视觉系统、插画图形与文字规范设计。',
      '在保留地域烟火气的同时赋予现代伴手礼的明媚与精致感，提升馈赠价值。',
      '其中一款粉干礼盒累计售出 3w+，成功实现设计方案的商业转化。',
    ],
    deliverables: ['系列礼盒包装主视觉', '刀版结构与工艺文件', '开箱体验视觉物料', '电商及线下陈列延展'],
    tools: ['Illustrator', 'Photoshop', 'InDesign'],
    process: [
      { step: '品牌定位', detail: '从“热情待客的衢州人”出发，确立亲切而不失高级感的礼赠叙事。' },
      { step: '图形构建', detail: '提取粉干线条、谷物形态与印章红作为核心视觉符号，形成系列家族感。' },
      { step: '开箱节奏', detail: '规划外盒、内衬卡片与食用指南的层级顺序，兼顾实用与情感温度。' },
      { step: '打样落地', detail: '跟进印刷打样、烫印及材质测试，平衡成本控制与成品视觉质感。' },
    ],
    flowerColor: '#D92D2A',
    flowerAccent: '#F8B6D1',
    artworkVariant: 'packaging',
  },
  {
    id: 'lightstar-lamp',
    index: '04',
    shortLabel: '04 Lightstar 夯土灯具',
    heroLabel: 'LIGHTSTAR · RAMMED EARTH',
    title: 'Lightstar',
    subtitle: '以夯土肌理与星点透光构筑的氛围灯具',
    category: 'concept',
    categoryLabel: '产品设计 / 材质与光影',
    period: '2025.03 – 2025.05',
    role: '概念策划 · 材质实验与造型制作',
    location: '杭州',
    outcome: '实物原型完成 · 多场景摄影归档',
    featured: true,
    summary:
      '以建筑夯土工艺切入日常灯具设计，在厚重粗粝的梯台体量中凿刻错落孔洞与顶部出光口。通电后暖光自泥土毛孔与星点孔隙中渗出，让质朴的大地材质在居所、书桌与展厅中呈现出静谧而诗意的光影层次。',
    highlights: [
      '采用夯土拌合与分层压实工艺成型，保留天然骨料颗粒与不规则边缘肌理。',
      '依据星点节奏排布透光孔径与疏密关系，兼顾顶部柔和洗光与侧壁微光氛围。',
      '完成底座出线槽、内部光源装配与多空间陈设实拍验证，形成完整实物作品。',
    ],
    deliverables: ['灯具造型与孔位排布方案', '夯土配比与模具制作', '内部照明结构与接线装配', '多场景实物摄影归档'],
    tools: ['夯土工艺', 'Rhino', '手工制模', 'LED 暖光源', '摄影'],
    process: [
      { step: '材质实验', detail: '反复调配泥土、骨料与粘结比例，兼顾体量强度与温润粗粝的触感。' },
      { step: '模具成型', detail: '定制倒梯台木模并分层夯实填筑，底部预留隐藏式走线豁口与内腔空间。' },
      { step: '星点布光', detail: '在四个坡面手工定位大小渐变的透光孔，配合顶部开口形成内外双层光晕。' },
      { step: '场景验证', detail: '置于摄影棚、石材茶几、工作书桌与展台等不同语境，检验材质与光影氛围。' },
    ],
    flowerColor: '#D6A678',
    flowerAccent: '#FFF0C8',
    artworkVariant: 'lightstar',
  },
  {
    id: 'zhijiang-creative-park',
    index: '05',
    shortLabel: '05 之江创意园新媒体',
    heroLabel: 'ART CREATED HERE COLUMN',
    title: '“艺创于此”专栏运营',
    subtitle: '两年持续运营的园区文化访谈与视觉专栏',
    category: 'editorial',
    categoryLabel: '新媒体运营 / 版式视觉',
    period: '2022.06 – 2024.06',
    role: '新媒体运营 · 编辑摄影与排版',
    location: '杭州',
    outcome: '单篇阅读 2,000+ · 月均增粉 500+',
    featured: false,
    summary:
      '独立参与杭州之江创意园开发有限公司公众号“艺创于此”板块运营及园区活动视觉宣发，涵盖内容策划、实地人物访谈、现场摄影摄像与长图文排版制作。',
    highlights: [
      '连续两年深耕园区艺术与文创人物访谈，形成统一且具杂志感的公众号视觉风格。',
      '统筹图文节奏、封面图设计与活动海报延展，提升信息传播效率与品牌辨识度。',
      '实现单篇推送阅读量 2000+，月均粉丝增长 500+ 的稳定内容业绩。',
    ],
    deliverables: ['专题推送排版系统', '活动宣发海报与封面', '人物访谈纪实摄影', '园区视觉素材归档'],
    tools: ['Illustrator', 'Photoshop', 'XIUMI', '摄影摄像'],
    process: [
      { step: '选题访谈', detail: '走进园区工作室与主理人对谈，捕捉鲜活的创作细节与视觉瞬间。' },
      { step: '影像记录', detail: '围绕自然光与空间构图完成人像、器物及空间环境拍摄。' },
      { step: '排版编辑', detail: '运用清晰的留白比例与标题节奏，营造舒适流畅的移动端阅读体验。' },
      { step: '数据复盘', detail: '依据阅读与涨粉反馈迭代标题与封面视觉，持续提升打开率与传播度。' },
    ],
    flowerColor: '#F9B8D0',
    flowerAccent: '#0E763B',
    artworkVariant: 'magazine',
  },
  {
    id: 'one-city-architecture',
    index: '06',
    shortLabel: '06 零壹城市国际项目',
    heroLabel: 'BETWEEN PAPER: RESIDENCE',
    title: '纸间：艺术家个宅',
    subtitle: '以英文为工作语言参与方案推演与视觉呈现',
    category: 'concept',
    categoryLabel: '空间方案 / 视觉表达',
    period: '2023.07 – 2023.09',
    role: '建筑设计实习生',
    location: '杭州',
    outcome: '国际团队英文协作与方案迭代交付',
    featured: false,
    summary:
      '以英文作为工作语言协同推进方案沟通与设计落地。借助三维建模与实时渲染快速呈现多轮方案视觉效果。',
    highlights: [
      '直接参与国际项目管理与会议沟通，以英文高效推进跨团队方案反馈与落地。',
      '使用 Rhino / ArchCAD 完成方案体量与细节建模，保证图纸逻辑严谨。',
      '配合 D5 渲染呈现氛围与材质表现，依据团队评审意见快速迭代优化。',
    ],
    deliverables: ['方案体量与模型文件', 'D5 空间氛围渲染图', '汇报对比分析图', '英文协同会议记录'],
    tools: ['Rhino', 'ArchCAD', 'D5', '英语 CET-6'],
    process: [
      { step: '需求同步', detail: '跨时区整理英文项目 briefs 与修改清单，清晰拆解设计优先级。' },
      { step: '模型建构', detail: '高效搭建并优化建筑方案模型，快速验证多种空间组织可能。' },
      { step: '渲染表现', detail: '结合光线氛围与材质肌理输出高完成度视觉效果图辅助决策。' },
      { step: '反馈迭代', detail: '根据主创评审精准调整方案比例、开窗节奏与汇报图面叙事。' },
    ],
    flowerColor: '#F48BB9',
    flowerAccent: '#FCF8F0',
    artworkVariant: 'onecity',
  },
  {
    id: 'goa-architecture',
    index: '07',
    shortLabel: '07 GOA 大象设计实践',
    heroLabel: 'WUJIANG OLD TOWN RENEWAL',
    title: '苏州吴江古城改造 · 驻场协同',
    modalTitle: '苏州吴江古城改造\n驻场协同',
    subtitle: '严谨的施工图表达与多轮视觉讨论优化',
    category: 'concept',
    categoryLabel: '建筑设计 / 施工图与可视化',
    period: '2024.05 – 2024.09',
    role: '建筑设计实习生',
    location: '杭州',
    outcome: '驻场协作解决实际建造与视觉落地问题',
    featured: false,
    summary:
      '与驻场设计师团队紧密协作，围绕实际建造条件平衡设计美学与工程可行性。完成建筑方案建模、CAD 施工图绘制与 D5 渲染呈现。',
    highlights: [
      '与驻场设计师团队协同排查并解决实际建造环节中的节点与视觉细节问题。',
      '运用 Rhino / ArchCAD 深化建筑方案，并规范绘制 CAD 施工图纸。',
      '通过 D5 渲染高质量呈现空间效果，面向项目团队展示讨论并持续优化。',
    ],
    deliverables: ['方案深化三维模型', 'CAD 施工图绘制', 'D5 视觉渲染表达', '团队评审演示材料'],
    tools: ['Rhino', 'ArchCAD', 'CAD', 'D5'],
    process: [
      { step: '现场理解', detail: '结合驻场条件与建造约束，准确把握空间尺度与材料交接关系。' },
      { step: '图纸表达', detail: '以清晰精准的 CAD 制图语言保障设计意图顺畅传递至施工端。' },
      { step: '视觉校验', detail: '借助 D5 实时光影提前预判建成效果，减少偏差与返工。' },
      { step: '讨论优化', detail: '在多轮团队共创中保持敏捷迭代，持续打磨最终空间品质。' },
    ],
    flowerColor: '#EDE7DB',
    flowerAccent: '#0E763B',
    artworkVariant: 'goa',
  },
];

export const REDBOOK_NOTES: RedbookNote[] = [
  {
    id: 'note-intro',
    tag: '自我介绍',
    title: '国美建筑学在读，正在用视觉语言重构世界',
    coverVariant: 'portrait',
    likes: 1284,
    collected: 432,
    date: '2026-12',
    location: '中国美术学院 · 杭州',
    content: [
      '你好，我是江书妍，现就读于中国美术学院建筑艺术与理论硕士阶段，本科同样毕业于国美建筑艺术设计。',
      '从建筑空间走向平面与跨媒介视觉，我着迷于体量、光影、材质与秩序感——这些训练也自然地融入了我的汽车外观概念、展览主视觉、产品包装与版式实践中。',
      '期待与重视审美品味与落地能力的品牌、设计团队与创作者相遇。',
    ],
    highlights: ['概念策划 → 视觉落地完整链路', 'CET-6 可作为工作语言', '长期深耕视觉设计方向'],
  },
  {
    id: 'note-suv',
    tag: '项目笔记',
    title: '从草图到实体模型！我的广丰 SUV 获选啦',
    coverVariant: 'suv',
    likes: 946,
    collected: 318,
    date: '2026-11',
    location: '杭州 · 造型工作室',
    content: [
      '在 2026.08 – 2026.12 的广丰 SUV 外观设计竞赛中，我尝试把建筑构成里的“削切体块与流动光线”引入车身外观设计。',
      '最令人兴奋的时刻，是提案从评审中脱颖而出，获得实体模型制作的机会——平面与屏幕里的每一条棱线，终于要以真实的三维尺度出现在眼前。',
    ],
    highlights: ['造型概念策划与形态推演', '获选进入实体模型制作'],
    linkedProjectId: 'gac-toyota-suv',
  },
  {
    id: 'note-wood',
    tag: '展览视觉',
    title: '《痕迹木语》群展 × 个展主视觉延展全记录',
    coverVariant: 'wood',
    likes: 812,
    collected: 274,
    date: '2026-06',
    location: '杭州 · 展厅现场',
    content: [
      '两场连续的展览——一场群展、一场个展，如何在保持统一视觉基因的前提下做出情绪上的递进？',
      '我围绕木头被时间雕刻的“痕迹”展开图形试验，并统筹海报、导视、折页和线上宣发的每一处细节，让观众从手机屏幕一路走进展厅都有一致的感官氛围。',
    ],
    highlights: ['双展统一视觉语言建立', '线上线下全物料统筹'],
    linkedProjectId: 'wood-traces-exhibition',
  },
  {
    id: 'note-packaging',
    tag: '商业落地',
    title: '卖爆 3w+ 份！“衢州人请你 XX”礼盒包装复盘',
    coverVariant: 'packaging',
    likes: 1620,
    collected: 695,
    date: '2025-10',
    location: '衢州 / 杭州',
    content: [
      '做“浙谷礼”系列包装时，我一直思考一个问题：怎样让地域伴手礼既真诚有烟火气，又让人拎在手里觉得明媚、高级、愿意分享？',
      '最终我们以清爽的版式节奏和有记忆点的插画符号串联全系列。其中一款粉干礼盒累计售出 3w+ 份，让我深刻体会到好设计如何真正推动商业转化。',
    ],
    highlights: ['系列包装视觉与印制落地', '粉干礼盒累计售出 3w+'],
    linkedProjectId: 'zhe-gu-li-packaging',
  },
  {
    id: 'note-lightstar',
    tag: '产品设计',
    title: '把夯土变成会呼吸的星空：我的灯具作品 Lightstar',
    coverVariant: 'lightstar',
    likes: 1126,
    collected: 488,
    date: '2025-05',
    location: '杭州 · 材料实验室',
    content: [
      'Lightstar 是一盏以夯土工艺手工筑成的氛围灯具，粗粝稳重的梯台体量里藏着错落排布的星点透光孔洞。',
      '点亮后，暖光从泥土孔隙与顶部开口轻轻渗出，在书桌、石材茶几与展厅的不同语境下，呈现安静而富有温度的光影层次。',
    ],
    highlights: ['夯土分层压实与手工孔位排布', '多场景实物摄影归档'],
    linkedProjectId: 'lightstar-lamp',
  },
  {
    id: 'note-zhijiang',
    tag: '运营实战',
    title: '在之江创意园做新媒体 2 年，单篇 2000+ 的秘诀',
    coverVariant: 'zhijiang',
    likes: 653,
    collected: 241,
    date: '2024-06',
    location: '杭州之江创意园',
    content: [
      '2022.06 – 2024.06 期间，我负责公众号“艺创于此”板块运营和园区活动视觉宣发。',
      '从前期约访、文稿编辑、现场摄影摄像，到 XIUMI 排版发布，我习惯用平面设计师的视角去审视每一屏手机画面，最终沉淀出单篇阅读量 2000+、月均粉丝增长 500+ 的稳定成绩。',
    ],
    highlights: ['两年公众号独立内容运维', '单篇 2000+ · 月均涨粉 500+'],
    linkedProjectId: 'zhijiang-creative-park',
  },
  {
    id: 'note-onecity',
    tag: '实习碎片',
    title: '零壹城市 & GOA 大象设计，两次建筑实习给我的礼物',
    coverVariant: 'onecity',
    likes: 738,
    collected: 290,
    date: '2024-09',
    location: '杭州',
    content: [
      '在零壹城市，我用英文作为工作语言参与国际项目管理；在 GOA 大象设计，我与驻场团队一起解决实际建造问题。',
      '两段经历共同教会我：再好的概念都离不开清晰的图纸表达、快速的 D5 渲染验证以及跨职能沟通中的同理心与执行力。',
    ],
    highlights: ['国际项目英文协同推进', 'Rhino / ArchCAD / CAD / D5'],
    linkedProjectId: 'one-city-architecture',
  },
  {
    id: 'note-caa',
    tag: '校园荣誉',
    title: '国美本科到学硕：奖学金与“未来杯”二等奖',
    coverVariant: 'caa',
    likes: 589,
    collected: 164,
    date: '2025-09',
    location: '中国美术学院',
    content: [
      '2020.09 – 2025.07 完成本科学习，2025.09 起继续攻读建筑艺术与理论学硕。',
      '在校期间曾获一、二等学业奖学金、“三好学生”，并在 2023 年获得中国生产力协会主办的“未来杯”互联网创新创业大赛二等奖。',
    ],
    highlights: ['一、二等学业奖学金', '“未来杯”创新创业大赛二等奖'],
  },
];

export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    index: '01',
    title: '我擅长什么 · 跨媒介概念造型',
    question: 'What I excel at',
    description:
      '依托中国美术学院建筑艺术设计背景，拥有扎实的体量构成、光影与色彩秩序感，能够自由穿梭于汽车外观概念、展览主视觉与产品包装之间，打造兼具辨识度与艺文气质的视觉语言。',
    proof: '覆盖汽车外观概念、双展主视觉、农文旅礼盒与新媒体专栏四类媒介',
    methods: ['概念提炼与叙事', '形态与构成推演', '主视觉系统建立'],
  },
  {
    index: '02',
    title: '如何工作 · 全链路推进落地',
    question: 'How I work',
    description:
      '不止停留在漂亮的屏幕效果，更重视设计能否真正被制造、被印刷、被看见。习惯从策略梳理出发，经过快速原型/建模/打样验证，直到实物与线上传播保持统一水准。',
    proof: '广丰 SUV 获选实体模型制作 · 浙谷礼粉干礼盒累计售出 3w+ 份',
    methods: ['草图与三维验证', '材质工艺与印前把控', '线上线下一致延展'],
  },
  {
    index: '03',
    title: '能解决什么 · 双语协作与表达',
    question: 'Problems I solve',
    description:
      '擅长把复杂的设计意图转化为客户与跨职能团队容易理解的视觉叙事。具备国际项目全英文协作经验，以及两年独立新媒体编辑运营沉淀，打通“做出好作品”与“讲好作品故事”的壁垒。',
    proof: '英语 CET-6 工作语言 · 公众号单篇阅读 2000+ · 月均增粉 500+',
    methods: ['双语项目沟通', '提案汇报与 PPT 叙事', '摄影与内容传播'],
  },
  {
    index: '04',
    title: '可靠协作 · 组织统筹与抗压',
    question: 'Why collaborate with me',
    description:
      '连续四年担任学生骨干与社团负责人，熟悉多线并行的时间管理与跨角色沟通。在节奏紧凑的竞赛、展览节点或驻场项目中，能够稳定输出高质量方案并推动团队达成共识。',
    proof: '筹办 40+ 场校级活动 · 累计覆盖 18,000+ 参与人次',
    methods: ['节点拆解与排期', '团队协调与反馈迭代', '高强度交付稳定性'],
  },
];

export const WORKFLOW_STEPS = [
  { index: '01', title: '洞察与命题', detail: '拆解品牌调性、受众情绪与场地/工艺限制，确立核心视觉切入点。' },
  { index: '02', title: '概念与形态', detail: '通过手绘草图、空间构成或三维模型快速发散，寻找独特记忆符号。' },
  { index: '03', title: '视觉与延展', detail: '建立字体、色彩、版式与图形规范，同步完成多触点物料应用。' },
  { index: '04', title: '打样与落地', detail: '跟进印刷打样、实体模型制作或线上排版发布，确保成品精准还原。' },
];
