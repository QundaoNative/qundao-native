/**
 * Qundao · Trilingual Institutional Data Core (zh-HK / zh-CN / en)
 * Default locale: zh-HK (Traditional Chinese · Hong Kong)
 * PR-006 · 4-Island High-Density Architecture
 */

export const LOCALE_ORDER = ['zh-HK', 'zh-CN', 'en'];

export const LOCALE_LABELS = {
  'zh-HK': '繁',
  'zh-CN': '简',
  en: 'EN',
};

export const SITE_META = {
  brand: {
    'zh-HK': '群島',
    'zh-CN': '群岛',
    en: 'Qundao',
  },
  subtitle: {
    'zh-HK': '香港青年社群',
    'zh-CN': '香港青年社群',
    en: 'Hong Kong Youth Community',
  },
  fullTitle: {
    'zh-HK': '群島｜香港青年社群',
    'zh-CN': '群岛｜香港青年社群',
    en: 'Qundao · Hong Kong Youth Community',
  },
  motto: 'The future is artificial. The connection is human.',
  slogan: 'Independent Minds. Connected Possibilities.',
  baseUrl: 'https://qundao.world',
  location: {
    'zh-HK': '香港 · 銅鑼灣',
    'zh-CN': '香港 · 铜锣湾',
    en: 'Causeway Bay, Hong Kong',
  },
  coordinates: '22.28°N · HONG KONG',
  wechatId: 'PoetCoderJun',
  email: 'huzujun1024@gmail.com',
};

export const STAGE_ORDER = ['manifesto', 'field-notes', 'journal', 'connect'];

export const STAGE_ROUTES = {
  manifesto: '/manifesto',
  'field-notes': '/field-notes',
  journal: '/journal',
  connect: '/connect',
};

export const STAGES = {
  manifesto: {
    key: 'manifesto',
    no: '01',
    route: '/manifesto',
    en: 'MANIFESTO',
    eyebrow: '01 / MANIFESTO',
    name: {
      'zh-HK': '品牌宣言',
      'zh-CN': '品牌宣言',
      en: 'Manifesto',
    },
    navLabel: {
      'zh-HK': '宣言',
      'zh-CN': '宣言',
      en: 'Manifesto',
    },
    subtitle: {
      'zh-HK': '品牌宣言',
      'zh-CN': '品牌宣言',
      en: 'Brand Manifesto',
    },
    seo: {
      title: {
        'zh-HK': '01 宣言 · 群島｜香港青年社群',
        'zh-CN': '01 宣言 · 群岛｜香港青年社群',
        en: '01 Manifesto · Qundao · Hong Kong Youth Community',
      },
      description: {
        'zh-HK': '在AI時代，我們不應成為一座座孤島。The future is artificial. The connection is human. 群島｜香港青年社群品牌宣言、幾句簡單的約定與發起人檔案。',
        'zh-CN': '在AI时代，我们不应成为一座座孤岛。The future is artificial. The connection is human. 群岛｜香港青年社群品牌宣言、几句简单的约定与发起人档案。',
        en: 'The future is artificial. The connection is human. Qundao · Hong Kong Youth Community manifesto, quiet rules, and founders.',
      },
      ogImage: 'https://qundao.world/images/qundao-og-avatar.png',
    },
  },
  'field-notes': {
    key: 'field-notes',
    no: '02',
    route: '/field-notes',
    en: 'GALLERY',
    eyebrow: '02 / FIELD NOTES',
    name: {
      'zh-HK': '活動現場',
      'zh-CN': '活动现场',
      en: 'Gallery',
    },
    navLabel: {
      'zh-HK': '現場',
      'zh-CN': '现场',
      en: 'Gallery',
    },
    subtitle: {
      'zh-HK': 'AI Night Club · 實戰 Workshop',
      'zh-CN': 'AI Night Club · 实战 Workshop',
      en: 'AI Night Club · Workshops',
    },
    seo: {
      title: {
        'zh-HK': '02 現場 · AI Night Club & 實戰 Workshop｜群島',
        'zh-CN': '02 现场 · AI Night Club & 实战 Workshop｜群岛',
        en: '02 Gallery · AI Night Club & Workshops · Qundao',
      },
      description: {
        'zh-HK': '群島香港銅鑼灣活動現場圖庫：AI Night Club 與實戰 Workshop，完整收錄 Vol.01–Vol.05 實拍與真實工作流紀錄。',
        'zh-CN': '群岛香港铜锣湾活动现场图库：AI Night Club 与实战 Workshop，完整收录 Vol.01–Vol.05 实拍与真实工作流记录。',
        en: 'Qundao Causeway Bay gallery: AI Night Club and Hands-On Workshops across Vol.01–Vol.05 with live photography and workflow recaps.',
      },
      ogImage: 'https://qundao.world/images/qundao-og-avatar.png',
    },
  },
  journal: {
    key: 'journal',
    no: '03',
    route: '/journal',
    en: 'ARTICLES',
    eyebrow: '03 / ARTICLES',
    name: {
      'zh-HK': '深度手記',
      'zh-CN': '深度手记',
      en: 'Articles',
    },
    navLabel: {
      'zh-HK': '手記',
      'zh-CN': '手记',
      en: 'Articles',
    },
    subtitle: {
      'zh-HK': '深度復盤 · 方法論 · 社群觀察',
      'zh-CN': '深度复盘 · 方法论 · 社群观察',
      en: 'Essays · Recaps · Playbooks',
    },
    seo: {
      title: {
        'zh-HK': '03 手記 · 深度文章｜群島｜香港青年社群',
        'zh-CN': '03 手记 · 深度文章｜群岛｜香港青年社群',
        en: '03 Articles · Qundao · Hong Kong Youth Community',
      },
      description: {
        'zh-HK': '群島深度手記頻道：主理人第一人稱專欄，完整收錄創刊編者按、Vol.05 聖誕特別場、Vol.04 實踐復盤、Vol.03 實戰 Workshop 與 Vol.02 開放麥回顧。',
        'zh-CN': '群岛深度手记频道：主理人第一人称专栏，完整收录创刊编者按、Vol.05 圣诞特别场、Vol.04 实践复盘、Vol.03 实战 Workshop 与 Vol.02 开放麦回顾。',
        en: 'Qundao Articles: first-person host essays across Issue 00 and Vol.02–Vol.05 in Causeway Bay, Hong Kong.',
      },
      ogImage: 'https://qundao.world/images/qundao-og-avatar.png',
    },
  },
  connect: {
    key: 'connect',
    no: '04',
    route: '/connect',
    en: 'CONNECT',
    eyebrow: '04 / CONNECT',
    name: {
      'zh-HK': '連結',
      'zh-CN': '连接',
      en: 'Connect',
    },
    navLabel: {
      'zh-HK': '連結',
      'zh-CN': '连接',
      en: 'Connect',
    },
    subtitle: {
      'zh-HK': '聯絡方式與官方入口',
      'zh-CN': '联系方式与官方入口',
      en: 'Direct Contact & QR Codes',
    },
    seo: {
      title: {
        'zh-HK': '04 連結 · 聯絡方式與二維碼｜群島',
        'zh-CN': '04 连接 · 联系方式与二维码｜群岛',
        en: '04 Connect · Qundao · Hong Kong Youth Community',
      },
      description: {
        'zh-HK': '聯絡群島：微信 PoetCoderJun（附實掃二維碼）、郵箱 huzujun1024@gmail.com 與銅鑼灣活動日曆入口。',
        'zh-CN': '联络群岛：微信 PoetCoderJun（附实扫二维码）、邮箱 huzujun1024@gmail.com 与铜锣湾活动日历入口。',
        en: 'Reach Qundao via WeChat (PoetCoderJun with scannable QR), email (huzujun1024@gmail.com), or our Causeway Bay calendar.',
      },
      ogImage: 'https://qundao.world/images/qundao-og-avatar.png',
    },
  },
};

export const UI_COPY = {
  'zh-HK': {
    backToMap: '返回群島大地圖',
    backShort: '大地圖',
    localeLabel: '切換語言',
    prevIsland: '上一座島',
    nextIsland: '下一座島',
    close: '關閉',
    prev: '上一張',
    next: '下一張',
    prevEdition: '上一期',
    nextEdition: '下一期',
    keysMulti: '← / → 切換本場照片 · ESC',
    keysSingle: 'ESC 關閉',
    copied: '已複製',
    copyWechat: '複製微信號',
    copyEmail: '複製郵箱',
    sendEmail: '發送郵件 ↗',
    backToArticles: '返回全部手記',
    readFullArticle: '閱讀全文',
    relatedArticles: '相關手記',
    modalCloseHint: 'ESC',
    refLabel: '來源歸因',
  },
  'zh-CN': {
    backToMap: '返回群岛大地图',
    backShort: '大地图',
    localeLabel: '切换语言',
    prevIsland: '上一座岛',
    nextIsland: '下一座岛',
    close: '关闭',
    prev: '上一张',
    next: '下一张',
    prevEdition: '上一期',
    nextEdition: '下一期',
    keysMulti: '← / → 切换本场照片 · ESC',
    keysSingle: 'ESC 关闭',
    copied: '已复制',
    copyWechat: '复制微信号',
    copyEmail: '复制邮箱',
    sendEmail: '发送邮件 ↗',
    backToArticles: '返回全部手记',
    readFullArticle: '阅读全文',
    relatedArticles: '相关手记',
    modalCloseHint: 'ESC',
    refLabel: '来源归因',
  },
  en: {
    backToMap: 'Archipelago Map',
    backShort: 'Map',
    localeLabel: 'Switch language',
    prevIsland: 'Previous',
    nextIsland: 'Next',
    close: 'Close',
    prev: 'Prev photo',
    next: 'Next photo',
    prevEdition: 'Prev Edition',
    nextEdition: 'Next Edition',
    keysMulti: '← / → Switch Photos · ESC',
    keysSingle: 'ESC to Close',
    copied: 'Copied',
    copyWechat: 'Copy WeChat ID',
    copyEmail: 'Copy Email',
    sendEmail: 'Send Email ↗',
    backToArticles: 'All Articles',
    readFullArticle: 'Read article',
    relatedArticles: 'Related Articles',
    modalCloseHint: 'ESC',
    refLabel: 'Ref',
  },
};

/* ============================================================================
   ISLAND 01 · /manifesto (Linear /readme Dark Open-Letter Manifesto · PR-006 v6)
   Copy verified verbatim from bot:诗人 (QA P0=0)
   ============================================================================ */
export const MANIFESTO_DATA = {
  coordinates: '22.28°N · HONG KONG',
  mottoLines: ['The future is artificial.', 'The connection is human.'],
  /* Verbatim locked 5-paragraph manifesto with exact highlight spans */
  manifestoParagraphs: {
    'zh-HK': [
      [{ text: '在AI時代，我們不應成為一座座孤島，更不應成為等待被AI取代的工具人。' }],
      [
        { text: '我們希望連結每一位AI創造者，在科技飛速發展的時代，' },
        { text: '重新建立人與人之間的連結', hi: true },
        { text: '。' },
      ],
      [{ text: '在這裡，你可以找到志同道合的創作夥伴、啟發彼此的同行者，以及那些願意相信你天馬行空的想法，並陪你一起實現的人。' }],
      [
        { text: '我們相信，' },
        { text: '人與人之間的溫暖始終無價', hi: true },
        { text: '。' },
      ],
      [{ text: '在這個時代，尤其如此。', hi: true }],
    ],
    'zh-CN': [
      [{ text: '在AI时代，我们不应成为一座座孤岛，更不应成为等待被AI取代的工具人。' }],
      [
        { text: '我们希望连接每一位AI创造者，在科技飞速发展的时代，' },
        { text: '重新建立人与人之间的连接', hi: true },
        { text: '。' },
      ],
      [{ text: '在这里，你可以找到志同道合的创作伙伴、启发彼此的同行者，以及那些愿意相信你天马行空的想法，并陪你一起实现的人。' }],
      [
        { text: '我们相信，' },
        { text: '人与人之间的温暖始终无价', hi: true },
        { text: '。' },
      ],
      [{ text: '在这个时代，尤其如此。', hi: true }],
    ],
    en: [
      [{ text: 'In the age of AI, none of us should become isolated islands—nor wait passively to be reduced to replaceable tools.' }],
      [
        { text: 'We bring AI creators together to ' },
        { text: 'rebuild genuine human connection', hi: true },
        { text: ' amid rapid technological change.' },
      ],
      [{ text: 'Here, you meet kindred collaborators, peers who sharpen your thinking, and people willing to believe in your wildest ideas—and build them alongside you.' }],
      [
        { text: 'We believe ' },
        { text: 'human warmth remains priceless', hi: true },
        { text: '.' },
      ],
      [{ text: 'In this era, more than ever.', hi: true }],
    ],
  },
  /* Section 2 · A Few Quiet Rules (Linear open-letter note, zero cards/numbers) */
  quietRulesHeading: {
    'zh-HK': '幾句簡單的約定',
    'zh-CN': '几句简单的约定',
    en: 'A Few Quiet Rules',
  },
  quietRulesParagraphs: {
    'zh-HK': [
      [{ text: '這裡沒有現場推銷，也沒有拿來兜售的標準答案。' }],
      [{ text: '這裡也不是靠頭銜與資歷交換資源的商務 BD 局——把名片和權威光環留在門外，坐下來只聊你正在親手做的事。' }],
      [{ text: '無論你寫代碼、做內容還是跑實業，只要是對新變化保持好奇、正在真實動手的 AI 青年，都歡迎平等入座，聊最真實的問題。' }],
      [
        { text: '模型幾乎每天都在刷新，但願意聽你聊奇思妙想、並肩走一程的人始終稀缺。在這個時代，' },
        { text: '人與人之間的相遇，比任何工具都珍貴', hi: true },
        { text: '。' },
      ],
    ],
    'zh-CN': [
      [{ text: '这里没有现场推销，也没有拿来兜售的标准答案。' }],
      [{ text: '这里也不是靠头衔与资历交换资源的商务 BD 局——把名片和权威光环留在门外，坐下来只聊你正在亲手做的事。' }],
      [{ text: '无论你写代码、做内容还是跑实业，只要是对新变化保持好奇、正在真实动手的 AI 青年，都欢迎平等入座，聊最真实的问题。' }],
      [
        { text: '模型几乎每天都在刷新，但愿意听你聊奇思妙想、并肩走一程的人始终稀缺。在这个时代，' },
        { text: '人与人之间的相遇，比任何工具都珍贵', hi: true },
        { text: '。' },
      ],
    ],
    en: [
      [{ text: 'No stage pitches here, and no packaged answers for sale.' }],
      [{ text: 'This is not a networking room for status, titles, or polished BD decks. Leave the resume at the door—here, we meet each other through what we are actually building.' }],
      [{ text: 'Whether you write code, shape stories, or run a business, if you are a curious builder making things with AI for real, you have an equal seat at the table.' }],
      [
        { text: 'Models update almost every day, yet people who listen to your wildest ideas and build beside you remain rare. In this era, ' },
        { text: 'genuine human connection is worth more than any tool', hi: true },
        { text: '.' },
      ],
    ],
  },
  /* Section 3 · Linear Colophon / Signed by */
  colophonLead: {
    'zh-HK': '寫於香港銅鑼灣 · 22.28°N —— 群島共同發起與維護',
    'zh-CN': '写于香港铜锣湾 · 22.28°N —— 群岛共同发起与维护',
    en: 'Written in Causeway Bay, Hong Kong · 22.28°N — Initiated & maintained by Qundao',
  },
  signatures: [
    {
      id: 'jun',
      name: {
        'zh-HK': 'Jun · 詩人程序員',
        'zh-CN': 'Jun · 诗人程序员',
        en: 'Jun · Poet Coder',
      },
      avatar: '/images/host-jun.webp',
      cropBeigeEdge: true,
      bio: {
        'zh-HK': '群島發起人。寫代碼、搭工作流，也喜歡在深夜把有趣的人聚到同一張桌前。',
        'zh-CN': '群岛发起人。写代码、搭工作流，也喜欢在深夜把有趣的人聚到同一张桌前。',
        en: 'Initiator of Qundao. Writes code, builds workflows, and gathers curious minds around late-night tables.',
      },
      link: {
        label: { 'zh-HK': '小紅書 ↗', 'zh-CN': '小红书 ↗', en: 'RedNote ↗' },
        url: 'https://www.xiaohongshu.com/user/profile/5b40fe744eacab72c9f480ef',
      },
    },
    {
      id: 'shu',
      name: {
        'zh-HK': 'Lorraine · 是樹小姐',
        'zh-CN': 'Lorraine · 是树小姐',
        en: 'Lorraine',
      },
      avatar: '/images/host-shu.webp',
      cropBeigeEdge: false,
      bio: {
        'zh-HK': '共創主理、實戰 Workshop 主講。把複雜的 AI 工具鏈拆成跨行業都能立刻上手的真實案例。',
        'zh-CN': '共创主理、实战 Workshop 主讲。把复杂的 AI 工具链拆成跨行业都能立刻上手的真实案例。',
        en: 'Co-curator & Workshop lead. Turns complex AI toolchains into hands-on workflows anyone across industries can use.',
      },
      link: {
        label: { 'zh-HK': '小紅書 ↗', 'zh-CN': '小红书 ↗', en: 'RedNote ↗' },
        url: 'https://www.xiaohongshu.com/user/profile/5aedc03311be1057eee37331',
      },
    },
    {
      id: 'hk',
      name: {
        'zh-HK': 'HK 活動',
        'zh-CN': 'HK 活动',
        en: 'HK Local Node',
      },
      avatar: '/images/host-hk.webp',
      cropBeigeEdge: false,
      bio: {
        'zh-HK': '香港本地生態共創節點。連結香港青年網絡與城市線下空間，把散落的實幹者帶到同一個現場。',
        'zh-CN': '香港本地生态共创节点。连接香港青年网络与城市线下空间，把散落的实干者带到同一个现场。',
        en: 'Hong Kong local ecosystem node. Connects youth networks and city spaces to bring scattered builders into one room.',
      },
      link: {
        label: { 'zh-HK': '小紅書 ↗', 'zh-CN': '小红书 ↗', en: 'RedNote ↗' },
        url: 'https://www.xiaohongshu.com/user/profile/62581a10000000001000e836',
      },
    },
  ],
};

/* ============================================================================
   ISLAND 02 · /field-notes (2 Real Tracks + Asymmetric Museum Exhibition Wall)
   ============================================================================ */
export const FIELD_NOTES_DATA = {
  eyebrow: '02 / FIELD NOTES',
  title: {
    'zh-HK': '活動現場',
    'zh-CN': '活动现场',
    en: 'Field Notes',
  },
  subtitle: {
    'zh-HK': '香港銅鑼灣 · VOL.01–05 策展檔案',
    'zh-CN': '香港铜锣湾 · VOL.01–05 策展档案',
    en: 'Causeway Bay, HK · VOL.01–05 Exhibition',
  },
  filters: [
    { id: 'all', label: { 'zh-HK': '全部', 'zh-CN': '全部', en: 'All' } },
    { id: 'workshop', label: { 'zh-HK': '實戰 Workshop', 'zh-CN': '实战 Workshop', en: 'Workshop' } },
    { id: 'ai-night-club', label: { 'zh-HK': 'AI Night Club', 'zh-CN': 'AI Night Club', en: 'AI Night Club' } },
  ],
  editions: [
    {
      id: 'vol-05',
      vol: 'VOL.05',
      fig: 'FIG.05 · 25 PAX · 5 PHOTOS',
      track: 'workshop',
      trackLabel: { 'zh-HK': '實戰 Workshop', 'zh-CN': '实战 Workshop', en: 'Workshop' },
      date: '2026.12.23',
      location: { 'zh-HK': '香港銅鑼灣', 'zh-CN': '香港铜锣湾', en: 'Causeway Bay, HK' },
      attendance: { 'zh-HK': '25 人 · 聖誕限定場', 'zh-CN': '25 人 · 圣诞限定场', en: '25 Attendees · Holiday Special' },
      photo: '/images/gallery/vol05-01-christmas-crowd.jpg',
      photos: [
        {
          src: '/images/gallery/vol05-01-christmas-crowd.jpg',
          caption: {
            'zh-HK': '聖誕樹裝飾與滿座電腦實操現場，@Benny王宇 投影拆解商業短片工作流',
            'zh-CN': '圣诞树装饰与满座电脑实操现场，@Benny王宇 投影拆解商业短片工作流',
            en: 'Holiday tree and full-house laptops as @BennyWangYu breaks down commercial film workflows',
          },
        },
        {
          src: '/images/gallery/vol05-02-benny-screening.jpg',
          caption: {
            'zh-HK': '聖誕樹下滿場觀看 Benny 商業 AI 短片放映與鏡頭節拍分析',
            'zh-CN': '圣诞树下满场观看 Benny 商业 AI 短片放映与镜头节拍分析',
            en: 'Full-room screening of Benny’s commercial AI short films and pacing breakdown',
          },
        },
        {
          src: '/images/gallery/vol05-03-laptops-room.jpg',
          caption: {
            'zh-HK': '全場開電腦同步實操，從腳本情緒曲線走到分鏡一致性控制',
            'zh-CN': '全场开电脑同步实操，从脚本情绪曲线走到分镜一致性控制',
            en: 'Hands-on laptop session moving from narrative arcs to multi-shot visual consistency',
          },
        },
        {
          src: '/images/gallery/vol05-04-wide-workshop.jpg',
          caption: {
            'zh-HK': '寬幅全景實拍：銅鑼灣聖誕限定場全員專注跑通商業短片流程',
            'zh-CN': '宽幅全景实拍：铜锣湾圣诞限定场全员专注跑通商业短片流程',
            en: 'Wide workshop panorama in Causeway Bay during the holiday hands-on build',
          },
        },
        {
          src: '/images/gallery/vol05-05-story-breakdown.jpg',
          caption: {
            'zh-HK': '分鏡設計與商業敘事結構現場拆解',
            'zh-CN': '分镜设计与商业叙事结构现场拆解',
            en: 'Live storyboard and commercial narrative structure breakdown',
          },
        },
      ],
      title: {
        'zh-HK': '聖誕特別場｜AI 商業短片工作流實戰',
        'zh-CN': '圣诞特别场｜AI 商业短片工作流实战',
        en: 'Holiday Special · AI Commercial Short Film',
      },
      summary: {
        'zh-HK': '聖誕前夜端著熱飲開電腦，聽 @Benny王宇 拆商業 AI 短片怎麼做分鏡和鏡頭節奏。',
        'zh-CN': '圣诞前夜端着热饮开电脑，听 @Benny王宇 拆商业 AI 短片怎么做分镜和镜头节奏。',
        en: 'On December 23 with warm drinks, @BennyWangYu walked through storyboarding and pacing for commercial AI short films.',
      },
      detail: {
        'zh-HK': '平安夜前夕，大家在銅鑼灣捧著熱飲開電腦。播放互動 5500 萬+、入圍北影節的 @Benny王宇 放出商業短片項目，逐段講分鏡控制、工具串聯與剪輯節拍，散場後大夥仍圍著他追問。',
        'zh-CN': '平安夜前夕，大家在铜锣湾捧着热饮开电脑。播放互动 5500 万+、入围北影节的 @Benny王宇 放出商业短片项目，逐段讲分镜控制、工具串联与剪辑节拍，散场后大伙仍围着他追问。',
        en: 'On December 23 in Causeway Bay, everyone opened laptops over warm drinks. Guest filmmaker @BennyWangYu (55M+ views & engagement, BJIFF finalist) screened real commercial projects to walk through shot consistency, tool chaining, and pacing, and a crowd kept asking questions long after.',
      },
    },
    {
      id: 'vol-04',
      vol: 'VOL.04',
      fig: 'FIG.04 · 34 PAX · 5 PHOTOS',
      track: 'ai-night-club',
      trackLabel: { 'zh-HK': 'AI Night Club', 'zh-CN': 'AI Night Club', en: 'AI Night Club' },
      date: '2026.12.02',
      location: { 'zh-HK': '香港銅鑼灣', 'zh-CN': '香港铜锣湾', en: 'Causeway Bay, HK' },
      attendance: { 'zh-HK': '34 人 · 8 位講者', 'zh-CN': '34 人 · 8 位讲者', en: '34 Attendees · 8 Speakers' },
      photo: '/images/gallery/vol04-01-full-crowd-wide.jpg',
      photos: [
        {
          src: '/images/gallery/vol04-01-full-crowd-wide.jpg',
          caption: {
            'zh-HK': 'Vol.04 銅鑼灣現場大景，座無虛席聽跨行業分享',
            'zh-CN': 'Vol.04 铜锣湾现场大景，座无虚席听跨行业分享',
            en: 'Wide shot of Vol.04 in Causeway Bay during cross-industry demos',
          },
        },
        {
          src: '/images/gallery/vol04-02-packed-audience.jpg',
          caption: {
            'zh-HK': '後排滿座聽眾專注投入跨行業真實工作流分享',
            'zh-CN': '后排满座听众专注投入跨行业真实工作流分享',
            en: 'Packed back-row audience tuning into cross-industry workflow demos',
          },
        },
        {
          src: '/images/gallery/vol04-03-system-sharing.jpg',
          caption: {
            'zh-HK': '跨行業實幹者現場拆解自己日常運轉的個人 AI 系統',
            'zh-CN': '跨行业实干者现场拆解自己日常运转的个人 AI 系统',
            en: 'Cross-industry practitioner breaking down a live personal AI operating system',
          },
        },
        {
          src: '/images/gallery/vol04-04-life-quant.jpg',
          caption: {
            'zh-HK': '現場分享：別只給市場寫研報，也給自己的人生跑一次回測',
            'zh-CN': '现场分享：别只给市场写研报，也给自己的人生跑一次回测',
            en: 'Live open-source demo: running a personal quantitative backtest on your own life',
          },
        },
        {
          src: '/images/gallery/vol04-05-archipelago-screen.jpg',
          caption: {
            'zh-HK': '群島 3D 微縮大地圖於 Vol.04 銅鑼灣現場亮相',
            'zh-CN': '群岛 3D 微缩大地图于 Vol.04 铜锣湾现场亮相',
            en: 'First live look at the 3D miniature Qundao Archipelago map on screen',
          },
        },
      ],
      title: {
        'zh-HK': 'AI 自由分享夜（Open Mic）',
        'zh-CN': 'AI 自由分享夜（Open Mic）',
        en: 'AI Open Mic Night',
      },
      summary: {
        'zh-HK': '輪番切屏：從純聊天做出的瓷器桌遊、替掉舊 ERP 的工具，拆到開源人生投研 Skill。',
        'zh-CN': '轮番切屏：从纯聊天做出的瓷器桌游、替掉旧 ERP 的工具，拆到开源人生投研 Skill。',
        en: 'Builders shared live screens—from a chat-built porcelain board game and a legacy ERP replacement to our open Life Quant Skill.',
      },
      detail: {
        'zh-HK': '這晚分享的都是每天真在用的系統：做保險的朋友靠純聊天打樣出景德鎮瓷器桌遊，珠寶企業二代自建工具直接停用舊 ERP，醫藥投研搭起本地資訊終端，主持人當場開源 14 頁人生財務投研 Skill。',
        'zh-CN': '这晚分享的都是每天真在用的系统：做保险的朋友靠纯聊天打样出景德镇瓷器桌游，珠宝企业二代自建工具直接停用旧 ERP，医药投研搭起本地资讯终端，主持人当场开源 14 页人生财务投研 Skill。',
        en: 'Every demo came straight from daily work: an insurance practitioner prototyped a Jingdezhen porcelain board game through chat, a jewelry business builder retired a legacy ERP with custom tools, a healthcare analyst ran a local biotech terminal, and the host open-sourced a 14-page Life Quant Skill.',
      },
    },
    {
      id: 'vol-03',
      vol: 'VOL.03',
      fig: 'FIG.03 · 23 PAX · 3 PHOTOS',
      track: 'workshop',
      trackLabel: { 'zh-HK': '實戰 Workshop', 'zh-CN': '实战 Workshop', en: 'Workshop' },
      date: '2026.11.18',
      location: { 'zh-HK': '香港銅鑼灣', 'zh-CN': '香港铜锣湾', en: 'Causeway Bay, HK' },
      attendance: { 'zh-HK': '23 人', 'zh-CN': '23 人', en: '23 Attendees' },
      photo: '/images/gallery/vol03-01-workshop-full.jpg',
      photos: [
        {
          src: '/images/gallery/vol03-01-workshop-full.jpg',
          caption: {
            'zh-HK': 'Vol.03 帶電腦實操現場，隔壁桌一起看終端報錯',
            'zh-CN': 'Vol.03 带电脑实操现场，隔壁桌一起看终端报错',
            en: 'Vol.03 hands-on laptops with neighbors debugging terminal errors together',
          },
        },
        {
          src: '/images/gallery/vol03-02-night-session.jpg',
          caption: {
            'zh-HK': '銅鑼灣夜場暗調交流全景：從現場演示走到親手跑通真實工作流',
            'zh-CN': '铜锣湾夜场暗调交流全景：从现场演示走到亲手跑通真实工作流',
            en: 'Evening workshop atmosphere moving from live walkthroughs to real local agents',
          },
        },
        {
          src: '/images/gallery/vol03-03-after-chat.jpg',
          caption: {
            'zh-HK': '散場後圍桌熱聊共創，延續不同行業之間的實踐交流',
            'zh-CN': '散场后围桌热聊共创，延续不同行业之间的实践交流',
            en: 'Post-workshop table conversations and cross-industry co-creation',
          },
        },
      ],
      title: {
        'zh-HK': 'AI Agent 幫你幹活｜零基礎手把手入門',
        'zh-CN': 'AI Agent 帮你干活｜零基础手把手入门',
        en: 'AI Agents at Work · Zero-Barrier Workshop',
      },
      summary: {
        'zh-HK': '@是樹小姐 帶大家從裝環境開始，卡住就鄰桌一起看報錯，兩小時跑通 AI Agent。',
        'zh-CN': '@是树小姐 带大家从装环境开始，卡住就邻桌一起看报错，两小时跑通 AI Agent。',
        en: 'Lorraine started from local setup with neighbors leaning over terminal errors, helping non-coders run their first AI Agent in two hours.',
      },
      detail: {
        'zh-HK': 'Lorraine（@是樹小姐）主講、Jun 主持。大家帶電腦從裝環境、配 Cursor/Codex 開始，終端報錯就鄰桌一起調，兩小時裡零代碼朋友第一次跑通自己的 AI Agent。',
        'zh-CN': 'Lorraine（@是树小姐）主讲、Jun 主持。大家带电脑从装环境、配 Cursor/Codex 开始，终端报错就邻桌一起调，两小时里零代码朋友第一次跑通自己的 AI Agent。',
        en: 'Led by Lorraine and hosted by Jun. Everyone brought laptops and started from installing Cursor and Codex—when a terminal threw an error, neighbors leaned over to debug together, and non-coders ran their first AI Agent within two hours.',
      },
    },
    {
      id: 'vol-02',
      vol: 'VOL.02',
      fig: 'FIG.02 · 33 PAX',
      track: 'ai-night-club',
      trackLabel: { 'zh-HK': 'AI Night Club', 'zh-CN': 'AI Night Club', en: 'AI Night Club' },
      date: '2026.11.11',
      location: { 'zh-HK': '香港銅鑼灣', 'zh-CN': '香港铜锣湾', en: 'Causeway Bay, HK' },
      attendance: { 'zh-HK': '33 人 · 7 位分享者', 'zh-CN': '33 人 · 7 位分享者', en: '33 Attendees · 7 Speakers' },
      photo: '/images/event-vol02-open-mic.jpg',
      photos: [
        {
          src: '/images/event-vol02-open-mic.jpg',
          caption: {
            'zh-HK': 'Vol.02 首次開放麥，跨行業玩家輪流上來演示自研工具',
            'zh-CN': 'Vol.02 首次开放麦，跨行业玩家轮流上来演示自研工具',
            en: 'Vol.02 First Open Mic with cross-industry builders demoing live tools',
          },
        },
      ],
      title: {
        'zh-HK': '首次開放麥｜7 位跨行業 AI 實戰分享',
        'zh-CN': '首次开放麦｜7 位跨行业 AI 实战分享',
        en: 'First Open Mic · 7 Cross-Industry Builders',
      },
      summary: {
        'zh-HK': '雙十一晚上首次開麥，從自動海投、概率建模到自寫心理健康應用，大家把真東西搬上桌。',
        'zh-CN': '双十一晚上首次开麦，从自动海投、概率建模到自写心理健康应用，大家把真东西搬上桌。',
        en: 'Our first Open Mic on November 11—live demos from automated job hunting and probability modeling to a homemade mental-health app.',
      },
      detail: {
        'zh-HK': '雙十一晚上第一次做開放麥，每人十分鐘，最近拿 AI 搗鼓出什麼就上來講。當晚聊到 Grok Bot 自動海投、博彩概率建模實驗、自寫的心理健康小應用，還有 FDE 進客戶現場的一線踩坑。',
        'zh-CN': '双十一晚上第一次做开放麦，每人十分钟，最近拿 AI 捣鼓出什么就上来讲。当晚聊到 Grok Bot 自动海投、博彩概率建模实验、自写的心理健康小应用，还有 FDE 进客户现场的一线踩坑。',
        en: 'Our first Open Mic on November 11 gave everyone ten minutes to share what they had been building lately—covering automated job hunting with Grok Bot, betting probability modeling, a homemade mental-health app, and frontline FDE lessons inside real client workflows.',
      },
    },
    {
      id: 'vol-01',
      vol: 'VOL.01',
      fig: 'FIG.01 · 24 PAX',
      track: 'ai-night-club',
      trackLabel: { 'zh-HK': 'AI Night Club', 'zh-CN': 'AI Night Club', en: 'AI Night Club' },
      date: '2026.10.21',
      location: { 'zh-HK': '香港銅鑼灣', 'zh-CN': '香港铜锣湾', en: 'Causeway Bay, HK' },
      attendance: { 'zh-HK': '24 人 · 創刊首期', 'zh-CN': '24 人 · 创刊首期', en: '24 Attendees · Issue 01' },
      photo: '/images/event-issue-01.jpg',
      photos: [
        {
          src: '/images/event-issue-01.jpg',
          caption: {
            'zh-HK': 'Vol.01 銅鑼灣首期現場，散場後大家繼續圍桌聊天',
            'zh-CN': 'Vol.01 铜锣湾首期现场，散场后大家继续围桌聊天',
            en: 'Vol.01 inaugural night in Causeway Bay, with table chats running late',
          },
        },
      ],
      title: {
        'zh-HK': 'AI × 自媒體交流夜（創刊首期）',
        'zh-CN': 'AI × 自媒体交流夜（创刊首期）',
        en: 'AI × Creator Night (Issue 01)',
      },
      summary: {
        'zh-HK': '群島在銅鑼灣的第一場週三聚會，聊 AI 寫作和剪片自動化，現場開源了剪視頻 Skill。',
        'zh-CN': '群岛在铜锣湾的第一场周三聚会，聊 AI 写作和剪片自动化，现场开源了剪视频 Skill。',
        en: "Qundao's first Wednesday in Causeway Bay, swapping AI writing and video-automation workflows and open-sourcing our editing Skill.",
      },
      detail: {
        'zh-HK': '十月在銅鑼灣辦的第一期，本來只想下班找幾個 AI 搭子聊寫作和剪片自動化，結果金融、法律、電影、IT 的朋友坐了一屋子。現場開源第一份剪視頻 Skill，散場後大家還繼續聊了四個鐘頭。',
        'zh-CN': '十月在铜锣湾办的第一期，本来只想下班找几个 AI 搭子聊写作和剪片自动化，结果金融、法律、电影、IT 的朋友坐了一屋子。现场开源第一份剪视频 Skill，散场后大家还继续聊了四个钟头。',
        en: 'For our first Wednesday in October, we originally just wanted a few AI peers in Causeway Bay to swap writing and video-automation workflows. People from finance, law, film, and engineering filled the room, we open-sourced our first video Skill, and everyone kept talking for four hours.',
      },
      link: {
        label: { 'zh-HK': '閱讀首期現場紀錄 ↗', 'zh-CN': '阅读首期现场记录 ↗', en: 'Read Issue 01 Dispatch ↗' },
        url: 'https://x.com/poet_coder/status/2111801815469899934',
      },
    },
  ],
};

/* ============================================================================
   ISLAND 04 · /connect (Single-Screen Minimalist Contact + Real WeChat QR)
   ============================================================================ */
export const QR_SVG_DATA = {
  calendar: {
    size: 31,
    path: 'M1 1h7v1h-7zM10 1h1v1h-1zM14 1h3v1h-3zM18 1h4v1h-4zM23 1h7v1h-7zM1 2h1v1h-1zM7 2h1v1h-1zM14 2h4v1h-4zM19 2h1v1h-1zM23 2h1v1h-1zM29 2h1v1h-1zM1 3h1v1h-1zM3 3h3v1h-3zM7 3h1v1h-1zM9 3h3v1h-3zM13 3h2v1h-2zM16 3h1v1h-1zM20 3h2v1h-2zM23 3h1v1h-1zM25 3h3v1h-3zM29 3h1v1h-1zM1 4h1v1h-1zM3 4h3v1h-3zM7 4h1v1h-1zM9 4h3v1h-3zM15 4h2v1h-2zM18 4h1v1h-1zM23 4h1v1h-1zM25 4h3v1h-3zM29 4h1v1h-1zM1 5h1v1h-1zM3 5h3v1h-3zM7 5h1v1h-1zM9 5h1v1h-1zM11 5h3v1h-3zM16 5h2v1h-2zM19 5h3v1h-3zM23 5h1v1h-1zM25 5h3v1h-3zM29 5h1v1h-1zM1 6h1v1h-1zM7 6h1v1h-1zM9 6h3v1h-3zM13 6h1v1h-1zM21 6h1v1h-1zM23 6h1v1h-1zM29 6h1v1h-1zM1 7h7v1h-7zM9 7h1v1h-1zM11 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM17 7h1v1h-1zM19 7h1v1h-1zM21 7h1v1h-1zM23 7h7v1h-7zM9 8h1v1h-1zM11 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM17 8h1v1h-1zM20 8h2v1h-2zM1 9h1v1h-1zM3 9h5v1h-5zM10 9h1v1h-1zM17 9h2v1h-2zM20 9h1v1h-1zM23 9h5v1h-5zM1 10h1v1h-1zM4 10h1v1h-1zM9 10h2v1h-2zM13 10h4v1h-4zM18 10h3v1h-3zM22 10h4v1h-4zM29 10h1v1h-1zM1 11h1v1h-1zM7 11h3v1h-3zM14 11h4v1h-4zM22 11h1v1h-1zM25 11h1v1h-1zM2 12h2v1h-2zM6 12h1v1h-1zM10 12h1v1h-1zM14 12h1v1h-1zM16 12h1v1h-1zM19 12h1v1h-1zM21 12h1v1h-1zM24 12h3v1h-3zM28 12h1v1h-1zM1 13h2v1h-2zM4 13h1v1h-1zM7 13h1v1h-1zM9 13h4v1h-4zM15 13h2v1h-2zM18 13h1v1h-1zM26 13h2v1h-2zM2 14h4v1h-4zM8 14h5v1h-5zM16 14h2v1h-2zM19 14h7v1h-7zM29 14h1v1h-1zM1 15h1v1h-1zM3 15h3v1h-3zM7 15h1v1h-1zM9 15h1v1h-1zM13 15h1v1h-1zM23 15h1v1h-1zM26 15h2v1h-2zM1 16h1v1h-1zM6 16h1v1h-1zM8 16h2v1h-2zM11 16h3v1h-3zM15 16h1v1h-1zM17 16h1v1h-1zM19 16h1v1h-1zM21 16h1v1h-1zM23 16h2v1h-2zM28 16h1v1h-1zM1 17h1v1h-1zM5 17h4v1h-4zM12 17h2v1h-2zM18 17h3v1h-3zM22 17h1v1h-1zM26 17h2v1h-2zM1 18h1v1h-1zM3 18h3v1h-3zM10 18h2v1h-2zM13 18h4v1h-4zM18 18h8v1h-8zM27 18h1v1h-1zM29 18h1v1h-1zM1 19h1v1h-1zM3 19h5v1h-5zM9 19h3v1h-3zM14 19h4v1h-4zM23 19h3v1h-3zM27 19h1v1h-1zM1 20h1v1h-1zM3 20h1v1h-1zM5 20h1v1h-1zM8 20h1v1h-1zM13 20h2v1h-2zM20 20h1v1h-1zM22 20h4v1h-4zM28 20h1v1h-1zM1 21h1v1h-1zM3 21h1v1h-1zM5 21h1v1h-1zM7 21h1v1h-1zM9 21h3v1h-3zM15 21h4v1h-4zM21 21h5v1h-5zM27 21h3v1h-3zM9 22h1v1h-1zM11 22h1v1h-1zM13 22h1v1h-1zM17 22h5v1h-5zM25 22h5v1h-5zM1 23h7v1h-7zM10 23h1v1h-1zM13 23h1v1h-1zM16 23h3v1h-3zM20 23h2v1h-2zM23 23h1v1h-1zM25 23h3v1h-3zM1 24h1v1h-1zM7 24h1v1h-1zM9 24h1v1h-1zM13 24h1v1h-1zM15 24h3v1h-3zM19 24h3v1h-3zM25 24h1v1h-1zM28 24h1v1h-1zM1 25h1v1h-1zM3 25h3v1h-3zM7 25h1v1h-1zM9 25h1v1h-1zM11 25h3v1h-3zM16 25h1v1h-1zM18 25h1v1h-1zM21 25h5v1h-5zM27 25h2v1h-2zM1 26h1v1h-1zM3 26h3v1h-3zM7 26h1v1h-1zM9 26h1v1h-1zM11 26h3v1h-3zM15 26h1v1h-1zM17 26h5v1h-5zM24 26h1v1h-1zM26 26h4v1h-4zM1 27h1v1h-1zM3 27h3v1h-3zM7 27h1v1h-1zM9 27h1v1h-1zM12 27h2v1h-2zM16 27h1v1h-1zM18 27h1v1h-1zM20 27h2v1h-2zM23 27h6v1h-6zM1 28h1v1h-1zM7 28h1v1h-1zM11 28h2v1h-2zM15 28h3v1h-3zM21 28h1v1h-1zM24 28h3v1h-3zM28 28h1v1h-1zM1 29h7v1h-7zM9 29h6v1h-6zM16 29h3v1h-3zM20 29h1v1h-1zM23 29h1v1h-1zM25 29h3v1h-3z',
  },
};

export const CONNECT_DATA = {
  title: {
    'zh-HK': '連結',
    'zh-CN': '连接',
    en: 'Connect',
  },
  subtitle: {
    'zh-HK': '活動報名、社群加入與合作直連入口。',
    'zh-CN': '活动报名、社群加入与合作直连入口。',
    en: 'Direct contact, WeChat QR & event calendar.',
  },
  direct: {
    wechatLabel: { 'zh-HK': '微信 / WeChat', 'zh-CN': '微信 / WeChat', en: 'WeChat' },
    wechatValue: 'PoetCoderJun',
    emailLabel: { 'zh-HK': '郵箱 / Email', 'zh-CN': '邮箱 / Email', en: 'Email' },
    emailValue: 'huzujun1024@gmail.com',
    mailtoSubject: {
      'zh-HK': '[群島] 合作與聯絡',
      'zh-CN': '[群岛] 合作与联络',
      en: '[Qundao] Inquiry',
    },
  },
  qrCards: [
    {
      id: 'wechat',
      no: '01',
      featured: true,
      title: { 'zh-HK': '微信直連 · 掃碼加入', 'zh-CN': '微信直连 · 扫码加入', en: 'WeChat · Scan to Join' },
      caption: 'WeChat ID: PoetCoderJun',
      qrType: 'image',
      qrSrc: '/images/wechat-qr-poetcoderjun.png',
      qrAlt: {
        'zh-HK': '主理人微信二維碼 PoetCoderJun',
        'zh-CN': '主理人微信二维码 PoetCoderJun',
        en: 'WeChat QR code for PoetCoderJun',
      },
      actionType: 'copy',
      copyValue: 'PoetCoderJun',
      actionLabel: { 'zh-HK': '複製微信號 PoetCoderJun', 'zh-CN': '复制微信号 PoetCoderJun', en: 'Copy PoetCoderJun' },
    },
    {
      id: 'calendar',
      no: '02',
      featured: true,
      title: { 'zh-HK': '活動日曆 / Calendar', 'zh-CN': '活动日历 / Calendar', en: 'Event Calendar' },
      caption: { 'zh-HK': '週三晚 · 香港銅鑼灣', 'zh-CN': '周三晚 · 香港铜锣湾', en: 'Wed Nights · Causeway Bay' },
      qrType: 'svg',
      qrKey: 'calendar',
      actionType: 'stage',
      stageTarget: 'field-notes',
      actionLabel: { 'zh-HK': '前往現場檔案 →', 'zh-CN': '前往现场档案 →', en: 'View Gallery →' },
    },
    {
      id: 'rednote',
      no: '03',
      title: { 'zh-HK': '小紅書 / RedNote', 'zh-CN': '小红书 / RedNote', en: 'RedNote' },
      caption: { 'zh-HK': '官方社群號籌備中', 'zh-CN': '官方社群号筹备中', en: 'Official account pending' },
      qrType: 'pending',
      pendingTag: 'REDNOTE',
      pendingLabel: { 'zh-HK': '即將公佈', 'zh-CN': '即将公布', en: 'Coming Soon' },
      actionType: 'pending',
      actionLabel: { 'zh-HK': '待補充 · Coming Soon', 'zh-CN': '待补充 · Coming Soon', en: 'Coming Soon' },
    },
    {
      id: 'douyin',
      no: '04',
      title: { 'zh-HK': '抖音 / Douyin', 'zh-CN': '抖音 / Douyin', en: 'Douyin' },
      caption: { 'zh-HK': '官方社群號籌備中', 'zh-CN': '官方社群号筹备中', en: 'Official account pending' },
      qrType: 'pending',
      pendingTag: 'DOUYIN',
      pendingLabel: { 'zh-HK': '即將公佈', 'zh-CN': '即将公布', en: 'Coming Soon' },
      actionType: 'pending',
      actionLabel: { 'zh-HK': '待補充 · Coming Soon', 'zh-CN': '待补充 · Coming Soon', en: 'Coming Soon' },
    },
  ],
};
