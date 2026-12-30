/**
 * Qundao · Articles Data Source (/journal)
 * Plan B · 5 Trilingual First-Person Host Articles (ISSUE 00–04)
 * Synced verbatim from QA-approved journal-v2-articles.json.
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
    "zh-HK": "主理人第一人稱專欄：趁週三夜裡桌上的熱飲還沒涼，記下銅鑼灣的真故事、真踩坑與正在跑的工作流。",
    "zh-CN": "主理人第一人称专栏：趁周三夜里桌上的热饮还没凉，记下铜锣湾的真故事、真踩坑与正在跑的工作流。",
    "en": "First-person notes from our hosts—capturing the real stories, honest detours, and live workflows from Wednesday nights in Causeway Bay."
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
      "zh-HK": "5 分鐘",
      "zh-CN": "5 分钟",
      "en": "5 min read"
    },
    "author": {
      "zh-HK": "Jun · 詩人程序員",
      "zh-CN": "Jun · 诗人程序员",
      "en": "Jun · Poet Coder"
    },
    "statusBadge": null,
    "title": {
      "zh-HK": "為什麼在 AI 時代，我要在香港做一座「群島」？",
      "zh-CN": "为什么在 AI 时代，我要在香港做一座「群岛」？",
      "en": "Why I Started Building an \"Archipelago\" in Hong Kong in the Age of AI"
    },
    "subtitle": {
      "zh-HK": "從第一場擔心冷場的 24 人週三夜，到五期累計 139 人次，為什麼我們剛把名字精簡成「群島｜Qundao」。",
      "zh-CN": "从第一场担心冷场的 24 人周三夜，到五期累计 139 人次，为什么我们刚把名字精简成「群岛｜Qundao」。",
      "en": "From a nervous 24-person first night to 139 cumulative check-ins across five editions—and why we simplified our name to Qundao."
    },
    "excerpt": {
      "zh-HK": "一開始真沒什麼大棋，就是憋不住了：香港每天用 AI 寫代碼、做自媒體的人不少，下班卻各自縮在螢幕前像一座座孤島。找不到組織，乾脆自己在銅鑼灣支張桌子開局。",
      "zh-CN": "一开始真没什么大棋，就是憋不住了：香港每天用 AI 写代码、做自媒体的人不少，下班却各自缩在屏幕前像一座座孤岛。找不到组织，干脆自己在铜锣湾支张桌子开局。",
      "en": "There was no grand strategy—I was just restless. Plenty of people in Hong Kong build with AI every day, yet after work everyone sits alone behind a screen. So I found a table in Causeway Bay."
    },
    "cover": {
      "type": "photo",
      "src": "/images/event-after-chat.jpg",
      "fig": "FIG.00 · CAUSEWAY BAY · HONG KONG",
      "alt": {
        "zh-HK": "香港銅鑼灣群島散場後圍桌深聊實拍",
        "zh-CN": "香港铜锣湾群岛散场后围桌深聊实拍",
        "en": "Late-night table conversations after a Qundao gathering in Causeway Bay"
      }
    },
    "relatedStage": "manifesto",
    "relatedLabel": {
      "zh-HK": "閱讀 01 品牌宣言與幾句約定 →",
      "zh-CN": "阅读 01 品牌宣言与几句约定 →",
      "en": "Read 01 Manifesto & Quiet Rules →"
    },
    "blocks": [
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "說實話，一開始真沒畫過什麼大餅，純粹是自己憋不住了。在香港生活過一段時間的人大概都懂那種感覺：這座城市商業密度極高，寫字樓裡每天拿 AI 寫代碼、做內容、改工作流的年輕人其實並不少，但一到下班，大家各自關上電腦縮回屏幕後面，像一座座互相收不到訊號的孤島。對剛來香港打拚的年輕人來說，那種孤獨感尤其具體。既然找不到一個不端架子、能直接聊真問題的地方，我乾脆自己在銅鑼灣找了張桌子開局。",
          "zh-CN": "说实话，一开始真没画过什么大饼，纯粹是自己憋不住了。在香港生活过一段时间的人大概都懂那种感觉：这座城市商业密度极高，写字楼里每天拿 AI 写代码、做内容、改工作流的年轻人其实并不少，但一到下班，大家各自关上电脑缩回屏幕后面，像一座座互相收不到信号的孤岛。对刚来香港打拼的年轻人来说，那种孤独感尤其具体。既然找不到一个不端架子、能直接聊真问题的地方，我干脆自己在铜锣湾找了张桌子开局。",
          "en": "To be honest, there was no grand master plan—I was just tired of feeling stuck behind a screen. Anyone who has lived in Hong Kong knows the paradox: the city is impossibly dense with talent, and plenty of young builders here use AI every day for code, media, and operations. Yet once work ends, everyone retreats into their own window like isolated islands out of radio range. Since I couldn't find a room without stiff small talk, I grabbed a table in Causeway Bay and started one."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "第一場其實心裡挺虛，結果聊了四個鐘頭",
          "zh-CN": "第一场其实心里挺虚，结果聊了四个钟头",
          "en": "A Nervous First Night That Stretched Four Hours"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "10 月 21 號辦第一期之前，我心裡其實一直在打鼓，怕冷場、怕大家互相換完名片就陷入尷尬沉默。結果推門進來整整 24 個人——金融、法律、IT、教育、電影、電商、品牌、自媒體全撞在了同一張桌前。我當場把自己日常在用的剪視頻 Skill 開源了出來，原本說好十點收尾，結果誰都不想走，端著杯子硬是從工作流聊到人生選擇，一路聊滿了四個鐘頭。",
          "zh-CN": "10 月 21 号办第一期之前，我心里其实一直在打鼓，怕冷场、怕大家互相换完名片就陷入尴尬沉默。结果推门进来整整 24 个人——金融、法律、IT、教育、电影、电商、品牌、自媒体全撞在了同一张桌前。我当场把自己日常在用的剪视频 Skill 开源了出来，原本说好十点收尾，结果谁都不想走，端着杯子硬是从工作流聊到人生选择，一路聊满了四个钟头。",
          "en": "Before our first Wednesday on October 21, I was genuinely nervous nobody would show up—or worse, that everyone would swap polite LinkedIn nods and leave early. Instead, 24 people walked in across finance, law, software, education, film, e-commerce, branding, and media. I open-sourced my video-editing Skill on the spot, and nobody wanted to pack up. We kept talking across workflows and life choices for four straight hours."
        }
      },
      {
        "type": "figure",
        "src": "/images/event-issue-01.jpg",
        "fig": "FIG.00-B · 2026.10.21 · ISSUE 01 · CAUSEWAY BAY",
        "caption": {
          "zh-HK": "2026 年 10 月 21 日創刊首期：24 位陌生人在銅鑼灣點亮第一盞週三燈火。",
          "zh-CN": "2026 年 10 月 21 日创刊首期：24 位陌生人在铜锣湾点亮第一盏周三灯火。",
          "en": "October 21, 2026: 24 strangers lighting up our very first Wednesday night in Causeway Bay."
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "就這樣一場接著一場，不知不覺滾到了五期、累計 139 人次：雙十一晚上 33 個人擠在一起聽 7 位狠人開麥，11 月 18 號 23 個人扛著電腦滿座跑通第一個 Agent，12 月初 34 個人一口氣拆完 8 套硬核真實系統，再到平安夜前夕 25 個人捧著聖誕熱飲拉片拆解 AI 商業短片。最讓我開心的還不是滿座，而是越來越多人變成了回頭客，甚至在桌邊找到了合作搭子和真朋友。",
          "zh-CN": "就这样一场接着一场，不知不觉滚到了五期、累计 139 人次：双十一晚上 33 个人挤在一起听 7 位狠人开麦，11 月 18 号 23 个人扛着电脑满座跑通第一个 Agent，12 月初 34 个人一口气拆完 8 套硬核真实系统，再到平安夜前夕 25 个人捧着圣诞热饮拉片拆解 AI 商业短片。最让我开心的还不是满座，而是越来越多人变成了回头客，甚至在桌边找到了合作搭子和真朋友。",
          "en": "One Wednesday snowballed into five editions and 139 cumulative check-ins: 33 people packed in for seven open-mic builders on November 11, 23 beginners bringing laptops to ship their first Agent a week later, 34 people unpacking eight production workflows in early December, and 25 of us holding warm holiday drinks on December 23 to deconstruct commercial AI films. Better than full rooms is watching first-timers turn into regulars, collaborators, and actual friends."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "為什麼我們剛把名字精簡成「群島｜Qundao」",
          "zh-CN": "为什么我们刚把名字精简成「群岛｜Qundao」",
          "en": "Why We Simplified Our Name to Qundao"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "就在年底，我們把名字正式精簡成了「群島｜Qundao」，並且刻意不把 AI 寫進名字裡。原因很簡單：我們因 AI 結緣，但絕不想把自己鎖死在 AI 裡。現在模型幾乎每週都在刷新，智能本身越來越廉價，這座城市最不缺的就是又一場販賣焦慮的課，或者交換名片卻沒下文的商務應酬。在這個時代，真正稀缺的反而是人與人之間高質量的真實連結——願意聽你聊奇思妙想、陪你把半成品往前推一步的同行者。",
          "zh-CN": "就在年底，我们把名字正式精简成了「群岛｜Qundao」，并且刻意不把 AI 写进名字里。原因很简单：我们因 AI 结缘，但绝不想把自己锁死在 AI 里。现在模型几乎每周都在刷新，智能本身越来越廉价，这座城市最不缺的就是又一场贩卖焦虑的课，或者交换名片却没下文的商务应酬。在这个时代，真正稀缺的反而是人与人之间高质量的真实连接——愿意听你聊奇思妙想、陪你把半成品往前推一步的同行者。",
          "en": "Right before the year closed, we simplified our name to Qundao—deliberately leaving \"AI\" out of it. AI brought us to the same table, yet we refuse to lock ourselves inside a single tech wave. Models refresh almost weekly and raw intelligence keeps getting cheaper. What remains genuinely scarce in this city is real human connection and bonding—peers who listen to half-baked ideas without ego and help you push them forward."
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
          "zh-HK": "為什麼要寫這本手記，以及 2027 想怎麼玩",
          "zh-CN": "为什么要写这本手记，以及 2027 想怎么玩",
          "en": "Why Keep These Notes, and What Comes in 2027"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "每個人本來都是一座獨立思考的島，聚在一起才成了群島。面向 2027，除了繼續把開放麥和實戰 Workshop 辦好玩，我們也想支持更多熱心、會玩的朋友成為自己的「島主」，把小飯局、細分專題實驗一起玩起來。至於這個手記頻道，我沒打算把它端成一本正經的行業刊物，只是想趁週三散場杯子還沒涼，把現場那些真故事、真踩坑和真工作流趁熱記下來——哪怕你那晚沒趕上，也能隔著屏幕感受到這張桌子的溫度。",
          "zh-CN": "每个人本来都是一座独立思考的岛，聚在一起才成了群岛。面向 2027，除了继续把开放麦和实战 Workshop 办好玩，我们也想支持更多热心、会玩的朋友成为自己的「岛主」，把小饭局、细分专题实验一起玩起来。至于这个手记频道，我没打算把它端成一本正经的行业刊物，只是想趁周三散场杯子还没凉，把现场那些真故事、真踩坑和真工作流趁热记下来——哪怕你那晚没赶上，也能隔着屏幕感受到这张桌子的温度。",
          "en": "Every person starts as an independent island; together we form an archipelago. Heading into 2027, alongside our Open Mics and hands-on Workshops, we want to back more curious regulars to host their own small dinners and niche experiments as \"island hosts.\" As for this journal, I am not trying to run a stiff industry magazine. I just want to write down the real stories, bugs, and workflows while the mugs on our Wednesday table are still warm."
        }
      },
      {
        "type": "callout",
        "label": {
          "zh-HK": "寫在最後",
          "zh-CN": "写在最后",
          "en": "A NOTE FROM JUN"
        },
        "text": {
          "zh-HK": "如果你也在香港親手折騰 AI 工具、寫工作流，或者單純想找一群不端架子的同齡人聊聊真問題，隨時可以從 04 連結頁找到我。",
          "zh-CN": "如果你也在香港亲手折腾 AI 工具、写工作流，或者单纯想找一群不端架子的同龄人聊聊真问题，随时可以从 04 连接页找到我。",
          "en": "If you are tinkering with AI workflows in Hong Kong—or simply want a low-ego table to talk through real problems—drop by 04 Connect anytime."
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
      "zh-HK": "Vol.04 現場復盤：34 人銅鑼灣之夜，8 個跨行業狠人到底怎麼用 AI？",
      "zh-CN": "Vol.04 现场复盘：34 人铜锣湾之夜，8 个跨行业狠人到底怎么用 AI？",
      "en": "Vol.04 Recap: 34 People in Causeway Bay, and 8 Wildly Practical AI Systems"
    },
    "subtitle": {
      "zh-HK": "12 月 2 日週三晚不許唸模型發佈會：法律、保險、珠寶實業、算法與醫藥投研輪番切屏，亮出每天真正在跑的家底。",
      "zh-CN": "12 月 2 日周三晚不许念模型发布会：法律、保险、珠宝实业、算法与医药投研轮番切屏，亮出每天真正在跑的家底。",
      "en": "Dec 2 in Causeway Bay with zero benchmark talk: eight practitioners across law, insurance, jewelry, ML, and biotech opened the systems they actually run every day."
    },
    "excerpt": {
      "zh-HK": "從罵老闆吐槽變選題的 Notion 底座、純聊天做出實體景德鎮桌遊、停掉舊 ERP 的珠寶系統，到管 17 個 Bot 的「組長制」和我開源的 14 頁人生投研 Skill，這晚含金量高到離譜。",
      "zh-CN": "从骂老板吐槽变选题的 Notion 底座、纯聊天做出实体景德镇桌游、停掉旧 ERP 的珠宝系统，到管 17 个 Bot 的「组长制」和我开源的 14 页人生投研 Skill，这晚含金量高到离谱。",
      "en": "From a Notion life OS and a zero-code Jingdezhen board game to replacing a legacy jewelry ERP, managing 17 bots like a real company, and my open-source Life Quant Skill."
    },
    "cover": {
      "type": "photo",
      "src": "/images/gallery/vol04-01-full-crowd-wide.jpg",
      "fig": "FIG.04 · CAUSEWAY BAY · 34 PAX · VOL.04 OPEN MIC",
      "alt": {
        "zh-HK": "Vol.04 銅鑼灣 34 人滿座現場實拍",
        "zh-CN": "Vol.04 铜锣湾 34 人满座现场实拍",
        "en": "Full house of 34 builders at Vol.04 in Causeway Bay"
      }
    },
    "relatedStage": "field-notes",
    "relatedLabel": {
      "zh-HK": "翻看 02 現場檔案全部實拍 →",
      "zh-CN": "翻看 02 现场档案全部实拍 →",
      "en": "Browse Full 02 Gallery →"
    },
    "blocks": [
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "12 月 2 號週三晚，銅鑼灣的房間被 34 個人坐得滿滿當當。這晚我們只定了一條規矩：每人 10 分鐘開放麥，不許複述模型發佈會新聞，直接切屏看你每天真正在跑的系統。散場後我走在銅鑼灣街頭吹著夜風，腦子裡只有一個念頭——原來這座城市裡，藏著這麼多不聲不響親手造輪子的狠人。",
          "zh-CN": "12 月 2 号周三晚，铜锣湾的房间被 34 个人坐得满满当当。这晚我们只定了一条规矩：每人 10 分钟开放麦，不许复述模型发布会新闻，直接切屏看你每天真正在跑的系统。散场后我走在铜锣湾街头吹着夜风，脑子里只有一个念头——原来这座城市里，藏着这么多不声不响亲手造轮子的狠人。",
          "en": "On Wednesday, December 2, 34 people packed into our Causeway Bay room. We had one simple rule for the night: ten minutes per speaker, no reciting model release notes—just share your screen and show what actually runs in your daily life. Walking out into the Causeway Bay breeze afterward, I had only one thought: Hong Kong is quietly full of serious builders."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "把生活接進系統，但絕不當數據的奴隸",
          "zh-CN": "把生活接进系统，但绝不当数据的奴隶",
          "en": "Wiring Life into Systems Without Becoming a Slave to Data"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "開場是一位熱愛長跑、做法律的朋友。她把 Notion 當作唯一底層數據庫，手機微信隨手語音、公司網頁端和個人電腦工具三端打通。最好玩的是她舉的例子——上班想罵老闆時的吐槽能自動沉澱成公眾號選題，跟家人吵架後 AI 還能翻日程幫自己揪出背後真正的工作壓力源。但她最後那句提醒特別清醒：系統一定要留足冗餘，別把自己變成數據的奴隸，美好的意外才會發生。",
          "zh-CN": "开场是一位热爱长跑、做法律的朋友。她把 Notion 当作唯一底层数据库，手机微信随手语音、公司网页端和个人电脑工具三端打通。最好玩的是她举的例子——上班想骂老板时的吐槽能自动沉淀成公众号选题，跟家人吵架后 AI 还能翻日程帮自己揪出背后真正的工作压力源。但她最后那句提醒特别清醒：系统一定要留足冗余，别把自己变成数据的奴隶，美好的意外才会发生。",
          "en": "First up was a friend working in law who loves long-distance running. She wired mobile voice notes, browser tools at work, and local apps into one Notion database. My favorite detail: venting about work automatically turned into essay drafts, and after a family argument her AI cross-checked her calendar to pinpoint the real work-stress trigger underneath. Yet her closing line grounded the whole room: leave slack in your system, or you become a slave to your own metrics."
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "輪到我自己上台時，我先讓大家舉手：「手動記帳堅持過兩週的舉個手？」台下寥寥無幾。作為重度 P 人加輕度 ADHD，我坦白自己從沒撐過三天，之前認真寫過一個畫滿餅圖的記帳網頁，做完親手刪了——因為看完除了焦慮兩分鐘毫無用處。後來我乾脆開源了「AI 人生投研（Life Quant）」Skill：約定八達通只刷吃飯和公交，把信用卡郵件帳單直接扔給 AI——做投研不是做審計，允許 1% 噪聲就能換來零手動記帳，一鍵吐出 14 頁個人 FIRE 量化研報。算完直接治好省錢焦慮：平時喝咖啡奶茶每月多花幾千塊，其實只晚退休 0.44 年；但如果不靠成長和複利漲薪，要多幹整整 12 年！",
          "zh-CN": "轮到我自己上台时，我先让大家举手：「手动记账坚持过两周的举个手？」台下寥寥无几。作为重度 P 人加轻度 ADHD，我坦白自己从没撑过三天，之前认真写过一个画满饼图的记账网页，做完亲手删了——因为看完除了焦虑两分钟毫无用处。后来我干脆开源了「AI 人生投研（Life Quant）」Skill：约定八达通只刷吃饭和公交，把信用卡邮件账单直接扔给 AI——做投研不是做审计，允许 1% 噪声就能换来零手动记账，一键吐出 14 页个人 FIRE 量化研报。算完直接治好省钱焦虑：平时喝咖啡奶茶每月多花几千块，其实只晚退休 0.44 年；但如果不靠成长和复利涨薪，要多干整整 12 年！",
          "en": "When it was my turn, I asked for a show of hands: who had survived two weeks of manual expense tracking? Barely anyone raised a hand. As an incurable improviser with mild ADHD, I never lasted three days—I even built a gorgeous pie-chart tracker once and deleted it because it only gave me two minutes of guilt. So I open-sourced my \"Life Quant\" Skill: keep my Octopus card strictly for food and transit, feed credit-card statement emails straight to AI, and trade 1% noise for zero manual entry. The resulting 14-page FIRE report cured my penny-pinching instantly: extra coffee and milk tea each month delays retirement by 0.44 years, whereas letting income growth stall costs 12 full years."
        }
      },
      {
        "type": "figure",
        "src": "/images/gallery/vol04-04-life-quant.jpg",
        "fig": "FIG.04-B · LIFE QUANT SKILL · LIVE DEMO",
        "caption": {
          "zh-HK": "現場演示「AI 人生投研（Life Quant）」Skill：別只給市場寫研報，也給自己的人生跑一次回測。",
          "zh-CN": "现场演示「AI 人生投研（Life Quant）」Skill：别只给市场写研报，也给自己的人生跑一次回测。",
          "en": "Demoing the open-source Life Quant Skill live: don't only write research reports for the market—run a backtest on your own life."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "最讓人拍案的落地，好多來自非程序員",
          "zh-CN": "最让人拍案的落地，好多来自非程序员",
          "en": "The Wildest Builds Didn't Even Come from Software Engineers"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "當晚最炸場的幾個案例都在軟件圈之外。一位在香港做保險的朋友完全零代碼、自稱連瓷器都不懂，從天天追新工具的焦慮裡抽身，把工具鏈收斂到「分析 + 執行 + 美術」三件套，甚至摸索出手機關屏後台驅動 4 個免費帳號批量出圖——純靠聊天就把涵蓋 7 個角色、60 種瓷器色系的景德鎮文化實體桌遊做出來打樣，一路殺進「AI+」比賽決賽開始孵化。",
          "zh-CN": "当晚最炸场的几个案例都在软件圈之外。一位在香港做保险的朋友完全零代码、自称连瓷器都不懂，从天天追新工具的焦虑里抽身，把工具链收敛到「分析 + 执行 + 美术」三件套，甚至摸索出手机关屏后台驱动 4 个免费账号批量出图——纯靠聊天就把涵盖 7 个角色、60 种瓷器色系的景德镇文化实体桌游做出来打样，一路杀进「AI+」比赛决赛开始孵化。",
          "en": "Some of the night's biggest jaw-drops came completely outside software engineering. A friend in Hong Kong insurance—zero coding background, self-admitted porcelain novice—ditched tool FOMO, narrowed down to an analysis-execution-art trio, and even ran four free accounts in the background with his phone screen off. Purely through conversation, he designed and physically prototyped a Jingdezhen ceramics board game with 7 characters and 60 glaze palettes—now a finalist entering incubation."
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "另一位水貝做了二十多年黃金珠寶的實業二代更硬核。家裡約 70 人的公司原本用著兩套界面停留在上個世紀的舊軟件，按加密狗人頭每年交 5 萬，認一筆 5 萬貨款要業務、財務、錄單跑三趟等一整天。他借鑒 Palantir 本體論梳理業務規則和欄位映射，從 0 到 1 重構出財務加進銷存一體化系統，直接把舊 ERP 停掉了——現在員工在聊天框發張收款截圖選好客戶就能秒沖帳，問一句「今日經營情況」直接吐真數據，還針對高客單珠寶做了全操作留痕與異常監控。同場 Lorraine（@是樹小姐）則專治 AI 視頻「開盲盒」：15 秒廣告先拆前 5 秒痛點、中 5 秒氛圍、後 5 秒行動引導，再在無限畫布逐幕鎖定視覺資產圖，哪幕不滿意就只換哪幕，省 Token 又不推倒重來。",
          "zh-CN": "另一位水贝做了二十多年黄金珠宝的实业二代更硬核。家里约 70 人的公司原本用着两套界面停留在上个世纪的旧软件，按加密狗人头每年交 5 万，认一笔 5 万货款要业务、财务、录单跑三趟等一整天。他借鉴 Palantir 本体论梳理业务规则和字段映射，从 0 到 1 重构出财务加进销存一体化系统，直接把旧 ERP 停掉了——现在员工在聊天框发张收款截图选好客户就能秒冲账，问一句「今日经营情况」直接吐真数据，还针对高客单珠宝做了全操作留痕与异常监控。同场 Lorraine（@是树小姐）则专治 AI 视频「开盲盒」：15 秒广告先拆前 5 秒痛点、中 5 秒氛围、后 5 秒行动引导，再在无限画布逐幕锁定视觉资产图，哪幕不满意就只换哪幕，省 Token 又不推倒重来。",
          "en": "Then a second-generation builder from a 70-person Shuibei gold and jewelry business blew the roof off. Their company used to pay RMB 50k a year for two clunky legacy tools where confirming a single payment took three departments and a full day. Borrowing Palantir's ontology mindset, he mapped every business rule from scratch, built a unified finance-and-inventory system, and shut down the old ERP completely—staff now drop a payment screenshot into chat to reconcile instantly, with full audit trails. Alongside him, Lorraine (@Shu) showed how to stop gambling on AI video prompts: break a 15-second ad into hook, mood, and call-to-action beats, lock visual assets frame by frame on an infinite canvas, and redo only the single shot that misses."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "工程深水區：管 17 個 Bot、造數字員工，和給 AI 立鐵律",
          "zh-CN": "工程深水区：管 17 个 Bot、造数字员工，和给 AI 立铁律",
          "en": "Deep Engineering: Managing 17 Bots, Meta-Agents, and One Coding Rule"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "壓軸的三位工程與投研朋友，把「怎麼真正管住 AI」講透了。一位做算法的工程師把 17 個 AI 當成一家真公司來管——發現 Bot 一多根本聊不過來，乾脆分組推選「組長 Bot」，自己只對接組長；定下兩條死規矩：「幹活的不能審自己」「每次返工復盤必寫成 Skill」，還按模型性格配崗（嘴最像人的對外溝通、摳得細的寫後端、穩的審方案），被雲機房 403 逼得乾脆拿家裡常開主機跑開源底座，連平台訂閱費都省了。",
          "zh-CN": "压轴的三位工程与投研朋友，把「怎么真正管住 AI」讲透了。一位做算法的工程师把 17 个 AI 当成一家真公司来管——发现 Bot 一多根本聊不过来，干脆分组推选「组长 Bot」，自己只对接组长；定下两条死规矩：「干活的不能审自己」「每次返工复盘必写成 Skill」，还按模型性格配岗（嘴最像人的对外沟通、抠得细的写后端、稳的审方案），被云机房 403 逼得干脆拿家里常开主机跑开源底座，连平台订阅费都省了。",
          "en": "The final three technical talks nailed what it actually takes to govern AI. An ML engineer ran 17 bots like a real company: once direct management broke down, he appointed squad-lead bots, cast models by temperament (natural tone for comms, meticulous ones for backend, steady ones for review), and enforced two iron rules—the maker never reviews its own work, and every post-mortem becomes a Skill. When cloud IPs hit 403 blocks, he moved the open-source stack onto an always-on home machine."
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "另一位在港待了 15 年的全職程序員先用「Model → Harness → Agent」三層給全場降了降火，自嘲現在連 AI 寫的代碼都快看不懂，乾脆用元 Bot 批量造數字員工（比如每週一三五早九點自動巡檢招聘網），但最後一句話戳中所有人：省下來的時間堅決不拿去繼續捲，全部還給現實生活。壓軸的賣方醫藥投研朋友同樣被雲 IP 封禁逼得在團隊本地 Mac mini 上養了兩個月專屬終端，自動輪詢藥企官網、FDA 與中國藥監局，點開臨床進展就能彈出競品對比與美股盤前猛漲 15% 的異動；最逗的是他吐槽 AI 太「嚴謹」，為個新聞郵件提醒擅自疊了 5 到 8 層校驗結果郵件死活發不出去，血淚總結一條鐵律：永遠先讓 AI 講清方案，確認後再寫代碼。",
          "zh-CN": "另一位在港待了 15 年的全职程序员先用「Model → Harness → Agent」三层给全场降了降火，自嘲现在连 AI 写的代码都快看不懂，干脆用元 Bot 批量造数字员工（比如每周一三五早九点自动巡检招聘网），但最后一句话戳中所有人：省下来的时间坚决不拿去继续卷，全部还给现实生活。压轴的卖方医药投研朋友同样被云 IP 封禁逼得在团队本地 Mac mini 上养了两个月专属终端，自动轮询药企官网、FDA 与中国药监局，点开临床进展就能弹出竞品对比与美股盘前猛涨 15% 的异动；最逗的是他吐槽 AI 太「严谨」，为个新闻邮件提醒擅自叠了 5 到 8 层校验结果邮件死活发不出去，血泪总结一条铁律：永远先让 AI 讲清方案，确认后再写代码。",
          "en": "Next, a 15-year Hong Kong veteran developer cooled everyone's hype with a clean \"Model → Harness → Agent\" breakdown, joked that he can barely read his own AI-written code anymore, and uses a meta-bot to spin up digital workers—like one checking job boards every Monday, Wednesday, and Friday at 9 a.m. His rule hit home: never reinvest saved hours into more grinding; give them back to real life. Closing the night, a sell-side biotech analyst showed the local Mac mini terminal his team raised for two months to poll pharma filings, FDA, and NMPA updates alongside 15% pre-market moves—and laughed about the bug where AI over-engineered 5 to 8 validation layers on a simple email alert until nothing could send. His lesson: always approve the plan before letting AI write a line of code."
        }
      },
      {
        "type": "quote",
        "text": {
          "zh-HK": "系統必須留足冗餘，別把自己變成數據的奴隸；省下來的時間也別拿去繼續捲，全部還給現實生活。",
          "zh-CN": "系统必须留足冗余，别把自己变成数据的奴隶；省下来的时间也别拿去继续卷，全部还给现实生活。",
          "en": "Leave slack in your systems so you don't become a slave to data—and give the hours you save back to real life, not another grind."
        },
        "cite": {
          "zh-HK": "Vol.04 銅鑼灣現場最戳心兩句話 · 2026.12.02",
          "zh-CN": "Vol.04 铜锣湾现场最戳心两句话 · 2026.12.02",
          "en": "Two lines that stopped the room at Vol.04 · Dec 2, 2026"
        }
      },
      {
        "type": "figure",
        "src": "/images/gallery/vol04-02-packed-audience.jpg",
        "fig": "FIG.04-C · VOL.04 · CROSS-INDUSTRY Q&A",
        "caption": {
          "zh-HK": "34 人坐滿銅鑼灣現場，跨行業追問此起彼伏。",
          "zh-CN": "34 人坐满铜锣湾现场，跨行业追问此起彼伏。",
          "en": "34 builders packed wall to wall as cross-industry questions kept flying."
        }
      },
      {
        "type": "callout",
        "label": {
          "zh-HK": "隱私與脫敏說明",
          "zh-CN": "隐私与脱敏说明",
          "en": "PRIVACY NOTE"
        },
        "text": {
          "zh-HK": "當晚多位分享者來自金融、法律、保險與醫藥等受監管行業，這篇手記已隱去所有機構名稱與個人敏感細節，只留下能啟發同路人的真實思路。",
          "zh-CN": "当晚多位分享者来自金融、法律、保险与医药等受监管行业，这篇手记已隐去所有机构名称与个人敏感细节，只留下能启发同路人的真实思路。",
          "en": "Because several speakers work in regulated industries across finance, law, insurance, and healthcare, all employer names and sensitive details are omitted here—preserving only the ideas worth sharing."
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
      "zh-HK": "5 分鐘",
      "zh-CN": "5 分钟",
      "en": "5 min read"
    },
    "author": {
      "zh-HK": "Jun · 詩人程序員",
      "zh-CN": "Jun · 诗人程序员",
      "en": "Jun · Poet Coder"
    },
    "statusBadge": null,
    "title": {
      "zh-HK": "Vol.02 首次開放麥：雙十一不狂歡，33 個人在銅鑼灣聽 7 位狠人「野路子」實戰",
      "zh-CN": "Vol.02 首次开放麦：双十一不狂欢，33 个人在铜锣湾听 7 位狠人「野路子」实战",
      "en": "Vol.02 Open Mic: Skipping Singles' Day for 7 Unfiltered AI Demos in Causeway Bay"
    },
    "subtitle": {
      "zh-HK": "取消講台、免 PPT，7 位跨行業玩家輪番搶麥：從 Grok Bot 自動海投、博彩概率建模到自研 AI 心理健康應用與 FDE 一線實戰。",
      "zh-CN": "取消讲台、免 PPT，7 位跨行业玩家轮番抢麦：从 Grok Bot 自动海投、博彩概率建模到自研 AI 心理健康应用与 FDE 一线实战。",
      "en": "No stage, slides optional, and seven wildly different demos: automated job hunting with Grok Bot, probability modeling, a homemade mental-health app, and frontline FDE lessons."
    },
    "excerpt": {
      "zh-HK": "雙十一晚上大家沒刷購物車，33 個人擠在銅鑼灣聽 7 個野生玩家輪番上陣：自動海投、概率建模、AI 心理健康應用、FDE 實戰踩坑——從這晚起，開放麥成了群島最上頭的固定節目。",
      "zh-CN": "双十一晚上大家没刷购物车，33 个人挤在铜锣湾听 7 个野生玩家轮番上阵：自动海投、概率建模、AI 心理健康应用、FDE 实战踩坑——从这晚起，开放麦成了群岛最上头的固定节目。",
      "en": "While everyone else checked out shopping carts on November 11, 33 of us squeezed into Causeway Bay for seven unfiltered demos—from automated job hunting to a mental-health app and real FDE war stories."
    },
    "cover": {
      "type": "photo",
      "src": "/images/event-vol02-open-mic.jpg",
      "fig": "FIG.02 · CAUSEWAY BAY · 33 PAX · FIRST OPEN MIC",
      "alt": {
        "zh-HK": "Vol.02 銅鑼灣首次開放麥 33 人現場與 7 位分享者實拍",
        "zh-CN": "Vol.02 铜锣湾首次开放麦 33 人现场与 7 位分享者实拍",
        "en": "33 builders gathered at Vol.02 First Open Mic in Causeway Bay"
      }
    },
    "relatedStage": "field-notes",
    "relatedLabel": {
      "zh-HK": "前往 02 現場檔案看實拍 →",
      "zh-CN": "前往 02 现场档案看实拍 →",
      "en": "See Vol.02 in 02 Gallery →"
    },
    "blocks": [
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "11 月 11 號週三晚，外面都在搶雙十一折扣，銅鑼灣的房間裡卻擠進了 33 個人。這晚是群島第一次把整場徹底交給「開放麥」。原因其實很簡單：第一期辦完我就意識到，再好的題目只要由一個人從頭講到尾，都很容易滑成單向說教。香港明明藏著這麼多奇奇怪怪又超會折騰的野生 AI 玩家，不如直接撤掉講台，把麥遞給桌上的每個人——不強制做 PPT，直接切出自己日常在跑的終端或半成品，每人十分鐘，跑通的和踩坑的一起聊，台下隨時打斷追問。",
          "zh-CN": "11 月 11 号周三晚，外面都在抢双十一折扣，铜锣湾的房间里却挤进了 33 个人。这晚是群岛第一次把整场彻底交给「开放麦」。原因其实很简单：第一期办完我就意识到，再好的题目只要由一个人从头讲到尾，都很容易滑成单向说教。香港明明藏着这么多奇奇怪怪又超会折腾的野生 AI 玩家，不如直接撤掉讲台，把麦递给桌上的每个人——不强制做 PPT，直接切出自己日常在跑的终端或半成品，每人十分钟，跑通的和踩坑的一起聊，台下随时打断追问。",
          "en": "On November 11, while everyone else hunted Singles' Day deals, 33 people squeezed into our Causeway Bay room for Qundao's very first full Open Mic. Right after Issue 01, I realized even the best topic drifts into a lecture when one person holds the floor all night. Hong Kong is packed with inventive, scrappy builders—so we ditched the podium, made slides optional, gave everyone ten minutes to show live terminals or rough prototypes, and let the room interrupt with questions anytime."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "當晚讓我笑出聲、也聽得最入神的四場分享",
          "zh-CN": "当晚让我笑出声、也听得最入神的四场分享",
          "en": "Four Wildly Different Demos That Stole the Room"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "一開場就把氣氛點燃了：有位朋友直接演示怎麼用 Grok Bot 全自動海投找工作，把求職裡最磨人、最耗心神的篩崗與投遞環節全交給腳本跑，現場打工人眼睛瞬間亮成一片，追問細節根本停不下來。緊接著另一位朋友一本正經地拆解「怎麼用 AI 做博彩預測」——當然不是教人一夜暴富，而是純粹從概率建模、賠率數據與信息差的角度，拿 AI 當數據實驗室跑回測與驗證假設，全場先是笑成一片，笑完又忍不住瘋狂追問特徵工程是怎麼設計的。",
          "zh-CN": "一开场就把气氛点燃了：有位朋友直接演示怎么用 Grok Bot 全自动海投找工作，把求职里最磨人、最耗心神的筛岗与投递环节全交给脚本跑，现场打工人眼睛瞬间亮成一片，追问细节根本停不下来。紧接着另一位朋友一本正经地拆解「怎么用 AI 做博彩预测」——当然不是教人一夜暴富，而是纯粹从概率建模、赔率数据与信息差的角度，拿 AI 当数据实验室跑回测与验证假设，全场先是笑成一片，笑完又忍不住疯狂追问特征工程是怎么设计的。",
          "en": "The energy snapped awake right away. One builder walked through using a Grok Bot to automate job-application screening and submissions—taking the most soul-draining chore in job hunting off his plate while half the room leaned forward taking notes. Right after, another speaker gave a deadpan breakdown of using AI for sports-betting probability modeling—not a get-rich-quick pitch at all, just a sharp data experiment testing odds, information gaps, and statistical hypotheses. The room burst out laughing, then immediately peppered him with questions on feature engineering."
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "正當大家還在為各種硬核腦洞起哄時，畫風突然變得特別溫柔。有位朋友從自己真實的情緒低谷出發，親手做了一個小應用，分享怎麼用 AI 陪伴自己梳理思緒、管理心理健康——在節奏快到讓人喘不過氣的香港，那一刻屋子裡一下子安靜了下來，你會突然意識到技術除了提效，還能落在這麼柔軟的地方。壓軸還有人拆解自己做 FDE（Forward Deployed Engineering）的一線實戰經驗，把「炫酷 Demo」和「真正進客戶業務現場跑起來」之間那層窗戶紙狠狠捅破，講清了真實交付裡最容易翻車的邊界。",
          "zh-CN": "正当大家还在为各种硬核脑洞起哄时，画风突然变得特别温柔。有位朋友从自己真实的情绪低谷出发，亲手做了一个小应用，分享怎么用 AI 陪伴自己梳理思绪、管理心理健康——在节奏快到让人喘不过气的香港，那一刻屋子里一下子安静了下来，你会突然意识到技术除了提效，还能落在这么柔软的地方。压轴还有人拆解自己做 FDE（Forward Deployed Engineering）的一线实战经验，把「炫酷 Demo」和「真正进客户业务现场跑起来」之间那层窗户纸狠狠捅破，讲清了真实交付里最容易翻车的边界。",
          "en": "Just as everyone was trading jokes over wild hacks, the room turned unexpectedly quiet and warm. A builder shared an app he wrote from his own experience to help track moods and manage mental health with AI. In a city moving as relentlessly fast as Hong Kong, seeing technology land somewhere that gentle reminded all of us why we build. Rounding things out, another speaker unpacked frontline lessons from Forward Deployed Engineering (FDE)—tearing down the wall between a slick demo and actually surviving inside a client's messy production workflow."
        }
      },
      {
        "type": "quote",
        "text": {
          "zh-HK": "把麥克風遞給桌上的每個人，香港藏著的真實折騰，遠比任何熱搜榜都好玩。",
          "zh-CN": "把麦克风递给桌上的每个人，香港藏着的真实折腾，远比任何热搜榜都好玩。",
          "en": "Hand the mic to the people around the table, and what Hong Kong builders are quietly making beats every trending feed."
        },
        "cite": {
          "zh-HK": "Vol.02 首次開放麥現場隨記 · 2026.11.11",
          "zh-CN": "Vol.02 首次开放麦现场随记 · 2026.11.11",
          "en": "Notes from Vol.02 First Open Mic · Nov 11, 2026"
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "為什麼開放麥比正經開會好玩十倍",
          "zh-CN": "为什么开放麦比正经开会好玩十倍",
          "en": "Why an Open Mic Beats Every Stiff Tech Meetup"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "7 個人輪番講完，已經沒人在意誰是工程師、誰是跨行新手了。寫代碼的人從非技術玩家那裡看到了意想不到的野生需求，非技術朋友從開發者身上順走了第二天就能用的工具思路。沒有端著架子的寒暄，也沒有假裝客套的商務名片交換，大家只是把各自手裡正在發熱的東西攤上桌面互相點評。從那個雙十一夜裡起，開放麥就真正成了群島最讓人上頭的固定節目。",
          "zh-CN": "7 个人轮番讲完，已经没人在意谁是工程师、谁是跨行新手了。写代码的人从非技术玩家那里看到了意想不到的野生需求，非技术朋友从开发者身上顺走了第二天就能用的工具思路。没有端着架子的寒暄，也没有假装客套的商务名片交换，大家只是把各自手里正在发热的东西摊上桌面互相点评。从那个双十一夜里起，开放麦就真正成了群岛最让人上头的固定节目。",
          "en": "By the time all seven speakers wrapped up, nobody cared who had an engineering title and who didn't. Developers walked away inspired by unconventional real-world use cases, while non-coders pocketed practical tool patterns they could try the next morning. Zero rehearsed small talk, zero polite business-card swaps—just people putting warm prototypes on the table. That night, the Open Mic became Qundao's most addictive ritual."
        }
      },
      {
        "type": "callout",
        "label": {
          "zh-HK": "開放麥小約定",
          "zh-CN": "开放麦小约定",
          "en": "HOW OPEN MIC WORKS"
        },
        "text": {
          "zh-HK": "不要求 PPT，不要求完美成品，10 分鐘只講你真正在跑的一件事——就算半路翻車踩坑，在銅鑼灣的這張桌上也同樣受歡迎。",
          "zh-CN": "不要求 PPT，不要求完美成品，10 分钟只讲你真正在跑的一件事——就算半路翻车踩坑，在铜锣湾的这张桌上也同样受欢迎。",
          "en": "No slide deck required, no polished launch needed. Take ten minutes to show one real thing you are working on—honest failures are just as welcome at our table."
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
      "zh-HK": "5 分鐘",
      "zh-CN": "5 分钟",
      "en": "5 min read"
    },
    "author": {
      "zh-HK": "Lorraine（@是樹小姐）× Jun",
      "zh-CN": "Lorraine（@是树小姐）× Jun",
      "en": "Lorraine & Jun"
    },
    "statusBadge": null,
    "title": {
      "zh-HK": "從 0 到跑通第一個工作流：我們怎麼在兩小時裡幫 23 個新手跨過動手門檻？",
      "zh-CN": "从 0 到跑通第一个工作流：我们怎么在两小时里帮 23 个新手跨过动手门槛？",
      "en": "From Zero to a Working Agent: How 23 Beginners Shipped Their First Workflow in Two Hours"
    },
    "subtitle": {
      "zh-HK": "11 月 18 日《AI Agent 幫你幹活》實戰手記：不賣課、沒推銷，兩小時同桌互助從裝環境走到親手跑通真實任務。",
      "zh-CN": "11 月 18 日《AI Agent 帮你干活》实战手记：不卖课、没推销，两小时同桌互助从装环境走到亲手跑通真实任务。",
      "en": "Notes from our Nov 18 zero-barrier Workshop: no pitches, no passive slides—just two hours of peer-table debugging until every laptop ran a real task."
    },
    "excerpt": {
      "zh-HK": "前兩場夜談聽完大家都很嗨，回家打開工具卻卡死在第一個報錯。所以這場我們決定反著來：砍掉所有趨勢廢話，讓 23 個人帶著電腦同桌搭把手，親手跨過「旁觀」與「動手」中間那道檻。",
      "zh-CN": "前两场夜谈听完大家都很嗨，回家打开工具却卡死在第一个报错。所以这场我们决定反着来：砍掉所有趋势废话，让 23 个人带着电脑同桌搭把手，亲手跨过「旁观」与「动手」中间那道槛。",
      "en": "Everyone left our first two nights inspired, then got stuck on error #1 at home. So we flipped the script: zero trend slides, 23 laptops open, and peer tables helping each other ship a real task in two hours."
    },
    "cover": {
      "type": "geometric",
      "variant": "workshop-grid",
      "fig": "FIG.03 · 2026.11.18 · 23 LAPTOPS · CAUSEWAY BAY",
      "alt": {
        "zh-HK": "Vol.03 實戰 Workshop 工作流設計圖示",
        "zh-CN": "Vol.03 实战 Workshop 工作流设计图示",
        "en": "Workflow diagram for Vol.03 Hands-On Workshop"
      }
    },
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
          "zh-HK": "辦完前兩場銅鑼灣夜談，我們很快發現一個特別扎心的斷層：現場聽完大家都很興奮，但不少非技術背景的朋友回家興沖沖打開 Cursor 或 Codex，第一關就被終端報錯、資料夾權限，或者盯著空白輸入框不知道第一句該打啥給勸退了。於是 11 月 18 號週三晚，我們倆決定辦一場完全不賣課、沒有現場推銷、一邊學東西一邊 have fun 的兩小時零基礎實戰 Workshop。結果 23 個人扛著電腦把房間坐得滿滿當當。",
          "zh-CN": "办完前两场铜锣湾夜谈，我们很快发现一个特别扎心的断层：现场听完大家都很兴奋，但不少非技术背景的朋友回家兴冲冲打开 Cursor 或 Codex，第一关就被终端报错、文件夹权限，或者盯着空白输入框不知道第一句该打啥给劝退了。于是 11 月 18 号周三晚，我们俩决定办一场完全不卖课、没有现场推销、一边学东西一边 have fun 的两小时零基础实战 Workshop。结果 23 个人扛着电脑把房间坐得满满当当。",
          "en": "After our first two Causeway Bay nights, we noticed a frustrating gap. Non-technical friends left buzzing with ideas, opened Cursor or Codex at home, and immediately bounced off a terminal error, a folder-permission prompt, or a blinking cursor with no clue what to type first. So on November 18, the two of us ran a zero-pitch, zero-upsell two-hour Workshop designed to teach real skills while actually having fun. Twenty-three people showed up with laptops open."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "砍掉所有趨勢廢話，前 25 分鐘全員掃雷",
          "zh-CN": "砍掉所有趋势废话，前 25 分钟全员扫雷",
          "en": "Skip the Trend Slides—Clear Every Setup Blocker in 25 Minutes"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "活動前我們先發了一份極簡安裝清單，一開場直接跳過「AI 將如何改變世界」這類廢話，把前 25 分鐘全部留給全員掃雷。同桌會寫代碼的朋友直接就近搭把手，誰終端報紅字就當場一起解。我們只設一個目標：半小時內，讓每個人親眼看著 Agent 在自己電腦資料夾裡讀寫出第一個真實文件。那一刻，好幾位原本自稱「電腦小白」的朋友臉上亮起那句「原來我真的能行」，比在台上講一百頁 PPT 都管用。",
          "zh-CN": "活动前我们先发了一份极简安装清单，一开场直接跳过「AI 将如何改变世界」这类废话，把前 25 分钟全部留给全员扫雷。同桌会写代码的朋友直接就近搭把手，谁终端报红字就当场一起解。我们只设一个目标：半小时内，让每个人亲眼看着 Agent 在自己电脑文件夹里读写出第一个真实文件。那一刻，好几位原本自称「电脑小白」的朋友脸上亮起那句「原来我真的能行」，比在台上讲一百页 PPT 都管用。",
          "en": "We sent a tiny pre-install checklist ahead of time and cut every \"how AI will reshape the world\" slide. The first 25 minutes were pure troubleshooting: engineers at each table leaned over to help neighbors clear red terminal errors until every single person watched an Agent read and write a real file in their own local folder. Seeing self-described beginners light up with \"wait, I actually did that\" beats a hundred slides."
        }
      },
      {
        "type": "figure",
        "src": "/images/gallery/vol03-01-workshop-full.jpg",
        "fig": "FIG.03-B · PEER-TABLE DEBUGGING · 2026.11.18",
        "caption": {
          "zh-HK": "沒有台上演講台下抄筆記，23 台電腦打開，鄰桌互相搭把手跨過第一步環境門檻。",
          "zh-CN": "没有台上演讲台下抄笔记，23 台电脑打开，邻桌互相搭把手跨过第一步环境门槛。",
          "en": "No passive note-taking: 23 laptops open as neighbors debugged setup friction side by side."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "不跑玩具案例，直接拿最煩的活來開刀",
          "zh-CN": "不跑玩具案例，直接拿最烦的活来开刀",
          "en": "Ditch Toy Examples—Work on Your Most Annoying Real Chore"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "環境一通，我們沒讓大家照抄無聊的玩具例子，而是各自掏出平常最頭疼的重複活——有人整理每週雜亂的週報，有人從多份文檔裡抽欄位，也有人想搭一套標準化回覆模板。我們帶著大家把模糊想法拆成三步很樸素的動作：給什麼素材、定什麼規矩、怎麼檢查結果。誰卡殼了隨時舉手，我們和鄰桌一起盯著螢幕慢慢調。",
          "zh-CN": "环境一通，我们没让大家照抄无聊的玩具例子，而是各自掏出平常最头疼的重复活——有人整理每周杂乱的周报，有人从多份文档里抽字段，也有人想搭一套标准化回复模板。我们带着大家把模糊想法拆成三步很朴素的动作：给什么素材、定什么规矩、怎么检查结果。谁卡壳了随时举手，我们和邻桌一起盯着屏幕慢慢调。",
          "en": "Once setups worked, we banned toy Hello World exercises. Everyone pulled out an actual repetitive headache from their week—compiling messy weekly updates, pulling fields across documents, or drafting reusable templates. We broke each task into three plain questions: what files go in, what rules apply, and how you verify the output. Whenever someone hit a wall, hands went up and we fixed it together at the table."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "最後半小時，把螢幕轉過來互相圍觀",
          "zh-CN": "最后半小时，把屏幕转过来互相围观",
          "en": "The Last Half Hour: Turning Laptops Around"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "最後半小時是全場最熱鬧的時候。大家把電腦轉過來互相圍觀剛跑通的小工作流，有人忍不住感歎原來鄰桌的行業還能這麼玩，順手把自己調順手的指令和文件結構打包帶回家。散場後好幾桌聊得不肯走——那一晚我們更確信，兩小時真正改變的從來不是背了幾個新名詞，而是親手跨過「旁觀」和「動手」中間那道心理門檻。",
          "zh-CN": "最后半小时是全场最热闹的时候。大家把电脑转过来互相围观刚跑通的小工作流，有人忍不住感叹原来邻桌的行业还能这么玩，顺手把自己调顺手的指令和文件结构打包带回家。散场后好几桌聊得不肯走——那一晚我们更确信，两小时真正改变的从来不是背了几个新名词，而是亲手跨过「旁观」和「动手」中间那道心理门槛。",
          "en": "The final 30 minutes were the loudest part of the evening. People swiveled laptops around to show off fresh workflows, marveled at how other industries solved similar chores, and saved working prompts right onto their drives. Several tables stayed chatting long after closing. Two hours never turned anyone into a senior engineer—it simply demolished the wall between watching and building."
        }
      },
      {
        "type": "figure",
        "src": "/images/gallery/vol03-02-night-session.jpg",
        "fig": "FIG.03-C · SHIPPING LIVE IN CAUSEWAY BAY",
        "caption": {
          "zh-HK": "從裝好第一個工具到看著它跑完真實任務，散場前的銅鑼灣夜色特別輕快。",
          "zh-CN": "从装好第一个工具到看着它跑完真实任务，散场前的铜锣湾夜色特别轻快。",
          "en": "From first install to a finished workflow—the best part of a Wednesday night in Causeway Bay."
        }
      },
      {
        "type": "quote",
        "text": {
          "zh-HK": "兩小時改變的從來不是背了幾個新名詞，而是親手跨過「旁觀」和「動手」中間那道門檻。",
          "zh-CN": "两小时改变的从来不是背了几个新名词，而是亲手跨过「旁观」和「动手」中间那道门槛。",
          "en": "Two hours aren't about memorizing new jargon—they are about crossing the line from watching to actually building."
        },
        "cite": {
          "zh-HK": "Lorraine（@是樹小姐）× Jun · Vol.03 復盤",
          "zh-CN": "Lorraine（@是树小姐）× Jun · Vol.03 复盘",
          "en": "Lorraine & Jun · Vol.03 Workshop Notes"
        }
      },
      {
        "type": "callout",
        "label": {
          "zh-HK": "這場跑通的三個小訣竅",
          "zh-CN": "这场跑通的三个小诀窍",
          "en": "THREE THINGS THAT WORKED"
        },
        "text": {
          "zh-HK": "少講宏大概念、前 25 分鐘就近清掉報錯、結尾讓每個人帶走一個自己真用得上的小工作流——這大概是線下實戰最舒服的打開方式。",
          "zh-CN": "少讲宏大概念、前 25 分钟就近清掉报错、结尾让每个人带走一个自己真用得上的小工作流——这大概是线下实战最舒服的打开方式。",
          "en": "Cut the trend talk, clear setup bugs in the first 25 minutes with peer help, and make sure everyone leaves with one workflow they will use tomorrow."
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
      "zh-HK": "5 分鐘",
      "zh-CN": "5 分钟",
      "en": "5 min read"
    },
    "author": {
      "zh-HK": "Jun · 詩人程序員",
      "zh-CN": "Jun · 诗人程序员",
      "en": "Jun · Poet Coder"
    },
    "statusBadge": null,
    "title": {
      "zh-HK": "Vol.05 聖誕特別場：25 個人喝著熱飲，在銅鑼灣拆解 5500 萬播放的 AI 商業短片",
      "zh-CN": "Vol.05 圣诞特别场：25 个人喝着热饮，在铜锣湾拆解 5500 万播放的 AI 商业短片",
      "en": "Vol.05 Holiday Special: Warm Drinks, 25 Builders, and Deconstructing 55M-View AI Commercial Films"
    },
    "subtitle": {
      "zh-HK": "平安夜前夕的銅鑼灣：跟特邀創作者 @Benny王宇 告別運氣抽卡，看清「能出片」與「有商業價值」之間到底差在哪。",
      "zh-CN": "平安夜前夕的铜锣湾：跟特邀创作者 @Benny王宇 告别运气抽卡，看清「能出片」与「有商业价值」之间到底差在哪。",
      "en": "Christmas Eve Eve in Causeway Bay: guest filmmaker @BennyWangYu broke down what actually separates flashy AI clips from commercial films clients pay for."
    },
    "excerpt": {
      "zh-HK": "現在用 AI 生成幾秒炫酷畫面早就不難，但真正做到商業可交付完全是另一回事。12 月 23 號晚上，25 個人捧著聖誕熱飲盯著大屏拉片，給群島 2026 年的五場線下聚會畫上了最暖的句號。",
      "zh-CN": "现在用 AI 生成几秒炫酷画面早就不难，但真正做到商业可交付完全是另一回事。12 月 23 号晚上，25 个人捧着圣诞热饮盯着大屏拉片，给群岛 2026 年的五场线下聚会画上了最暖的句号。",
      "en": "Generating a flashy five-second clip is easy now; shipping commercial work is a different game. On December 23, 25 of us held warm drinks, broke down real projects frame by frame, and closed Qundao's 2026 on a warm note."
    },
    "cover": {
      "type": "photo",
      "src": "/images/gallery/vol05-01-christmas-crowd.jpg",
      "fig": "FIG.05 · 2026.12.23 · 25 PAX · HOLIDAY SPECIAL",
      "alt": {
        "zh-HK": "Vol.05 銅鑼灣聖誕特別場 25 人滿座與聖誕樹實拍",
        "zh-CN": "Vol.05 铜锣湾圣诞特别场 25 人满座与圣诞树实拍",
        "en": "25 builders gathered around the holiday tree at Vol.05 in Causeway Bay"
      }
    },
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
          "zh-HK": "12 月 23 號，平安夜前一天晚上。銅鑼灣街頭的聖誕燈飾亮得晃眼，我們房間裡的聖誕樹剛亮起燈，25 個人捧著暖呼呼的聖誕熱飲，齊刷刷翻開了電腦。這場聖誕限定 Workshop，我們把 AIGC 影像創作者 @Benny王宇 請到了現場——他的創作項目累計播放和互動超過 5500 萬，作品也入圍過北京國際電影節等商業短片大賽。",
          "zh-CN": "12 月 23 号，平安夜前一天晚上。铜锣湾街头的圣诞灯饰亮得晃眼，我们房间里的圣诞树刚亮起灯，25 个人捧着暖呼呼的圣诞热饮，齐刷刷翻开了电脑。这场圣诞限定 Workshop，我们把 AIGC 影像创作者 @Benny王宇 请到了现场——他的创作项目累计播放和互动超过 5500 万，作品也入围过北京国际电影节等商业短片大赛。",
          "en": "December 23—the night before Christmas Eve. Causeway Bay glowed with holiday lights outside while our room's Christmas tree flickered on inside, and 25 people opened their laptops beside mugs of warm holiday drinks. For our holiday special Workshop, we invited AIGC filmmaker @BennyWangYu, whose projects have crossed 55M+ views and engagements and reached commercial short-film competitions including the Beijing International Film Festival."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "「能出片」和「客戶願意買單」，中間隔著一條鴻溝",
          "zh-CN": "「能出片」和「客户愿意买单」，中间隔着一条鸿沟",
          "en": "The Gap Between \"It Renders\" and \"A Client Pays for It\""
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "老實說，現在隨手輸一句話讓 AI 生成幾秒炫酷畫面早就不算本事，但真放到商業短片項目裡，「能出片」跟「有商業價值、客戶願意買單」之間隔著一條巨大的鴻溝。讓我特別舒服的是，Benny 全程沒講半句空泛的「AI 顛覆影視」，直接把自己做過的真實商業項目拉上大屏，一幀一幀帶著大家拆整條生產鏈路。",
          "zh-CN": "老实说，现在随手输一句话让 AI 生成几秒炫酷画面早就不算本事，但真放到商业短片项目里，「能出片」跟「有商业价值、客户愿意买单」之间隔着一条巨大的鸿沟。让我特别舒服的是，Benny 全程没讲半句空泛的「AI 颠覆影视」，直接把自己做过的真实商业项目拉上大屏，一帧一帧带着大家拆整条生产链路。",
          "en": "Generating five seconds of eye candy with a single prompt is no longer impressive. Inside a real commercial brief, there is a wide gulf between \"it looks cool\" and \"it holds together well enough for a client to buy.\" What I loved about Benny's session was zero hype about AI replacing cinema—he simply threw his real commercial projects onto the big screen and walked us through the entire pipeline frame by frame."
        }
      },
      {
        "type": "figure",
        "src": "/images/gallery/vol05-02-benny-screening.jpg",
        "fig": "FIG.05-B · SCREENING & PACING BREAKDOWN",
        "caption": {
          "zh-HK": "聖誕樹下全員盯著大屏拉片，從鏡頭節拍拆到情緒曲線。",
          "zh-CN": "圣诞树下全员盯着大屏拉片，从镜头节拍拆到情绪曲线。",
          "en": "A full room under the tree lights studying commercial short-film pacing frame by frame."
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "現場攤開的三本真帳：工具鏈、成本與商業底線",
          "zh-CN": "现场摊开的三本真账：工具链、成本与商业底线",
          "en": "Three Honest Ledgers: Pipeline, Cost, and Commercial Value"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "聽完這場，大家記滿筆記的核心其實就三件事。第一是工具鏈怎麼串——單個模型怎麼抽卡根本不重要，決定成片下限的是敘事結構、分鏡控制、視覺一致性與後期剪輯怎麼接成一條可控流水線；第二是商業項目的真實成本帳——時間、算力、返工怎麼算，哪些關鍵鏡頭值得死磕精細度，哪些環節必須果斷止損；第三才是商業價值的底線——畫面炫只是入場券，能不能講順故事、立住情緒、對準真實傳播目標，才是拉開差距的地方。",
          "zh-CN": "听完这场，大家记满笔记的核心其实就三件事。第一是工具链怎么串——单个模型怎么抽卡根本不重要，决定成片下限的是叙事结构、分镜控制、视觉一致性与后期剪辑怎么接成一条可控流水线；第二是商业项目的真实成本账——时间、算力、返工怎么算，哪些关键镜头值得死磕精细度，哪些环节必须果断止损；第三才是商业价值的底线——画面炫只是入场券，能不能讲顺故事、立住情绪、对准真实传播目标，才是拉开差距的地方。",
          "en": "Three practical takeaways filled everyone's notebooks. First, chaining the pipeline: random prompting doesn't matter nearly as much as connecting story structure, shot consistency, and editing rhythm into something repeatable. Second, the real cost ledger: tracking time, compute, and revisions so you know which hero shots deserve polish and when to cut your losses. Third, the bar for commercial value: eye-catching frames are only table stakes—story clarity, emotional beat, and real communication goals are what actually separate pros from hobbyists."
        }
      },
      {
        "type": "figure",
        "src": "/images/gallery/vol05-05-story-breakdown.jpg",
        "fig": "FIG.05-C · STORYBOARD & NARRATIVE STRUCTURE",
        "caption": {
          "zh-HK": "告別隨機抽卡：從腳本情緒曲線到分鏡一致性的現場拆解。",
          "zh-CN": "告别随机抽卡：从脚本情绪曲线到分镜一致性的现场拆解。",
          "en": "Moving past lottery prompting: live breakdown of narrative arcs and shot continuity."
        }
      },
      {
        "type": "quote",
        "text": {
          "zh-HK": "畫面炫只是入場券；把故事講順、情緒立住、能穩定交付，AI 短片才真正算有商業價值。",
          "zh-CN": "画面炫只是入场券；把故事讲顺、情绪立住、能稳定交付，AI 短片才真正算有商业价值。",
          "en": "Flashy visuals are just the entry ticket. Clear storytelling, emotional weight, and reliable delivery are what make an AI film commercially real."
        },
        "cite": {
          "zh-HK": "Vol.05 聖誕特別場現場筆記 · 2026.12.23",
          "zh-CN": "Vol.05 圣诞特别场现场笔记 · 2026.12.23",
          "en": "Notes from Vol.05 Holiday Special · Dec 23, 2026"
        }
      },
      {
        "type": "heading",
        "text": {
          "zh-HK": "2026 的句號，也是 139 人次的開始",
          "zh-CN": "2026 的句号，也是 139 人次的开始",
          "en": "Closing 2026 on 139 Warm Check-Ins"
        }
      },
      {
        "type": "paragraph",
        "text": {
          "zh-HK": "正場剛結束，Benny 立刻被大家團團圍住追問各自項目裡的卡點，聖誕夜的熱飲續了一杯又一杯。那天散場收拾桌子時我回頭一算，從 10 月第一場忐忑不安的 24 個人，到年底這五場一路滾到累計 139 人次，我們在香港好像真的攢起了一群願意一起動手、也願意在平安夜前夕圍坐聊真問題的朋友。",
          "zh-CN": "正场刚结束，Benny 立刻被大家团团围住追问各自项目里的卡点，圣诞夜的热饮续了一杯又一杯。那天散场收拾桌子时我回头一算，从 10 月第一场忐忑不安的 24 个人，到年底这五场一路滚到累计 139 人次，我们在香港好像真的攒起了一群愿意一起动手、也愿意在平安夜前夕围坐聊真问题的朋友。",
          "en": "The moment the talk ended, a huddle formed around Benny to troubleshoot their own projects while mugs of warm holiday drinks kept getting refilled. Tidying the tables afterward, I did the math: from 24 nervous first-timers in October to 139 cumulative check-ins across five editions by year's end, we somehow gathered a real circle of people in Hong Kong who love building things—and love talking them through on a winter Wednesday night."
        }
      },
      {
        "type": "callout",
        "label": {
          "zh-HK": "2026 收官記",
          "zh-CN": "2026 收官记",
          "en": "YEAR-END NOTE"
        },
        "text": {
          "zh-HK": "五場聚會、139 人次，給群島的 2026 畫上一個暖烘烘的句號。2027 年，銅鑼灣週三晚的燈火繼續亮著。",
          "zh-CN": "五场聚会、139 人次，给群岛的 2026 画上一个暖烘烘的句号。2027 年，铜锣湾周三晚的灯火继续亮着。",
          "en": "Five gatherings and 139 check-ins wrap up Qundao's 2026 on the warmest note possible. In 2027, our Wednesday lantern in Causeway Bay stays lit."
        }
      }
    ]
  }
];
