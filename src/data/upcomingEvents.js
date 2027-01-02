/**
 * Qundao · Upcoming Public Events Calendar (Trilingual: zh-HK / zh-CN / en)
 * Data-driven: add a new public event object to UPCOMING_EVENTS to render it
 * at the top of /field-notes. When empty, the calendar section is omitted cleanly.
 */

export const LUMA_CHECKOUT_SCRIPT_ID = 'luma-checkout';
export const LUMA_CHECKOUT_SCRIPT_SRC = 'https://embed.lu.ma/checkout-button.js';

export const EVENTS_CALENDAR_META = {
  eyebrow: 'UPCOMING · CALENDAR',
  title: {
    'zh-HK': '活動日曆',
    'zh-CN': '活动日历',
    en: 'Events Calendar',
  },
  navAnchorLabel: {
    'zh-HK': '活動日曆',
    'zh-CN': '活动日历',
    en: 'Events Calendar',
  },
  pastAnchorLabel: {
    'zh-HK': '過往現場',
    'zh-CN': '过往现场',
    en: 'Past Editions',
  },
  pastArchiveTitle: {
    'zh-HK': '過往現場檔案',
    'zh-CN': '过往现场档案',
    en: 'Past Field Archive',
  },
  countLabel: {
    'zh-HK': (n) => `公開場次 · ${String(n).padStart(2, '0')}`,
    'zh-CN': (n) => `公开场次 · ${String(n).padStart(2, '0')}`,
    en: (n) => `${String(n).padStart(2, '0')} UPCOMING`,
  },
  labels: {
    dateTime: {
      'zh-HK': '時間',
      'zh-CN': '时间',
      en: 'Time',
    },
    agenda: {
      'zh-HK': '議程',
      'zh-CN': '议程',
      en: 'Agenda',
    },
    venue: {
      'zh-HK': '地點',
      'zh-CN': '地点',
      en: 'Venue',
    },
    admission: {
      'zh-HK': '費用 / 限額',
      'zh-CN': '票价 / 限额',
      en: 'Admission',
    },
    speakers: {
      'zh-HK': '分享嘉賓 · 持續更新',
      'zh-CN': '分享嘉宾 · 持续更新',
      en: 'Speakers · Updating',
    },
    registerCta: {
      'zh-HK': '報名參加活動',
      'zh-CN': '报名参加活动',
      en: 'Register for Event',
    },
    viewOnLuma: {
      'zh-HK': 'Luma 詳情 ↗',
      'zh-CN': 'Luma 详情 ↗',
      en: 'View on Luma ↗',
    },
  },
};

export const UPCOMING_EVENTS = [
  {
    id: 'vol-06',
    vol: 'VOL.06',
    track: 'ai-night-club',
    trackLabel: {
      'zh-HK': 'AI Night Club · 開放麥',
      'zh-CN': 'AI Night Club · 开放麦',
      en: 'AI Night Club · Open Mic',
    },
    title: {
      'zh-HK': '群岛 AI 开放麦 Vol.06｜2027，新年第一麦！',
      'zh-CN': '群岛 AI 开放麦 Vol.06｜2027，新年第一麦！',
      en: 'Qundao AI Open Mic Vol.06 | 2027, New Year First Mic!',
    },
    date: '2027-01-06',
    dateDisplay: {
      'zh-HK': '2027-01-06（週三）',
      'zh-CN': '2027-01-06（周三）',
      en: 'Wed, Jan 6, 2027',
    },
    timeRange: '19:50–22:00',
    timeDisplay: {
      'zh-HK': '19:50–22:00（香港時間 HKT）',
      'zh-CN': '19:50–22:00（香港时间 HKT）',
      en: '19:50–22:00 HKT',
    },
    startIso: '2027-01-06T11:50:00.000Z',
    endIso: '2027-01-06T14:00:00.000Z',
    timezone: 'Asia/Hong_Kong',
    agenda: [
      {
        time: '19:50–21:00',
        label: {
          'zh-HK': '開放麥分享',
          'zh-CN': '开放麦分享',
          en: 'Open Mic Sharing',
        },
      },
      {
        time: '21:00–22:00',
        label: {
          'zh-HK': '自由交流',
          'zh-CN': '自由交流',
          en: 'Open Networking',
        },
      },
    ],
    venue: {
      'zh-HK': '香港銅鑼灣 · 楚門 CM 海景日咖夜酒',
      'zh-CN': '香港铜锣湾 · 楚门 CM 海景日咖夜酒',
      en: 'Causeway Bay, Hong Kong · Truman CM (楚门 CM 海景日咖夜酒)',
    },
    price: {
      'zh-HK': 'HK$88／人',
      'zh-CN': 'HK$88／人',
      en: 'HK$88 / person',
    },
    capacity: 35,
    capacityDisplay: {
      'zh-HK': '限額 35 人',
      'zh-CN': '限额 35 人',
      en: 'Limited to 35 seats',
    },
    cover: {
      src: '/images/event-vol06-open-mic.png',
      alt: {
        'zh-HK': '群島 AI 開放麥 Vol.06｜2027，新年第一麥！活動海報',
        'zh-CN': '群岛 AI 开放麦 Vol.06｜2027，新年第一麦！活动海报',
        en: 'Qundao AI Open Mic Vol.06 · 2027 New Year First Mic poster',
      },
    },
    lumaEventId: 'evt-IQr7l237YWVSWwy',
    lumaUrl: 'https://luma.com/event/evt-IQr7l237YWVSWwy',
    shortUrl: 'https://luma.com/zwuwy4z4',
    speakers: [
      {
        name: {
          'zh-HK': '詩人程序員 Jun',
          'zh-CN': '诗人程序员 Jun',
          en: 'Jun (Poet Coder)',
        },
        topic: {
          'zh-HK': 'AI 時代下如何幾十倍放大自媒體槓桿',
          'zh-CN': 'AI 时代下如何几十倍放大自媒体杠杆',
          en: 'How to Multiply Creator Leverage 10x+ in the AI Era',
        },
      },
      {
        name: {
          'zh-HK': '愛喏科技 Builder',
          'zh-CN': '爱喏科技 Builder',
          en: 'Ainuo Tech Builder',
        },
        topic: {
          'zh-HK': 'AI 時代 PCB 從設計到製造的新範式',
          'zh-CN': 'AI 时代 PCB 从设计到制造的新范式',
          en: 'A New AI-Era Paradigm for PCB Design to Manufacturing',
        },
      },
      {
        name: {
          'zh-HK': '是樹小姐',
          'zh-CN': '是树小姐',
          en: 'Lorraine (是树小姐)',
        },
        topic: {
          'zh-HK': '一個人，怎麼活成一家公司',
          'zh-CN': '一个人，怎么活成一家公司',
          en: 'How One Person Can Operate Like a Company',
        },
      },
    ],
    registrationNote: {
      'zh-HK': '開放麥預約及諮詢加微信 PoetCoderJun。1 月 5 日 19:50 前可經微信申請全額退款。',
      'zh-CN': '开放麦预约及咨询加微信 PoetCoderJun。1 月 5 日 19:50 前可经微信申请全额退款。',
      en: 'For Open Mic speaker slots or inquiries, add WeChat PoetCoderJun. Full refunds are available via WeChat before Jan 5, 19:50 HKT.',
    },
  },
];
