/**
 * Qundao Native · Articles Data Source (/journal)
 * Claude / Anthropic Editorial Index Architecture
 *
 * To publish a new article, prepend an entry to JOURNAL_ISSUES:
 * {
 *   id: 'issue-01',
 *   issueNo: 'ISSUE 01',
 *   category: 'field-recap' | 'playbook' | 'community',
 *   date: '2027.01.xx',
 *   readTime: { 'zh-HK': '6 分鐘', 'zh-CN': '6 分钟', en: '6 min' },
 *   author: { 'zh-HK': '...', 'zh-CN': '...', en: '...' },
 *   title: { 'zh-HK': '...', 'zh-CN': '...', en: '...' },
 *   subtitle: { 'zh-HK': '...', 'zh-CN': '...', en: '...' },
 *   excerpt: { 'zh-HK': '...', 'zh-CN': '...', en: '...' },
 *   cover: { src: '/images/...', fig: '...', alt: { ... } },
 *   pullQuote: { text: { ... }, attribution: { ... } },
 *   relatedStage: 'field-notes',
 *   relatedLabel: { ... },
 *   blocks: [
 *     { type: 'paragraph' | 'heading' | 'figure' | 'quote' | 'callout', ... }
 *   ],
 * }
 */

export const JOURNAL_CATEGORIES = [
  { id: 'all', label: { 'zh-HK': '全部', 'zh-CN': '全部', en: 'All' } },
  { id: 'field-recap', label: { 'zh-HK': '深度復盤', 'zh-CN': '深度复盘', en: 'Field Recaps' } },
  { id: 'playbook', label: { 'zh-HK': '實戰方法論', 'zh-CN': '实战方法论', en: 'Playbooks' } },
  { id: 'community', label: { 'zh-HK': '社群觀察', 'zh-CN': '社群观察', en: 'Community' } },
];

export const JOURNAL_META = {
  title: {
    'zh-HK': '深度手記',
    'zh-CN': '深度手记',
    en: 'Articles',
  },
  subtitle: {
    'zh-HK': '由主理人與在港實踐者執筆的現場復盤、方法論與社群觀察。',
    'zh-CN': '由主理人与在港实践者执笔的现场复盘、方法论与社群观察。',
    en: 'Essays, field recaps, and practical playbooks written by Hong Kong builders.',
  },
  emptyLine: {
    'zh-HK': '該欄目暫無已刊文章——Vol.04 深度復盤與實戰方法論正在編輯排期中。',
    'zh-CN': '该栏目暂无已刊文章——Vol.04 深度复盘与实战方法论正在编辑排期中。',
    en: 'No published articles in this category yet—Vol.04 deep recap and playbooks are in preparation.',
  },
  colophon: {
    'zh-HK': '編輯部注記：Vol.04 八位在港實戰者深度復盤等主理人專題文章將陸續更新至本列表。',
    'zh-CN': '编辑部注记：Vol.04 八位在港实战者深度复盘等主理人专题文章将陆续更新至本列表。',
    en: 'Editorial note: In-depth essays including the Vol.04 eight-practitioner breakdown will be added to this index shortly.',
  },
};

export const JOURNAL_ISSUES = [
  {
    id: 'issue-00',
    issueNo: 'ISSUE 00',
    category: 'community',
    date: '2026.12.29',
    readTime: {
      'zh-HK': '3 分鐘',
      'zh-CN': '3 分钟',
      en: '3 min',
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
      'zh-HK': '這是群島 Native 圖文手記頻道的開篇發刊詞。線下見面的熱度總會隨夜晚散去，而那些真正改寫我們工作與思考方式的瞬間，值得被平靜、準確地記錄下來。',
      'zh-CN': '这是群岛 Native 图文手记频道的开篇发刊词。线下见面的热度总会随夜晚散去，而那些真正改写我们工作与思考方式的瞬间，值得被平静、准确地记录下来。',
      en: 'The opening note of Qundao Native Articles. The energy of an evening gathering fades, yet the moments that reshape how we work deserve calm, accurate records.',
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
      'zh-HK': '查看關聯現場檔案：Vol.01–05 →',
      'zh-CN': '查看关联现场档案：Vol.01–05 →',
      en: 'View Related Gallery: Vol.01–05 →',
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
          'zh-HK': '三個編輯欄目，一套長期標準',
          'zh-CN': '三个编辑栏目，一套长期标准',
          en: 'Three Editorial Desks, One Standard',
        },
      },
      {
        type: 'paragraph',
        text: {
          'zh-HK': '後續文章將歸入三個清晰欄目：「深度復盤」還原銅鑼灣 AI Night Club 與實戰 Workshop 的真實脈絡；「實戰方法論」沉澱可複現的工程工作流與開源工具；「社群觀察」則從香港青年實幹者的視角，記錄技術進入真實世界後的細微變化。',
          'zh-CN': '后续文章将归入三个清晰栏目：「深度复盘」还原铜锣湾 AI Night Club 与实战 Workshop 的真实脉络；「实战方法论」沉淀可复现的工程工作流与开源工具；「社群观察」则从香港青年实干者的视角，记录技术进入真实世界后的细微变化。',
          en: 'Upcoming articles organize across three desks: Field Recaps (candid breakdowns of Causeway Bay AI Night Club & Workshops), Playbooks (reproducible workflows and open-source tools), and Community (observations from young Hong Kong practitioners).',
        },
      },
      {
        type: 'figure',
        src: '/images/event-open-mic-night.jpg',
        fig: 'FIG.04 · HONG KONG · VOL.04 OPEN MIC',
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
          'zh-HK': '投稿與共創',
          'zh-CN': '投稿与共创',
          en: 'SUBMISSIONS',
        },
        text: {
          'zh-HK': 'Vol.04 八位在港實戰者深度復盤等專題將陸續更新。如你希望分享真實實踐或投遞選題，歡迎經由 04 連結頁與編輯部聯絡。',
          'zh-CN': 'Vol.04 八位在港实战者深度复盘等专题将陆续更新。如你希望分享真实实践或投递选题，欢迎经由 04 连接页与编辑部联络。',
          en: 'The Vol.04 eight-practitioner breakdown and other essays are arriving shortly. To pitch a firsthand piece, reach the editorial desk via 04 Connect.',
        },
      },
    ],
  },
];
