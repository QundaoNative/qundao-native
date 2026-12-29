/**
 * Qundao Native · Trilingual Institutional Data Core (zh-HK / zh-CN / en)
 * Default locale: zh-HK (Traditional Chinese · Hong Kong)
 * PR-006 v4 · 4-Island High-Density Architecture
 */

export const LOCALE_ORDER = ['zh-HK', 'zh-CN', 'en'];

export const LOCALE_LABELS = {
  'zh-HK': '繁',
  'zh-CN': '简',
  en: 'EN',
};

export const SITE_META = {
  brand: {
    'zh-HK': '群島 Native',
    'zh-CN': '群岛 Native',
    en: 'Qundao Native',
  },
  subtitle: {
    'zh-HK': '香港青年社群',
    'zh-CN': '香港青年社群',
    en: 'Hong Kong Youth Community',
  },
  fullTitle: {
    'zh-HK': '群島 Native｜香港青年社群',
    'zh-CN': '群岛 Native｜香港青年社群',
    en: 'Qundao Native · Hong Kong Youth Community',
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
  wechatId: 'QundaoNative',
  email: 'huzujun1024@gmail.com',
  githubOrgUrl: 'https://github.com/QundaoNative',
  rednoteUrl: 'https://www.xiaohongshu.com/user/profile/5b40fe744eacab72c9f480ef',
  douyinSearchUrl: 'https://www.douyin.com/search/%E7%BE%A4%E5%B2%9BNative',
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
        'zh-HK': '01 宣言 · 群島 Native｜香港青年社群',
        'zh-CN': '01 宣言 · 群岛 Native｜香港青年社群',
        en: '01 Manifesto · Qundao Native · Hong Kong Youth Community',
      },
      description: {
        'zh-HK': '在AI時代，我們不應成為一座座孤島。The future is artificial. The connection is human. 群島 Native｜香港青年社群品牌宣言、核心原則與主理人檔案。',
        'zh-CN': '在AI时代，我们不应成为一座座孤岛。The future is artificial. The connection is human. 群岛 Native｜香港青年社群品牌宣言、核心原则与主理人档案。',
        en: 'The future is artificial. The connection is human. Qundao Native · Hong Kong Youth Community manifesto, principles, and curators.',
      },
      ogImage: 'https://qundao.world/images/event-after-chat.jpg',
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
        'zh-HK': '02 現場 · AI Night Club & 實戰 Workshop｜群島 Native',
        'zh-CN': '02 现场 · AI Night Club & 实战 Workshop｜群岛 Native',
        en: '02 Gallery · AI Night Club & Workshops · Qundao Native',
      },
      description: {
        'zh-HK': '群島 Native 香港銅鑼灣活動現場圖庫：AI Night Club 與實戰 Workshop，完整收錄 Vol.01–Vol.05 實拍與真實工作流紀錄。',
        'zh-CN': '群岛 Native 香港铜锣湾活动现场图库：AI Night Club 与实战 Workshop，完整收录 Vol.01–Vol.05 实拍与真实工作流记录。',
        en: 'Qundao Native Causeway Bay gallery: AI Night Club and Hands-On Workshops across Vol.01–Vol.05 with live photography and workflow recaps.',
      },
      ogImage: 'https://qundao.world/images/event-open-mic-night.jpg',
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
        'zh-HK': '03 手記 · 深度文章｜群島 Native｜香港青年社群',
        'zh-CN': '03 手记 · 深度文章｜群岛 Native｜香港青年社群',
        en: '03 Articles · Qundao Native · Hong Kong Youth Community',
      },
      description: {
        'zh-HK': '群島 Native 深度手記頻道：ISSUE 00 創刊號編者按，持續沉澱深度復盤、實戰方法論與香港青年實幹者觀察。',
        'zh-CN': '群岛 Native 深度手记频道：ISSUE 00 创刊号编者按，持续沉淀深度复盘、实战方法论与香港青年实干者观察。',
        en: 'Qundao Native Articles: Issue 00 Inaugural Note, field recaps, playbooks, and Hong Kong community dispatches.',
      },
      ogImage: 'https://qundao.world/images/event-after-chat.jpg',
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
        'zh-HK': '04 連結 · 聯絡方式與二維碼｜群島 Native',
        'zh-CN': '04 连接 · 联系方式与二维码｜群岛 Native',
        en: '04 Connect · Qundao Native · Hong Kong Youth Community',
      },
      description: {
        'zh-HK': '聯絡群島 Native：微信 QundaoNative、郵箱 huzujun1024@gmail.com、小紅書、抖音與銅鑼灣活動日曆入口。',
        'zh-CN': '联络群岛 Native：微信 QundaoNative、邮箱 huzujun1024@gmail.com、小红书、抖音与铜锣湾活动日历入口。',
        en: 'Reach Qundao Native via WeChat (QundaoNative), email (huzujun1024@gmail.com), RedNote, Douyin, or our Causeway Bay calendar.',
      },
      ogImage: 'https://qundao.world/images/event-after-chat.jpg',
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
    copied: '已複製',
    copyWechat: '複製微信號',
    copyEmail: '複製郵箱',
    sendEmail: '發送郵件 ↗',
    backToArticles: '返回列表',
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
    copied: '已复制',
    copyWechat: '复制微信号',
    copyEmail: '复制邮箱',
    sendEmail: '发送邮件 ↗',
    backToArticles: '返回列表',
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
    prev: 'Prev',
    next: 'Next',
    copied: 'Copied',
    copyWechat: 'Copy WeChat ID',
    copyEmail: 'Copy Email',
    sendEmail: 'Send Email ↗',
    backToArticles: 'Back to List',
    modalCloseHint: 'ESC',
    refLabel: 'Ref',
  },
};

/* ============================================================================
   ISLAND 01 · /manifesto
   ============================================================================ */
export const MANIFESTO_DATA = {
  eyebrow: '01 / MANIFESTO',
  /* Verbatim locked manifesto lines (zh-HK locked character-for-character) */
  manifestoLines: {
    'zh-HK': [
      '在AI時代，我們不應成為一座座孤島，更不應成為等待被AI取代的工具人。',
      '我們希望連結每一位AI創造者，在科技飛速發展的時代，重新建立人與人之間的連結。',
      '在這裡，你可以找到志同道合的創作夥伴、啟發彼此的同行者，以及那些願意相信你天馬行空的想法，並陪你一起實現的人。',
      '我們相信，人與人之間的溫暖始終無價。',
      '在這個時代，尤其如此。',
    ],
    'zh-CN': [
      '在AI时代，我们不应成为一座座孤岛，更不应成为等待被AI取代的工具人。',
      '我们希望连接每一位AI创造者，在科技飞速发展的时代，重新建立人与人之间的连接。',
      '在这里，你可以找到志同道合的创作伙伴、启发彼此的同行者，以及那些愿意相信你天马行空的想法，并陪你一起实现的人。',
      '我们相信，人与人之间的温暖始终无价。',
      '在这个时代，尤其如此。',
    ],
    en: [
      'In the age of AI, none of us should become isolated islands—nor wait passively to be reduced to replaceable tools.',
      'We bring AI builders and creators together to rebuild genuine human connection amid rapid technological change.',
      'Here, you meet kindred collaborators, peers who sharpen your thinking, and people willing to take your wildest ideas seriously—and build them alongside you.',
      'We believe human warmth remains priceless.',
      'In this era, more than ever.',
    ],
  },
  metrics: [
    {
      value: '100+ Builders',
      label: { 'zh-HK': '在港活躍同行者', 'zh-CN': '在港活跃同行者', en: 'Active HK Peers' },
    },
    {
      value: { 'zh-HK': '05 期', 'zh-CN': '05 期', en: '05 Editions' },
      label: { 'zh-HK': '已歸檔銅鑼灣現場', 'zh-CN': '已归档铜锣湾现场', en: 'Causeway Bay Nights' },
    },
    {
      value: 'Hong Kong',
      label: { 'zh-HK': '22.28°N · 銅鑼灣', 'zh-CN': '22.28°N · 铜锣湾', en: '22.28°N · Causeway Bay' },
    },
    {
      value: { 'zh-HK': '0 硬銷', 'zh-CN': '0 硬销', en: '0 Hard-Sell' },
      label: { 'zh-HK': '零推銷與焦慮賣課', 'zh-CN': '零推销与焦虑卖课', en: 'Zero Pitches' },
    },
  ],
  whatWeAre: {
    label: {
      'zh-HK': '我們是什麼 · WHAT WE ARE',
      'zh-CN': '我们是什么 · WHAT WE ARE',
      en: 'WHAT WE ARE',
    },
    items: [
      {
        'zh-HK': '扎根香港的青年實幹者社群：把正在親手做產品、跑工作流、保持好奇的人聚在同一張桌前。',
        'zh-CN': '扎根香港的青年实干者社群：把正在亲手做产品、跑工作流、保持好奇的人聚在同一张桌前。',
        en: 'A Hong Kong community of young builders actively shipping products, workflows, and experiments.',
      },
      {
        'zh-HK': '卸下頭銜的真實協作現場：用公開的案例、坦誠的復盤與開源 Skill 建立長期信任。',
        'zh-CN': '卸下头衔的真实协作现场：用公开的案例、坦诚的复盘与开源 Skill 建立长期信任。',
        en: 'A title-free room for real collaboration built on live cases, candid recaps, and open-source Skills.',
      },
    ],
  },
  whatWeAreNot: {
    label: {
      'zh-HK': '我們不是什麼 · WHAT WE ARE NOT',
      'zh-CN': '我们不是什么 · WHAT WE ARE NOT',
      en: 'WHAT WE ARE NOT',
    },
    items: [
      {
        'zh-HK': '不是單向佈道場，也不是靠販賣技術焦慮、賣課變現維繫的流量局。',
        'zh-CN': '不是单向布道场，也不是靠贩卖技术焦虑、卖课变现维系的流量局。',
        en: 'Not a one-way hype stage or a funnel selling tech anxiety and upsell courses.',
      },
      {
        'zh-HK': '不是交換名片、按頭銜排座的應酬局，現場嚴禁任何硬廣與推銷。',
        'zh-CN': '不是交换名片、按头衔排座的应酬局，现场严禁任何硬广与推销。',
        en: 'Not a badge-scanning networking mixer—strictly zero commercial pitches on site.',
      },
    ],
  },
  creatorsHeading: {
    'zh-HK': '主理人與共創者',
    'zh-CN': '主理人与共创者',
    en: 'Curators & Co-Creators',
  },
  creators: [
    {
      id: 'jun',
      code: 'CURATOR · CUHK',
      name: {
        'zh-HK': 'Jun · 詩人程序員',
        'zh-CN': 'Jun · 诗人程序员',
        en: 'Jun · Poet Coder',
      },
      role: {
        'zh-HK': '核心發起人 · AI Builder',
        'zh-CN': '核心发起人 · AI Builder',
        en: 'Initiator · AI Builder',
      },
      avatar: '/images/host-jun.webp',
      cropBeigeEdge: true,
      bio: {
        'zh-HK': 'Vibe Working 與開源工具實踐者，負責群島技術架構、開放麥主持與社群開源 Skill 沉澱。',
        'zh-CN': 'Vibe Working 与开源工具实践者，负责群岛技术架构、开放麦主持与社群开源 Skill 沉淀。',
        en: 'Vibe Working & open-source practitioner leading technical architecture, Open Mic hosting, and community Skills.',
      },
      links: [
        {
          label: { 'zh-HK': '小紅書 ↗', 'zh-CN': '小红书 ↗', en: 'RedNote ↗' },
          url: 'https://www.xiaohongshu.com/user/profile/5b40fe744eacab72c9f480ef',
        },
        {
          label: { 'zh-HK': 'GitHub ↗', 'zh-CN': 'GitHub ↗', en: 'GitHub ↗' },
          url: 'https://github.com/QundaoNative',
        },
      ],
    },
    {
      id: 'shu',
      code: 'CO-CREATOR · CITYU',
      name: {
        'zh-HK': 'Lorraine · 是樹小姐',
        'zh-CN': 'Lorraine · 是树小姐',
        en: 'Lorraine · Shu',
      },
      role: {
        'zh-HK': '共創主理 · 實戰 Workshop 主講',
        'zh-CN': '共创主理 · 实战 Workshop 主讲',
        en: 'Co-Creator · Workshop Lead',
      },
      avatar: '/images/host-shu.webp',
      cropBeigeEdge: false,
      bio: {
        'zh-HK': 'AI Native 零基礎實戰 Workshop 主講，將 Cursor / Agent 工作流拆解為跨行業可上手工具。',
        'zh-CN': 'AI Native 零基础实战 Workshop 主讲，将 Cursor / Agent 工作流拆解为跨行业可上手工具。',
        en: 'Hands-on AI Workshop lead turning Cursor and Agent workflows into approachable tools across disciplines.',
      },
      links: [
        {
          label: { 'zh-HK': '小紅書 ↗', 'zh-CN': '小红书 ↗', en: 'RedNote ↗' },
          url: 'https://www.xiaohongshu.com/user/profile/5aedc03311be1057eee37331',
        },
      ],
    },
    {
      id: 'hk',
      code: 'LOCAL NODE · HK',
      name: {
        'zh-HK': 'HK 活動 · 本地生態節點',
        'zh-CN': 'HK 活动 · 本地生态节点',
        en: 'HK Events · Local Node',
      },
      role: {
        'zh-HK': '本地青年網絡 · 場域聯動',
        'zh-CN': '本地青年网络 · 场域联动',
        en: 'Local Youth Network · Venues',
      },
      avatar: '/images/host-hk.webp',
      cropBeigeEdge: false,
      bio: {
        'zh-HK': '深耕香港本地青年線下網絡與銅鑼灣合作空間聯動，連接跨背景港漂與本地創作者。',
        'zh-CN': '深耕香港本地青年线下网络与铜锣湾合作空间联动，连接跨背景港漂与本地创作者。',
        en: 'Stewarding Hong Kong youth networks and Causeway Bay partner spaces for cross-industry gatherings.',
      },
      links: [
        {
          label: { 'zh-HK': '小紅書 ↗', 'zh-CN': '小红书 ↗', en: 'RedNote ↗' },
          url: 'https://www.xiaohongshu.com/user/profile/62581a10000000001000e836',
        },
      ],
    },
  ],
  principlesHeading: {
    'zh-HK': '核心原則',
    'zh-CN': '核心原则',
    en: 'Core Principles',
  },
  principles: [
    {
      no: '01',
      title: { 'zh-HK': '獨立個體', 'zh-CN': '独立个体', en: 'Independent Minds' },
      desc: {
        'zh-HK': '保留獨立判斷與問題意識；跨行業視角本身是連結的起點，而非合群的代價。',
        'zh-CN': '保留独立判断与问题意识；跨行业视角本身是连接的起点，而非合群的代价。',
        en: 'Keep independent judgment and sharp questions—diverse perspectives spark real connection.',
      },
    },
    {
      no: '02',
      title: { 'zh-HK': '真實發生', 'zh-CN': '真实发生', en: 'Real Builds' },
      desc: {
        'zh-HK': '只展示真正在跑的工作流、半成品與真實踩坑，把經驗沉澱為可複用的開源公共資產。',
        'zh-CN': '只展示真正在跑的工作流、半成品与真实踩坑，把经验沉淀为可复用的开源公共资产。',
        en: 'Only live workflows, honest prototypes, and reusable open-source assets—never hollow decks.',
      },
    },
    {
      no: '03',
      title: { 'zh-HK': '人的溫度', 'zh-CN': '人的温度', en: 'Human Warmth' },
      desc: {
        'zh-HK': '工具加速產出，但信任、並肩實現與週三晚的深度對談始終屬於真實的人。',
        'zh-CN': '工具加速产出，但信任、并肩实现与周三晚的深度对谈始终属于真实的人。',
        en: 'Tools accelerate output, while trust, companionship, and Wednesday nights remain deeply human.',
      },
    },
  ],
};

/* ============================================================================
   ISLAND 02 · /field-notes (2 Real Tracks + High-Density 3-Col Gallery)
   ============================================================================ */
export const FIELD_NOTES_DATA = {
  title: {
    'zh-HK': '活動現場',
    'zh-CN': '活动现场',
    en: 'Field Notes',
  },
  subtitle: {
    'zh-HK': '香港銅鑼灣 · VOL.01–05 實拍檔案',
    'zh-CN': '香港铜锣湾 · VOL.01–05 实拍档案',
    en: 'Causeway Bay, HK · VOL.01–05',
  },
  filters: [
    { id: 'all', label: { 'zh-HK': '全部', 'zh-CN': '全部', en: 'All' } },
    { id: 'ai-night-club', label: { 'zh-HK': 'AI Night Club', 'zh-CN': 'AI Night Club', en: 'AI Night Club' } },
    { id: 'workshop', label: { 'zh-HK': '實戰 Workshop', 'zh-CN': '实战 Workshop', en: 'Workshop' } },
  ],
  editions: [
    {
      id: 'vol-05',
      vol: 'VOL.05',
      track: 'ai-night-club',
      trackLabel: { 'zh-HK': 'AI Night Club', 'zh-CN': 'AI Night Club', en: 'AI Night Club' },
      date: '2026.12.25',
      location: { 'zh-HK': '香港銅鑼灣', 'zh-CN': '香港铜锣湾', en: 'Causeway Bay, HK' },
      attendance: { 'zh-HK': '24 人滿場', 'zh-CN': '24 人满场', en: '24 Full House' },
      photo: '/images/event-after-chat.jpg',
      title: {
        'zh-HK': '聖誕特別場｜AI 商業短片工作流實戰',
        'zh-CN': '圣诞特别场｜AI 商业短片工作流实战',
        en: 'Holiday Special · AI Commercial Short Film',
      },
      summary: {
        'zh-HK': '特邀全網播放互動 5500 萬+、入圍北影節／可靈商業短片大賽創作者 @Benny王宇 拆解商業 AI 短片敘事與分鏡全流程，24 位同行者滿場共創 + 聖誕熱飲交流。',
        'zh-CN': '特邀全网播放互动 5500 万+、入围北影节／可灵商业短片大赛创作者 @Benny王宇 拆解商业 AI 短片叙事与分镜全流程，24 位同行者满场共创 + 圣诞热饮交流。',
        en: 'Guest creator @BennyWangYu (55M+ reach, BJIFF & Kling commercial short finalist) broke down commercial AI film narrative and storyboarding with 24 full-house peers over warm holiday drinks.',
      },
      detail: {
        'zh-HK': '聚焦「商業級交付標準」而非隨機抽卡：@Benny王宇 完整復盤腳本情緒曲線、三段分鏡一致性控制與後期剪輯節拍。21:00 後轉入聖誕熱飲自由交流，24 位跨界創作者現場對齊 2027 商業影像與獨立作品協作方向。',
        'zh-CN': '聚焦「商业级交付标准」而非随机抽卡：@Benny王宇 完整复盘脚本情绪曲线、三段分镜一致性控制与后期剪辑节拍。21:00 后转入圣诞热饮自由交流，24 位跨界创作者现场对齐 2027 商业影像与独立作品协作方向。',
        en: 'Focused on commercial delivery standards over random prompting: @BennyWangYu walked through narrative arcs, 3-stage shot consistency, and editorial pacing, followed by warm holiday drinks and peer co-creation.',
      },
    },
    {
      id: 'vol-04',
      vol: 'VOL.04',
      track: 'ai-night-club',
      trackLabel: { 'zh-HK': 'AI Night Club', 'zh-CN': 'AI Night Club', en: 'AI Night Club' },
      date: '2026.12.02',
      location: { 'zh-HK': '香港銅鑼灣', 'zh-CN': '香港铜锣湾', en: 'Causeway Bay, HK' },
      attendance: { 'zh-HK': '8 位講者', 'zh-CN': '8 位讲者', en: '8 Speakers' },
      photo: '/images/event-open-mic-night.jpg',
      title: {
        'zh-HK': 'AI 自由分享夜（Open Mic）',
        'zh-CN': 'AI 自由分享夜（Open Mic）',
        en: 'AI Open Mic Night',
      },
      summary: {
        'zh-HK': '8 位來自法律金融、保險、實業、算法與醫藥投研的在港實踐者輪番 10 分鐘拆解真正在跑的 AI 工作流，現場開源「人生財務投研 Skill」。',
        'zh-CN': '8 位来自法律金融、保险、实业、算法与医药投研的在港实践者轮番 10 分钟拆解真正在跑的 AI 工作流，现场开源「人生财务投研 Skill」。',
        en: '8 Hong Kong practitioners across law, finance, insurance, jewelry ops, ML, and biotech research shared live AI workflows in 10-minute slots, open-sourcing our Life Quant Skill on site.',
      },
      detail: {
        'zh-HK': '零空談模型參數，八位在港實戰者依次拆解本地 Mac mini 醫藥資訊終端、零代碼景德鎮文化桌遊、停用 5 萬/年舊 ERP 的自建輕量業務工具、多 Agent 分工與開源 14 頁人生財務投研 Skill。完整深度復盤將於「03 手記」專題刊發。',
        'zh-CN': '零空谈模型参数，八位在港实战者依次拆解本地 Mac mini 医药资讯终端、零代码景德镇文化桌游、停用 5 万/年旧 ERP 的自建轻量业务工具、多 Agent 分工与开源 14 页人生财务投研 Skill。完整深度复盘将于「03 手记」专题刊发。',
        en: 'Zero abstract hype: eight practitioners shared a local Mac mini biotech terminal, a zero-code physical board game, an in-house replacement for a RMB 50k/yr ERP, multi-agent delegation, and our open-source Life Quant Skill.',
      },
      link: {
        label: { 'zh-HK': '查看開源財務投研 Skill ↗', 'zh-CN': '查看开源财务投研 Skill ↗', en: 'Open-Source Life Quant Skill ↗' },
        url: 'https://github.com/QundaoNative/community-skills',
      },
    },
    {
      id: 'vol-03',
      vol: 'VOL.03',
      track: 'workshop',
      trackLabel: { 'zh-HK': '實戰 Workshop', 'zh-CN': '实战 Workshop', en: 'Workshop' },
      date: '2026.11.18',
      location: { 'zh-HK': '香港銅鑼灣', 'zh-CN': '香港铜锣湾', en: 'Causeway Bay, HK' },
      attendance: { 'zh-HK': '23 人滿座實操', 'zh-CN': '23 人满座实操', en: '23 Full-House Lab' },
      photo: '/images/event-workshop-full.jpg',
      title: {
        'zh-HK': 'AI Agent 幫你幹活｜零基礎手把手入門',
        'zh-CN': 'AI Agent 帮你干活｜零基础手把手入门',
        en: 'AI Agents at Work · Zero-Barrier Workshop',
      },
      summary: {
        'zh-HK': '23 人帶電腦滿座實操，圍繞 Cursor / Codex 從環境配置走到親手跑通真實業務工作流。',
        'zh-CN': '23 人带电脑满座实操，围绕 Cursor / Codex 从环境配置走到亲手跑通真实业务工作流。',
        en: '23 attendees brought laptops for a full-house hands-on lab, going from Cursor / Codex setup to running real business workflows before leaving the room.',
      },
      detail: {
        'zh-HK': '由 Lorraine（@是樹小姐）主講、Jun 主持。放棄單向聽課，採用同桌互助 + 現場解坑模式，讓非技術背景參與者在兩小時內跨過環境門檻，把 Cursor / Codex 變成能獨立完成日常任務的工作流工具。',
        'zh-CN': '由 Lorraine（@是树小姐）主讲、Jun 主持。放弃单向听课，采用同桌互助 + 现场解坑模式，让非技术背景参与者在两小时内跨过环境门槛，把 Cursor / Codex 变成能独立完成日常任务的工作流工具。',
        en: 'Led by Lorraine (@Shu) and hosted by Jun. Peer tables and live troubleshooting helped non-technical participants cross setup friction and ship working Cursor / Codex automations in two hours.',
      },
    },
    {
      id: 'vol-02',
      vol: 'VOL.02',
      track: 'ai-night-club',
      trackLabel: { 'zh-HK': 'AI Night Club', 'zh-CN': 'AI Night Club', en: 'AI Night Club' },
      date: '2026.11.11',
      location: { 'zh-HK': '香港銅鑼灣', 'zh-CN': '香港铜锣湾', en: 'Causeway Bay, HK' },
      attendance: { 'zh-HK': '7 位跨行業分享者', 'zh-CN': '7 位跨行业分享者', en: '7 Cross-Industry Speakers' },
      photo: '/images/event-vol02-open-mic.jpg',
      title: {
        'zh-HK': '首次開放麥｜7 位跨行業 AI Native 實戰分享',
        'zh-CN': '首次开放麦｜7 位跨行业 AI Native 实战分享',
        en: 'First Open Mic · 7 Cross-Industry Builders',
      },
      summary: {
        'zh-HK': '群島首次採用開放麥（Open Mic）形式，7 位來自不同行業的 AI Native 實踐者同場分享真實工作流與自研工具，確立高密度、無套路的香港青年 Builder 交流節奏。',
        'zh-CN': '群岛首次采用开放麦（Open Mic）形式，7 位来自不同行业的 AI Native 实践者同场分享真实工作流与自研工具，确立高密度、无套路的香港青年 Builder 交流节奏。',
        en: 'Our first Open Mic session: 7 AI-native practitioners from different industries shared live workflows and homegrown tools, establishing our high-density, no-fluff Hong Kong builder cadence.',
      },
      detail: {
        'zh-HK': 'Vol.02 標誌著群島正式跑通開放麥節奏：不設冗長寒暄、免強制 PPT，7 位不同領域實踐者輪番展示正在跑的自研小工具與業務流，並同步試驗社群自研的 6 秒動態邀請函工具。',
        'zh-CN': 'Vol.02 标志着群岛正式跑通开放麦节奏：不设冗长寒暄、免强制 PPT，7 位不同领域实践者轮番展示正在跑的自研小工具与业务流，并同步试验社群自研的 6 秒动态邀请函工具。',
        en: 'Vol.02 locked in our Open Mic format: slides optional, zero fluff, seven builders demoing live workflows and custom tools alongside our 6-second personalized event invite generator.',
      },
      link: {
        label: { 'zh-HK': '查看 QundaoNative 開源倉庫 ↗', 'zh-CN': '查看 QundaoNative 开源仓库 ↗', en: 'QundaoNative on GitHub ↗' },
        url: 'https://github.com/QundaoNative',
      },
    },
    {
      id: 'vol-01',
      vol: 'VOL.01',
      track: 'ai-night-club',
      trackLabel: { 'zh-HK': 'AI Night Club', 'zh-CN': 'AI Night Club', en: 'AI Night Club' },
      date: '2026.10.21',
      location: { 'zh-HK': '香港銅鑼灣', 'zh-CN': '香港铜锣湾', en: 'Causeway Bay, HK' },
      attendance: { 'zh-HK': '創刊首期', 'zh-CN': '创刊首期', en: 'Inaugural Edition' },
      photo: '/images/event-issue-01.jpg',
      title: {
        'zh-HK': 'AI × 自媒體交流夜（創刊首期）',
        'zh-CN': 'AI × 自媒体交流夜（创刊首期）',
        en: 'AI × Creator Night (Issue 01)',
      },
      summary: {
        'zh-HK': '群島 Native 香港首場線下聚會，聚焦 AI × 自媒體實戰並現場開源剪視頻工作流 Skill。',
        'zh-CN': '群岛 Native 香港首场线下聚会，聚焦 AI × 自媒体实战并现场开源剪视频工作流 Skill。',
        en: 'Qundao Native inaugural Hong Kong gathering—centered on AI creator workflows and open-sourcing our video-editing Skill live in the room.',
      },
      detail: {
        'zh-HK': '「這是第一期，也是一個新社群的開始。」在銅鑼灣點亮群島第一盞週三晚燈火，圍繞 AI 寫作、剪輯自動化與個人工作流展開實拍拆解，並現場開源「剪視頻 Skill」。',
        'zh-CN': '「这是第一期，也是一个新社群的开始。」在铜锣湾点亮群岛第一盏周三晚灯火，围绕 AI 写作、剪辑自动化与个人工作流展开实拍拆解，并现场开源「剪视频 Skill」。',
        en: '"This is Issue 01, and the start of a new community." Our first Wednesday evening in Causeway Bay dissected real writing and video automation workflows and released the open video-editing Skill.',
      },
      link: {
        label: { 'zh-HK': '閱讀首期現場紀錄 ↗', 'zh-CN': '阅读首期现场记录 ↗', en: 'Read Issue 01 Dispatch ↗' },
        url: 'https://x.com/poet_coder/status/2111801815469899934',
      },
    },
  ],
};

/* ============================================================================
   ISLAND 04 · /connect (Single-Screen Minimalist Contact + QR Grid)
   Real CoreImage-generated scannable QR SVG paths for RedNote & Field Notes
   ============================================================================ */
export const QR_SVG_DATA = {
  rednote: {
    size: 39,
    path: 'M1 1h7v1h-7zM11 1h5v1h-5zM17 1h1v1h-1zM19 1h1v1h-1zM21 1h3v1h-3zM25 1h3v1h-3zM31 1h7v1h-7zM1 2h1v1h-1zM7 2h1v1h-1zM16 2h2v1h-2zM19 2h2v1h-2zM26 2h4v1h-4zM31 2h1v1h-1zM37 2h1v1h-1zM1 3h1v1h-1zM3 3h3v1h-3zM7 3h1v1h-1zM9 3h1v1h-1zM14 3h3v1h-3zM19 3h5v1h-5zM25 3h1v1h-1zM27 3h1v1h-1zM31 3h1v1h-1zM33 3h3v1h-3zM37 3h1v1h-1zM1 4h1v1h-1zM3 4h3v1h-3zM7 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM17 4h2v1h-2zM20 4h2v1h-2zM23 4h1v1h-1zM25 4h4v1h-4zM31 4h1v1h-1zM33 4h3v1h-3zM37 4h1v1h-1zM1 5h1v1h-1zM3 5h3v1h-3zM7 5h1v1h-1zM9 5h2v1h-2zM12 5h1v1h-1zM16 5h1v1h-1zM20 5h2v1h-2zM24 5h1v1h-1zM26 5h1v1h-1zM29 5h1v1h-1zM31 5h1v1h-1zM33 5h3v1h-3zM37 5h1v1h-1zM1 6h1v1h-1zM7 6h1v1h-1zM9 6h1v1h-1zM11 6h1v1h-1zM14 6h4v1h-4zM19 6h1v1h-1zM21 6h1v1h-1zM23 6h1v1h-1zM25 6h1v1h-1zM28 6h2v1h-2zM31 6h1v1h-1zM37 6h1v1h-1zM1 7h7v1h-7zM9 7h1v1h-1zM11 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM17 7h1v1h-1zM19 7h1v1h-1zM21 7h1v1h-1zM23 7h1v1h-1zM25 7h1v1h-1zM27 7h1v1h-1zM29 7h1v1h-1zM31 7h7v1h-7zM9 8h1v1h-1zM11 8h1v1h-1zM14 8h1v1h-1zM16 8h2v1h-2zM20 8h2v1h-2zM24 8h1v1h-1zM27 8h2v1h-2zM1 9h1v1h-1zM3 9h5v1h-5zM11 9h2v1h-2zM14 9h3v1h-3zM19 9h10v1h-10zM31 9h5v1h-5zM1 10h1v1h-1zM4 10h2v1h-2zM9 10h3v1h-3zM13 10h5v1h-5zM26 10h1v1h-1zM29 10h1v1h-1zM32 10h1v1h-1zM34 10h1v1h-1zM36 10h1v1h-1zM2 11h2v1h-2zM5 11h1v1h-1zM7 11h2v1h-2zM10 11h1v1h-1zM13 11h1v1h-1zM18 11h2v1h-2zM21 11h1v1h-1zM23 11h3v1h-3zM28 11h1v1h-1zM30 11h3v1h-3zM34 11h1v1h-1zM36 11h2v1h-2zM2 12h2v1h-2zM6 12h1v1h-1zM8 12h1v1h-1zM10 12h2v1h-2zM15 12h1v1h-1zM17 12h1v1h-1zM19 12h1v1h-1zM22 12h3v1h-3zM30 12h1v1h-1zM32 12h1v1h-1zM37 12h1v1h-1zM2 13h1v1h-1zM4 13h1v1h-1zM7 13h1v1h-1zM10 13h3v1h-3zM14 13h1v1h-1zM17 13h2v1h-2zM23 13h6v1h-6zM30 13h8v1h-8zM1 14h2v1h-2zM8 14h2v1h-2zM11 14h1v1h-1zM18 14h3v1h-3zM22 14h1v1h-1zM24 14h2v1h-2zM29 14h2v1h-2zM32 14h1v1h-1zM36 14h1v1h-1zM3 15h1v1h-1zM6 15h3v1h-3zM13 15h1v1h-1zM15 15h4v1h-4zM22 15h1v1h-1zM26 15h4v1h-4zM31 15h4v1h-4zM37 15h1v1h-1zM2 16h2v1h-2zM6 16h1v1h-1zM8 16h3v1h-3zM14 16h2v1h-2zM17 16h4v1h-4zM22 16h2v1h-2zM28 16h1v1h-1zM30 16h4v1h-4zM37 16h1v1h-1zM1 17h1v1h-1zM3 17h3v1h-3zM7 17h2v1h-2zM10 17h1v1h-1zM13 17h1v1h-1zM15 17h1v1h-1zM17 17h1v1h-1zM22 17h1v1h-1zM25 17h2v1h-2zM29 17h3v1h-3zM33 17h1v1h-1zM35 17h3v1h-3zM1 18h1v1h-1zM3 18h2v1h-2zM6 18h1v1h-1zM8 18h2v1h-2zM16 18h1v1h-1zM18 18h2v1h-2zM21 18h1v1h-1zM23 18h1v1h-1zM25 18h3v1h-3zM32 18h1v1h-1zM36 18h1v1h-1zM2 19h2v1h-2zM5 19h3v1h-3zM10 19h1v1h-1zM14 19h5v1h-5zM20 19h1v1h-1zM22 19h2v1h-2zM25 19h7v1h-7zM34 19h4v1h-4zM2 20h2v1h-2zM6 20h1v1h-1zM9 20h1v1h-1zM12 20h1v1h-1zM16 20h1v1h-1zM20 20h5v1h-5zM27 20h1v1h-1zM29 20h2v1h-2zM32 20h1v1h-1zM37 20h1v1h-1zM2 21h1v1h-1zM6 21h4v1h-4zM12 21h1v1h-1zM14 21h1v1h-1zM16 21h1v1h-1zM18 21h1v1h-1zM20 21h2v1h-2zM26 21h3v1h-3zM30 21h2v1h-2zM33 21h3v1h-3zM1 22h2v1h-2zM5 22h1v1h-1zM9 22h1v1h-1zM11 22h1v1h-1zM13 22h1v1h-1zM19 22h3v1h-3zM24 22h1v1h-1zM29 22h2v1h-2zM34 22h1v1h-1zM36 22h1v1h-1zM1 23h1v1h-1zM4 23h7v1h-7zM12 23h3v1h-3zM16 23h2v1h-2zM19 23h1v1h-1zM21 23h1v1h-1zM23 23h1v1h-1zM25 23h1v1h-1zM27 23h2v1h-2zM31 23h4v1h-4zM37 23h1v1h-1zM2 24h1v1h-1zM4 24h2v1h-2zM11 24h3v1h-3zM15 24h3v1h-3zM21 24h1v1h-1zM25 24h1v1h-1zM28 24h1v1h-1zM30 24h1v1h-1zM32 24h2v1h-2zM3 25h1v1h-1zM7 25h5v1h-5zM13 25h1v1h-1zM15 25h2v1h-2zM19 25h1v1h-1zM21 25h6v1h-6zM29 25h5v1h-5zM35 25h1v1h-1zM37 25h1v1h-1zM1 26h2v1h-2zM4 26h1v1h-1zM8 26h4v1h-4zM13 26h2v1h-2zM16 26h2v1h-2zM24 26h1v1h-1zM26 26h2v1h-2zM1 27h1v1h-1zM3 27h2v1h-2zM7 27h1v1h-1zM10 27h1v1h-1zM15 27h1v1h-1zM18 27h1v1h-1zM21 27h1v1h-1zM23 27h1v1h-1zM26 27h3v1h-3zM30 27h2v1h-2zM36 27h2v1h-2zM1 28h1v1h-1zM3 28h2v1h-2zM8 28h1v1h-1zM11 28h3v1h-3zM15 28h1v1h-1zM17 28h1v1h-1zM19 28h1v1h-1zM22 28h2v1h-2zM30 28h1v1h-1zM32 28h1v1h-1zM34 28h1v1h-1zM36 28h2v1h-2zM1 29h1v1h-1zM6 29h2v1h-2zM9 29h3v1h-3zM13 29h3v1h-3zM18 29h1v1h-1zM23 29h1v1h-1zM25 29h9v1h-9zM35 29h1v1h-1zM37 29h1v1h-1zM9 30h5v1h-5zM15 30h1v1h-1zM17 30h8v1h-8zM26 30h1v1h-1zM29 30h1v1h-1zM33 30h2v1h-2zM1 31h7v1h-7zM13 31h1v1h-1zM15 31h2v1h-2zM18 31h1v1h-1zM21 31h2v1h-2zM29 31h1v1h-1zM31 31h1v1h-1zM33 31h1v1h-1zM35 31h3v1h-3zM1 32h1v1h-1zM7 32h1v1h-1zM9 32h3v1h-3zM13 32h1v1h-1zM16 32h5v1h-5zM22 32h4v1h-4zM29 32h1v1h-1zM33 32h2v1h-2zM36 32h2v1h-2zM1 33h1v1h-1zM3 33h3v1h-3zM7 33h1v1h-1zM9 33h2v1h-2zM12 33h3v1h-3zM17 33h1v1h-1zM22 33h1v1h-1zM25 33h2v1h-2zM28 33h6v1h-6zM35 33h3v1h-3zM1 34h1v1h-1zM3 34h3v1h-3zM7 34h1v1h-1zM9 34h2v1h-2zM12 34h3v1h-3zM16 34h1v1h-1zM18 34h2v1h-2zM21 34h4v1h-4zM27 34h3v1h-3zM31 34h1v1h-1zM33 34h1v1h-1zM37 34h1v1h-1zM1 35h1v1h-1zM3 35h3v1h-3zM7 35h1v1h-1zM9 35h1v1h-1zM12 35h2v1h-2zM16 35h2v1h-2zM19 35h2v1h-2zM22 35h2v1h-2zM25 35h3v1h-3zM29 35h1v1h-1zM35 35h3v1h-3zM1 36h1v1h-1zM7 36h1v1h-1zM10 36h2v1h-2zM16 36h1v1h-1zM20 36h4v1h-4zM25 36h1v1h-1zM27 36h3v1h-3zM31 36h1v1h-1zM33 36h2v1h-2zM37 36h1v1h-1zM1 37h7v1h-7zM9 37h3v1h-3zM14 37h1v1h-1zM16 37h1v1h-1zM18 37h1v1h-1zM20 37h2v1h-2zM23 37h1v1h-1zM26 37h2v1h-2zM30 37h2v1h-2zM33 37h1v1h-1zM35 37h3v1h-3z',
  },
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
    en: 'Direct contact, social channels & QR codes.',
  },
  direct: {
    wechatLabel: { 'zh-HK': '微信 / WeChat', 'zh-CN': '微信 / WeChat', en: 'WeChat' },
    wechatValue: 'QundaoNative',
    emailLabel: { 'zh-HK': '郵箱 / Email', 'zh-CN': '邮箱 / Email', en: 'Email' },
    emailValue: 'huzujun1024@gmail.com',
    mailtoSubject: {
      'zh-HK': '[群島 Native] 合作與聯絡',
      'zh-CN': '[群岛 Native] 合作与联络',
      en: '[Qundao Native] Inquiry',
    },
  },
  qrCards: [
    {
      id: 'wechat',
      no: '01',
      title: { 'zh-HK': '微信聯繫', 'zh-CN': '微信联系', en: 'WeChat' },
      caption: 'WeChat ID: QundaoNative',
      qrType: 'plate',
      plateTag: 'WECHAT',
      plateCode: 'QundaoNative',
      actionType: 'copy',
      copyValue: 'QundaoNative',
      actionLabel: { 'zh-HK': '複製微信號', 'zh-CN': '复制微信号', en: 'Copy ID' },
    },
    {
      id: 'rednote',
      no: '02',
      title: { 'zh-HK': '小紅書 / RedNote', 'zh-CN': '小红书 / RedNote', en: 'RedNote' },
      caption: { 'zh-HK': '現場圖文與活動回顧', 'zh-CN': '现场图文与活动回顾', en: 'Field Visuals & Recaps' },
      qrType: 'svg',
      qrKey: 'rednote',
      actionType: 'link',
      url: 'https://www.xiaohongshu.com/user/profile/5b40fe744eacab72c9f480ef',
      actionLabel: { 'zh-HK': '打開主頁 ↗', 'zh-CN': '打开主页 ↗', en: 'Open Profile ↗' },
    },
    {
      id: 'douyin',
      no: '03',
      title: { 'zh-HK': '抖音 / Douyin', 'zh-CN': '抖音 / Douyin', en: 'Douyin' },
      caption: { 'zh-HK': '搜索詞：群岛Native', 'zh-CN': '搜索词：群岛Native', en: 'Search: 群岛Native' },
      qrType: 'plate',
      plateTag: 'DOUYIN',
      plateCode: '群岛Native',
      actionType: 'copy-and-link',
      copyValue: '群岛Native',
      url: 'https://www.douyin.com/search/%E7%BE%A4%E5%B2%9BNative',
      actionLabel: { 'zh-HK': '複製搜索詞', 'zh-CN': '复制搜索词', en: 'Copy Handle' },
      linkLabel: '↗',
    },
    {
      id: 'calendar',
      no: '04',
      title: { 'zh-HK': '活動日曆 / Calendar', 'zh-CN': '活动日历 / Calendar', en: 'Event Calendar' },
      caption: { 'zh-HK': '週三晚 · 香港銅鑼灣', 'zh-CN': '周三晚 · 香港铜锣湾', en: 'Wed Nights · Causeway Bay' },
      qrType: 'svg',
      qrKey: 'calendar',
      actionType: 'stage',
      stageTarget: 'field-notes',
      actionLabel: { 'zh-HK': '前往現場檔案 →', 'zh-CN': '前往现场档案 →', en: 'View Gallery →' },
    },
  ],
};
