/**
 * Qundao · Articles Data Source (/journal)
 * PR-006 v6.3 + Cover Image Audit Fix · 5 Trilingual Host Articles (ISSUE 00–04)
 * All 5 covers & inline figures matched to real high-crowd Causeway Bay photos.
 */

export const JOURNAL_CATEGORIES = [
  {
    "id": "all",
    "label": {
      "zh-HK": "全部",
      "zh-CN": "全部",
      "en": "All"
    }
  },
  {
    "id": "field-recap",
    "label": {
      "zh-HK": "深度復盤",
      "zh-CN": "深度复盘",
      "en": "Field Recaps"
    }
  },
  {
    "id": "playbook",
    "label": {
      "zh-HK": "實戰方法論",
      "zh-CN": "实战方法论",
      "en": "Playbooks"
    }
  },
  {
    "id": "community",
    "label": {
      "zh-HK": "社群觀察",
      "zh-CN": "社群观察",
      "en": "Community"
    }
  }
];

export const JOURNAL_META = {
  "eyebrow": "03 / ARTICLES",
  "title": {
    "zh-HK": "深度手記",
    "zh-CN": "深度手记",
    "en": "Articles"
  },
  "subtitle": {
    "zh-HK": "主理人復盤手記：記下香港銅鑼灣每場活動真正在跑的工作流、踩過的坑，以及具體發生了什麼。",
    "zh-CN": "主理人复盘手记：记下香港铜锣湾每场活动真正在跑的工作流、踩过的坑，以及具体发生了什么。",
    "en": "Host field notes from Causeway Bay—documenting the workflows, bugs, and real conversations from each Wednesday night."
  },
  "featuredLabel": {
    "zh-HK": "頭條特稿 · FEATURED",
    "zh-CN": "头条特稿 · FEATURED",
    "en": "FEATURED ESSAY"
  },
  "gridHeading": {
    "zh-HK": "精選刊載",
    "zh-CN": "精选刊载",
    "en": "Latest Dispatches"
  },
  "archiveHeading": {
    "zh-HK": "全部編年歸檔",
    "zh-CN": "全部编年归档",
    "en": "Chronological Archive"
  }
};

export const JOURNAL_ISSUES = [
  {
    "id": "why-an-archipelago-in-hong-kong",
    "featured": true,
    "issueNo": "ISSUE 00",
    "category": "community",
    "date": "2026.12.29",
    "readTime": {
      "zh-HK": "4 分鐘",
      "zh-CN": "4 分钟",
      "en": "4 min read"
    },
    "author": {
      "zh-HK": "Jun · 詩人程序員",
      "zh-CN": "Jun · 诗人程序员",
      "en": "Jun · Poet Coder"
    },
    "statusBadge": null,
    "title": {
      "zh-HK": "為什麼我在香港銅鑼灣組了「群島」",
      "zh-CN": "为什么我在香港铜锣湾组了「群岛」",
      "en": "Why I Started Qundao in Causeway Bay"
    },
    "subtitle": {
      "zh-HK": "從 10 月第一場聊滿四個鐘的 24 人聚會，到五期累計 139 人次，以及為什麼我們把名字精簡成「群島｜Qundao」。",
      "zh-CN": "从 10 月第一场聊满四个钟的 24 人聚会，到五期累计 139 人次，以及为什么我们把名字精简成「群岛｜Qundao」。",
      "en": "From a 24-person first night that ran four hours to 139 check-ins across five editions—and why we shortened our name to Qundao."
    },
    "excerpt": {
      "zh-HK": "香港用 AI 改工作流的機會很多，但線下社群一直很冷清。找不到現成組織，我乾脆在銅鑼灣自己組局。",
      "zh-CN": "香港用 AI 改工作流的机会很多，但线下社群一直很冷清。找不到现成组织，我干脆在铜锣湾自己组局。",
      "en": "Hong Kong has endless ways to apply AI to real work, yet almost no active offline rooms. So I booked a table in Causeway Bay."
    },
    "cover": {
      "type": "photo",
      "src": "/images/gallery/vol05-03-laptops-room.jpg",
      "position": "center 52%",
      "fig": "FIG.00 · CAUSEWAY BAY · HONG KONG",
      "alt": {
        "zh-HK": "香港銅鑼灣群島線下滿座開電腦實拍",
        "zh-CN": "香港铜锣湾群岛线下满座开电脑实拍",
        "en": "Full room of builders with open laptops at a Qundao evening in Causeway Bay"
      }
    },
    "relatedStage": "manifesto",
    "relatedLabel": {
      "zh-HK": "閱讀 01 品牌宣言與社群約定 →",
      "zh-CN": "阅读 01 品牌宣言与社群约定 →",
      "en": "Read 01 Manifesto & Quiet Rules →"
    },
    "blocks": [
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "在香港待了一段時間，我一直覺得有件事挺反常：這座城市的商業密度很高，金融、法律、內容、貿易裡到處都是拿 AI 改工作流的機會，身邊私下折騰工具的人也並不少，但線下的 AI Meetup 卻冷清得可憐。下班之後大家各自關上電腦回住處，剛來香港打拚的年輕人更容易覺得孤單。找了一圈沒找到合適的組織，我乾脆自己在銅鑼灣找了張桌子組局。",
          "zh-CN": "在香港待了一段时间，我一直觉得有件事挺反常：这座城市的商业密度很高，金融、法律、内容、贸易里到处都是拿 AI 改工作流的机会，身边私下折腾工具的人也并不少，但线下的 AI Meetup 却冷清得可怜。下班之后大家各自关上电脑回住处，刚来香港打拼的年轻人更容易觉得孤单。找了一圈没找到合适的组织，我干脆自己在铜锣湾找了张桌子组局。",
          "en": "After living in Hong Kong for a while, one gap kept bugging me. Commerce here is dense, and opportunities to wire AI into finance, law, media, and trade are everywhere. Plenty of people tinker with tools on their own, yet active offline meetups barely existed. Once work wraps up, everyone closes their laptop and heads home alone. Since I could not find a room I actually wanted to join, I booked a table in Causeway Bay and started one."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "第一場本來只想找幾個搭子，結果聊了四個鐘",
          "zh-CN": "第一场本来只想找几个搭子，结果聊了四个钟",
          "en": "Night One Was Just Me Looking for a Few Peers"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "10 月 21 號辦 Vol.01 之前，我心裡其實沒底，本來就只想認識幾個一起玩 AI 的搭子。那天來了 24 個人，行業散得很開：金融、法律、IT、教育、電影、電商、品牌、自媒體全坐到了一起。我把平時剪自己帳號視頻的那套自動化 Skill 現場開源了，原本排到十點結束，結果散場後大家都沒走，圍著桌子硬是聊了四個鐘。",
          "zh-CN": "10 月 21 号办 Vol.01 之前，我心里其实没底，本来就只想认识几个一起玩 AI 的搭子。那天来了 24 个人，行业散得很开：金融、法律、IT、教育、电影、电商、品牌、自媒体全坐到了一起。我把平时剪自己账号视频的那套自动化 Skill 现场开源了，原本排到十点结束，结果散场后大家都没走，围着桌子硬是聊了四个钟。",
          "en": "Before Vol.01 on October 21, I honestly just hoped to meet a handful of peers building with AI. Twenty-four people showed up from finance, law, software, education, film, e-commerce, branding, and media. I open-sourced the video-editing Skill I use on my own channel, and although we planned to wrap at ten, nobody left—we kept talking around the table for four hours."
        }
      },
      {
        "type": "figure",
        "src": "/images/event-issue-01.jpg",
        "fig": "FIG.00-B · 2026.10.21 · VOL.01 · CAUSEWAY BAY",
        "caption": {
          "zh-HK": "2026 年 10 月 21 日 Vol.01 現場，結束後大家圍著桌子聊了四個鐘。",
          "zh-CN": "2026 年 10 月 21 日 Vol.01 现场，结束后大家围着桌子聊了四个钟。",
          "en": "Vol.01 on October 21, 2026—the first night ran four hours past our schedule."
        },
        "position": "center 22%"
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "從十月一路辦到十二月底，五期加起來來了 139 人次：雙十一晚上 33 個人聽 7 位跨行業朋友輪流開麥；11 月 18 號 23 個人扛著電腦跑通自己的第一個 AI Agent；12 月初 34 個人擠滿屋子看 8 套每天真在用的系統；平安夜前夕 25 個人捧著聖誕熱飲拆解 AI 商業短片。幾場下來，好些人變成了固定回頭客，有人在桌邊找到了合作搭子，也有人直接成了平時約飯的朋友。",
          "zh-CN": "从十月一路办到十二月底，五期加起来来了 139 人次：双十一晚上 33 个人听 7 位跨行业朋友轮流开麦；11 月 18 号 23 个人扛着电脑跑通自己的第一个 AI Agent；12 月初 34 个人挤满屋子看 8 套每天真在用的系统；平安夜前夕 25 个人捧着圣诞热饮拆解 AI 商业短片。几场下来，好些人变成了固定回头客，有人在桌边找到了合作搭子，也有人直接成了平时约饭的朋友。",
          "en": "Between October and late December, five sessions added up to 139 check-ins: 33 people for seven open-mic demos on November 11, 23 laptops in a hands-on Agent workshop on November 18, 34 people watching eight live daily systems in early December, and 25 of us holding warm holiday drinks on December 23 to study commercial AI short films. Regulars started coming back, finding project partners, and grabbing dinner outside Wednesdays."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "為什麼年底把名字精簡成「群島｜Qundao」",
          "zh-CN": "为什么年底把名字精简成「群岛｜Qundao」",
          "en": "Why We Shortened the Name to Qundao"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "年底我們把名字精簡成了「群島｜Qundao」，名字裡故意不放 AI。原因挺實在：大家因為 AI 坐到一張桌前，但我們不想把這個社群永遠鎖死在單一工具浪潮裡。模型每個月都在換代，追新工具的半衰期越來越短；相比之下，在香港認識一群動手能力強、說話坦誠、願意聽你聊奇思妙想的同齡人，稀缺得多。",
          "zh-CN": "年底我们把名字精简成了「群岛｜Qundao」，名字里故意不放 AI。原因挺实在：大家因为 AI 坐到一张桌前，但我们不想把这个社群永远锁死在单一工具浪潮里。模型每个月都在换代，追新工具的半衰期越来越短；相比之下，在香港认识一群动手能力强、说话坦诚、愿意听你聊奇思妙想的同龄人，稀缺得多。",
          "en": "At year's end we shortened the name to Qundao and left AI out on purpose. AI is what brought everyone to the same table, yet locking a community inside one tool cycle makes little sense when models turn over every month. Finding peers in Hong Kong who actually build things, speak plainly, and take odd ideas seriously is far rarer."
        }
      },
      {
        "type": "quote",
        "text": {
          "zh-HK": "我們相信，人與人之間的溫暖始終無價。在這個時代，尤其如此。",
          "zh-CN": "我们相信，人与人之间的温暖始终无价。在这个时代，尤其如此。",
          "en": "We believe human warmth remains priceless. In this era, more than ever."
        },
        "cite": {
          "zh-HK": "群島｜Independent Minds. Connected Possibilities.",
          "zh-CN": "群岛｜Independent Minds. Connected Possibilities.",
          "en": "Qundao · Independent Minds. Connected Possibilities."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "這個手記頻道留什麼，2027 打算怎麼玩",
          "zh-CN": "这个手记频道留什么，2027 打算怎么玩",
          "en": "What Goes Into This Journal, and Plans for 2027"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "短視頻只能留住現場氣氛，很多細節聊完就散了。這幾篇手記主要用來記兩件事：每場誰具體做出了什麼東西、中間在哪一步卡過殼。2027 年除了繼續辦週三晚的開放麥和實戰 Workshop，我們也打算支持社群裡熱心會玩的朋友做自己的「島主」，把小飯局和細分專題實驗慢慢開起來。",
          "zh-CN": "短视频只能留住现场气氛，很多细节聊完就散了。这几篇手记主要用来记两件事：每场谁具体做出了什么东西、中间在哪一步卡过壳。2027 年除了继续办周三晚的开放麦和实战 Workshop，我们也打算支持社群里热心会玩的朋友做自己的「岛主」，把小饭局和细分专题实验慢慢开起来。",
          "en": "Short clips capture the room's energy, while the technical details vanish once everyone heads home. These notes record two things: what people actually built, and where they hit walls. In 2027, alongside Wednesday Open Mics and Workshops, we want regulars to host their own small dinners and focused experiments as local hosts."
        }
      },
      {
        "type": "callout",
        "label": {
          "zh-HK": "怎麼找到我們",
          "zh-CN": "怎么找到我们",
          "en": "GET IN TOUCH"
        },
        "text": {
          "zh-HK": "如果你也在香港親手用 AI 做工具、改工作流，或者想帶個半成品來週三桌前聊聊，直接到 04 連結頁找我就行。",
          "zh-CN": "如果你也在香港亲手用 AI 做工具、改工作流，或者想带个半成品来周三桌前聊聊，直接到 04 连接页找我就行。",
          "en": "Building tools or workflows in Hong Kong—or want to bring a rough prototype to a Wednesday table? Reach me directly on 04 Connect."
        }
      }
    ]
  },
  {
    "id": "vol-04-hk-practitioners-live-workflows",
    "featured": false,
    "issueNo": "ISSUE 01",
    "category": "field-recap",
    "date": "2026.12.08",
    "readTime": {
      "zh-HK": "7 分鐘",
      "zh-CN": "7 分钟",
      "en": "7 min read"
    },
    "author": {
      "zh-HK": "Jun · 詩人程序員",
      "zh-CN": "Jun · 诗人程序员",
      "en": "Jun · Poet Coder"
    },
    "statusBadge": {
      "zh-HK": "現場實錄 · 已脫敏",
      "zh-CN": "现场实录 · 已脱敏",
      "en": "Live Notes · Anonymized"
    },
    "title": {
      "zh-HK": "Vol.04 現場復盤：銅鑼灣 34 人滿場，8 個跨行業朋友在跑什麼 AI 系統？",
      "zh-CN": "Vol.04 现场复盘：铜锣湾 34 人满场，8 个跨行业朋友在跑什么 AI 系统？",
      "en": "Vol.04 Recap: 34 People in Causeway Bay and 8 Live AI Systems"
    },
    "subtitle": {
      "zh-HK": "12 月 2 日週三晚每人 10 分鐘切屏演示：從景德鎮瓷器桌遊、停用舊 ERP 的珠寶系統，到管 17 個 Bot 的分組辦法。",
      "zh-CN": "12 月 2 日周三晚每人 10 分钟切屏演示：从景德镇瓷器桌游、停用旧 ERP 的珠宝系统，到管 17 个 Bot 的分组办法。",
      "en": "Ten-minute screen shares on December 2: a zero-code porcelain board game, a custom jewelry ERP, 17 managed bots, and a local biotech terminal."
    },
    "excerpt": {
      "zh-HK": "8 位分享者切屏演示：純聊天瓷器桌遊、自建珠寶系統、17 個 Bot 管理與開源投研 Skill。",
      "zh-CN": "8 位分享者切屏演示：纯聊天瓷器桌游、自建珠宝系统、17 个 Bot 管理与开源投研 Skill。",
      "en": "Eight live screen shares: a chat-built porcelain board game, a custom ERP, 17 managed bots, and our Life Quant Skill."
    },
    "cover": {
      "type": "photo",
      "src": "/images/gallery/vol04-01-full-crowd-wide.jpg",
      "fig": "FIG.04 · CAUSEWAY BAY · 34 PAX · VOL.04 OPEN MIC",
      "alt": {
        "zh-HK": "Vol.04 銅鑼灣 34 人滿座現場實拍",
        "zh-CN": "Vol.04 铜锣湾 34 人满座现场实拍",
        "en": "Full room of 34 people at Vol.04 in Causeway Bay"
      },
      "position": "center 58%"
    },
    "editionId": "vol-04",
    "relatedStage": "field-notes",
    "relatedLabel": {
      "zh-HK": "查看 02 現場檔案中的 Vol.04 實拍 →",
      "zh-CN": "查看 02 现场档案中的 Vol.04 实拍 →",
      "en": "Browse Full 02 Gallery →"
    },
    "blocks": [
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "12 月 2 號週三晚，銅鑼灣這場來了 34 個人，後排都加了椅子。當晚排了 8 位跨行業分享者，每人 10 分鐘，規則很簡單：直接切屏給大家看自己每天真正在用的系統，踩過什麼坑也一併講出來。",
          "zh-CN": "12 月 2 号周三晚，铜锣湾这场来了 34 个人，后排都加了椅子。当晚排了 8 位跨行业分享者，每人 10 分钟，规则很简单：直接切屏给大家看自己每天真正在用的系统，踩过什么坑也一并讲出来。",
          "en": "Thirty-four people packed into Causeway Bay on Wednesday, December 2, with extra chairs along the back wall. Eight speakers from different industries each took ten minutes to share their live screens—showing systems they use every week, bugs included."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "個人系統：Notion 統一底座，和允許 1% 噪聲的財務回測",
          "zh-CN": "个人系统：Notion 统一底座，和允许 1% 噪声的财务回测",
          "en": "Personal Systems: A Unified Notion Base and Noise-Tolerant Finance"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "第一位是熱愛長跑、做法律的朋友。她把 Notion 當成唯一底層數據庫，手機微信隨手語音、公司網頁端和個人電腦三個入口全打通，省掉重複整理資料的麻煩。具體到日常用法挺有意思：上班吐槽能直接存進公眾號選題池，和家人拌嘴之後，AI 翻對比日程幫她看出背後其實是那週工作壓力過載。她最後提了個實話——系統得留足冗餘，把每件事都塞進監控裡反而容易變成數據的奴隸。",
          "zh-CN": "第一位是热爱长跑、做法律的朋友。她把 Notion 当成唯一底层数据库，手机微信随手语音、公司网页端和个人电脑三个入口全打通，省掉重复整理资料的麻烦。具体到日常用法挺有意思：上班吐槽能直接存进公众号选题池，和家人拌嘴之后，AI 翻对比日程帮她看出背后其实是那周工作压力过载。她最后提了个实话——系统得留足冗余，把每件事都塞进监控里反而容易变成数据的奴隶。",
          "en": "First up was a friend working in law who loves long-distance running. She wired mobile voice notes, browser tools at work, and her personal laptop into a single Notion database to stop cleaning data by hand. Venting during the workday turns straight into writing prompts, and after a family argument her AI cross-checked her calendar to flag a week of work overload underneath. Her warning stuck: leave slack in your system so you do not turn into a servant of your own tracking."
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "我自己在第七位上台，先問了一句：「手動記帳撐過兩週的舉個手？」台下沒幾個人舉。作為重度 P 人加輕度 ADHD，我手動記帳從沒撐過三天，早年還認真寫過一個畫滿餅圖的記帳網頁，做完自己親手刪了——看完只會焦慮兩分鐘，對決策毫無幫助。後來我乾脆開源了「AI 人生投研（Life Quant）」Skill：約定八達通只刷吃飯和坐車，信用卡消費郵件帳單直接餵給 AI，接受 1% 的記帳噪聲，換來零手動錄入，直接生成 14 頁個人 FIRE 量化報告。跑完模型我自己反倒鬆了口氣：平時買咖啡奶茶每月多花幾千塊，換算下來只晚退休 0.44 年；但如果不靠成長和複利漲薪，要多幹整整 12 年。",
          "zh-CN": "我自己在第七位上台，先问了一句：「手动记账撑过两周的举个手？」台下没几个人举。作为重度 P 人加轻度 ADHD，我手动记账从没撑过三天，早年还认真写过一个画满饼图的记账网页，做完自己亲手删了——看完只会焦虑两分钟，对决策毫无帮助。后来我干脆开源了「AI 人生投研（Life Quant）」Skill：约定八达通只刷吃饭和坐车，信用卡消费邮件账单直接喂给 AI，接受 1% 的记账噪声，换来零手动录入，直接生成 14 页个人 FIRE 量化报告。跑完模型我自己反倒松了口气：平时买咖啡奶茶每月多花几千块，换算下来只晚退休 0.44 年；但如果不靠成长和复利涨薪，要多干整整 12 年。",
          "en": "I went seventh and asked who had survived two weeks of manual expense tracking; almost nobody raised a hand. With mild ADHD, I never lasted three days—I even built a pie-chart tracker once and deleted it because it only gave me two minutes of guilt. So I open-sourced my Life Quant Skill: reserve my Octopus card for food and transit, pipe credit-card statement emails straight into AI, and accept 1% noise to get zero manual logging plus a 14-page FIRE report. The math put spending in perspective: extra coffee and milk tea each month delays retirement by 0.44 years, while letting income growth stagnate costs 12 years."
        }
      },
      {
        "type": "figure",
        "src": "/images/gallery/vol04-04-life-quant.jpg",
        "fig": "FIG.04-B · LIFE QUANT SKILL · LIVE DEMO",
        "caption": {
          "zh-HK": "現場演示開源「AI 人生投研（Life Quant）」Skill，用帳單數據直接生成個人回測報告。",
          "zh-CN": "现场演示开源「AI 人生投研（Life Quant）」Skill，用账单数据直接生成个人回测报告。",
          "en": "Demoing the open-source Life Quant Skill using personal statements to generate a 14-page backtest."
        },
        "position": "center 34%"
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "軟件圈之外的實戰：瓷器桌遊、自建 ERP 與可控分鏡",
          "zh-CN": "软件圈之外的实战：瓷器桌游、自建 ERP 与可控分镜",
          "en": "Outside Software Engineering: A Board Game, a Custom ERP, and Controlled Video"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "一位在香港做保險的朋友完全不會寫代碼，原本也對瓷器一竅不通。他前期被每天冒出來的新工具搞得很累，後來果斷砍到只留「分析、執行、美術」三個主力，甚至摸索出手機關屏後台跑 4 個免費帳號批量出圖。純靠聊天，他把 7 個角色、60 種瓷器色系的景德鎮文化實體桌遊算清規格並完成打樣，還闖進了「AI+」比賽決賽開始孵化。",
          "zh-CN": "一位在香港做保险的朋友完全不会写代码，原本也对瓷器一窍不通。他前期被每天冒出来的新工具搞得很累，后来果断砍到只留「分析、执行、美术」三个主力，甚至摸索出手机关屏后台跑 4 个免费账号批量出图。纯靠聊天，他把 7 个角色、60 种瓷器色系的景德镇文化实体桌游算清规格并完成打样，还闯进了「AI+」比赛决赛开始孵化。",
          "en": "A friend in Hong Kong insurance—no coding background and no prior knowledge of ceramics—got tired of chasing daily launches and locked into three tools for analysis, execution, and art, even driving four free image accounts from his phone with the screen off. Purely through conversation, he specced and prototyped a physical Jingdezhen porcelain board game spanning 7 characters and 60 glaze palettes, now a competition finalist entering incubation."
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "另一位水貝做了二十多年黃金珠寶的實業二代，直接動了自家約 70 人公司的核心系統。他們原本同時用兩套界面停留在上個世紀的軟件，按加密狗人頭每年付 5 萬年費，確認一筆 5 萬貨款要業務、財務、錄單跑三趟等一天。他借鑒 Palantir 本體論先梳理清楚業務規則和欄位映射，從頭自建財務加進銷存一體化系統，直接停用舊 ERP。現在員工在聊天框發張收款截圖選客戶就能沖帳，問「今日經營情況」立刻出數據，全操作留痕防對帳漏洞。同場 Lorraine（@是樹小姐）則拆了一條 15 秒電商廣告工作流：先寫三段分鏡表，再在無限畫布裡逐幕鎖定視覺資產圖，哪幕效果不好就單獨換那一幕，大幅減少抽卡浪費的 Token。",
          "zh-CN": "另一位水贝做了二十多年黄金珠宝的实业二代，直接动了自家约 70 人公司的核心系统。他们原本同时用两套界面停留在上个世纪的软件，按加密狗人头每年付 5 万年费，确认一笔 5 万货款要业务、财务、录单跑三趟等一天。他借鉴 Palantir 本体论先梳理清楚业务规则和字段映射，从头自建财务加进销存一体化系统，直接停用旧 ERP。现在员工在聊天框发张收款截图选客户就能冲账，问「今日经营情况」立刻出数据，全操作留痕防对账漏洞。同场 Lorraine（@是树小姐）则拆了一条 15 秒电商广告工作流：先写三段分镜表，再在无限画布里逐幕锁定视觉资产图，哪幕效果不好就单独换那一幕，大幅减少抽卡浪费的 Token。",
          "en": "Next, a builder from a 70-person Shuibei jewelry business rebuilt his family company's core operations. They had been paying RMB 50k a year for two dated tools where verifying one payment took three handoffs and a full day. Borrowing Palantir's ontology approach to map business rules and fields, he built a unified finance-and-inventory system and retired the old ERP—staff now send a payment screenshot in chat to reconcile with full audit logs. Alongside him, Lorraine (@Shu) broke down a 15-second ad pipeline: write a three-beat storyboard first, lock visual assets frame by frame on an infinite canvas, and swap only the single shot that misses to save tokens."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "工程師與投研的具體難題：管 17 個 Bot、造員工和防過度校驗",
          "zh-CN": "工程师与投研的具体难题：管 17 个 Bot、造员工和防过度校验",
          "en": "Engineering & Research Reality: 17 Bots, Meta-Agents, and Over-Validation"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "後面的三位技術和投研分享者都在聊「規模化之後怎麼管」。一位做算法的工程師手裡跑著 17 個 AI，發現直接管根本聊不過來，乾脆按公司架構分組、每組推選一個「組長 Bot」，自己只跟組長對接；同時定了兩條硬規則：幹活的 Bot 不能自己審自己，每次返工復盤必須沉澱成新 Skill。他還按模型脾氣分崗——語氣像人的負責溝通，細心的寫後端，穩重的審方案，後來因為雲機房老遇到 403，乾脆全搬回家裡常開主機跑開源底座。",
          "zh-CN": "后面的三位技术和投研分享者都在聊「规模化之后怎么管」。一位做算法的工程师手里跑着 17 个 AI，发现直接管根本聊不过来，干脆按公司架构分组、每组推选一个「组长 Bot」，自己只跟组长对接；同时定了两条硬规则：干活的 Bot 不能自己审自己，每次返工复盘必须沉淀成新 Skill。他还按模型脾气分岗——语气像人的负责沟通，细心的写后端，稳重的审方案，后来因为云机房老遇到 403，干脆全搬回家里常开主机跑开源底座。",
          "en": "The last three technical talks focused on governing AI once it scales. An ML engineer running 17 bots found direct supervision unmanageable, so he grouped them under squad-lead bots, assigned models by temperament, and enforced two rules: a bot never reviews its own work, and every post-mortem turns into a Skill. After repeated cloud 403 blocks, he moved the whole open-source setup onto an always-on home machine."
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "一位在港十五年的全職程序員先用「Model → Harness → Agent」三層把滿街的新概念捋清，接著自嘲現在 AI 寫的代碼自己都快看不懂，乾脆用元 Bot 批量造數字員工，比如每週一三五早上九點自動巡檢招聘網站；他特別強調省下來的時間一律還給生活，絕不拿來加班內捲。最後一位賣方醫藥投研朋友同樣被雲 IP 封禁逼得在團隊本地 Mac mini 上養了兩個月醫藥資訊終端，自動輪詢藥企官網、FDA 和中國藥監局，點開臨床進展就能看到適應症、競品對比與美股盤前漲 15% 的異動。他分享了個特別真實的坑：為做個新聞郵件提醒，AI 擅自疊了 5 到 8 層校驗，結果郵件死活發不出去，從此定下習慣——永遠先讓 AI 把方案講清楚，確認了再讓它動手寫代碼。",
          "zh-CN": "一位在港十五年的全职程序员先用「Model → Harness → Agent」三层把满街的新概念捋清，接着自嘲现在 AI 写的代码自己都快看不懂，干脆用元 Bot 批量造数字员工，比如每周一三五早上九点自动巡检招聘网站；他特别强调省下来的时间一律还给生活，绝不拿来加班内卷。最后一位卖方医药投研朋友同样被云 IP 封禁逼得在团队本地 Mac mini 上养了两个月医药资讯终端，自动轮询药企官网、FDA 和中国药监局，点开临床进展就能看到适应症、竞品对比与美股盘前涨 15% 的异动。他分享了个特别真实的坑：为做个新闻邮件提醒，AI 擅自叠了 5 到 8 层校验，结果邮件死活发不出去，从此定下习惯——永远先让 AI 把方案讲清楚，确认了再让它动手写代码。",
          "en": "A 15-year Hong Kong developer cut through tool jargon with a three-layer \"Model → Harness → Agent\" map, joked that he barely reads his AI-written code anymore, and uses a meta-bot to spawn workers like a Mon/Wed/Fri 9 a.m. job-board scout—insisting every saved hour goes back to personal life. Closing the night, a sell-side biotech analyst walked through a local Mac mini terminal polling pharma releases, FDA, and NMPA updates alongside 15% pre-market moves, plus the bug that broke his news alert: AI silently stacked 5 to 8 validation layers until no email could send. His rule since: always review the plan before letting AI code."
        }
      },
      {
        "type": "quote",
        "text": {
          "zh-HK": "永遠先讓 AI 把方案講清楚，確認了再讓它寫代碼；省下來的時間還給生活，別拿來繼續捲。",
          "zh-CN": "永远先让 AI 把方案讲清楚，确认了再让它写代码；省下来的时间还给生活，别拿来继续卷。",
          "en": "Always review the AI's plan before it writes code—and give the time you save back to real life."
        },
        "cite": {
          "zh-HK": "Vol.04 現場分享者實踐總結 · 2026.12.02",
          "zh-CN": "Vol.04 现场分享者实践总结 · 2026.12.02",
          "en": "Practitioner takeaways from Vol.04 · Dec 2, 2026"
        }
      },
      {
        "type": "figure",
        "src": "/images/gallery/vol04-02-packed-audience.jpg",
        "fig": "FIG.04-C · VOL.04 · CAUSEWAY BAY",
        "caption": {
          "zh-HK": "Vol.04 現場，34 位不同行業的朋友盯著投影看實時系統演示。",
          "zh-CN": "Vol.04 现场，34 位不同行业的朋友盯着投影看实时系统演示。",
          "en": "Thirty-four attendees across industries watching live system walkthroughs at Vol.04."
        },
        "orientation": "portrait",
        "position": "center 46%"
      },
      {
        "type": "callout",
        "label": {
          "zh-HK": "脫敏說明",
          "zh-CN": "脱敏说明",
          "en": "PRIVACY NOTE"
        },
        "text": {
          "zh-HK": "當晚多位分享者身處金融、法律、保險和醫藥等受監管行業，文中已隱去所有公司名與個人身份特徵，只保留可復用的方案思路。",
          "zh-CN": "当晚多位分享者身处金融、法律、保险和医药等受监管行业，文中已隐去所有公司名与个人身份特征，只保留可复用的方案思路。",
          "en": "Several speakers work in regulated industries across finance, law, insurance, and healthcare. Employer names and identifying details are omitted here, preserving only the reusable patterns."
        }
      }
    ]
  },
  {
    "id": "vol-02-first-open-mic-seven-builders",
    "featured": false,
    "issueNo": "ISSUE 02",
    "category": "field-recap",
    "date": "2026.11.15",
    "readTime": {
      "zh-HK": "4 分鐘",
      "zh-CN": "4 分钟",
      "en": "4 min read"
    },
    "author": {
      "zh-HK": "Jun · 詩人程序員",
      "zh-CN": "Jun · 诗人程序员",
      "en": "Jun · Poet Coder"
    },
    "statusBadge": null,
    "title": {
      "zh-HK": "Vol.02 首次開放麥：雙十一晚上，33 個人聽 7 位朋友現場拆野路子實戰",
      "zh-CN": "Vol.02 首次开放麦：双十一晚上，33 个人听 7 位朋友现场拆野路子实战",
      "en": "Vol.02 First Open Mic: 33 People and 7 Live Demos on November 11"
    },
    "subtitle": {
      "zh-HK": "每人 10 分鐘直接切屏：Grok Bot 全自動海投、AI 博彩概率建模實驗、自研心理健康應用，以及 FDE 一線交付踩坑。",
      "zh-CN": "每人 10 分钟直接切屏：Grok Bot 全自动海投、AI 博彩概率建模实验、自研心理健康应用，以及 FDE 一线交付踩坑。",
      "en": "Ten-minute live demos on November 11: automated job hunting with Grok Bot, betting probability modeling, a homemade mental-health app, and FDE lessons."
    },
    "excerpt": {
      "zh-HK": "雙十一首次開放麥：Grok Bot 自動海投、概率建模、自寫心理健康應用與 FDE 一線實戰。",
      "zh-CN": "双十一首次开放麦：Grok Bot 自动海投、概率建模、自写心理健康应用与 FDE 一线实战。",
      "en": "Our first Open Mic on Nov 11: Grok Bot job hunting, probability modeling, a mental-health app, and FDE lessons."
    },
    "cover": {
      "type": "photo",
      "src": "/images/event-vol02-open-mic.jpg",
      "fig": "FIG.02 · CAUSEWAY BAY · 33 PAX · FIRST OPEN MIC",
      "alt": {
        "zh-HK": "Vol.02 銅鑼灣首次開放麥 33 人現場實拍",
        "zh-CN": "Vol.02 铜锣湾首次开放麦 33 人现场实拍",
        "en": "Vol.02 First Open Mic with 33 people in Causeway Bay"
      },
      "position": "center 54%"
    },
    "editionId": "vol-02",
    "relatedStage": "field-notes",
    "relatedLabel": {
      "zh-HK": "查看 02 現場檔案中的 Vol.02 實拍 →",
      "zh-CN": "查看 02 现场档案中的 Vol.02 实拍 →",
      "en": "See Vol.02 in 02 Gallery →"
    },
    "blocks": [
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "Vol.01 辦完我發現一個問題：如果整晚只有一個人站在前面講，哪怕主題再好，時間一長也容易變成單向聽課。11 月 11 號週三晚辦第二期，我乾脆把整晚改成「開放麥」：每人限時 10 分鐘，不用做 PPT，最近拿 AI 搗鼓出什麼就能直接接上投影講，講完隨時接受台下追問。那天晚上銅鑼灣來了 33 個人，7 位來自不同行業的朋友輪番上來拆自己的東西。",
          "zh-CN": "Vol.01 办完我发现一个问题：如果整晚只有一个人站在前面讲，哪怕主题再好，时间一长也容易变成单向听课。11 月 11 号周三晚办第二期，我干脆把整晚改成「开放麦」：每人限时 10 分钟，不用做 PPT，最近拿 AI 捣鼓出什么就能直接接上投影讲，讲完随时接受台下追问。那天晚上铜锣湾来了 33 个人，7 位来自不同行业的朋友轮番上来拆自己的东西。",
          "en": "Right after Vol.01, I noticed that letting one person talk all evening turns any good topic into a classroom lecture. For Vol.02 on Wednesday, November 11, we switched to an Open Mic: ten minutes each, no slides required, plug in whatever you have been building lately, and take questions right away. Thirty-three people showed up in Causeway Bay, and seven builders across different fields took the mic."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "當晚四個讓我印象最深的真實分享",
          "zh-CN": "当晚四个让我印象最深的真实分享",
          "en": "Four Demos That Kept the Room Asking Questions"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "頭幾個上場的就把大家胃口吊起來了。有位朋友直接演示怎麼用 Grok Bot 全自動海投找工作——把平時最耗時間的篩選崗位、匹配要求和投遞流程寫成自動化腳本，剛講完台下好幾個打工人直接追著問腳本怎麼配。緊接著另一位朋友一本正經拆解用 AI 做博彩預測的實驗：他的切入點完全在數據和概率建模上，把賠率變化、歷史數據和信息差餵給模型做回測驗證，現場一邊聽一邊笑，笑完立刻有人舉手跟他摳特徵怎麼選、樣本偏差怎麼控。",
          "zh-CN": "头几个上场的就把大家胃口吊起来了。有位朋友直接演示怎么用 Grok Bot 全自动海投找工作——把平时最耗时间的筛选岗位、匹配要求和投递流程写成自动化脚本，刚讲完台下好几个打工人直接追着问脚本怎么配。紧接着另一位朋友一本正经拆解用 AI 做博彩预测的实验：他的切入点完全在数据和概率建模上，把赔率变化、历史数据和信息差喂给模型做回测验证，现场一边听一边笑，笑完立刻有人举手跟他抠特征怎么选、样本偏差怎么控。",
          "en": "The first demos hooked the room immediately. One speaker showed a Grok Bot script automating the most tedious parts of job hunting—filtering listings, matching requirements, and submitting applications—and several people immediately asked how to configure it. Right after, another builder gave a deadpan walkthrough of using AI for betting probability modeling. Framed strictly as a statistical experiment—feeding odds movements, historical data, and information gaps into backtests—it drew laughs first and sharp questions about feature selection and sample bias right after."
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "後面兩場的跨度更大。一位朋友從自己真實的需求出發，親手寫了個小應用，用來配合 AI 記錄情緒波動、管理心理健康——在香港這種高壓快節奏的環境裡，這種具體解決自身困擾的小產品聽起來格外實在。還有一位做 FDE（Forward Deployed Engineering）的朋友拆了自己的項目一線經驗，把很多團隊從「Demo 跑得很順」到「真正進客戶業務現場落地」之間常踩的坑逐個攤出來聊，包括需求邊界怎麼切、髒數據怎麼兜底。",
          "zh-CN": "后面两场的跨度更大。一位朋友从自己真实的需求出发，亲手写了个小应用，用来配合 AI 记录情绪波动、管理心理健康——在香港这种高压快节奏的环境里，这种具体解决自身困扰的小产品听起来格外实在。还有一位做 FDE（Forward Deployed Engineering）的朋友拆了自己的项目一线经验，把很多团队从「Demo 跑得很顺」到「真正进客户业务现场落地」之间常踩的坑逐个摊出来聊，包括需求边界怎么切、脏数据怎么兜底。",
          "en": "The next two talks jumped into completely different territory. One builder demoed an app he wrote for himself to track mood patterns and manage mental health with AI—a grounded personal tool in a city as fast-paced as Hong Kong. Another speaker shared frontline Forward Deployed Engineering (FDE) experience, laying out where teams actually stumble between a clean demo and live client operations, from scoping boundaries to handling messy real-world data."
        }
      },
      {
        "type": "quote",
        "text": {
          "zh-HK": "結束後坐在一起聊上十分鐘，很多時候比自己在家刷一晚上教程更有啟發。",
          "zh-CN": "结束后坐在一起聊上十分钟，很多时候比自己在家刷一晚上教程更有启发。",
          "en": "Ten minutes talking over a real build after the session often teaches more than a whole night of watching tutorials alone."
        },
        "cite": {
          "zh-HK": "Jun · Vol.02 現場隨記",
          "zh-CN": "Jun · Vol.02 现场随记",
          "en": "Jun · Notes from Vol.02"
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "開放麥跑通之後發生的變化",
          "zh-CN": "开放麦跑通之后发生的变化",
          "en": "What Changed Once Open Mic Clicked"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "7 個人輪番講完，不同背景之間的信息差直接被打破了：寫代碼的朋友看到許多自己平時想不到的生活與業務場景，非技術背景的人順手拿走了能直接套用的工具思路。每人 10 分鐘、免 PPT、講完自由提問這套形式就從這晚固定了下來。",
          "zh-CN": "7 个人轮番讲完，不同背景之间的信息差直接被打破了：写代码的朋友看到许多自己平时想不到的生活与业务场景，非技术背景的人顺手拿走了能直接套用的工具思路。每人 10 分钟、免 PPT、讲完自由提问这套形式就从这晚固定了下来。",
          "en": "By the seventh speaker, the usual wall between technical and non-technical attendees had disappeared. Engineers picked up real-world scenarios they would never have thought of, while non-coders walked out with tool setups they could try the next day. Ten minutes, slides optional, open Q&A—that format stuck from this night on."
        }
      },
      {
        "type": "callout",
        "label": {
          "zh-HK": "開放麥規則",
          "zh-CN": "开放麦规则",
          "en": "OPEN MIC FORMAT"
        },
        "text": {
          "zh-HK": "每人最多 10 分鐘，不用做 PPT，工具、作品、工作流或半途踩的坑都能講，純來聽也完全歡迎。",
          "zh-CN": "每人最多 10 分钟，不用做 PPT，工具、作品、工作流或半途踩的坑都能讲，纯来听也完全欢迎。",
          "en": "Up to ten minutes per speaker, slides optional. Share a tool, workflow, prototype, or bug—or just come to listen."
        }
      }
    ]
  },
  {
    "id": "designing-two-hour-hands-on-workshop",
    "featured": false,
    "issueNo": "ISSUE 03",
    "category": "playbook",
    "date": "2026.11.24",
    "readTime": {
      "zh-HK": "4 分鐘",
      "zh-CN": "4 分钟",
      "en": "4 min read"
    },
    "author": {
      "zh-HK": "Lorraine（@是樹小姐）× Jun",
      "zh-CN": "Lorraine（@是树小姐）× Jun",
      "en": "Lorraine & Jun"
    },
    "statusBadge": null,
    "title": {
      "zh-HK": "兩小時零基礎實戰 Workshop：我們怎麼幫 23 個人在現場跑通第一個 AI Agent",
      "zh-CN": "两小时零基础实战 Workshop：我们怎么帮 23 个人在现场跑通第一个 AI Agent",
      "en": "Two Hours, 23 Laptops: How Beginners Ran Their First AI Agent Live"
    },
    "subtitle": {
      "zh-HK": "11 月 18 日《AI Agent 幫你幹活》實操復盤：從裝環境、配 Cursor/Codex 到帶走一個自己能用的日常工作流。",
      "zh-CN": "11 月 18 日《AI Agent 帮你干活》实操复盘：从装环境、配 Cursor/Codex 到带走一个自己能用的日常工作流。",
      "en": "Recap of our November 18 hands-on session: moving from Cursor and Codex setup to finishing one real daily task in two hours."
    },
    "excerpt": {
      "zh-HK": "很多新手卡在裝環境和第一個報錯。這場帶 23 個人開電腦鄰桌互助，兩小時跑通 AI Agent。",
      "zh-CN": "很多新手卡在装环境和第一个报错。这场带 23 个人开电脑邻桌互助，两小时跑通 AI Agent。",
      "en": "Most beginners stall at setup and error #1. Here 23 people opened laptops and debugged together to run an Agent."
    },
    "cover": {
      "type": "photo",
      "src": "/images/gallery/vol03-01-workshop-full.jpg",
      "position": "center 56%",
      "fig": "FIG.03 · 2026.11.18 · 23 LAPTOPS · CAUSEWAY BAY",
      "alt": {
        "zh-HK": "Vol.03 銅鑼灣 23 人帶電腦滿座實操 Workshop 實拍",
        "zh-CN": "Vol.03 铜锣湾 23 人带电脑满座实操 Workshop 实拍",
        "en": "23 participants with open laptops at Vol.03 Hands-On Workshop in Causeway Bay"
      }
    },
    "editionId": "vol-03",
    "relatedStage": "field-notes",
    "relatedLabel": {
      "zh-HK": "查看 02 現場檔案中的 Vol.03 實拍 →",
      "zh-CN": "查看 02 现场档案中的 Vol.03 实拍 →",
      "en": "See Vol.03 Photos in 02 Gallery →"
    },
    "blocks": [
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "前兩場辦完，我們發現一個挺現實的斷層：現場聽分享時大家覺得很有意思，但不少非技術朋友回家打開 Cursor 或 Codex，剛裝到一半就撞上終端報錯、目錄權限，或者面對空白輸入框不知道第一句該怎麼下指令，關掉窗口就放棄了。11 月 18 號週三晚，我們倆在銅鑼灣開了一場兩小時零基礎實戰 Workshop，要求每個人帶能上網的電腦來現場動手，一共坐滿了 23 個人。",
          "zh-CN": "前两场办完，我们发现一个挺现实的断层：现场听分享时大家觉得很有意思，但不少非技术朋友回家打开 Cursor 或 Codex，刚装到一半就撞上终端报错、目录权限，或者面对空白输入框不知道第一句该怎么下指令，关掉窗口就放弃了。11 月 18 号周三晚，我们俩在铜锣湾开了一场两小时零基础实战 Workshop，要求每个人带能上网的电脑来现场动手，一共坐满了 23 个人。",
          "en": "After our first two evenings, a clear gap showed up. Non-technical attendees left excited, went home, opened Cursor or Codex, and immediately hit a terminal error, a folder permission prompt, or a blank input box with no idea what to type first. On Wednesday, November 18, the two of us ran a two-hour zero-barrier Workshop in Causeway Bay where 23 people brought laptops to build live."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "前 25 分鐘專門清安裝報錯",
          "zh-CN": "前 25 分钟专门清安装报错",
          "en": "Clearing Every Setup Error in the First 25 Minutes"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "活動前我們先發了一份極簡準備清單，開場直接進安裝排雷。我們刻意把有編程經驗的朋友和零基礎新手混著排座，誰終端跳出紅字，隔壁桌直接湊過去一起看日誌、改路徑。前 25 分鐘只盯一個結果：讓每個人親眼看到 Agent 在自己電腦的文件夾裡讀寫出第一個真實文件。跨過這一步，後面整個人的狀態就會完全放開。",
          "zh-CN": "活动前我们先发了一份极简准备清单，开场直接进安装排雷。我们刻意把有编程经验的朋友和零基础新手混着排座，谁终端跳出红字，隔壁桌直接凑过去一起看日志、改路径。前 25 分钟只盯一个结果：让每个人亲眼看到 Agent 在自己电脑的文件夹里读写出第一个真实文件。跨过这一步，后面整个人的状态就会完全放开。",
          "en": "We sent a short setup checklist beforehand and spent the opening 25 minutes clearing installation issues. We seated experienced developers next to complete beginners so whenever red error text popped up, a neighbor could lean over and fix paths together. The sole goal for the first half hour was watching an Agent read and write one real file inside each person's local folder."
        }
      },
      {
        "type": "figure",
        "src": "/images/gallery/vol03-02-night-session.jpg",
        "fig": "FIG.03-B · PEER-TABLE DEBUGGING · 2026.11.18",
        "caption": {
          "zh-HK": "23 台電腦打開，遇到終端報錯就隔壁桌湊過來一起調試。",
          "zh-CN": "23 台电脑打开，遇到终端报错就隔壁桌凑过来一起调试。",
          "en": "23 laptops open in Causeway Bay as neighbors debugged terminal errors side by side."
        },
        "position": "center 48%"
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "直接拿各自最煩的日常任務來拆",
          "zh-CN": "直接拿各自最烦的日常任务来拆",
          "en": "Working Directly on Real Weekly Chores"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "環境跑通之後，每個人挑一件自己平時最耗時間的重複活來試——比如整理每週零散的週報、從多份文檔裡抽關鍵欄位，或者搭標準化的回覆模板。我們帶著大家把模糊的需求拆成三件事：要餵給它什麼原始文件、必須遵守哪些輸出規則、跑完怎麼快速驗收。卡在哪一步就舉手，我們走過去對著螢幕一起改提示詞和目錄結構。",
          "zh-CN": "环境跑通之后，每个人挑一件自己平时最耗时间的重复活来试——比如整理每周零散的周报、从多份文档里抽关键字段，或者搭标准化的回复模板。我们带着大家把模糊的需求拆成三件事：要喂给它什么原始文件、必须遵守哪些输出规则、跑完怎么快速验收。卡在哪一步就举手，我们走过去对着屏幕一起改提示词和目录结构。",
          "en": "Once local environments worked, everyone picked a repetitive chore from their actual week—compiling messy weekly notes, extracting fields across documents, or drafting repeatable templates. We broke each task into three concrete inputs: which source files to provide, which output rules to enforce, and how to verify the result. Whenever someone stalled, we walked over and adjusted prompts and folder structure directly on their screen."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "最後半小時把螢幕轉過來互相看",
          "zh-CN": "最后半小时把屏幕转过来互相看",
          "en": "Turning Screens Around in the Final 30 Minutes"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "最後半小時大家把電腦轉過來互相看剛跑通的工作流，順手把自己調順的指令存回本地文件夾。兩小時當然不可能把零基礎變成資深開發者，但它確實解決了最卡人的第一步——回去之後，電腦裡已經有一套親手跑通過的東西可以繼續改。",
          "zh-CN": "最后半小时大家把电脑转过来互相看刚跑通的工作流，顺手把自己调顺的指令存回本地文件夹。两小时当然不可能把零基础变成资深开发者，但它确实解决了最卡人的第一步——回去之后，电脑里已经有一套亲手跑通过的东西可以继续改。",
          "en": "In the last 30 minutes, people turned their laptops around to show each other what worked and saved their working prompts locally. Two hours will not turn a beginner into a senior engineer, yet everyone walked home with one working setup on their own machine they could keep iterating on."
        }
      },
      {
        "type": "figure",
        "src": "/images/gallery/vol03-03-after-chat.jpg",
        "fig": "FIG.03-C · HANDS-ON BUILD · 2026.11.18",
        "caption": {
          "zh-HK": "現場從安裝配置走到親手跑通第一個日常工作流，結束後大家繼續圍桌交流。",
          "zh-CN": "现场从安装配置走到亲手跑通第一个日常工作流，结束后大家继续围桌交流。",
          "en": "Moving from setup to a first working workflow, followed by table conversations after closing."
        },
        "position": "center 68%"
      },
      {
        "type": "quote",
        "text": {
          "zh-HK": "把現場做成交流氛圍好、零推銷、一邊學到東西一邊 have fun 的地方。",
          "zh-CN": "把现场做成交流氛围好、零推销、一边学到东西一边 have fun 的地方。",
          "en": "Keep the room warm, pitch-free, and practical—a place to learn something real and actually have fun."
        },
        "cite": {
          "zh-HK": "Lorraine（@是樹小姐）× Jun · Vol.03 現場記錄",
          "zh-CN": "Lorraine（@是树小姐）× Jun · Vol.03 现场记录",
          "en": "Lorraine & Jun · Vol.03 Workshop Notes"
        }
      },
      {
        "type": "callout",
        "label": {
          "zh-HK": "實操場的三個經驗",
          "zh-CN": "实操场的三个经验",
          "en": "WHAT WORKED IN PRACTICE"
        },
        "text": {
          "zh-HK": "前 25 分鐘集中清報錯、把有經驗的和新手混桌坐、拿參與者自己的真實工作收尾，比單向講概念有效得多。",
          "zh-CN": "前 25 分钟集中清报错、把有经验的和新手混桌坐、拿参与者自己的真实工作收尾，比单向讲概念有效得多。",
          "en": "Clear setup bugs in the first 25 minutes, mix experienced builders with beginners at every table, and finish on each person's own real task."
        }
      }
    ]
  },
  {
    "id": "vol-05-christmas-ai-commercial-film",
    "featured": false,
    "issueNo": "ISSUE 04",
    "category": "field-recap",
    "date": "2026.12.26",
    "readTime": {
      "zh-HK": "4 分鐘",
      "zh-CN": "4 分钟",
      "en": "4 min read"
    },
    "author": {
      "zh-HK": "Jun · 詩人程序員",
      "zh-CN": "Jun · 诗人程序员",
      "en": "Jun · Poet Coder"
    },
    "statusBadge": null,
    "title": {
      "zh-HK": "Vol.05 聖誕特別場：25 個人喝著熱飲，聽 @Benny王宇 拆 AI 商業短片",
      "zh-CN": "Vol.05 圣诞特别场：25 个人喝着热饮，听 @Benny王宇 拆 AI 商业短片",
      "en": "Vol.05 Holiday Special: Warm Drinks and Commercial AI Films with @BennyWangYu"
    },
    "subtitle": {
      "zh-HK": "12 月 23 日銅鑼灣聖誕限定 Workshop：從「能出片」走到「有商業價值」，逐段拆解工具串聯、成本與分鏡控制。",
      "zh-CN": "12 月 23 日铜锣湾圣诞限定 Workshop：从「能出片」走到「有商业价值」，逐段拆解工具串联、成本与分镜控制。",
      "en": "Our December 23 holiday Workshop in Causeway Bay: chaining tools, managing real costs, and controlling storyboards for commercial delivery."
    },
    "excerpt": {
      "zh-HK": "用 AI 出幾秒畫面很容易，做成商業短片卻隔著一條溝。這場聽 @Benny王宇 逐段拆工作流。",
      "zh-CN": "用 AI 出几秒画面很容易，做成商业短片却隔着一条沟。这场听 @Benny王宇 逐段拆工作流。",
      "en": "Rendering a five-second clip is easy; shipping commercial work is not. @BennyWangYu broke down his pipeline live."
    },
    "cover": {
      "type": "photo",
      "src": "/images/gallery/vol05-01-christmas-crowd.jpg",
      "fig": "FIG.05 · 2026.12.23 · 25 PAX · HOLIDAY SPECIAL",
      "alt": {
        "zh-HK": "Vol.05 銅鑼灣聖誕特別場 25 人與聖誕樹現場實拍",
        "zh-CN": "Vol.05 铜锣湾圣诞特别场 25 人与圣诞树现场实拍",
        "en": "25 people gathered beside the holiday tree at Vol.05 in Causeway Bay"
      },
      "position": "center 56%"
    },
    "editionId": "vol-05",
    "relatedStage": "field-notes",
    "relatedLabel": {
      "zh-HK": "翻看 02 現場檔案 Vol.05 實拍 →",
      "zh-CN": "翻看 02 现场档案 Vol.05 实拍 →",
      "en": "See Vol.05 Photos in 02 Gallery →"
    },
    "blocks": [
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "12 月 23 號平安夜前夕，我們在銅鑼灣備了聖誕熱飲，25 個人搬著電腦圍坐在聖誕樹旁邊。這場把 AIGC 影像創作者 @Benny王宇 請到了現場——他的創作項目累計播放互動超過 5500 萬，作品也入圍過北京國際電影節等商業短片賽事。",
          "zh-CN": "12 月 23 号平安夜前夕，我们在铜锣湾备了圣诞热饮，25 个人搬着电脑围坐在圣诞树旁边。这场把 AIGC 影像创作者 @Benny王宇 请到了现场——他的创作项目累计播放互动超过 5500 万，作品也入围过北京国际电影节等商业短片赛事。",
          "en": "On December 23, we set out warm holiday drinks in Causeway Bay as 25 people opened laptops around the Christmas tree. Our guest was AIGC filmmaker @BennyWangYu, whose projects have passed 55M+ views and engagements and reached commercial short-film competitions including the Beijing International Film Festival."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "從「能出片」到「有商業價值」，中間卡在哪一截",
          "zh-CN": "从「能出片」到「有商业价值」，中间卡在哪一截",
          "en": "What Sits Between Generating Clips and Shipping Commercial Work"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "現在拿 AI 生成幾秒炫酷畫面早就很容易，但真接到商業短片需求，難點往往在從「能出片」到「客戶願意買單」中間那一截。Benny 直接打開自己做過的真實商業項目，把整條製作鏈路一段一段拉給大家看，從腳本情緒曲線講到每個鏡頭怎麼保證人物和光影一致。",
          "zh-CN": "现在拿 AI 生成几秒炫酷画面早就很容易，但真接到商业短片需求，难点往往在从「能出片」到「客户愿意买单」中间那一截。Benny 直接打开自己做过的真实商业项目，把整条制作链路一段一段拉给大家看，从脚本情绪曲线讲到每个镜头怎么保证人物和光影一致。",
          "en": "Generating a striking five-second clip takes minutes now, yet fulfilling a real client brief breaks down in the gap between generating footage and delivering commercial value. Benny opened his own finished commercial projects on the big screen and walked through the workflow step by step—from emotional script pacing to keeping characters and lighting consistent across cuts."
        }
      },
      {
        "type": "figure",
        "src": "/images/gallery/vol05-04-wide-workshop.jpg",
        "fig": "FIG.05-B · SCREENING & PACING BREAKDOWN",
        "caption": {
          "zh-HK": "現場放映商業短片原片，逐段拆解鏡頭節拍與敘事結構。",
          "zh-CN": "现场放映商业短片原片，逐段拆解镜头节拍与叙事结构。",
          "en": "Screening commercial AI short films live to break down shot pacing and narrative structure."
        },
        "position": "center 52%"
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "現場重點拆的三個實際問題",
          "zh-CN": "现场重点拆的三个实际问题",
          "en": "Three Practical Questions Broken Down Live"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "整場討論主要圍繞三個做項目繞不開的問題展開。工具之間怎麼串聯，決定了一條片子能不能從隨機碰運氣變成可控流水線；成本帳怎麼算，決定了時間、算力和返工該壓在哪些關鍵鏡頭上，哪些次要畫面要果斷止損；最後才回到商業標準本身——畫面好看只算基本功，故事講清楚、情緒接得上、符合客戶的傳播目標，項目才算真正立得住。",
          "zh-CN": "整场讨论主要围绕三个做项目绕不开的问题展开。工具之间怎么串联，决定了一条片子能不能从随机碰运气变成可控流水线；成本账怎么算，决定了时间、算力和返工该压在哪些关键镜头上，哪些次要画面要果断止损；最后才回到商业标准本身——画面好看只算基本功，故事讲清楚、情绪接得上、符合客户的传播目标，项目才算真正立得住。",
          "en": "The session centered on three operational questions every real brief runs into: how to chain tools so production moves from luck to a repeatable pipeline; how to budget time, compute, and revisions so effort goes to hero shots while secondary frames stop early; and what commercial value actually requires—clean visuals are baseline, while clear storytelling and meeting the brief's communication goal are what hold the project up."
        }
      },
      {
        "type": "figure",
        "src": "/images/gallery/vol05-06-benny-workflow.jpg",
        "fig": "FIG.05-C · STORYBOARD & NARRATIVE STRUCTURE",
        "caption": {
          "zh-HK": "大屏拆解商業敘事結構與分鏡控制方法。",
          "zh-CN": "大屏拆解商业叙事结构与分镜控制方法。",
          "en": "Breaking down commercial narrative arcs and storyboard control on screen."
        },
        "position": "center 45%"
      },
      {
        "type": "quote",
        "text": {
          "zh-HK": "單個工具怎麼出片不難，難的是從「能出片」走到「有商業價值」中間那一截。",
          "zh-CN": "单个工具怎么出片不难，难的是从「能出片」走到「有商业价值」中间那一截。",
          "en": "Getting a single model to render is easy; the real craft sits between generating clips and delivering commercial value."
        },
        "cite": {
          "zh-HK": "Vol.05 聖誕特別場現場記錄 · 2026.12.23",
          "zh-CN": "Vol.05 圣诞特别场现场记录 · 2026.12.23",
          "en": "Notes from Vol.05 Holiday Special · Dec 23, 2026"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "講完之後 Benny 被大家圍著問了很久，大多是各自手頭視頻項目的具體卡點，熱飲也跟著續了幾輪。算上這場，群島在 2026 年一共辦了五期，累計 139 人次。節後週三晚的活動會繼續辦下去。",
          "zh-CN": "讲完之后 Benny 被大家围着问了很久，大多是各自手头视频项目的具体卡点，热饮也跟着续了几轮。算上这场，群岛在 2026 年一共办了五期，累计 139 人次。节后周三晚的活动会继续办下去。",
          "en": "After the talk, a group stayed crowded around Benny troubleshooting their own video projects while holiday drinks got refilled. With this session, Qundao closed 2026 at five editions and 139 cumulative check-ins. Our Wednesday sessions will pick right back up after the holidays."
        }
      },
      {
        "type": "callout",
        "label": {
          "zh-HK": "2026 五期存檔",
          "zh-CN": "2026 五期存档",
          "en": "2026 ARCHIVE"
        },
        "text": {
          "zh-HK": "Vol.01（24 人）→ Vol.02（33 人）→ Vol.03（23 人）→ Vol.04（34 人）→ Vol.05（25 人），共 139 人次。2027 年繼續折騰。",
          "zh-CN": "Vol.01（24 人）→ Vol.02（33 人）→ Vol.03（23 人）→ Vol.04（34 人）→ Vol.05（25 人），共 139 人次。2027 年继续折腾。",
          "en": "Vol.01 (24) · Vol.02 (33) · Vol.03 (23) · Vol.04 (34) · Vol.05 (25) — 139 cumulative check-ins in 2026. More builds ahead in 2027."
        }
      }
    ]
  }
];
