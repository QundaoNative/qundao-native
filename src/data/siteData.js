export const SITE_META = {
  brand: {
    zh: '群岛 Native',
    en: 'Qundao Native',
  },
  subtitle: {
    zh: '香港青年社群',
    en: 'Hong Kong Youth Community',
  },
  fullTitle: {
    zh: '群岛 Native｜香港青年社群',
    en: 'Qundao Native · Hong Kong Youth Community',
  },
  slogan: 'Independent Minds. Connected Possibilities.',
  baseUrl: 'https://qundao.world',
  location: {
    zh: '香港 · 铜锣湾',
    en: 'Causeway Bay, Hong Kong',
  },
  coordinates: '22.2800°N · 114.1850°E',
  wechatId: 'QundaoNative',
  email: 'hello@qundao.world',
  githubOrgUrl: 'https://github.com/QundaoNative',
};

export const STAGE_ORDER = ['manifesto', 'field-notes', 'programs', 'open-source', 'join'];

export const STAGE_ROUTES = {
  manifesto: '/manifesto',
  'field-notes': '/field-notes',
  programs: '/programs',
  'open-source': '/open-source',
  join: '/join',
};

export const STAGES = {
  manifesto: {
    key: 'manifesto',
    no: '01',
    route: '/manifesto',
    name: { zh: '主岛', en: 'Manifesto' },
    en: 'MANIFESTO',
    subtitle: { zh: '品牌宣言', en: 'Brand Manifesto' },
    railLabel: { zh: '主岛 · 理念', en: 'Manifesto' },
    seo: {
      title: {
        zh: '01 主岛 · 品牌宣言｜群岛 Native｜香港青年社群',
        en: '01 Manifesto · Qundao Native · Hong Kong Youth Community',
      },
      description: {
        zh: '群岛 Native｜香港青年社群。Independent Minds. Connected Possibilities. 100+ 同行者，05 期铜锣湾现场，6/8 脱敏保护，0 现场营销。',
        en: 'Qundao Native · Hong Kong Youth Community. Independent Minds. Connected Possibilities. 100+ peers, 5 Causeway Bay sessions, privacy-first community, zero hard sell.',
      },
      ogImage: 'https://qundao.world/images/event-after-chat.jpg',
    },
  },
  'field-notes': {
    key: 'field-notes',
    no: '02',
    route: '/field-notes',
    name: { zh: '手记岛', en: 'Field Notes' },
    en: 'FIELD NOTES',
    subtitle: { zh: '活动档案', en: 'Event Archive' },
    railLabel: { zh: '手记岛 · 档案', en: 'Field Notes' },
    seo: {
      title: {
        zh: '02 手记岛 · 活动档案｜群岛 Native｜香港青年社群',
        en: '02 Field Notes · Qundao Native · Hong Kong Youth Community',
      },
      description: {
        zh: '群岛 Native Vol.01–Vol.05 香港铜锣湾活动手记：开放麦、实战工作坊、Vol.04 八位香港实战者三级隐私脱敏记录与 Vol.05 圣诞特别场。',
        en: 'Qundao Native Vol.01–Vol.05 Field Notes from Causeway Bay, Hong Kong: open mics, hands-on workshops, Vol.04 privacy-tiered practitioner insights, and Vol.05 holiday special.',
      },
      ogImage: 'https://qundao.world/images/event-open-mic-night.jpg',
    },
  },
  programs: {
    key: 'programs',
    no: '03',
    route: '/programs',
    name: { zh: '工坊岛', en: 'Programs' },
    en: 'PROGRAMS',
    subtitle: { zh: '双轨玩法', en: 'Dual Tracks' },
    railLabel: { zh: '工坊岛 · 双轨', en: 'Programs' },
    seo: {
      title: {
        zh: '03 工坊岛 · 双轨玩法｜群岛 Native｜香港青年社群',
        en: '03 Programs · Qundao Native · Hong Kong Youth Community',
      },
      description: {
        zh: '群岛 Native 双轨现场体系：Track A AI 实战线（10 分钟免 PPT 开放麦、2 小时零基础实战工作坊、项目快闪、World Café 轮桌）与 Track B 留白夜谈筹备线。',
        en: 'Qundao Native dual-track formats: Track A AI Practice (10-min no-deck Open Mic, 2-hour hands-on Workshop, Lightning Demos, World Café) and Track B Unplugged Nights.',
      },
      ogImage: 'https://qundao.world/images/event-workshop-full.jpg',
    },
  },
  'open-source': {
    key: 'open-source',
    no: '04',
    route: '/open-source',
    name: { zh: '开源岛', en: 'Open Source' },
    en: 'OPEN SOURCE',
    subtitle: { zh: '作品矩阵', en: 'Open Matrix' },
    railLabel: { zh: '开源岛 · 矩阵', en: 'Open Source' },
    seo: {
      title: {
        zh: '04 开源岛 · 作品矩阵｜群岛 Native｜香港青年社群',
        en: '04 Open Source · Qundao Native · Hong Kong Youth Community',
      },
      description: {
        zh: 'QundaoNative GitHub 开源作品矩阵：Pinned Top 6 公开仓库，沉淀剪视频 Skill、人生财务投研 Skill、开放麦 Playbook 与活动手记公开数据。',
        en: 'QundaoNative GitHub open-source matrix: Pinned Top 6 repositories archiving video-editing skills, life quant skills, open-mic playbooks, and community field notes.',
      },
      ogImage: 'https://qundao.world/images/event-workshop-full.jpg',
    },
  },
  join: {
    key: 'join',
    no: '05',
    route: '/join',
    name: { zh: '灯塔岛', en: 'Join & Partner' },
    en: 'JOIN & PARTNER',
    subtitle: { zh: '加入与合作', en: 'Connect & Collaborate' },
    railLabel: { zh: '灯塔岛 · 合作', en: 'Join & Partner' },
    seo: {
      title: {
        zh: '05 灯塔岛 · 加入与合作｜群岛 Native｜香港青年社群',
        en: '05 Join & Partner · Qundao Native · Hong Kong Youth Community',
      },
      description: {
        zh: '找到适合你的靠岸方式：来铜锣湾现场玩、带作品上台与提交开源 Skill PR、或发起高校、香港科学园、特色空间与品牌合作。',
        en: 'Three low-pressure ways to connect with Qundao Native in Hong Kong: join a Wednesday night in Causeway Bay, share a demo or open-source Skill, or partner with us.',
      },
      ogImage: 'https://qundao.world/images/event-after-chat.jpg',
    },
  },
};

export const UPCOMING_STAGE_DLC = {
  no: '06',
  label: { zh: '留白岛 · 筹备中', en: 'Unplugged · Soon' },
  tag: { zh: 'DLC 筹备中', en: 'Coming Soon' },
};

export const UI_COPY = {
  zh: {
    backToMap: '返回群岛大地图',
    backOverview: '群岛全景',
    nextIslandPrefix: '下一座岛：',
    railHeading: '群岛工作台 · 05 关卡',
    railHint: '香港 · 铜锣湾 · 周三晚常亮',
    localeLabel: '切换语言',
    lightboxClose: '关闭',
    lightboxPrev: '上一张',
    lightboxNext: '下一张',
    copied: '已复制',
    copyWechat: '一键复制微信 QundaoNative',
    copyRemark: '复制建议备注',
    copyEmail: '复制合作邮箱',
    sendEmail: '写合作邮件 ↗',
    openGithub: '前往 GitHub ↗',
    openProfile: '查看主页 ↗',
    viewFieldNotes: '翻阅往期手记 →',
    goJoinPartner: '前往加入与合作 →',
    refDetected: '已识别来源归因',
    privacyTierHint: '选择上台/回顾隐私级别（自动生成报名备注）：',
    copySpeakerNote: '复制上台意向备注',
    submitSkillPr: '向 community-skills 提 PR ↗',
  },
  en: {
    backToMap: 'Back to Archipelago Map',
    backOverview: 'Archipelago Map',
    nextIslandPrefix: 'Next Island: ',
    railHeading: 'Archipelago Deck · 05 Stages',
    railHint: 'Causeway Bay, HK · Wed Nights',
    localeLabel: 'Switch language',
    lightboxClose: 'Close',
    lightboxPrev: 'Previous',
    lightboxNext: 'Next',
    copied: 'Copied',
    copyWechat: 'Copy WeChat: QundaoNative',
    copyRemark: 'Copy Suggested Note',
    copyEmail: 'Copy Email',
    sendEmail: 'Send Email ↗',
    openGithub: 'Open GitHub ↗',
    openProfile: 'View Profile ↗',
    viewFieldNotes: 'Browse Field Notes →',
    goJoinPartner: 'Join & Partner →',
    refDetected: 'Attribution detected',
    privacyTierHint: 'Select your privacy level (auto-fills your speaker note):',
    copySpeakerNote: 'Copy Speaker Note',
    submitSkillPr: 'Open PR on community-skills ↗',
  },
};

export const MANIFESTO_DATA = {
  eyebrow: { zh: 'STAGE 01 · 品牌宣言', en: 'STAGE 01 · MANIFESTO' },
  title: {
    zh: '各自独立，也在香港连成一片群岛。',
    en: 'Independent Minds. Connected Possibilities.',
  },
  lead: {
    zh: '群岛 Native 是香港的青年社群。不用端着头衔，也不用按流程开会，我们把还在亲手做点什么、对新变化保持好奇的人聚到一起，聊真问题，碰出新的可能。',
    en: 'A Hong Kong youth community for builders and curious minds. Skip the titles and stiff networking—we gather people actually making things to talk honestly and spark what comes next.',
  },
  quote: {
    zh: '每座岛都独立生长，但当海面上的灯火彼此看见，新的可能性就会在之间流动。',
    en: 'Every island grows on its own, yet when lights across the water recognize one another, new possibilities begin to flow between them.',
  },
  quoteSub: {
    zh: '群岛 = 独立个体与群像 · Native = 与这个时代自然共生的行动力',
    en: 'Archipelago = distinct individuals · Native = building naturally with the tools of our era',
  },
  signals: [
    {
      value: '100+',
      label: { zh: '同行者', en: 'Active Peers' },
      note: {
        zh: '来自香港产品、工程、投研、法律、设计与内容创作的行动派',
        en: 'Builders across product, engineering, finance, law, design, and creative media in HK',
      },
    },
    {
      value: '05 期',
      valueEn: '05',
      label: { zh: '铜锣湾现场', en: 'Causeway Bay Editions' },
      note: {
        zh: '自 2026.10 起持续记录的开放麦、实战工作坊与圣诞特别场',
        en: 'Recurring open mics, hands-on workshops, and holiday specials since Oct 2026',
      },
    },
    {
      value: '6/8',
      label: { zh: '脱敏保护', en: 'Privacy Protected' },
      note: {
        zh: '针对金融、律所与机构从业者提供实名 / 花名 / 仅角色三级脱敏展示',
        en: 'Three-tier privacy protection (public / alias / role-only) for regulated-industry speakers',
      },
    },
    {
      value: '0',
      label: { zh: '现场营销', en: 'Hard Sell' },
      note: {
        zh: '拒绝端着的名片局与课程推销，轻资产小额门票维持社区自循环',
        en: 'No stiff networking rituals or pitches; light-asset sustainable community rhythm',
      },
    },
  ],
  pillarsHeading: { zh: '三张核心气质', en: 'Three Core Temperaments' },
  pillars: [
    {
      no: '01 · INDEPENDENT',
      title: { zh: '独立', en: 'Independent' },
      enTag: 'Independent',
      desc: {
        zh: '保留每个人的判断、审美与问题意识。群岛不是盲从的大陆，而是各具棱角、彼此尊重的青年群像。',
        en: 'Keep your own judgment, taste, and questions. An archipelago is not a uniform mainland—it is a constellation of distinct minds.',
      },
    },
    {
      no: '02 · REAL SCENES',
      title: { zh: '真实', en: 'Real Scenes' },
      enTag: 'Real Scenes',
      desc: {
        zh: '只聊真正在跑的工作流、作品与踩过的坑，不讲空泛宏大概念，也绝不做现场硬广和焦虑营销。',
        en: 'Only real running workflows, shipped tools, and honest lessons learned—no hype decks, no stage pitches.',
      },
    },
    {
      no: '03 · CONNECTED',
      title: { zh: '松弛', en: 'Connected' },
      enTag: 'Connected',
      desc: {
        zh: '下班后像老友一样坐下来，开放麦结束后留足 Coffee Chat 与 After Party，让一次偶遇长成长期同行。',
        en: 'Unwind after work like old friends. Every session leaves unhurried space for Coffee Chat and After Party conversations.',
      },
    },
  ],
  creatorsHeading: { zh: '核心发起人与共创节点', en: 'Initiators & Co-Creation Nodes' },
  creatorsLead: {
    zh: '群岛的门店就是人。我们用真实作品与持续组织建立信任，并向更多联合主持、高校社团与本地空间开放共建席位。',
    en: 'Our storefront is our people. Trust comes from recurring nights and open work—with open seats for new hosts, student clubs, and local venues.',
  },
  creators: [
    {
      id: 'jun',
      name: { zh: 'Jun · 诗人程序员', en: 'Jun · Poet Coder' },
      role: { zh: '核心发起人 · AI Builder', en: 'Initiator · AI Builder' },
      badge: { zh: '港中文 · 香港', en: 'CUHK · Hong Kong' },
      avatar: '/images/host-jun.webp',
      cropBeigeEdge: true,
      bio: {
        zh: 'Vibe Working 与开源工具实践者，负责群岛技术架构、开放麦主持与社区开源 Skill 沉淀。',
        en: 'Vibe Working & open-source practitioner leading community architecture, Open Mic hosting, and open-source Skill curation.',
      },
      highlights: [
        { zh: '开源人生财务投研 Skill', en: 'Open-Source Life Quant Skill' },
        { zh: '开放麦主持', en: 'Open Mic Host' },
      ],
      links: [
        {
          label: { zh: '小红书 ↗', en: 'Xiaohongshu ↗' },
          url: 'https://www.xiaohongshu.com/user/profile/5b40fe744eacab72c9f480ef',
        },
        {
          label: { zh: 'GitHub ↗', en: 'GitHub ↗' },
          url: 'https://github.com/QundaoNative',
        },
      ],
    },
    {
      id: 'shu',
      name: { zh: 'Lorraine · 是树小姐', en: 'Lorraine · Shu' },
      role: { zh: '共创主理 · 实战工作坊主讲', en: 'Co-Creator · Workshop Lead' },
      badge: { zh: '港城大 · 香港', en: 'CityU · Hong Kong' },
      avatar: '/images/host-shu.webp',
      cropBeigeEdge: false,
      bio: {
        zh: 'AI Native 思维与零基础实战工作坊主讲，擅长把 Cursor / Agent 工具拆解为人人可上手的日常方案。',
        en: 'Hands-on AI Workshop lead turning Agent workflows like Cursor & Codex into approachable, real-world tools for beginners.',
      },
      highlights: [
        { zh: 'Vol.03 满场工作坊主讲', en: 'Vol.03 Full-House Lead' },
        { zh: '零基础实战共创', en: 'Beginner-Friendly Craft' },
      ],
      links: [
        {
          label: { zh: '小红书 ↗', en: 'Xiaohongshu ↗' },
          url: 'https://www.xiaohongshu.com/user/profile/5aedc03311be1057eee37331',
        },
      ],
    },
    {
      id: 'hk',
      name: { zh: 'HK 活动 · 本地生态节点', en: 'HK Events · Local Node' },
      role: { zh: '本地青年网络 · 场域联动节点', en: 'Local Youth Network · Venue Node' },
      badge: { zh: '香港 · 社区联动', en: 'Hong Kong · Local Hub' },
      avatar: '/images/host-hk.webp',
      cropBeigeEdge: false,
      bio: {
        zh: '长期深耕香港本地青年线下网络与特色空间联动，帮助更多跨背景港漂与本地青年发现同频现场。',
        en: 'Connecting Hong Kong youth networks and independent local spaces so curious minds across industries can meet offline.',
      },
      highlights: [
        { zh: '铜锣湾轻资产合作场域', en: 'Causeway Bay Partner Spaces' },
        { zh: '香港青年社区连接', en: 'HK Youth Network' },
      ],
      links: [
        {
          label: { zh: '小红书 ↗', en: 'Xiaohongshu ↗' },
          url: 'https://www.xiaohongshu.com/user/profile/62581a10000000001000e836',
        },
      ],
    },
  ],
  ecosystemOpenNote: {
    zh: '持续欢迎更多特邀创作者（如 Vol.05 商业影像创作者 @Benny王宇）、香港高校社团、香港科学园与特色空间加入群岛生态节点。',
    en: 'Always welcoming guest creators (such as Vol.05 commercial film creator @BennyWangYu), HK university societies, HKSTP teams, and local spaces.',
  },
};

export const FIELD_NOTES_DATA = {
  eyebrow: { zh: 'STAGE 02 · 活动档案', en: 'STAGE 02 · FIELD NOTES' },
  title: {
    zh: '每一晚的灯火，都值得被认真记下。',
    en: 'Every evening’s signal, archived with care.',
  },
  lead: {
    zh: '这里收着每次见面后留下的真实片段：亲手跑通的实验、没绕开的弯路，还有每个人当下的独立判断。不写事后美化的通稿，只把这群香港年轻实干者的日常与想法原样记下来。',
    en: "Real dispatches from our community—experiments that worked, detours that didn't, and honest takes from the moment. No polished PR recaps, just raw field notes and portraits of young builders in Hong Kong.",
  },
  filters: [
    { id: 'all', label: { zh: '全部', en: 'All' } },
    { id: 'open-mic', label: { zh: '开放麦', en: 'Open Mic' } },
    { id: 'workshop', label: { zh: '实战工作坊', en: 'Workshop' } },
    { id: 'christmas', label: { zh: '圣诞特辑', en: 'Holiday Special' } },
  ],
  photos: [
    {
      id: 'photo-open-mic-night',
      src: '/images/event-open-mic-night.jpg',
      vol: 'VOL.04',
      tag: { zh: '暗场实拍 · 开放麦', en: 'Evening Scene · Open Mic' },
      caption: {
        zh: 'Vol.04 铜锣湾开放麦暗场实拍：投影实战拆解与暖色桌灯微光',
        en: 'Vol.04 Causeway Bay Open Mic: live projection walkthrough under warm table lamps',
      },
    },
    {
      id: 'photo-workshop-full',
      src: '/images/event-workshop-full.jpg',
      vol: 'VOL.03',
      tag: { zh: '满座实战 · 工作坊', en: 'Full House · Workshop' },
      caption: {
        zh: 'Vol.03 实战工作坊现场：23 位同行者带电脑从零配置 Cursor / Codex 跑通案例',
        en: 'Vol.03 Hands-on Workshop: 23 attendees building live Agent workflows on laptops',
      },
    },
    {
      id: 'photo-after-chat',
      src: '/images/event-after-chat.jpg',
      vol: 'VOL.04 / 05',
      tag: { zh: 'After Party · 自由夜聊', en: 'After Party · Coffee Chat' },
      caption: {
        zh: '21:00 后 After Party 与自由交流现场——"Sunday break old routes"',
        en: 'Post-21:00 After Party & unhurried conversations — "Sunday break old routes"',
      },
    },
    {
      id: 'photo-issue-01',
      src: '/images/event-issue-01.jpg',
      vol: 'VOL.01',
      tag: { zh: '创刊首期 · 铜锣湾', en: 'Issue 01 · Causeway Bay' },
      caption: {
        zh: 'Vol.01 AI × 自媒体交流夜：这是第一期，也是一个新社区的开始',
        en: 'Vol.01 AI × Creator Night: the very first night and beginning of Qundao Native',
      },
    },
  ],
  editions: [
    {
      id: 'vol-05',
      vol: 'VOL.05',
      date: '2026.12.25',
      weekday: { zh: '圣诞特别场', en: 'Holiday Special' },
      location: { zh: '香港 · 铜锣湾', en: 'Causeway Bay, HK' },
      category: 'christmas',
      categoryLabel: { zh: '圣诞特辑', en: 'Holiday Special' },
      featured: true,
      tone: 'warm-festive',
      attendance: { zh: '24 人满场', en: '24 Full House' },
      title: {
        zh: '圣诞特别场｜AI 商业短片工作流实战',
        en: 'Holiday Special · AI Commercial Short Film Workflow',
      },
      summary: {
        zh: '特邀项目全网播放互动 5500 万+、入围北影节与可灵商业短片大赛的创作者 @Benny王宇，现场拆解商业级 AI 短片的叙事节奏、分镜控制与工作流闭环。现场备有圣诞热饮，24 位同行者满场共创。',
        en: 'Featuring guest creator @BennyWangYu (55M+ campaign reach, BJIFF & Kling commercial short finalist) breaking down end-to-end AI commercial film storyboarding and production over warm holiday drinks with a full house of 24 peers.',
      },
      tags: [
        { zh: '@Benny王宇', en: '@BennyWangYu' },
        { zh: 'AI 商业短片', en: 'Commercial Film' },
        { zh: '圣诞热饮', en: 'Warm Holiday Drinks' },
      ],
      photoId: 'photo-after-chat',
    },
    {
      id: 'vol-04',
      vol: 'VOL.04',
      date: '2026.12.02',
      weekday: { zh: '周三晚', en: 'Wed Evening' },
      location: { zh: '香港 · 铜锣湾', en: 'Causeway Bay, HK' },
      category: 'open-mic',
      categoryLabel: { zh: '开放麦', en: 'Open Mic' },
      featured: true,
      tone: 'dark-insert',
      attendance: { zh: '8 位实战分享 · 20–30 人', en: '8 Speakers · 20–30 Peers' },
      title: {
        zh: 'AI 自由分享夜｜个人系统与真实业务改造',
        en: 'Open Mic Night · Personal Systems & Real Workflows',
      },
      summary: {
        zh: '19:45–21:00 八位来自法律金融、保险、珠宝实业、算法工程与医药投研的在港实践者轮番上麦，每人 10 分钟拆解真正在跑的 AI 系统；21:00 后自由提问、Coffee Chat 与 After Party。',
        en: 'Eight Hong Kong practitioners across law, finance, insurance, jewelry ops, ML engineering, and healthcare research took 10 minutes each to share real running systems, followed by post-21:00 Coffee Chat & After Party.',
      },
      tags: [
        { zh: '10 分钟免 PPT', en: '10-Min No-Deck' },
        { zh: '三级隐私脱敏', en: '3-Tier Privacy' },
        { zh: '开源财务 Skill', en: 'Open Quant Skill' },
      ],
      photoId: 'photo-open-mic-night',
      artifactLink: {
        label: { zh: '查看开源人生财务投研 Skill ↗', en: 'View Open Life Quant Skill ↗' },
        url: 'https://github.com/QundaoNative/community-skills',
      },
    },
    {
      id: 'vol-03',
      vol: 'VOL.03',
      date: '2026.11.18',
      weekday: { zh: '周三晚', en: 'Wed Evening' },
      location: { zh: '香港 · 铜锣湾', en: 'Causeway Bay, HK' },
      category: 'workshop',
      categoryLabel: { zh: '实战工作坊', en: 'Workshop' },
      featured: false,
      tone: 'paper',
      attendance: { zh: '23 人满场实操', en: '23 Full-House Lab' },
      title: {
        zh: 'AI Agent 帮你干活｜零基础手把手实战工作坊',
        en: 'AI Agents at Work · Zero-Barrier Hands-On Workshop',
      },
      summary: {
        zh: 'Lorraine（@是树小姐）主讲、Jun 主持。23 位参与者自带电脑满座实操，围绕 Cursor 与 Codex 从环境安装一路走到跑通真实日常任务，现场卡壳当场解决。',
        en: 'Led by Lorraine (@Shu) and hosted by Jun. 23 attendees brought laptops and walked step-by-step from Cursor / Codex installation to shipping a real automated workflow on site.',
      },
      tags: [
        { zh: 'Cursor / Codex', en: 'Cursor / Codex' },
        { zh: '零基础带电脑', en: 'Bring Your Laptop' },
        { zh: '现场出成品', en: 'Shipped On-Site' },
      ],
      photoId: 'photo-workshop-full',
    },
    {
      id: 'vol-02',
      vol: 'VOL.02',
      date: '2026.11.11',
      weekday: { zh: '铜锣湾夜场', en: 'Causeway Bay' },
      location: { zh: '香港 · 铜锣湾', en: 'Causeway Bay, HK' },
      category: 'open-mic',
      categoryLabel: { zh: '开放麦', en: 'Open Mic' },
      featured: false,
      tone: 'paper',
      attendance: { zh: '开放麦 + 定制邀请函实验', en: 'Open Mic + Invite Kit' },
      title: {
        zh: 'AI 开放麦交流夜｜动态邀请函共创实验',
        en: 'AI Open Mic Night · Interactive Invite Experiment',
      },
      summary: {
        zh: '第二期开放麦交流夜延续轻松高密度的真实分享，并同步实验了社区自研的 6 秒个性化动态邀请函生成工具，后来进一步沉淀为开源 event-invite-kit。',
        en: 'Our second Open Mic continued candid builder demos and debuted our custom 6-second personalized invite generator—now evolving into the open-source event-invite-kit.',
      },
      tags: [
        { zh: '开放麦', en: 'Open Mic' },
        { zh: '6 秒动态邀请函', en: '6s Dynamic Invite' },
      ],
      link: {
        label: { zh: '体验 11.11 初版动态邀请函 ↗', en: 'Try 11.11 Invite Prototype ↗' },
        url: 'https://github.com/QundaoNative/event-invite-kit',
      },
    },
    {
      id: 'vol-01',
      vol: 'VOL.01',
      date: '2026.10.21',
      weekday: { zh: '周三晚 · 创刊首期', en: 'Wed · Issue 01' },
      location: { zh: '香港 · 铜锣湾', en: 'Causeway Bay, HK' },
      category: 'open-mic',
      categoryLabel: { zh: '开放麦', en: 'Open Mic' },
      featured: false,
      tone: 'paper',
      attendance: { zh: '创刊首期', en: 'Inaugural Night' },
      title: {
        zh: 'AI × 自媒体交流夜｜创刊首期',
        en: 'AI × Creator Night · Inaugural Edition',
      },
      summary: {
        zh: '「这是第一期，也是一个新社区的开始。」围绕 AI × 自媒体内容工作流与自研剪视频 Skill 展开现场拆解与自由交流，开启了群岛在铜锣湾的周三晚灯火。',
        en: '"This is Issue 01, and the start of a new community." Focused on AI creator workflows and our video-editing Skill, sparking Qundao Native’s recurring Wednesday lights in Causeway Bay.',
      },
      tags: [
        { zh: '创刊首期', en: 'Issue 01' },
        { zh: '剪视频 Skill', en: 'Video-Editing Skill' },
      ],
      photoId: 'photo-issue-01',
      link: {
        label: { zh: '查看首期现场记录 ↗', en: 'Read Issue 01 Dispatch ↗' },
        url: 'https://x.com/poet_coder/status/2111801815469899934',
      },
    },
  ],
  vol04Spread: {
    eyebrow: { zh: 'VOL.04 SPECIAL INSERT · 暗场特辑与三级隐私模型', en: 'VOL.04 SPECIAL INSERT · PRIVACY-TIERED ARCHIVE' },
    title: {
      zh: '八位香港实战者：从无代码实体桌游到停用旧 ERP',
      en: 'Eight Hong Kong Practitioners: From Zero-Code Board Games to Replacing Legacy ERP',
    },
    desc: {
      zh: '群岛有大量来自金融、律所与大型机构的在港职场人。我们建立 public / alias / role-only 三级隐私脱敏机制：不露出公司名、真实姓名与敏感桌面界面，只沉淀真正有价值的实战方法论。',
      en: 'Many Qundao members work in regulated finance, law, or enterprise environments. Our public / alias / role-only model hides employers and sensitive screens while preserving real engineering and business insights.',
    },
    privacyLegend: [
      {
        tier: 'public',
        label: { zh: 'public · 公开身份', en: 'public · Open Identity' },
        desc: { zh: '开源作者与公开创作者', en: 'Open-source authors & public creators' },
      },
      {
        tier: 'alias',
        label: { zh: 'alias · 花名 + 行业', en: 'alias · Handle + Domain' },
        desc: { zh: '保留社区昵称，隐藏本职机构', en: 'Community alias without employer details' },
      },
      {
        tier: 'role-only',
        label: { zh: 'role-only · 仅行业角色', en: 'role-only · Role Only' },
        desc: { zh: '最高保护：仅保留角色与方法论', en: 'Strictest tier: role and takeaways only' },
      },
    ],
    speakers: [
      {
        no: '01',
        privacyLevel: 'role-only',
        displayName: { zh: '卖方医药投研从业者', en: 'Healthcare Equity Researcher' },
        industry: 'Finance / Healthcare',
        topic: {
          zh: '本地 Mac mini 医药资讯终端与事件驱动监控',
          en: 'Local Mac mini Biotech Intelligence Terminal & Event Alerts',
        },
        takeaway: {
          zh: '先让 AI 讲清方案再写代码，避免过度防御校验拖慢节奏。',
          en: 'Align on architecture before letting coding agents stack defensive boilerplate.',
        },
      },
      {
        no: '02',
        privacyLevel: 'role-only',
        displayName: { zh: '香港法律与金融从业者', en: 'HK Legal & Finance Practitioner' },
        industry: 'Law / Finance',
        topic: {
          zh: '高密度文档个人系统与工作流提效',
          en: 'Personal Knowledge System for Dense Legal & Financial Docs',
        },
        takeaway: {
          zh: '把高频判断规则沉淀为结构化上下文，比追逐新工具更可靠。',
          en: 'Structured domain context beats chasing every newly launched tool.',
        },
      },
      {
        no: '03',
        privacyLevel: 'alias',
        displayName: { zh: '黑豆 · 香港保险', en: 'Heidou · HK Insurance' },
        industry: 'Insurance / Indie Creator',
        topic: {
          zh: '零代码聊天做出实体景德镇文化桌游并入孵',
          en: 'Zero-Code AI Workflow Shipping a Physical Jingdezhen Board Game',
        },
        takeaway: {
          zh: '克制工具焦虑，收敛到分析 + 执行 + 美术三件套即可出实体成品。',
          en: 'Three focused tools—analysis, execution, and art—shipped a physical product.',
        },
      },
      {
        no: '04',
        privacyLevel: 'role-only',
        displayName: { zh: '水贝珠宝实业实践者', en: 'Shuibei Jewelry Ops Practitioner' },
        industry: 'Supply Chain / Retail',
        topic: {
          zh: '自建轻量 AI 业务系统，停用 5 万/年旧 ERP',
          en: 'Replacing a Legacy RMB 50k/yr ERP with Lightweight AI Tools',
        },
        takeaway: {
          zh: '围绕真实一线痛点拼出小工具，比强推庞大传统软件更有效。',
          en: 'Small tools tailored to real shop-floor bottlenecks outperform bloated legacy ERP.',
        },
      },
      {
        no: '05',
        privacyLevel: 'role-only',
        displayName: { zh: '商业影像分镜创作者', en: 'Commercial Video Creator' },
        industry: 'Visual / Video AI',
        topic: {
          zh: '15 秒 AI 商业短片分镜工作流拆解',
          en: '15-Second AI Commercial Storyboard & Shot Consistency Flow',
        },
        takeaway: {
          zh: '先把镜头语言和节拍写实，再让生成模型服务于画面。',
          en: 'Lock pacing and shot grammar first, then direct generation models around it.',
        },
      },
      {
        no: '06',
        privacyLevel: 'role-only',
        displayName: { zh: '算法工程师', en: 'ML / Algorithm Engineer' },
        industry: 'AI Engineering',
        topic: {
          zh: '多 Agent「组长制」分工与并行协作实践',
          en: 'Multi-Agent Lead-Worker Delegation & Parallel Execution',
        },
        takeaway: {
          zh: '给每个 Agent 清晰边界与验收标准，并行才不会失控。',
          en: 'Clear interface boundaries and verification gates make multi-agent parallelism pay off.',
        },
      },
      {
        no: '07',
        privacyLevel: 'role-only',
        displayName: { zh: '15 年全栈程序员', en: '15-Year Full-Stack Engineer' },
        industry: 'Software Architecture',
        topic: {
          zh: '个人三层 AI 开发技术栈与工程质量护栏',
          en: 'Three-Layer Personal AI Engineering Stack & Guardrails',
        },
        takeaway: {
          zh: '把类型与测试护栏搭牢，就能放心把重复编码交给 AI 加速。',
          en: 'Strong tests and contracts free coding agents to accelerate without regressions.',
        },
      },
      {
        no: '08',
        privacyLevel: 'public',
        displayName: { zh: 'Jun · 群岛发起人', en: 'Jun · Qundao Initiator' },
        industry: 'Open Source / Quant',
        topic: {
          zh: '开源「人生财务投研 Skill」与 14 页 FIRE 研报框架',
          en: 'Open-Source Life Quant Skill & 14-Page FIRE Analysis Framework',
        },
        takeaway: {
          zh: '把可复用的分析框架打包成开源 Skill，让一场分享变成社区公共资产。',
          en: 'Package personal frameworks as open-source Skills so every talk compounds for everyone.',
        },
      },
    ],
  },
};

export const PROGRAMS_DATA = {
  eyebrow: { zh: 'STAGE 03 · 双轨玩法', en: 'STAGE 03 · DUAL-TRACK PROGRAMS' },
  title: {
    zh: '从 AI 实战出发，但不止于 AI。',
    en: 'Rooted in hands-on AI builds—with space beyond screens.',
  },
  lead: {
    zh: '一边把 AI 工具落进真实工作流，一边把下班后的夜晚留给不设限的开放麦、Coffee Chat、小饭局与 After Party。',
    en: 'Hands-on AI workflows on one track, unscripted after-hours conversations on the other—from Open Mics and Coffee Chats to casual dinners and After Parties.',
  },
  trackA: {
    badge: { zh: 'TRACK A · 现行主线', en: 'TRACK A · ACTIVE TRACK' },
    title: { zh: 'AI 实战线', en: 'AI Practice Track' },
    subtitle: {
      zh: '拆开真实案例现场上手，在实战工作坊里直接把想法跑成能用的东西。',
      en: 'Skip the theory—open your laptop in our hands-on workshops and ship something real together.',
    },
    items: [
      {
        no: 'A1 · OPEN MIC',
        name: { zh: '10 分钟免 PPT 开放麦', en: '10-Min No-Deck Open Mic' },
        tag: { zh: '周三晚 · 铜锣湾', en: 'Wed Nights · CWB' },
        desc: {
          zh: '每人 10 分钟自由分享正在跑的 AI 工作流、Skill、小应用或踩坑复盘。不强制做 PPT，纯来听、现场提问也非常欢迎。',
          en: 'Ten candid minutes to share a live AI workflow, Skill, side app, or honest post-mortem. No slide deck required—listeners always welcome.',
        },
        chips: [
          { zh: '开放麦 Open Mic', en: 'Open Mic' },
          { zh: '免 PPT', en: 'No Slides Needed' },
          { zh: '三级脱敏', en: 'Privacy-Safe' },
        ],
      },
      {
        no: 'A2 · WORKSHOP',
        name: { zh: '2 小时零基础实战工作坊', en: '2-Hour Beginner Hands-On Workshop' },
        tag: { zh: '带电脑出成品', en: 'Ship In 2 Hours' },
        desc: {
          zh: '面向零代码或跨行业新手，从 Cursor / Codex 安装配置一路手把手跑通至少一个真实日常案例，卡壳现场直接解坑。',
          en: 'Built for non-coders and curious newcomers: bring a laptop, configure Cursor or Codex together, and leave with a working automation.',
        },
        chips: [
          { zh: '实战工作坊 Workshop', en: 'Workshop' },
          { zh: '零基础友好', en: 'Zero-Code Friendly' },
          { zh: '边敲边解坑', en: 'Live Debugging' },
        ],
      },
      {
        no: 'A3 · LIGHTNING DEMO',
        name: { zh: '5 分钟项目快闪', en: '5-Minute Lightning Demo' },
        tag: { zh: '共创局', en: 'Co-Build Night' },
        desc: {
          zh: '半成品、刚写好的脚本或正在试水的副业工具，5 分钟直接上手演示，第一时间收获来自工程师、产品与实业者的真实反馈。',
          en: 'Show a work-in-progress tool, script, or indie prototype in 5 crisp minutes and get immediate feedback from cross-industry peers.',
        },
        chips: [
          { zh: '共创局', en: 'Co-Create' },
          { zh: '真东西演示', en: 'Live Demo' },
          { zh: 'Build in Public', en: 'Build in Public' },
        ],
      },
      {
        no: 'A4 · WORLD CAFÉ',
        name: { zh: 'World Café 轮桌', en: 'World Café Roundtables' },
        tag: { zh: '跨界碰撞', en: 'Cross-Pollination' },
        desc: {
          zh: '围绕 3–4 个真实议题分组深聊并定时轮换桌位，把不同背景的金融、法律、设计、开发与创作者自然串起来。',
          en: 'Rotating small-group tables around concrete topics so engineers, financiers, lawyers, designers, and creators cross-pollinate naturally.',
        },
        chips: [
          { zh: 'World Café 轮桌', en: 'World Café' },
          { zh: '无冷场破冰', en: 'Natural Icebreaker' },
          { zh: '跨界交流', en: 'Cross-Industry' },
        ],
      },
    ],
  },
  trackB: {
    badge: { zh: 'TRACK B · 筹备线 · COMING SOON', en: 'TRACK B · IN PREPARATION' },
    title: { zh: '留白 / 反 AI 夜谈', en: 'Unplugged / Beyond-AI Nights' },
    subtitle: {
      zh: '不按大纲推进，也不背标准答案，在开放麦、Coffee Chat、小饭局和 After Party 里，把没想透的问题摊开慢聊。',
      en: 'No agenda, no canned answers—just space at our Open Mics, Coffee Chats, small dinners, and After Parties to think out loud.',
    },
    items: [
      {
        no: 'B1 · COFFEE CHAT',
        name: { zh: 'Coffee Chat 轻对话', en: 'Unhurried Coffee Chat' },
        desc: {
          zh: '不聊热点焦虑，三五个人坐下来聊聊职业转折、独立创作与在香港生活的真实感受。',
          en: 'Step away from news cycles to talk honestly about career pivots, indie paths, and everyday life in Hong Kong.',
        },
      },
      {
        no: 'B2 · SMALL DINNER',
        name: { zh: '8–12 人垂类小饭局', en: '8–12 Seat Topic Dinners' },
        desc: {
          zh: '控制人数的小规模围桌小饭局，按兴趣或阶段自然成局，让深度对话真正发生。',
          en: 'Intimate 8–12 seat dinners grouped by shared curiosity so real friendships can form around the table.',
        },
      },
      {
        no: 'B3 · AFTER PARTY',
        name: { zh: '21:00 后 After Party', en: 'Post-21:00 After Party' },
        desc: {
          zh: '每期开放麦与工作坊结束后的自由夜聊延展，没聊完的话题和合作想法都在这里自然继续。',
          en: 'The relaxed post-session hangout after every Open Mic and Workshop where sparked ideas turn into real collaborations.',
        },
      },
    ],
  },
  faqHeading: { zh: '零基础常见问答 FAQ', en: 'Frequently Asked Questions' },
  faqs: [
    {
      q: { zh: '不会写代码，也能参加实战工作坊或开放麦吗？', en: 'Can I join if I do not know how to code?' },
      a: {
        zh: '完全可以。实战工作坊专为零基础和跨行业朋友设计，只要带上能上网的电脑，现场从安装配置一步步带你跑通真实案例；开放麦也随时欢迎纯来听、不强制发言。',
        en: 'Absolutely. Our Workshops are designed from scratch for non-coders—just bring a laptop with internet access. For Open Mics, listening and asking questions is always welcome.',
      },
    },
    {
      q: { zh: '活动通常在哪里举办？为什么海报与卡片不标价？', en: 'Where do you meet, and how are sessions sustained?' },
      a: {
        zh: '我们常在周三晚的「香港 · 铜锣湾」轻资产合作空间见面。为保持社群海报简洁且避免误导，卡片不标具体价目；群岛坚持无现场营销，通过合理小额门票维持场地与组织自循环，报名详情页会清晰透明说明。',
        en: 'We usually gather on Wednesday evenings in Causeway Bay, Hong Kong. Cards stay clean without price tags; sessions are self-sustained via modest tickets with zero hard-selling, transparently detailed on each registration page.',
      },
    },
    {
      q: { zh: '我在金融、律所或大型机构工作，上台分享如何保护隐私？', en: 'I work in finance or law—how is speaker privacy protected?' },
      a: {
        zh: '支持三级隐私授权（public / alias / role-only）：你可以选择仅以行业角色（如「卖方医药投研从业者」）入档，现场记录与回顾严格隐去姓名、公司名与敏感桌面界面。',
        en: 'We offer three explicit consent tiers (public / alias / role-only). You can appear strictly by role without naming your employer, and field photos are screened to exclude sensitive screens.',
      },
    },
    {
      q: { zh: '想提早知道下一期排期或留白夜谈首期，怎么加入？', en: 'How do I hear about the next session or Unplugged Night?' },
      a: {
        zh: '前往 05 灯塔岛（/join）一键复制社群小助手微信 QundaoNative，备注「开放麦」「实战工作坊」或「留白夜谈」，即可进群获取排期。',
        en: 'Head to Stage 05 (/join) to copy WeChat ID QundaoNative with a quick note like "Open Mic", "Workshop", or "Unplugged" to receive upcoming schedules.',
      },
    },
  ],
};

export const OPEN_SOURCE_DATA = {
  eyebrow: { zh: 'STAGE 04 · 开源矩阵', en: 'STAGE 04 · OPEN SOURCE MATRIX' },
  title: {
    zh: '不只留下合影，也留下能带走的开源资产。',
    en: 'More than photos—reusable open-source artifacts.',
  },
  lead: {
    zh: '把每次折腾出来的顺手工具、工作流和现成模板直接摊在桌面上。好用就拿去改，改完也欢迎把你的版本留给下一个同路人。',
    en: "Every workflow, template, and rough prototype we've built lives here in the open. Fork what helps you today, and leave your own spin for the next builder.",
  },
  orgStats: [
    { label: { zh: 'GitHub 组织', en: 'GitHub Org' }, value: 'QundaoNative' },
    { label: { zh: 'Pinned 公开仓', en: 'Pinned Public Repos' }, value: '06' },
    { label: { zh: '开源协议', en: 'License' }, value: 'MIT' },
  ],
  repos: [
    {
      pin: 'PIN #01',
      name: 'qundao-native',
      category: { zh: '官网本体 · 3D + MPA', en: 'Flagship Site · 3D + MPA' },
      url: 'https://github.com/QundaoNative/qundao-native',
      desc: {
        zh: '群岛 Native 官网主仓：温暖 3D 微缩群岛大地图、5 座独立静态预渲染子页、中英双语数据底座与 ?ref= 渠道归因透传。',
        en: 'Official Qundao Native website: warm 3D archipelago overworld, 5 statically pre-rendered subpages, bilingual data core, and ?ref= attribution.',
      },
      outputs: [
        { zh: '3D 微缩群岛', en: '3D Overworld' },
        { zh: '5 座独立静态子页', en: '5 Static Subpages' },
        { zh: '双语数据架构', en: 'Bilingual Core' },
      ],
    },
    {
      pin: 'PIN #02',
      name: 'community-skills',
      category: { zh: '核心产出 · Agent Skills', en: 'Core Output · Agent Skills' },
      url: 'https://github.com/QundaoNative/community-skills',
      desc: {
        zh: '群岛开源 Agent Skills 与工作流合集。持续收录社区成员在开放麦与工作坊中真实跑通并愿意开源的实用 Skill，欢迎 PR 共创。',
        en: 'Curated Agent Skills and real-world workflows shared at Qundao Native Open Mics and Workshops. Open for community pull requests.',
      },
      outputs: [
        { zh: 'Vol.01 剪视频 Skill', en: 'Vol.01 Video-Edit Skill' },
        { zh: 'Vol.04 人生财务投研 Skill', en: 'Vol.04 Life Quant Skill' },
        { zh: '14 页 FIRE 研报框架', en: '14-Page FIRE Framework' },
      ],
    },
    {
      pin: 'PIN #03',
      name: 'field-notes',
      category: { zh: '公开档案 · Markdown + JSON', en: 'Open Archive · MD + JSON' },
      url: 'https://github.com/QundaoNative/field-notes',
      desc: {
        zh: 'Vol.01–Vol.05+ 铜锣湾活动手记与三级脱敏嘉宾洞察的单一数据源仓库，支持分享者提交 PR 补充个人作品与项目链接。',
        en: 'Single source of truth for Vol.01–Vol.05+ Field Notes and privacy-tiered speaker insights. Speakers can submit PRs to attach project links.',
      },
      outputs: [
        { zh: 'Vol.01–05 结构化档案', en: 'Vol.01–05 JSON Schema' },
        { zh: '三级隐私脱敏模型', en: '3-Tier Privacy Model' },
      ],
    },
    {
      pin: 'PIN #04',
      name: 'event-invite-kit',
      category: { zh: '互动工具 · 邀请函生成', en: 'Tooling · Invite Generator' },
      url: 'https://github.com/QundaoNative/event-invite-kit',
      desc: {
        zh: '开源个性化活动动态邀请函生成器，演化自 Vol.02 的 6 秒动态邀请函实验，支持多场次暖色主题与 ?ref= 来源归因追踪。',
        en: 'Open-source personalized dynamic invite generator evolved from our Vol.02 6-second invite prototype, with warm themes and ?ref= tracking.',
      },
      outputs: [
        { zh: '6 秒个性化动态卡', en: '6s Dynamic Card' },
        { zh: '?ref= 归因参数', en: '?ref= Attribution' },
      ],
    },
    {
      pin: 'PIN #05',
      name: 'open-mic-playbook',
      category: { zh: '社区 SOP · 可复制模板', en: 'Community SOP · Templates' },
      url: 'https://github.com/QundaoNative/open-mic-playbook',
      desc: {
        zh: '轻资产线下活动与开放麦开源 SOP 模板：含 10 分钟麦序计时表、World Café 轮桌破冰卡、无现场营销公约与隐私脱敏指南。',
        en: 'Light-asset offline playbook: 10-minute open-mic timing sheets, World Café prompts, zero-pitch guidelines, and speaker privacy templates.',
      },
      outputs: [
        { zh: '10 分钟麦序 SOP', en: '10-Min Timing Sheet' },
        { zh: 'World Café 问题卡', en: 'World Café Deck' },
        { zh: '无现场营销公约', en: 'Zero-Pitch Charter' },
      ],
    },
    {
      pin: 'PIN #06',
      name: 'awesome-hk-builders',
      category: { zh: '共创名录 · 香港 Builder', en: 'Directory · HK Builders' },
      url: 'https://github.com/QundaoNative/awesome-hk-builders',
      desc: {
        zh: '香港青年 Builder 开源作品、独立应用与共创者名录，支持 public / alias 自由署名，让认真做东西的人彼此看见。',
        en: 'Curated directory of Hong Kong youth builders, indie apps, and open projects—supporting both public and alias credit via PR.',
      },
      outputs: [
        { zh: '独立应用名录', en: 'Indie App Index' },
        { zh: 'PR 自荐共建', en: 'Community PR Directory' },
      ],
    },
  ],
  boundaryNote: {
    title: { zh: '公私边界声明', en: 'Public / Private Boundary' },
    desc: {
      zh: 'QundaoNative 公开仓库仅收录开源代码、可复用工作流、活动 SOP 与经授权脱敏的手记内容；成员名册、未脱敏原始录音及内部运营资料严格隔离，绝不进入公开仓库。',
      en: 'Public repositories hold only open code, reusable workflows, playbooks, and consented privacy-tiered notes. Member rosters, raw recordings, and internal ops stay strictly private.',
    },
  },
};

export const JOIN_DATA = {
  eyebrow: { zh: 'STAGE 05 · 加入与合作', en: 'STAGE 05 · JOIN & PARTNER' },
  title: {
    zh: '找到适合你的靠岸方式。',
    en: 'Choose the harbor that fits you best.',
  },
  lead: {
    zh: '不把每个人塞进同一个漏斗。无论你想来周三晚的铜锣湾轻松听一场、带着作品上台共创，还是探讨高校与空间联动，这里都有克制、直接的入口。',
    en: 'No one-size-fits-all funnel. Whether you want to drop by a Wednesday night in Causeway Bay, take the mic or open a PR, or co-host with your campus or venue—start cleanly here.',
  },
  layers: {
    attend: {
      no: 'LAYER 01 · JOIN A NIGHT',
      title: { zh: '来现场玩', en: 'Join a Night' },
      audience: { zh: '香港青年 · 港漂 · 好奇行动派', en: 'HK Youth · Curious Builders · New Friends' },
      desc: {
        zh: '不用准备名片，也不用先想好聊什么，挑一场顺眼的开放麦、Coffee Chat 或小饭局，带着好奇心推门进来就好。',
        en: 'No business cards or elevator pitch required—pick an Open Mic, Coffee Chat, or small dinner that catches your eye and drop in as you are.',
      },
      meta: [
        { zh: '📍 香港 · 铜锣湾', en: '📍 Causeway Bay, Hong Kong' },
        { zh: '🕖 周三晚 19:45–22:00', en: '🕖 Wed 19:45–22:00' },
        { zh: '🌿 无现场营销', en: '🌿 Zero Hard Sell' },
      ],
      defaultRemark: { zh: '官网-开放麦', en: 'web-open-mic' },
    },
    cocreate: {
      no: 'LAYER 02 · SHARE & CO-CREATE',
      title: { zh: '带作品上台 / 开源共创', en: 'Share a Demo / Co-Create' },
      audience: { zh: 'Builder · 行业实践者 · 联合主持', en: 'Builders · Practitioners · Co-Hosts' },
      desc: {
        zh: '哪怕只是一个刚跑通的小实验，也欢迎站上开放麦或实战工作坊聊聊过程，或者把作品放进开源清单，让同路人顺着你的思路接着做。',
        en: 'Even a scrappy prototype has something to teach—take the mic at an Open Mic or workshop, or share your build in our open-source list for others to remix.',
      },
      privacyOptions: [
        {
          id: 'role-only',
          label: { zh: 'role-only · 仅行业角色', en: 'role-only · Role Only' },
          remark: { zh: '上台申请-仅行业角色脱敏', en: 'speaker-role-only' },
        },
        {
          id: 'alias',
          label: { zh: 'alias · 花名 + 行业', en: 'alias · Alias + Domain' },
          remark: { zh: '上台申请-花名展示', en: 'speaker-alias' },
        },
        {
          id: 'public',
          label: { zh: 'public · 公开昵称/主页', en: 'public · Open Profile' },
          remark: { zh: '上台申请-公开身份', en: 'speaker-public' },
        },
      ],
      prUrl: 'https://github.com/QundaoNative/community-skills',
    },
    partner: {
      no: 'LAYER 03 · PARTNER WITH US',
      title: { zh: '高校、科学园、空间与品牌合作', en: 'Campus, HKSTP, Venue & Brand Partnerships' },
      audience: { zh: '高校社团 · 香港科学园 · 特色空间 · 科技团队', en: 'Universities · HKSTP · Spaces · Tech Teams' },
      desc: {
        zh: '如果你来自香港高校、科学园或同样看重年轻创造力的团队，欢迎和我们共创实战工作坊与开放麦，把真实的前沿体感带进校园和园区。',
        en: "From Hong Kong campuses and Science Park teams to partners who back young builders, we'd love to co-create hands-on workshops and Open Mics that bring real-world momentum to your community.",
      },
      bullets: [
        { zh: '高校社团 & 青年 Builder 联合开放麦 / 实战工作坊', en: 'University society & youth builder co-hosted labs' },
        { zh: '香港科学园 / 特色空间轻资产场域共建', en: 'HKSTP & independent space collaborations' },
        { zh: '真实议题共创（拒绝硬广插播）', en: 'Authentic theme co-creation (zero hard ads)' },
      ],
      email: 'hello@qundao.world',
      mailtoSubject: {
        zh: '[群岛 Native 合作咨询]',
        en: '[Qundao Native Partnership Inquiry]',
      },
    },
  },
};
