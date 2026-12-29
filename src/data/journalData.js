/**
 * Qundao Native · Articles Data Source (/journal)
 * PR-006 v5 · Claude / Anthropic Editorial Architecture
 *
 * Clean, zero-fabrication trilingual (zh-HK / zh-CN / en) editorial array.
 * To add or replace an article, edit JOURNAL_ISSUES below.
 * Cover modes:
 *   - { type: 'photo', src: '/images/...', fig: '...', alt: { ... } }
 *   - { type: 'geometric', variant: 'workshop-grid', fig: '...', alt: { ... } }
 */

export const JOURNAL_CATEGORIES = [
  { id: 'all', label: { 'zh-HK': '全部', 'zh-CN': '全部', en: 'All' } },
  { id: 'field-recap', label: { 'zh-HK': '深度復盤', 'zh-CN': '深度复盘', en: 'Field Recaps' } },
  { id: 'playbook', label: { 'zh-HK': '實戰方法論', 'zh-CN': '实战方法论', en: 'Playbooks' } },
  { id: 'community', label: { 'zh-HK': '社群觀察', 'zh-CN': '社群观察', en: 'Community' } },
];

export const JOURNAL_META = {
  eyebrow: '03 / ARTICLES',
  title: {
    'zh-HK': '深度手記',
    'zh-CN': '深度手记',
    en: 'Articles',
  },
  subtitle: {
    'zh-HK': '由主理人與在港實踐者執筆的現場復盤、實戰方法論與社群觀察。',
    'zh-CN': '由主理人与在港实践者执笔的现场复盘、实战方法论与社群观察。',
    en: 'Field recaps, hands-on playbooks, and editorial dispatches from Hong Kong builders.',
  },
  featuredLabel: {
    'zh-HK': '頭條特稿 · FEATURED',
    'zh-CN': '头条特稿 · FEATURED',
    en: 'FEATURED ESSAY',
  },
  gridHeading: {
    'zh-HK': '精選刊載',
    'zh-CN': '精选刊载',
    en: 'Latest Dispatches',
  },
  archiveHeading: {
    'zh-HK': '全部編年歸檔',
    'zh-CN': '全部编年归档',
    en: 'Chronological Archive',
  },
};

export const JOURNAL_ISSUES = [
  {
    id: 'why-an-archipelago-in-hong-kong',
    featured: true,
    issueNo: 'ISSUE 00',
    category: 'community',
    date: '2026.12.29',
    readTime: {
      'zh-HK': '4 分鐘',
      'zh-CN': '4 分钟',
      en: '4 min read',
    },
    author: {
      'zh-HK': '群島編輯部 · 香港銅鑼灣',
      'zh-CN': '群岛编辑部 · 香港铜锣湾',
      en: 'Qundao Editorial Desk · Causeway Bay',
    },
    title: {
      'zh-HK': '為什麼在 AI 時代，我們要在香港做一座群島？',
      'zh-CN': '为什么在 AI 时代，我们要在香港做一座群岛？',
      en: 'Why Build an Archipelago in Hong Kong in the Age of AI?',
    },
    subtitle: {
      'zh-HK': '創刊號編者按：從第一場銅鑼灣週三夜談到第五期滿場，我們為什麼為線下現場留下一本安靜的出版物。',
      'zh-CN': '创刊号编者按：从第一场铜锣湾周三夜谈到第五期满场，我们为什么为线下现场留下一本安静的出版物。',
      en: 'Inaugural editorial note: from our first Wednesday evening in Causeway Bay to five full-house editions, why an offline builder community keeps a quiet journal.',
    },
    excerpt: {
      'zh-HK': '線下見面的熱度總會隨夜晚散去，而那些真正改寫我們工作與思考方式的瞬間值得被準確記錄。這篇創刊編者按寫清楚群島 Native 的起點、邊界，以及我們為何在香港堅持高信任線下場域。',
      'zh-CN': '线下见面的热度总会随夜晚散去，而那些真正改写我们工作与思考方式的瞬间值得被准确记录。这篇创刊编者按写清楚群岛 Native 的起点、边界，以及我们为何在香港坚持高信任线下场域。',
      en: 'The warmth of an evening gathering fades, yet the insights that reshape how we build deserve calm, durable documentation. Our inaugural note sets out why Qundao Native exists in Hong Kong.',
    },
    cover: {
      type: 'photo',
      src: '/images/event-after-chat.jpg',
      fig: 'FIG.00 · CAUSEWAY BAY · HONG KONG',
      alt: {
        'zh-HK': '香港銅鑼灣群島現場交流實拍',
        'zh-CN': '香港铜锣湾群岛现场交流实拍',
        en: 'Qundao Native evening gathering in Causeway Bay, Hong Kong',
      },
    },
    relatedStage: 'manifesto',
    relatedLabel: {
      'zh-HK': '閱讀完整 01 品牌宣言 →',
      'zh-CN': '阅读完整 01 品牌宣言 →',
      en: 'Read the Full Manifesto →',
    },
    blocks: [
      {
        type: 'paragraph',
        text: {
          'zh-HK': '2026 年秋天，我們在銅鑼灣點亮了群島第一場週三晚聚會。當時並沒有宏大的商業計劃，只有一個很直接的念頭：身邊越來越多在香港工作、讀書、創業的年輕人每天都在用 AI 寫代碼、做內容、改工作流，但大家大多各自坐在螢幕前，像一座座彼此聽不見訊號的孤島。',
          'zh-CN': '2026 年秋天，我们在铜锣湾点亮了群岛第一场周三晚聚会。当时并没有宏大的商业计划，只有一个很直接的念头：身边越来越多在香港工作、读书、创业的年轻人每天都在用 AI 写代码、做内容、改工作流，但大家大多各自坐在屏幕前，像一座座彼此听不见信号的孤岛。',
          en: 'In autumn 2026 we hosted our first Wednesday gathering in Causeway Bay. There was no grand commercial plan—only a clear observation: more young professionals, students, and founders across Hong Kong were building daily with AI, yet almost everyone sat alone behind a screen like an isolated island.',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '五期之後，從首期 AI × 自媒體現場開源剪視頻 Skill，到 Vol.02 首次開放麥、Vol.03 23 人滿座實操 Workshop、Vol.04 八位跨行業實踐者深挖真實工作流，再到 Vol.05 聖誕特別場 24 人滿場——我們越來越確認，這座城市最缺的不是又一場販賣焦慮的活動，而是一個卸下頭銜、能把半成品直接攤在桌上討論的真實場域。',
          'zh-CN': '五期之后，从首期 AI × 自媒体现场开源剪视频 Skill，到 Vol.02 首次开放麦、Vol.03 23 人满座实操 Workshop、Vol.04 八位跨行业实践者深挖真实工作流，再到 Vol.05 圣诞特别场 24 人满场——我们越来越确认，这座城市最缺的不是又一场贩卖焦虑的活动，而是一个卸下头衔、能把半成品直接摊在桌上讨论的真实场域。',
          en: 'Five editions later—from open-sourcing a video workflow Skill on Night One, to our Vol.02 Open Mic, a 23-seat hands-on Workshop in Vol.03, eight cross-industry builders in Vol.04, and a 24-seat holiday special in Vol.05—one conviction stands out: Hong Kong does not need another anxiety-driven pitch room, but a high-trust table where real work can be shared candidly.',
        },
      },
      {
        type: 'heading',
        text: {
          'zh-HK': '為什麼要為線下社群做一個安靜的手記頻道',
          'zh-CN': '为什么要为线下社群做一个安静的手记频道',
          en: 'Why Keep a Quiet Publication for an Offline Community',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '短視頻和朋友圈很容易留住氣氛，卻很難留住思考的細節。一場兩小時的夜晚過去，有人講透了多 Agent 的「審做分離」治理邏輯，有人把舊系統的欄位映射方法拆得一清二楚——如果不把它們平靜、準確地寫成文章，這些來自真實一線的經驗很快就會被下一波資訊流淹沒。',
          'zh-CN': '短视频和朋友圈很容易留住气氛，却很难留住思考的细节。一场两小时的夜晚过去，有人讲透了多 Agent 的「审做分离」治理逻辑，有人把旧系统的字段映射方法拆得一清二楚——如果不把它们平静、准确地写成文章，这些来自真实一线的经验很快就会被下一波信息流淹没。',
          en: 'Social clips capture atmosphere, not nuance. In a two-hour session, someone might articulate how they govern multi-agent review loops, or how they mapped legacy operational data from scratch. Without calm editorial documentation, those firsthand lessons vanish under the next week of feeds.',
        },
      },
      {
        type: 'quote',
        text: {
          'zh-HK': '我們相信，人與人之間的溫暖始終無價。在這個時代，尤其如此。',
          'zh-CN': '我们相信，人与人之间的温暖始终无价。在这个时代，尤其如此。',
          en: 'We believe human warmth remains priceless. In this era, more than ever.',
        },
        cite: {
          'zh-HK': '群島 Native · 品牌宣言',
          'zh-CN': '群岛 Native · 品牌宣言',
          en: 'Qundao Native · Brand Manifesto',
        },
      },
      {
        type: 'heading',
        text: {
          'zh-HK': '三個欄目，一條不變的編輯底線',
          'zh-CN': '三个栏目，一条不变的编辑底线',
          en: 'Three Desks, One Editorial Standard',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '「深度復盤」還原 AI Night Club 與開放麥的真實分享脈絡，嚴格尊重每位在港實踐者的隱私邊界；「實戰方法論」沉澱可複現的 Workshop 設計與開源工作流；「社群觀察」記錄技術進入真實生活與協作關係後的長期變化。我們不寫空洞通稿，也絕不在文章裡植入硬廣。',
          'zh-CN': '「深度复盘」还原 AI Night Club 与开放麦的真实分享脉络，严格尊重每位在港实践者的隐私边界；「实战方法论」沉淀可复现的 Workshop 设计与开源工作流；「社群观察」记录技术进入真实生活与协作关系后的长期变化。我们不写空洞通稿，也绝不在文章里植入硬广。',
          en: 'Field Recaps preserve real insights from AI Night Club while honoring every participant’s privacy; Playbooks document reproducible workshops and open-source workflows; Community reflects on how technology reshapes human collaboration in Hong Kong. No PR fluff, no stealth pitches.',
        },
      },
      {
        type: 'callout',
        label: {
          'zh-HK': '創刊注記',
          'zh-CN': '创刊注记',
          en: 'EDITORIAL NOTE',
        },
        text: {
          'zh-HK': '如果你也在香港親手用 AI 做產品、跑工作流或沉澱開源工具，歡迎經由 04 連結頁與編輯部聯絡，把真實的一線實踐寫成下一篇手記。',
          'zh-CN': '如果你也在香港亲手用 AI 做产品、跑工作流或沉淀开源工具，欢迎经由 04 连接页与编辑部联络，把真实的一线实践写成下一篇手记。',
          en: 'Building real workflows, tools, or experiments in Hong Kong? Reach the editorial desk via 04 Connect to contribute your firsthand notes.',
        },
      },
    ],
  },
  {
    id: 'vol-04-hk-practitioners-live-workflows',
    featured: false,
    issueNo: 'ISSUE 01',
    category: 'field-recap',
    statusBadge: {
      'zh-HK': '現場紀要 · 持續增補',
      'zh-CN': '现场纪要 · 持续增补',
      en: 'Field Digest · Ongoing',
    },
    date: '2026.12.08',
    readTime: {
      'zh-HK': '7 分鐘',
      'zh-CN': '7 分钟',
      en: '7 min read',
    },
    author: {
      'zh-HK': '群島編輯部 · Vol.04 現場整理',
      'zh-CN': '群岛编辑部 · Vol.04 现场整理',
      en: 'Qundao Editorial Desk · Vol.04 Notes',
    },
    title: {
      'zh-HK': 'Vol.04 現場復盤：不同行業的香港實踐者，如何把 AI 接進真實工作流？',
      'zh-CN': 'Vol.04 现场复盘：不同行业的香港实践者，如何把 AI 接进真实工作流？',
      en: 'Vol.04 Field Recap: How Hong Kong Practitioners Wire AI into Real Workflows',
    },
    subtitle: {
      'zh-HK': '整理自 2026.12.02 銅鑼灣 Vol.04 AI 自由分享夜：八位來自法律金融、保險、實業、算法與醫藥投研的在港實踐者，拆解不談空話的真實系統。',
      'zh-CN': '整理自 2026.12.02 铜锣湾 Vol.04 AI 自由分享夜：八位来自法律金融、保险、实业、算法与医药投研的在港实践者，拆解不谈空话的真实系统。',
      en: 'Distilled from Vol.04 Open Mic (Dec 2, 2026): eight Hong Kong practitioners across law, finance, insurance, manufacturing, ML, and biotech research share systems actually running in production.',
    },
    excerpt: {
      'zh-HK': '沒有一場分享停留在「模型跑分」。從用 Notion 做唯一底座的個人系統、零代碼打樣 60 款瓷器桌遊、停用舊 ERP 的珠寶企業重構，到「組長制 + 審做分離」的多 Agent 治理，這晚濃縮了香港一線最真實的落地切片。',
      'zh-CN': '没有一场分享停留在「模型跑分」。从用 Notion 做唯一底座的个人系统、零代码打样 60 款瓷器桌游、停用旧 ERP 的珠宝企业重构，到「组长制 + 审做分离」的多 Agent 治理，这晚浓缩了香港一线最真实的落地切片。',
      en: 'Not a single talk dwelled on abstract benchmarks. From Notion-backed personal OS designs and zero-code tabletop prototyping to replacing a legacy ERP and governing multi-agent teams, Vol.04 mapped real production patterns.',
    },
    cover: {
      type: 'photo',
      src: '/images/event-open-mic-night.jpg',
      fig: 'FIG.04 · CAUSEWAY BAY · VOL.04 OPEN MIC',
      alt: {
        'zh-HK': 'Vol.04 銅鑼灣 AI 自由分享夜現場實拍',
        'zh-CN': 'Vol.04 铜锣湾 AI 自由分享夜现场实拍',
        en: 'Vol.04 AI Open Mic Night in Causeway Bay',
      },
    },
    relatedStage: 'field-notes',
    relatedLabel: {
      'zh-HK': '查看 02 現場檔案與實拍圖庫 →',
      'zh-CN': '查看 02 现场档案与实拍图库 →',
      en: 'Explore 02 Event Gallery →',
    },
    blocks: [
      {
        type: 'paragraph',
        text: {
          'zh-HK': '2026 年 12 月 2 日晚，八位來自不同行業的在港實踐者圍坐在銅鑼灣同一張桌前，每人用十分鐘拆解自己真正在日常運轉的 AI 系統。出於對金融、法律、保險與醫療等受監管行業參與者的隱私尊重，本文按社群三級脫敏原則整理出其中最具共性的四類實踐模式，不公開個人工作機構與未授權敏感畫面。',
          'zh-CN': '2026 年 12 月 2 日晚，八位来自不同行业的在港实践者围坐在铜锣湾同一张桌前，每人用十分钟拆解自己真正在日常运转的 AI 系统。出于对金融、法律、保险与医疗等受监管行业参与者的隐私尊重，本文按社群三级脱敏原则整理出其中最具共性的四类实践模式，不公开个人工作机构与未授权敏感画面。',
          en: 'On the evening of December 2, 2026, eight practitioners from disparate fields sat around one table in Causeway Bay for ten-minute walkthroughs of AI systems they run daily. Respecting participant privacy across regulated Hong Kong industries, this digest synthesizes four recurring architectural patterns without exposing employers or sensitive interfaces.',
        },
      },
      {
        type: 'heading',
        text: {
          'zh-HK': '一、個人底座與「允許噪聲」的財務系統',
          'zh-CN': '一、个人底座与「允许噪声」的财务系统',
          en: '1. Unified Personal Knowledge Bases & Noise-Tolerant Quant Systems',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '一位法律與金融領域實踐者分享了如何用 Notion 作為唯一底層數據庫，將手機語音、網頁對話與本地編程工具三個入口全部打通，讓日常靈感、工作復盤與健康記錄自動沉澱，並強調系統必須「留足冗餘」，不要淪為數據的奴隸。同場主持人則現場開源了「人生財務投研 Skill」——通過本地帳單與標準化腳本自動生成 14 頁個人量化檢視報告，以「允許適度噪聲、服務長期決策」替代難以堅持的手動記帳。',
          'zh-CN': '一位法律与金融领域实践者分享了如何用 Notion 作为唯一底层数据库，将手机语音、网页对话与本地编程工具三个入口全部打通，让日常灵感、工作复盘与健康记录自动沉淀，并强调系统必须「留足冗余」，不要沦为数据的奴隶。同场主持人则现场开源了「人生财务投研 Skill」——通过本地账单与标准化脚本自动生成 14 页个人量化检视报告，以「允许适度噪声、服务长期决策」替代难以坚持的手动记账。',
          en: 'A legal-and-finance practitioner demonstrated wiring mobile voice capture, browser chats, and local coding tools into a single Notion database so weekly reflections surface cross-domain connections while intentionally leaving room for life’s spontaneity. Later that night, the host open-sourced the Life Quant Skill—turning local transaction sheets into a structured 14-page financial review built for decision clarity rather than perfectionist bookkeeping.',
        },
      },
      {
        type: 'heading',
        text: {
          'zh-HK': '二、非技術背景與傳統實業的直接落地',
          'zh-CN': '二、非技术背景与传统实业的直接落地',
          en: '2. Zero-Code Prototyping & Traditional Enterprise Rebuilds',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '當晚最打破刻板印象的兩場分享都來自非純軟件領域：一位香港保險從業者把工具鏈收斂到「分析 + 執行 + 美術」三個主力工具，純靠自然語言完成 7 個角色、60 款瓷器色系的景德鎮文化桌遊規則測算、批量出圖與實體打樣，已進入賽事孵化階段。另一位深耕珠寶實業的分享者則借鑒本體論梳理約 70 人團隊的業務欄位，從零自建財務與進銷存一體化系統，直接停用按人頭計費的舊 ERP，讓員工在聊天框即可認款查帳，同時保留全操作留痕以滿足資金審計要求。',
          'zh-CN': '当晚最打破刻板印象的两场分享都来自非纯软件领域：一位香港保险从业者把工具链收敛到「分析 + 执行 + 美术」三个主力工具，纯靠自然语言完成 7 个角色、60 款瓷器色系的景德镇文化桌游规则测算、批量出图与实体打样，已进入赛事孵化阶段。另一位深耕珠宝实业的分享者则借鉴本体论梳理约 70 人团队的业务字段，从零自建财务与进销存一体化系统，直接停用按人头计费的旧 ERP，让员工在聊天框即可认款查账，同时保留全操作留痕以满足资金审计要求。',
          en: 'Two standout demos came entirely outside traditional software teams. An insurance practitioner narrowed their stack to three core tools and used pure natural language to spec, illustrate, and physically prototype a 60-color Jingdezhen ceramic board game now in incubation. Meanwhile, a builder from a 70-person jewelry business applied ontology-style field mapping to replace a costly legacy ERP with a chat-driven inventory and finance core featuring full audit trails.',
        },
      },
      {
        type: 'heading',
        text: {
          'zh-HK': '三、可控分鏡、多 Agent 治理與本地資訊終端',
          'zh-CN': '三、可控分镜、多 Agent 治理与本地资讯终端',
          en: '3. Controlled Storyboards, Multi-Agent Governance & Local Terminals',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '在更偏工程與創作深水區，三位實踐者給出了一致的「可控性」答案：影像創作者 Lauren 用「15 秒三段分鏡表 + 無限畫布逐幕鎖定視覺資產」告別抽卡式返工；算法工程師把 17 個 Bot 收斂為三大實戰組，定下「組長制」與「做事的不能審自己的事」兩條鐵律，每次返工都把防錯經驗寫成新 Skill；賣方醫藥投研從業者則用團隊本地 Mac mini 輪詢權威官源與監管進展，並總結出對抗 AI 過度防禦的關鍵習慣——先要求 AI 講清方案，確認後再動手寫代碼。',
          'zh-CN': '在更偏工程与创作深水区，三位实践者给出了一致的「可控性」答案：影像创作者 Lauren 用「15 秒三段分镜表 + 无限画布逐幕锁定视觉资产」告别抽卡式返工；算法工程师把 17 个 Bot 收敛为三大实战组，定下「组长制」与「做事的不能审自己的事」两条铁律，每次返工都把防错经验写成新 Skill；卖方医药投研从业者则用团队本地 Mac mini 轮询权威官源与监管进展，并总结出对抗 AI 过度防御的关键习惯——先要求 AI 讲清方案，确认后再动手写代码。',
          en: 'On the engineering and media frontier, controllability was the shared theme. Creator Lauren replaced blind video generation with three-act storyboards and locked visual assets on an infinite canvas. An ML engineer pruned 17 bots into three squads governed by team leads, strict maker-checker separation, and post-mortem Skills. A healthcare equity analyst moved official regulatory polling onto a local Mac mini—and enforced a simple coding rule: always review the AI’s plan before letting it write code.',
        },
      },
      {
        type: 'quote',
        text: {
          'zh-HK': '多 Agent 用到深處不是提示詞技巧，而是管理學；把重複勞動交給 Bot，人保留「做或不做」的自主判斷權。',
          'zh-CN': '多 Agent 用到深处不是提示词技巧，而是管理学；把重复劳动交给 Bot，人保留「做或不做」的自主判断权。',
          en: 'At depth, multi-agent systems are not about prompt tricks—they are about organizational design. Delegate repetition to bots, and guard human judgment over what deserves to be built.',
        },
        cite: {
          'zh-HK': 'Vol.04 在港工程師現場共識 · 2026.12.02',
          'zh-CN': 'Vol.04 在港工程师现场共识 · 2026.12.02',
          en: 'Vol.04 Hong Kong Engineering Consensus · Dec 2, 2026',
        },
      },
      {
        type: 'callout',
        label: {
          'zh-HK': '現場紀要 · 持續增補',
          'zh-CN': '现场纪要 · 持续增补',
          en: 'FIELD DIGEST · ONGOING',
        },
        text: {
          'zh-HK': '本文為 Vol.04 八人分享第一階段脫敏復盤；後續經講者本人逐篇授權後，單個案例的開源工具鏈與工作流圖解將持續增補更新。',
          'zh-CN': '本文为 Vol.04 八人分享第一阶段脱敏复盘；后续经讲者本人逐篇授权后，单个案例的开源工具链与工作流图解将持续增补更新。',
          en: 'This is the Phase-1 privacy-checked synthesis of Vol.04. Individual toolchains and architecture diagrams will be expanded here as speakers grant item-level consent.',
        },
      },
    ],
  },
  {
    id: 'vol-02-first-open-mic-seven-builders',
    featured: false,
    issueNo: 'ISSUE 02',
    category: 'field-recap',
    date: '2026.11.15',
    readTime: {
      'zh-HK': '5 分鐘',
      'zh-CN': '5 分钟',
      en: '5 min read',
    },
    author: {
      'zh-HK': '群島編輯部 · Vol.02 回顧',
      'zh-CN': '群岛编辑部 · Vol.02 回顾',
      en: 'Qundao Editorial Desk · Vol.02 Notes',
    },
    title: {
      'zh-HK': 'Vol.02 首次開放麥回顧：當 7 位跨行業 AI Native 坐在同一張桌前',
      'zh-CN': 'Vol.02 首次开放麦回顾：当 7 位跨行业 AI Native 坐在同一张桌前',
      en: 'Vol.02 First Open Mic: Seven Cross-Industry AI Builders Around One Table',
    },
    subtitle: {
      'zh-HK': '不設講台、免強制 PPT、取消冗長寒暄——Vol.02 如何跑通群島標誌性的 AI Night Club 開放麥節奏。',
      'zh-CN': '不设讲台、免强制 PPT、取消冗长寒暄——Vol.02 如何跑通群岛标志性的 AI Night Club 开放麦节奏。',
      en: 'No stage hierarchy, slides optional, zero stiff icebreakers—how Vol.02 established the signature Open Mic rhythm behind AI Night Club.',
    },
    excerpt: {
      'zh-HK': '傳統技術聚會最容易變成「一人在台上念投影片、二十人在台下滑手機」。Vol.02 我們第一次徹底改用開放麥：7 位不同行業實踐者輪番在十餘分鐘內亮出真正在跑的自研小工具，把距離感一次拆掉。',
      'zh-CN': '传统技术聚会最容易变成「一人在台上念投影片、二十人在台下滑手机」。Vol.02 我们第一次彻底改用开放麦：7 位不同行业实践者轮番在十余分钟内亮出真正在跑的自研小工具，把距离感一次拆掉。',
      en: 'Conventional tech meetups often turn into one person reading slides while twenty scroll their phones. In Vol.02 we flipped the room to Open Mic: seven cross-industry practitioners demoing live tools in crisp ten-minute slots.',
    },
    cover: {
      type: 'photo',
      src: '/images/event-vol02-open-mic.jpg',
      fig: 'FIG.02 · CAUSEWAY BAY · VOL.02 OPEN MIC',
      alt: {
        'zh-HK': 'Vol.02 首次開放麥 7 位跨行業 AI Native 現場實拍',
        'zh-CN': 'Vol.02 首次开放麦 7 位跨行业 AI Native 现场实拍',
        en: 'Vol.02 First Open Mic with 7 cross-industry AI builders in Causeway Bay',
      },
    },
    relatedStage: 'field-notes',
    relatedLabel: {
      'zh-HK': '在 02 現場圖庫查看 Vol.02 原圖 →',
      'zh-CN': '在 02 现场图库查看 Vol.02 原图 →',
      en: 'View Vol.02 Photo in 02 Gallery →',
    },
    blocks: [
      {
        type: 'paragraph',
        text: {
          'zh-HK': '辦完第一期之後，我們立刻做了一次復盤：如果只靠一位主講獨撐全場，再好的主題也容易滑向單向宣講——聽眾很難開口打斷，真正帶著難題來現場的人反而沒機會亮出自己的探索。於是 2026 年 11 月 11 日的 Vol.02，我們做了一次關鍵改版：把整晚徹底交給「開放麥（Open Mic）」。',
          'zh-CN': '办完第一期之后，我们立刻做了一次复盘：如果只靠一位主讲独撑全场，再好的主题也容易滑向单向宣讲——听众很难开口打断，真正带着难题来现场的人反而没机会亮出自己的探索。于是 2026 年 11 月 11 日的 Vol.02，我们做了一次关键改版：把整晚彻底交给「开放麦（Open Mic）」。',
          en: 'Right after Issue 01, we spotted a classic trap: even a strong single speaker quietly tilts a room into passive listening, leaving practitioners in the audience with little space to surface their own work. For Vol.02 on November 11, 2026, we rebuilt the evening around Open Mic.',
        },
      },
      {
        type: 'heading',
        text: {
          'zh-HK': '把規則壓到最薄，把信噪比拉到最高',
          'zh-CN': '把规则压到最薄，把信噪比拉到最高',
          en: 'Minimal Rules, Maximum Signal-to-Noise',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '那晚共有 7 位來自不同行業的 AI Native 實踐者坐上分享位。我們只定了三條極簡約定：第一，不強制做精美 PPT，直接打開真實工具、瀏覽器或終端機現場演示；第二，每人嚴格控制在十餘分鐘，把「踩過什麼坑」講得和「跑通了什麼」一樣坦誠；第三，隨時歡迎跨行業追問，不留到散場才交換客套。',
          'zh-CN': '那晚共有 7 位来自不同行业的 AI Native 实践者坐上分享位。我们只定了三条极简约定：第一，不强制做精美 PPT，直接打开真实工具、浏览器或终端机现场演示；第二，每人严格控制在十余分钟，把「踩过什么坑」讲得和「跑通了什么」一样坦诚；第三，随时欢迎跨行业追问，不留到散场才交换客套。',
          en: 'Seven builders from distinct industries took the floor under three lean norms: no polished deck required—open the live app or terminal directly; keep each share tight around ten minutes with equal honesty about failures and wins; and welcome immediate cross-disciplinary questions on the spot.',
        },
      },
      {
        type: 'quote',
        text: {
          'zh-HK': '當第一位分享者合上投影片、直接切出自己日常在跑的腳本與半成品時，整張桌子的對話密度瞬間就變了。',
          'zh-CN': '当第一位分享者合上投影片、直接切出自己日常在跑的脚本与半成品时，整张桌子的对话密度瞬间就变了。',
          en: 'The moment the first speaker closed their slides and pulled up a live script they actually run every morning, the honesty of the entire room shifted.',
        },
        cite: {
          'zh-HK': 'Vol.02 現場觀察 · 香港銅鑼灣',
          'zh-CN': 'Vol.02 现场观察 · 香港铜锣湾',
          en: 'Vol.02 Field Observation · Causeway Bay',
        },
      },
      {
        type: 'heading',
        text: {
          'zh-HK': '從 6 秒動態邀請函到長期夜談節奏',
          'zh-CN': '从 6 秒动态邀请函到长期夜谈节奏',
          en: 'From a 6-Second Invite Tool to a Recurring Cadence',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '同場我們也把社群自研的 6 秒動態邀請函小工具投入真實活動流程，讓每一位確認赴約的同行者都能拿到專屬入場卡片。更重要的是，Vol.02 驗證了跨行業碰撞的真實價值：工程師從內容與商業從業者身上看見真實場景，非技術實踐者從開發者身上拿到可直接複用的工具思路。這套節奏隨後直接沉澱為群島雙軌主線之一的「AI Night Club」。',
          'zh-CN': '同场我们也把社群自研的 6 秒动态邀请函小工具投入真实活动流程，让每一位确认赴约的同行者都能拿到专属入场卡片。更重要的是，Vol.02 验证了跨行业碰撞的真实价值：工程师从内容与商业从业者身上看见真实场景，非技术实践者从开发者身上拿到可直接复用的工具思路。这套节奏随后直接沉淀为群岛双轨主线之一的「AI Night Club」。',
          en: 'We also dogfooded our own 6-second personalized invite card generator for attendees that night. More importantly, Vol.02 proved how well cross-industry rooms work: engineers saw real operational bottlenecks from business and creative peers, while non-engineers left with concrete toolchains they could immediately apply. That night directly shaped our recurring AI Night Club track.',
        },
      },
    ],
  },
  {
    id: 'designing-two-hour-hands-on-workshop',
    featured: false,
    issueNo: 'ISSUE 03',
    category: 'playbook',
    date: '2026.11.24',
    readTime: {
      'zh-HK': '6 分鐘',
      'zh-CN': '6 分钟',
      en: '6 min read',
    },
    author: {
      'zh-HK': 'Lorraine · Jun｜實戰 Workshop 設計手記',
      'zh-CN': 'Lorraine · Jun｜实战 Workshop 设计手记',
      en: 'Lorraine · Jun · Workshop Playbook',
    },
    title: {
      'zh-HK': '從 0 到跑通第一個工作流：我們如何設計兩小時的「實戰 Workshop」',
      'zh-CN': '从 0 到跑通第一个工作流：我们如何设计两小时的「实战 Workshop」',
      en: 'From Zero to First Live Workflow: How We Design a Two-Hour Workshop',
    },
    subtitle: {
      'zh-HK': '復盤 Vol.03 23 人滿座帶電腦實操現場：不賣課、不唸宏大趨勢，用三階段節奏帶跨行業新手親手把 Cursor / Agent 跑進真實任務。',
      'zh-CN': '复盘 Vol.03 23 人满座带电脑实操现场：不卖课、不念宏大趋势，用三阶段节奏带跨行业新手亲手把 Cursor / Agent 跑进真实任务。',
      en: 'Lessons from our 23-seat Vol.03 lab: zero upsells, zero macro slide decks—a three-stage cadence that gets cross-industry newcomers shipping working Cursor and Agent workflows in 120 minutes.',
    },
    excerpt: {
      'zh-HK': '多數人學 AI 工具卡死的並不是「不會寫高級提示詞」，而是前 20 分鐘的環境報錯與缺少一個真實可跑的起手任務。這篇方法論完整拆解我們在 Vol.03 驗證過的三段式 Workshop 結構。',
      'zh-CN': '多数人学 AI 工具卡死的并不是「不会写高级提示词」，而是前 20 分钟的环境报错与缺少一个真实可跑的起手任务。这篇方法论完整拆解我们在 Vol.03 验证过的三段式 Workshop 结构。',
      en: 'Most beginners do not stall on advanced prompting—they stall in the first twenty minutes of environment errors without a concrete starter task. Here is the three-stage lab blueprint we validated in Vol.03.',
    },
    cover: {
      type: 'geometric',
      variant: 'workshop-grid',
      fig: 'FIG.03 · PLAYBOOK · 120-MIN LAB ARCHITECTURE',
      alt: {
        'zh-HK': '兩小時實戰 Workshop 三階段流程幾何編輯部圖解',
        'zh-CN': '两小时实战 Workshop 三阶段流程几何编辑部图解',
        en: 'Minimalist geometric editorial diagram of the 120-minute hands-on workshop cadence',
      },
    },
    relatedStage: 'field-notes',
    relatedLabel: {
      'zh-HK': '查看 Vol.03 實戰 Workshop 現場紀錄 →',
      'zh-CN': '查看 Vol.03 实战 Workshop 现场记录 →',
      en: 'View Vol.03 Workshop Gallery →',
    },
    blocks: [
      {
        type: 'paragraph',
        text: {
          'zh-HK': '在銅鑼灣連續舉辦夜談之後，我們發現一個很真實的斷層：許多非技術背景的同行者在聽完案例後非常興奮，但回到家打開 Cursor 或 Codex，第一關就被終端報錯、目錄權限或「第一步該讓它做什麼」卡住。2026 年 11 月 18 日的 Vol.03，我們把 23 位帶著電腦的參與者聚在一起，由 Lorraine（@是樹小姐）主講、Jun 主持，專門測試一種完全不賣課、兩小時內現場交付結果的「實戰 Workshop」。',
          'zh-CN': '在铜锣湾连续举办夜谈之后，我们发现一个很真实的断层：许多非技术背景的同行者在听完案例后非常兴奋，但回到家打开 Cursor 或 Codex，第一关就被终端报错、目录权限或「第一步该让它做什么」卡住。2026 年 11 月 18 日的 Vol.03，我们把 23 位带着电脑的参与者聚在一起，由 Lorraine（@是树小姐）主讲、Jun 主持，专门测试一种完全不卖课、两小时内现场交付结果的「实战 Workshop」。',
          en: 'After our early evening sessions, we noticed a sharp gap: non-technical peers left inspired by live demos, yet stalled at home over terminal setup, folder permissions, or choosing a first task. For Vol.03 on November 18, 2026, Lorraine (@Shu) and Jun gathered 23 laptop-bearing participants to test a strictly non-commercial, two-hour lab aimed at shipping a working automation before leaving the room.',
        },
      },
      {
        type: 'heading',
        text: {
          'zh-HK': '階段一（0–25 分鐘）：前置掃雷，先跑出第一次正反饋',
          'zh-CN': '阶段一（0–25 分钟）：前置扫雷，先跑出第一次正反馈',
          en: 'Stage 1 (0–25 min): Clear Setup Friction & Ship the First Win',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '我們把原本最容易消耗半場時間的「行業趨勢介紹」壓縮到零，活動開始前先提供極簡安裝清單；現場前 25 分鐘由同桌有開發經驗的同行者就近協助排查環境，確保每個人在半小時內都讓 Agent 在自己的本地資料夾裡真實讀寫出第一個可用檔案。',
          'zh-CN': '我们把原本最容易消耗半场时间的「行业趋势介绍」压缩到零，活动开始前先提供极简安装清单；现场前 25 分钟由同桌有开发经验的同行者就近协助排查环境，确保每个人在半小时内都让 Agent 在自己的本地文件夹里真实读写出第一个可用文件。',
          en: 'We cut trend-overview slides to zero and shared a lean pre-install checklist ahead of time. During the first 25 minutes, engineering peers seated at each table resolved local environment glitches so every participant watched an agent read and generate a real file on their own laptop within half an hour.',
        },
      },
      {
        type: 'heading',
        text: {
          'zh-HK': '階段二（25–85 分鐘）：帶自己的真實任務，現場拆解工作流',
          'zh-CN': '阶段二（25–85 分钟）：带自己的真实任务，现场拆解工作流',
          en: 'Stage 2 (25–85 min): Bring Your Own Real Task & Build in Tables',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '實戰 Workshop 的核心不是照抄玩具範例，而是讓參與者帶自己日常最煩的重複工作——無論是批量整理週報、抽取多份文件欄位，還是生成團隊標準化模板——現場拆成「輸入素材 → 規則邊界 → 輸出檢驗」三步，在同桌互助與即時解坑中反覆迭代。',
          'zh-CN': '实战 Workshop 的核心不是照抄玩具范例，而是让参与者带自己日常最烦的重复工作——无论是批量整理周报、抽取多份文件字段，还是生成团队标准化模板——现场拆成「输入素材 → 规则边界 → 输出检验」三步，在同桌互助与即时解坑中反复迭代。',
          en: 'Instead of copying toy prompts, participants brought an actual repetitive chore from their own week—batching reports, extracting structured fields across documents, or templating team briefs—and broke it into Inputs, Guardrails, and Output Checks with live table troubleshooting.',
        },
      },
      {
        type: 'figure',
        src: '/images/event-workshop-full.jpg',
        fig: 'FIG.03B · CAUSEWAY BAY · VOL.03 FULL-HOUSE LAB',
        caption: {
          'zh-HK': 'Vol.03 23 人帶電腦滿座實操：同桌互助把卡點消解在現場。',
          'zh-CN': 'Vol.03 23 人带电脑满座实操：同桌互助把卡点消解在现场。',
          en: 'Vol.03 full-house 23-seat workshop: peer tables clearing blockers live.',
        },
      },
      {
        type: 'heading',
        text: {
          'zh-HK': '階段三（85–120 分鐘）：成果互看與雙軌社群閉環',
          'zh-CN': '阶段三（85–120 分钟）：成果互看与双轨社群闭环',
          en: 'Stage 3 (85–120 min): Peer Showcases & Our Dual-Track Loop',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '最後 35 分鐘把螢幕交回參與者：每人用兩分鐘展示剛跑通的工作流，並把寫順手的規則指令打包成可複用範本帶走。對群島而言，「實戰 Workshop」幫新同行者跨過動手門檻，「AI Night Club」則讓做出真實東西的人在週三晚持續碰撞——一實一活，共同構成群島在香港長期運轉的兩條主線。',
          'zh-CN': '最后 35 分钟把屏幕交回参与者：每人用两分钟展示刚跑通的工作流，并把写顺手的规则指令打包成可复用范本带走。对群岛而言，「实战 Workshop」帮新同行者跨过动手门槛，「AI Night Club」则让做出真实东西的人在周三晚持续碰撞——一实一活，共同构成群岛在香港长期运转的两条主线。',
          en: 'The closing 35 minutes belong to participants: two-minute demos of freshly working flows plus reusable instruction templates to take home. Together, hands-on Workshops lower the barrier to building, while AI Night Club gives active builders a recurring room to exchange ideas—our two enduring tracks in Hong Kong.',
        },
      },
      {
        type: 'quote',
        text: {
          'zh-HK': '兩小時能改變的從來不是記住多少名詞，而是親手跨過「從旁觀到動手」的那道門檻。',
          'zh-CN': '两小时能改变的从来不是记住多少名词，而是亲手跨过「从旁观到动手」的那道门槛。',
          en: 'What changes in two hours is never how many buzzwords you memorize—it is crossing the threshold from watching to actually building.',
        },
        cite: {
          'zh-HK': '群島實戰 Workshop 設計手記 · Vol.03',
          'zh-CN': '群岛实战 Workshop 设计手记 · Vol.03',
          en: 'Qundao Workshop Playbook · Vol.03',
        },
      },
    ],
  },
];
