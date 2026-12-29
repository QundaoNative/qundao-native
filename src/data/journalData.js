/**
 * Qundao Native · Editorial Journal Data Source (/journal)
 *
 * Independent structured store for magazine-grade photo essays.
 * To publish a new article, append an entry to JOURNAL_ISSUES following the Issue 00 schema:
 * {
 *   id: 'issue-01',
 *   issueNo: 'ISSUE 01',
 *   category: 'manifesto' | 'field-recap' | 'playbook' | 'dispatch',
 *   featured: false,
 *   date: '2027.01.xx',
 *   readTime: { 'zh-HK': '6 分鐘閱讀', 'zh-CN': '6 分钟阅读', en: '6 MIN READ' },
 *   author: { 'zh-HK': '...', 'zh-CN': '...', en: '...' },
 *   title: { 'zh-HK': '...', 'zh-CN': '...', en: '...' },
 *   subtitle: { 'zh-HK': '...', 'zh-CN': '...', en: '...' },
 *   excerpt: { 'zh-HK': '...', 'zh-CN': '...', en: '...' },
 *   cover: { src: '/images/...', fig: 'FIG.XX · HONG KONG · ISSUE XX', alt: { ... } },
 *   pullQuote: { text: { ... }, attribution: { ... } },
 *   relatedStage: 'field-notes',
 *   relatedLabel: { ... },
 *   blocks: [
 *     { type: 'paragraph', text: { ... } },
 *     { type: 'heading', text: { ... } },
 *     { type: 'figure', src: '...', fig: '...', caption: { ... } },
 *     { type: 'quote', text: { ... }, cite: { ... } },
 *     { type: 'callout', label: { ... }, text: { ... } },
 *   ],
 * }
 */

export const JOURNAL_CATEGORIES = [
  { id: 'all', code: 'ALL', label: { 'zh-HK': '全部', 'zh-CN': '全部', en: 'All' } },
  { id: 'manifesto', code: '01', label: { 'zh-HK': '社群宣言', 'zh-CN': '社群宣言', en: 'Manifesto' } },
  { id: 'field-recap', code: '02', label: { 'zh-HK': '現場復盤', 'zh-CN': '现场复盘', en: 'Field Recap' } },
  { id: 'playbook', code: '03', label: { 'zh-HK': '實戰方法論', 'zh-CN': '实战方法论', en: 'Playbook' } },
  { id: 'dispatch', code: '04', label: { 'zh-HK': '行業觀察', 'zh-CN': '行业观察', en: 'Dispatch' } },
];

export const JOURNAL_META = {
  eyebrow: '03 / JOURNAL',
  title: {
    'zh-HK': '深度手記',
    'zh-CN': '深度手记',
    en: 'Field Journal',
  },
  lead: {
    'zh-HK': '不只留下相片，也留下平靜、準確的現場判斷。由主理人與在港同行者親筆撰寫的深度圖文專題頻道。',
    'zh-CN': '不只留下相片，也留下平静、准确的现场判断。由主理人与在港同行者亲笔撰写的深度图文专题频道。',
    en: 'More than photographs—calm, precise dispatches and essays written directly by Qundao Native curators and fellow builders in Hong Kong.',
  },
  architectureNotice: {
    code: 'EDITORIAL STATUS · READY FOR SUBMISSIONS',
    text: {
      'zh-HK': '本頻道已完成雜誌級閱讀架構，首批由主理人與同行者執筆的深度圖文專題即將陸續發佈。',
      'zh-CN': '本频道已完成杂志级阅读架构，首批由主理人与同行者执笔的深度图文专题即将陆续发布。',
      en: 'This editorial channel is live with our magazine reading architecture. Inaugural photo-essays authored by curators and fellow Hong Kong builders are arriving shortly.',
    },
  },
  emptyCategory: {
    code: {
      'zh-HK': 'FORTHCOMING · 專題排期中',
      'zh-CN': 'FORTHCOMING · 专题排期中',
      en: 'FORTHCOMING · IN PREPARATION',
    },
    title: {
      'zh-HK': '該欄目首批深度專題正在編輯排期中',
      'zh-CN': '该栏目首批深度专题正在编辑排期中',
      en: 'Inaugural essays for this desk are currently in preparation',
    },
    desc: {
      'zh-HK': '我們堅持寧缺毋濫，只刊發真實經歷與獨立思考。歡迎切換至「全部」閱讀 ISSUE 00 創刊編者按，或前往連結頁提交你的原創手記選題。',
      'zh-CN': '我们坚持宁缺毋滥，只刊发真实经历与独立思考。欢迎切换至「全部」阅读 ISSUE 00 创刊编者按，或前往连接页提交你的原创手记选题。',
      en: 'We publish only firsthand work and independent judgment. Switch back to All to read Issue 00, or pitch an original essay via Connect.',
    },
  },
  indexHeading: {
    'zh-HK': '已刊發目錄',
    'zh-CN': '已刊发目录',
    en: 'Published Index',
  },
};

export const JOURNAL_ISSUES = [
  {
    id: 'issue-00',
    issueNo: 'ISSUE 00',
    category: 'manifesto',
    featured: true,
    date: '2026.12.29',
    readTime: {
      'zh-HK': '3 分鐘閱讀',
      'zh-CN': '3 分钟阅读',
      en: '3 MIN READ',
    },
    author: {
      'zh-HK': '群島編輯部 · 香港',
      'zh-CN': '群岛编辑部 · 香港',
      en: 'Qundao Editorial Desk · Hong Kong',
    },
    title: {
      'zh-HK': 'ISSUE 00 · 創刊號｜編者按',
      'zh-CN': 'ISSUE 00 · 创刊号｜编者按',
      en: 'ISSUE 00 · INAUGURAL NOTE',
    },
    subtitle: {
      'zh-HK': '為什麼我們要為線下見面留下一本安靜的雜誌',
      'zh-CN': '为什么我们要为线下见面留下一本安静的杂志',
      en: 'Why an offline builder community keeps a quiet editorial journal',
    },
    excerpt: {
      'zh-HK': '這是群島 Native 圖文手記頻道的開篇發刊詞。線下見面的熱度總會隨夜晚散去，而那些真正改寫我們工作與思考方式的瞬間，值得被平靜、準確地記錄下來。這裡不追逐轉瞬即逝的快訊，也不寫事後美化的公關通稿；接下來，更多由主理人與同行者親筆撰寫的深度專題、實戰手記與香港青年創作者群像將陸續在此上線。',
      'zh-CN': '这是群岛 Native 图文手记频道的开篇发刊词。线下见面的热度总会随夜晚散去，而那些真正改写我们工作与思考方式的瞬间，值得被平静、准确地记录下来。这里不追逐转瞬即逝的快讯，也不写事后美化的公关通稿；接下来，更多由主理人与同行者亲笔撰写的深度专题、实战手记与香港青年创作者群像将陆续在此上线。',
      en: 'This is the opening note of the Qundao Native editorial journal. The energy of an evening gathering eventually fades, yet the moments that quietly reshape how we work and think deserve to be recorded with clarity and care. We are not here to chase fleeting news cycles or publish polished PR recaps; in-depth essays, field notes, and portraits of young builders in Hong Kong—written directly by our curators and fellow creators—will arrive here in due course.',
    },
    cover: {
      src: '/images/event-after-chat.jpg',
      fig: 'FIG.00 · CAUSEWAY BAY · HONG KONG',
      alt: {
        'zh-HK': '香港銅鑼灣群島現場交流實拍',
        'zh-CN': '香港铜锣湾群岛现场交流实拍',
        en: 'Qundao Native evening gathering in Causeway Bay, Hong Kong',
      },
    },
    pullQuote: {
      text: {
        'zh-HK': 'The future is artificial. The connection is human.',
        'zh-CN': 'The future is artificial. The connection is human.',
        en: 'The future is artificial. The connection is human.',
      },
      attribution: {
        'zh-HK': '群島 Native · 香港青年社群編輯部',
        'zh-CN': '群岛 Native · 香港青年社群编辑部',
        en: 'Qundao Native · Hong Kong Editorial Desk',
      },
    },
    relatedStage: 'field-notes',
    relatedLabel: {
      'zh-HK': '前往關聯活動檔案：Vol.01–Vol.05 現場手記 →',
      'zh-CN': '前往关联活动档案：Vol.01–Vol.05 现场手记 →',
      en: 'Related Field Archive: Vol.01–Vol.05 Causeway Bay Notes →',
    },
    blocks: [
      {
        type: 'paragraph',
        text: {
          'zh-HK': '這是群島 Native 圖文手記頻道的開篇發刊詞。線下見面的熱度總會隨夜晚散去，而那些真正改寫我們工作與思考方式的瞬間，值得被平靜、準確地記錄下來。',
          'zh-CN': '这是群岛 Native 图文手记频道的开篇发刊词。线下见面的热度总会随夜晚散去，而那些真正改写我们工作与思考方式的瞬间，值得被平静、准确地记录下来。',
          en: 'This is the opening note of the Qundao Native editorial journal. The energy of an evening gathering eventually fades, yet the moments that quietly reshape how we work and think deserve to be recorded with clarity and care.',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '這裡不追逐轉瞬即逝的快訊，也不寫事後美化的公關通稿；接下來，更多由主理人與同行者親筆撰寫的深度專題、實戰手記與香港青年創作者群像將陸續在此上線。',
          'zh-CN': '这里不追逐转瞬即逝的快讯，也不写事后美化的公关通稿；接下来，更多由主理人与同行者亲笔撰写的深度专题、实战手记与香港青年创作者群像将陆续在此上线。',
          en: 'We are not here to chase fleeting news cycles or publish polished PR recaps; in-depth essays, field notes, and portraits of young builders in Hong Kong—written directly by our curators and fellow creators—will arrive here in due course.',
        },
      },
      {
        type: 'heading',
        text: {
          'zh-HK': '四個編輯欄目，一套長期標準',
          'zh-CN': '四个编辑栏目，一套长期标准',
          en: 'Four Editorial Desks, One Standard',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '未來的每一期手記將歸入四個清晰欄目：「社群宣言」記錄群島的價值邊界與階段思考；「現場復盤」還原銅鑼灣開放麥與實戰 Workshop 的真實脈絡；「實戰方法論」沉澱可複現的工程工作流與開源工具；「行業觀察」則從香港青年實幹者的視角，寫下技術進入真實世界後的細微變化。',
          'zh-CN': '未来的每一期手记将归入四个清晰栏目：「社群宣言」记录群岛的价值边界与阶段思考；「现场复盘」还原铜锣湾开放麦与实战 Workshop 的真实脉络；「实战方法论」沉淀可复现的工程工作流与开源工具；「行业观察」则从香港青年实干者的视角，写下技术进入真实世界后的细微变化。',
          en: 'Upcoming issues will organize across four clear desks: Manifesto (values and community direction), Field Recap (candid breakdowns of Causeway Bay nights), Playbook (reproducible workflows and open-source tools), and Dispatch (observations from young Hong Kong practitioners as AI meets real work).',
        },
      },
      {
        type: 'figure',
        src: '/images/event-open-mic-night.jpg',
        fig: 'FIG.04 · HONG KONG · VOL.04 OPEN MIC ARCHIVE',
        caption: {
          'zh-HK': '從線下十餘分鐘的真實拆解，到紙面上可長期檢索的結構化判斷。',
          'zh-CN': '从线下十余分钟的真实拆解，到纸面上可长期检索的结构化判断。',
          en: 'From candid ten-minute live shares to durable, searchable editorial records.',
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
        type: 'callout',
        label: {
          'zh-HK': '頻道狀態 · ISSUE 01 籌備中',
          'zh-CN': '频道状态 · ISSUE 01 筹备中',
          en: 'CHANNEL STATUS · ISSUE 01 IN PREPARATION',
        },
        text: {
          'zh-HK': '本頻道已完成雜誌級圖文閱讀架構，首批由主理人與同行者執筆的深度圖文專題即將陸續發佈。如你希望分享真實實踐或投遞專題選題，歡迎經由 05 連結島與編輯部聯絡。',
          'zh-CN': '本频道已完成杂志级图文阅读架构，首批由主理人与同行者执笔的深度图文专题即将陆续发布。如你希望分享真实实践或投递专题选题，欢迎经由 05 连接岛与编辑部联络。',
          en: 'Our magazine reading architecture is complete and inaugural essays from curators and fellow peers will be published shortly. To propose a firsthand piece, reach the editorial desk via Island 05 (Connect).',
        },
      },
    ],
  },
];
