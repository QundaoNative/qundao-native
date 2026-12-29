export const ISLAND_ORDER = ['hub', 'why', 'programs', 'events', 'join'];

export const ISLAND_CONTENT = {
  hub: {
    id: 'hub',
    badge: '01 · 主岛｜总览 · 数据',
    emoji: '🏝️',
    title: '群岛 Native',
    subtitle: 'Independent Minds. Connected Possibilities.',
    lead: '香港 · 大湾区 AI Native 线下社群。常在周三晚的铜锣湾，用一杯酒和一台电脑，认识一群真正用 AI 折腾工作流、作品与生活的朋友。',
    metrics: [
      { value: '100+', label: '社群成员', note: '来自香港与大湾区的产品、开发、设计、内容创作与 AI 实践者。' },
      { value: 'AI Native', label: '核心议题', note: '聚焦真实工作流、Skill、App 与个人助手，不只聊新闻。' },
      { value: '1', label: '城市联动', note: '从香港铜锣湾出发，持续连接同频的年轻人。' },
      { value: '4', label: '场线下活动', note: '涵盖开放麦交流夜、零基础实战 Workshop 与 AI Bar 小酌。' },
    ],
    pillars: [
      {
        no: '01 · Independent',
        name: '独立个体',
        text: '每个人都有自己的专业、好奇心与动手路径，不需要迎合统一模板。',
      },
      {
        no: '02 · Real Scenes',
        name: '真实发生',
        text: '不搞端着的名片局，也没有现场营销。聊真正在跑的方案，分享踩过的坑。',
      },
      {
        no: '03 · Connected',
        name: '持续连接',
        text: '开放麦结束后留足小酌和自由聊天时间，让一场偶遇延续成长期同行。',
      },
    ],
  },

  why: {
    id: 'why',
    badge: '02 · 灯塔岛',
    emoji: '🗼',
    title: '为什么是「群岛 Native」',
    subtitle: 'Why Archipelago Native',
    lead: '很多人说香港缺少日常的 AI 交流氛围。我们想证明：这座城市里藏着很多正在认真用 AI 创造东西的年轻人，只是缺一个下班后能轻松坐下来的地方。',
    manifesto: '每座岛都独立生长，但当海面上的灯火彼此看见，新的可能性就会在之间流动。',
    values: [
      {
        en: 'Independent',
        zh: '独立思考',
        desc: '保留每个人的判断、审美与问题意识。群岛不是盲从的大陆，而是各具棱角的群像。',
      },
      {
        en: 'AI Native',
        zh: '原生实践',
        desc: '不只停留在刷资讯和背工具清单，更在意 AI 怎么实实在在帮我们干活、写应用、做内容。',
      },
      {
        en: 'Pure',
        zh: '纯粹氛围',
        desc: '没有硬广和现场营销，没有老派端着的开会感。像朋友聚在酒馆里那样，一边学一边 have fun。',
      },
      {
        en: 'Possibilities',
        zh: '自然生长',
        desc: '当愿意提问、分享、动手的人聚到同一张桌子上，灵感、伙伴与合作机会会自然长出来。',
      },
    ],
  },

  programs: {
    id: 'programs',
    badge: '03 · 工坊风车岛｜实战 Workshop',
    emoji: '🎡',
    title: '零基础实战 Workshop，一晚带走作品',
    subtitle: 'Hands-on AI Workshop · Build Something Real',
    lead: '不讲空泛概念、不搞照本宣科。带上能上网的电脑，跟着主理人与同行者从安装配置一路跑到亲手做出至少一个真实案例，把 AI 真正装进日常工作流。',
    items: [
      {
        no: '01 / AGENT 实战',
        name: 'AI Agent 帮你干活',
        status: '核心实战',
        desc: '围绕 Cursor、Codex 等 AI Agent 工具，从安装配置一路走到跑通完整任务，让 AI 真正接手日常办公、分析与开发重活。',
        tags: ['Cursor / Codex', '手把手配置', '真实干活'],
      },
      {
        no: '02 / SKILL & WORKFLOW',
        name: 'Skill 与个人工作流搭建',
        status: '高频主题',
        desc: '把高频重复的工作拆成可复用的 Skill——涵盖 AI × 自媒体剪辑、资料整理与个人助手搭建，做完就能在日常反复使用。',
        tags: ['自媒体 Skill', '工作流自动化', '直接复用'],
      },
      {
        no: '03 / VIBE CODING',
        name: '一晚做出你的第一个小应用',
        status: '零代码友好',
        desc: '不需要科班编程背景，从自然语言理清需求到现场跑出小工具、互动网页或个人 App，亲手体验用 AI 创造产品的乐趣。',
        tags: ['零基础友好', '现场出成品', 'Build in Public'],
      },
      {
        no: '04 / PURE LEARNING',
        name: '小班实操，边敲边解坑',
        status: '无现场营销',
        desc: '拒绝听完就忘的纯讲座与现场硬广。现场卡壳当场解决，结束后不仅带走运行好的案例，也带走整套方法与思路。',
        tags: ['现场答疑', '拒绝硬广', '带走案例'],
      },
    ],
    tips: [
      {
        no: 'Q1',
        q: '不会写代码能参加实战 Workshop 吗？',
        a: '完全可以！实战场次面向零基础设计，只要带上能上网的电脑和好奇心，现场从安装配置一步步带你做出成品。',
      },
      {
        no: 'Q2',
        q: '怎么看下一期 Workshop 主题与报名？',
        a: '实战主题场不定期在铜锣湾开场，添加客服微信（QundaoNative，备注「群岛 Native」）即可进群获取排期与占座。',
      },
    ],
  },

  events: {
    id: 'events',
    badge: '04 · AI Bar 岛｜开放麦 & 现场实拍',
    emoji: '🍺',
    title: 'AI Bar 开放麦 · 小酌社交与往期实拍',
    subtitle: 'Open Mic × AI Bar · Real Scenes in Hong Kong',
    lead: '周三晚 19:45–22:00 相聚香港铜锣湾：前半场每人 10 分钟自由开放麦，21:00 后留足小酌、热聊与 Coffee Chat 延展。已在铜锣湾连办 4 场，点击实拍图可放大查看氛围。',
    highlights: [
      '🎙️ 10 分钟开放麦 · 不要求 PPT · 纯听也欢迎',
      '🍸 21:00 后 AI Bar 自由小酌 · Coffee Chat',
      '📍 周三晚 · 香港铜锣湾 · 预留麦序加 QundaoNative',
    ],
    photos: [
      {
        src: './images/event-bar-night.jpg',
        caption: '暗场 AI Bar · 投影分享与桌上微光',
        tag: 'AI Bar 氛围',
      },
      {
        src: './images/event-workshop-full.jpg',
        caption: 'Vol.03 AI Agent Workshop · 带电脑满座实战',
        tag: 'Workshop 现场',
      },
      {
        src: './images/event-after-chat.jpg',
        caption: '21:00 后自由交流与小酌热聊',
        tag: 'After Chat',
      },
      {
        src: './images/event-speaker-drink.jpg',
        caption: 'Vol.01 AI×自媒体交流夜 · 现场分享',
        tag: 'Vol.01 回顾',
      },
    ],
    timeline: [
      {
        vol: 'Vol.04',
        date: '2026.12.02 · 周三晚',
        location: '香港 · 铜锣湾',
        name: 'AI 自由分享夜（Open Mic × AI Bar）',
        desc: '19:45–21:00 开放麦自由分享（工作 / Skill / 作品 / App / 个人助手），21:00–22:00 自由交流、提问与 AI Bar 小酌。',
        status: '最新一期',
      },
      {
        vol: 'Vol.03',
        date: '2026.11.18 · 周三晚',
        location: '香港 · 铜锣湾',
        name: 'AI Agent 帮你干活｜零基础手把手入门',
        desc: '围绕 Cursor、Codex 从安装走到做出真实案例的中文实战 Workshop，全场满座带电脑实操。',
        status: '已完成',
      },
      {
        vol: 'Vol.02',
        date: '2026.11.11',
        location: '香港 · 铜锣湾',
        name: 'AI 开放麦交流夜',
        desc: '第二场开放麦主题夜（当时对外以 HongKong AI Night Club 发出定制 6 秒个人邀请函视频），延续轻松高密度交流。',
        status: '已完成',
        link: {
          label: '体验 11.11 初版动态邀请函 ↗',
          url: 'https://hk-ai-night-invite.vercel.app',
        },
      },
      {
        vol: 'Vol.01',
        date: '2026.10.21 · 周三晚',
        location: '香港 · 铜锣湾',
        name: 'AI × 自媒体交流夜',
        desc: '「这是第一期，也是一个新社区的开始。」围绕 AI×自媒体与剪视频 Skill 展开分享与自由交流。',
        status: '创刊首期',
        link: {
          label: '查看首期现场记录 ↗',
          url: 'https://x.com/poet_coder/status/2111801815469899934',
        },
      },
    ],
    footnote: '注：历史场次曾对外使用过「AI 酒馆 / 香港 AI 小酒馆 / HongKong AI Night Club」等名称，均属群岛 Native 同一条线下活动线。',
  },

  join: {
    id: 'join',
    badge: '05 · 邮筒岛｜加入群岛',
    emoji: '📮',
    title: '欢迎来玩，一起加入群岛 Native',
    subtitle: 'Join Archipelago Native · Contact & Co-Founders',
    lead: '群岛 Native 由 3 位小红书港漂万粉 AI 博主联合发起，把线上被上万人认可的内容与实践搬到铜锣湾线下。想来玩、报名活动或结识同频伙伴，加客服微信或关注三位主理人小红书联系我们。',
    hosts: [
      {
        name: '诗人程序员Jun.AI',
        fans: '1万+',
        likes: '5.2万赞藏',
        avatar: './images/host-jun.webp',
        badge: '港中文 · Base 香港',
        bio: 'AI Builder · Vibe Working 实践者，Top3 互联网 / 央企 / 券商背景',
        url: 'https://www.xiaohongshu.com/user/profile/5b40fe744eacab72c9f480ef',
      },
      {
        name: '是树小姐',
        fans: '1万+',
        likes: '13.3万赞藏',
        avatar: './images/host-shu.webp',
        badge: '港城大 · AI 知识博主',
        bio: 'AI Native 思维与社群共建者，连接香港 × 深圳的同频行动派',
        url: 'https://www.xiaohongshu.com/user/profile/5aedc03311be1057eee37331?m_source=pwa&xsec_token=ABZRXEWF0PhgW-gxmVdmyK4C0iGOtAxb1a1DuYB6Wp1Y0=&xsec_source=pc_search',
      },
      {
        name: 'HK活动',
        fans: '1万+',
        likes: '4.5万赞藏',
        avatar: './images/host-hk.webp',
        badge: 'Base 香港 · 活动主理',
        bio: '深耕香港青年线下聚会与社群，已连接 24,000+ 本地活跃伙伴',
        url: 'https://www.xiaohongshu.com/user/profile/62581a10000000001000e836?m_source=pwa&xsec_token=ABaGpF34TUpLd8ZilWL7--KA5ejaFv8SuSU73RP9HXra4=&xsec_source=pc_search',
      },
    ],
    wechat: {
      label: '客服微信 · WeChat',
      id: 'QundaoNative',
      note: '添加客服微信并备注「群岛 Native」· 进群来玩 / 活动报名 / 合作链接',
    },
  },
};