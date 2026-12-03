/* 站点多语言：简体中文 / 繁體中文 / English / 日本語
 * 语言检测在 index.html <head> 的内联脚本里完成（避免首屏闪中文），
 * 这里只负责应用词条、切换语言、记忆选择。 */
(function () {
  'use strict';

  var STORE = 'personal-site-lang';
  var CODES = { 'zh-CN': '中', 'zh-TW': '繁', 'en': 'EN', 'ja': '日' };

  var DICT = {
    'zh-CN': {
      'meta.title': '李頲 · 个人主页',
      'meta.description': '李頲的个人主页：在南京读技校、学计算机的高二学生，喜欢航空、航天、铁路、大模型和安卓刷机，记录兴趣方向、在编项目、学习进度与联系方式。',

      'app.title': '李頲 · 个人主页',
      'app.status': '在线',
      'lang.toggle': '切换语言',
      'lang.menu': '语言',
      'nav.theme': '切换深色 / 浅色外观',

      'nav.home': '首页',
      'nav.about': '关于我',
      'nav.works': '兴趣方向',
      'nav.skills': '现在在学',
      'nav.contact': '联系我',
      'nav.user.role': '技校高二 · 计算机',

      'hero.eyebrow': '你好，我是',
      'hero.name': '李頲',
      'hero.role': '计算机专业 · 技校高二 · 南京',
      'hero.lead': '09 年生，在南京读技校，学的是计算机。喜欢航空、航天、铁路、大模型和安卓刷机，正在把兴趣一点点做成项目。',
      'chip.aviation': '航空',
      'chip.space': '航天',
      'chip.rail': '铁路',
      'chip.llm': '大模型',
      'chip.android': '安卓',
      'hero.cta.works': '看看我在做什么',
      'hero.cta.contact': '联系我',
      'hero.meta.location': '中国 · 南京',
      'hero.meta.birth': '2009 年生 · 高二',

      'stat.label.born': '出生年份',
      'stat.value.grade': '高二',
      'stat.label.grade': '当前年级',
      'stat.label.interests': '兴趣方向',
      'stat.value.major': '计算机',
      'stat.label.major': '所学专业',

      'about.title': '关于我',
      'about.sub': '一点背景，一点日常。',
      'about.story.title': '我的故事',
      'about.story.p1': '我在南京读技校，学的是计算机专业，现在高二。平时最喜欢研究飞机、火箭和火车，会看航线图、时刻表，也会把有意思的车次记下来。',
      'about.story.p2': '接触大模型之后，我发现它能帮忙查资料、写小工具，现在正在编一个叫「数字生命平台」的项目；也喜欢折腾安卓刷机，比如给骁龙 835 这类老机型续上新系统。',
      'about.now.title': '最近在琢磨',
      'about.list.1.t': '计算机基础',
      'about.list.1.d': '课程学习 · 动手练习 · 打牢底子',
      'about.list.2.t': '网页制作',
      'about.list.2.d': 'HTML · CSS · JavaScript',
      'about.list.3.t': '大模型应用',
      'about.list.3.d': '提示词 · 整理资料 · 写小工具',
      'about.list.4.t': '安卓刷机',
      'about.list.4.d': '系统移植 · 老机型适配 · 骁龙 835',
      'about.note.lead': '这个网站：',
      'about.note.body': '刚刚上线，内容会继续补充，欢迎一起聊航空、航天、铁路、大模型和安卓。',

      'works.title': '兴趣方向',
      'works.sub': '航空、航天、铁路、大模型、安卓——最想深挖的五件事，外加两个在编的项目。',
      'work.link': '一起聊聊',

      'work.aviation.title': '航空',
      'work.aviation.desc': '喜欢看机型、航线和机场怎么运转。最爱的制造商是空客，最爱的飞机是协和式——那对三角翼到现在都不过时。',
      'work.aviation.tag1': '空客',
      'work.aviation.tag2': '协和式',
      'work.aviation.tag3': '航线',

      'work.space.title': '航天',
      'work.space.desc': '关注 SpaceX 和星舰的每一次试飞，喜欢看火箭从图纸变成能重复使用的机器。最爱的航天企业和火箭，都是它们。',
      'work.space.tag2': '星舰',
      'work.space.tag3': '可回收',

      'work.rail.title': '铁路',
      'work.rail.desc': '对车次、线路和时刻表很着迷。希望把常坐的线路做成清晰的时间轴和站点图，顺便记住每个站的站台。',
      'work.rail.tag1': '车次',
      'work.rail.tag2': '线路',
      'work.rail.tag3': '时刻表',

      'work.llm.title': '大模型',
      'work.llm.desc': '喜欢它的类数字孪生能力，也在琢磨怎么把问题问得更好。正在编的项目「数字生命平台」，就是从这里长出来的。',
      'work.llm.tag1': '数字孪生',
      'work.llm.tag2': '提示词',

      'work.android.title': '安卓',
      'work.android.desc': '偏软件层，喜欢刷机和系统移植。想借助模型给骁龙 835 这类老机型强兼安卓 17，让老机器再多活几年。',
      'work.android.tag1': '刷机',
      'work.android.tag2': '系统移植',
      'work.android.tag3': '骁龙 835',

      'work.digital.title': '数字生命平台',
      'work.digital.desc': '目前在编的项目，围绕大模型与类数字孪生做探索，想做一个能持续跑下去的数字生命体。',
      'work.digital.tag1': '在编项目',
      'work.digital.tag2': '大模型',
      'work.digital.tag3': '数字孪生',

      'work.bootlog.desc': '自己写的 KernelSU 模块：把每次开机的时间、解锁耗时和各启动阶段整理成一份看得懂的日志，还带一个可切换 Material 3 的 WebUI 看板。',
      'work.link.github': '去 GitHub 看看',

      'fav.title': '最喜欢的',
      'fav.make': '飞机制造商',
      'fav.make.value': '空客',
      'fav.plane': '飞机',
      'fav.plane.value': '协和式',
      'fav.agency': '航天企业',
      'fav.rocket': '火箭',
      'fav.rocket.value': '星舰',

      'skills.title': '现在在学',
      'skills.sub': '按自己的节奏，一点点往前。',
      'skill.code.title': '编程基础',
      'skill.code.desc': '跟着课程学计算机基础，练习写小程序和作业题，先把语法和逻辑练熟。',
      'skill.code.level': '入门',
      'skill.web.title': '网页制作',
      'skill.web.desc': '这个网站就是练习：布局、配色、深浅色切换都自己写，边做边改。',
      'skill.web.level': '学习中',
      'skill.llm.title': '大模型工具',
      'skill.llm.desc': '用 AI 查资料、整理笔记、写小脚本，也在慢慢学怎么写出更好的提示词。',
      'skill.llm.level': '常用',
      'skill.android.title': '安卓折腾',
      'skill.android.desc': '刷机、系统移植都爱折腾，想用模型给骁龙 835 这类老机型续上新系统。',
      'skill.android.level': '折腾中',

      'contact.title': '联系我',
      'contact.sub': '航空、航天、铁路、大模型、安卓，都可以聊。',
      'contact.card.title': '想聊点什么？',
      'contact.card.desc': '网站还在持续更新，欢迎来串门。先把本站地址和个人域名复制走吧。',
      'contact.copy.page': '复制本站网址',
      'contact.copy.domain': '复制域名',
      'toast.page': '本站地址已复制',
      'toast.domain': '域名已复制：com.zhongling.me',
      'contact.city.title': '城市',
      'contact.city.value': '南京 · 在读技校',
      'contact.github.title': 'GitHub',
      'contact.github.chip': '打开主页',
      'contact.domain.title': '个人域名',
      'contact.domain.chip': '规划中',
      'contact.interests.title': '兴趣方向',
      'contact.interests.value': '航空 · 航天 · 铁路 · 大模型 · 安卓',
      'contact.coolapk.title': '酷安',
      'contact.coolapk.chip': '建议用 App 打开',
      'contact.qq.title': 'QQ',
      'contact.qq.value': '2969484559 · 一架钟灵航空',
      'contact.qq.chip': '点我看二维码',
      'lightbox.caption': '扫一扫加我好友 · QQ 2969484559',
      'lightbox.close': '关闭',
      'alt.avatar': '李頲头像',
      'alt.qr': 'QQ二维码',

      'footer.copyright': '© 2026 李頲 · com.zhongling.me',
      'footer.org': '鐘靈軟體設計局 · 民國115年',
      'footer.built': '使用原生 HTML / CSS / JavaScript 構建'
    },

    'zh-TW': {
      'meta.title': '李頲 · 個人首頁',
      'meta.description': '李頲的個人首頁：在南京讀高職、學資訊的二年級學生，喜歡航空、太空、鐵路、大型語言模型和安卓刷機，記錄興趣方向、製作中專案、學習進度與聯絡方式。',

      'app.title': '李頲 · 個人首頁',
      'app.status': '線上',
      'lang.toggle': '切換語言',
      'lang.menu': '語言',
      'nav.theme': '切換深色 / 淺色外觀',

      'nav.home': '首頁',
      'nav.about': '關於我',
      'nav.works': '興趣方向',
      'nav.skills': '現在在學',
      'nav.contact': '聯絡我',
      'nav.user.role': '高職二年級 · 資訊',

      'hero.eyebrow': '你好，我是',
      'hero.name': '李頲',
      'hero.role': '資訊科 · 高職二年級 · 南京',
      'hero.lead': '2009 年生，在南京讀高職，學的是資訊。喜歡航空、太空、鐵路、大型語言模型和安卓刷機，正把興趣一點點做成專案。',
      'chip.aviation': '航空',
      'chip.space': '太空',
      'chip.rail': '鐵路',
      'chip.llm': '大型語言模型',
      'chip.android': '安卓',
      'hero.cta.works': '看看我在做什麼',
      'hero.cta.contact': '聯絡我',
      'hero.meta.location': '中國 · 南京',
      'hero.meta.birth': '2009 年生 · 高二',

      'stat.label.born': '出生年份',
      'stat.value.grade': '高二',
      'stat.label.grade': '目前年級',
      'stat.label.interests': '興趣方向',
      'stat.value.major': '資訊',
      'stat.label.major': '所學科系',

      'about.title': '關於我',
      'about.sub': '一點背景，一點日常。',
      'about.story.title': '我的故事',
      'about.story.p1': '我在南京讀高職，學的是資訊科，現在二年級。平時最喜歡研究飛機、火箭和火車，會看航線圖、時刻表，也會把有意思的車次記下來。',
      'about.story.p2': '接觸大型語言模型之後，我發現它能幫忙查資料、寫小工具，現在正在做一個叫「數位生命平台」的專案；也喜歡折騰安卓刷機，比如給驍龍 835 這類老機型續上新系統。',
      'about.now.title': '最近在琢磨',
      'about.list.1.t': '電腦基礎',
      'about.list.1.d': '課程學習 · 動手練習 · 打好底子',
      'about.list.2.t': '網頁製作',
      'about.list.2.d': 'HTML · CSS · JavaScript',
      'about.list.3.t': '大型語言模型應用',
      'about.list.3.d': '提示詞 · 整理資料 · 寫小工具',
      'about.list.4.t': '安卓刷機',
      'about.list.4.d': '系統移植 · 老機型適配 · 驍龍 835',
      'about.note.lead': '這個網站：',
      'about.note.body': '剛上線，內容會繼續補充，歡迎一起聊航空、太空、鐵路、大型語言模型和安卓。',

      'works.title': '興趣方向',
      'works.sub': '航空、太空、鐵路、大型語言模型、安卓——最想深挖的五件事，外加兩個製作中的專案。',
      'work.link': '一起聊聊',

      'work.aviation.title': '航空',
      'work.aviation.desc': '喜歡看機型、航線和機場怎麼運轉。最愛的製造商是空中巴士，最愛的飛機是協和式——那對三角翼到現在都不過時。',
      'work.aviation.tag1': '空中巴士',
      'work.aviation.tag2': '協和式',
      'work.aviation.tag3': '航線',

      'work.space.title': '太空',
      'work.space.desc': '關注 SpaceX 和星艦的每一次試飛，喜歡看火箭從圖紙變成能重複使用的機器。最愛的太空企業和火箭，都是它們。',
      'work.space.tag2': '星艦',
      'work.space.tag3': '可回收',

      'work.rail.title': '鐵路',
      'work.rail.desc': '對車次、路線和時刻表很著迷。希望把常搭的路線做成清晰的時間軸和站點圖，順便記住每個月台的編號。',
      'work.rail.tag1': '車次',
      'work.rail.tag2': '路線',
      'work.rail.tag3': '時刻表',

      'work.llm.title': '大型語言模型',
      'work.llm.desc': '喜歡它的類數位孿生能力，也在琢磨怎麼把問題問得更好。製作中的專案「數位生命平台」，就是從這裡長出來的。',
      'work.llm.tag1': '數位孿生',
      'work.llm.tag2': '提示詞',

      'work.android.title': '安卓',
      'work.android.desc': '偏軟體層，喜歡刷機和系統移植。想借助模型給驍龍 835 這類老機型強行相容安卓 17，讓老機器再多活幾年。',
      'work.android.tag1': '刷機',
      'work.android.tag2': '系統移植',
      'work.android.tag3': '驍龍 835',

      'work.digital.title': '數位生命平台',
      'work.digital.desc': '目前製作中的專案，圍繞大型語言模型與類數位孿生做探索，想做出一個能持續運作的數位生命體。',
      'work.digital.tag1': '製作中',
      'work.digital.tag2': '大型語言模型',
      'work.digital.tag3': '數位孿生',

      'work.bootlog.desc': '自己寫的 KernelSU 模組：把每次開機的時間、解鎖耗時和各啟動階段整理成一份看得懂的日誌，還附一個可切換 Material 3 的 WebUI 看板。',
      'work.link.github': '去 GitHub 看看',

      'fav.title': '最喜歡的',
      'fav.make': '飛機製造商',
      'fav.make.value': '空中巴士',
      'fav.plane': '飛機',
      'fav.plane.value': '協和式',
      'fav.agency': '太空企業',
      'fav.rocket': '火箭',
      'fav.rocket.value': '星艦',

      'skills.title': '現在在學',
      'skills.sub': '按自己的節奏，一點點往前。',
      'skill.code.title': '程式基礎',
      'skill.code.desc': '跟著課程學電腦基礎，練習寫小程式和作業題，先把語法和邏輯練熟。',
      'skill.code.level': '入門',
      'skill.web.title': '網頁製作',
      'skill.web.desc': '這個網站就是練習：版面、配色、深淺色切換都自己寫，邊做邊改。',
      'skill.web.level': '學習中',
      'skill.llm.title': '大型語言模型工具',
      'skill.llm.desc': '用 AI 查資料、整理筆記、寫小腳本，也在慢慢學怎麼寫出更好的提示詞。',
      'skill.llm.level': '常用',
      'skill.android.title': '安卓折騰',
      'skill.android.desc': '刷機、系統移植都愛折騰，想用模型給驍龍 835 這類老機型續上新系統。',
      'skill.android.level': '折騰中',

      'contact.title': '聯絡我',
      'contact.sub': '航空、太空、鐵路、大型語言模型、安卓，都可以聊。',
      'contact.card.title': '想聊點什麼？',
      'contact.card.desc': '網站還在持續更新，歡迎來串門。先把本站網址和個人網域複製走吧。',
      'contact.copy.page': '複製本站網址',
      'contact.copy.domain': '複製網域',
      'toast.page': '本站網址已複製',
      'toast.domain': '網域已複製：com.zhongling.me',
      'contact.city.title': '城市',
      'contact.city.value': '南京 · 就讀高職',
      'contact.github.title': 'GitHub',
      'contact.github.chip': '開啟主頁',
      'contact.domain.title': '個人網域',
      'contact.domain.chip': '規劃中',
      'contact.interests.title': '興趣方向',
      'contact.interests.value': '航空 · 太空 · 鐵路 · 大型語言模型 · 安卓',
      'contact.coolapk.title': '酷安',
      'contact.coolapk.chip': '建議用 App 開啟',
      'contact.qq.title': 'QQ',
      'contact.qq.value': '2969484559 · 一架鐘靈航空',
      'contact.qq.chip': '點我看 QR Code',
      'lightbox.caption': '掃一掃加我好友 · QQ 2969484559',
      'lightbox.close': '關閉',
      'alt.avatar': '李頲頭像',
      'alt.qr': 'QQ QR Code',

      'footer.copyright': '© 2026 李頲 · com.zhongling.me',
      'footer.org': '鐘靈軟體設計局 · 民國115年',
      'footer.built': '使用原生 HTML / CSS / JavaScript 構建'
    },

    en: {
      'meta.title': 'Ting Li · Personal Site',
      'meta.description': 'Personal site of Ting Li — a computer science student in Nanjing into aviation, spaceflight, railways, large language models and Android modding.',

      'app.title': 'Ting Li · Personal Site',
      'app.status': 'Online',
      'lang.toggle': 'Change language',
      'lang.menu': 'Language',
      'nav.theme': 'Toggle dark / light appearance',

      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.works': 'Interests',
      'nav.skills': 'Learning',
      'nav.contact': 'Contact',
      'nav.user.role': 'Vocational school · Year 2',

      'hero.eyebrow': "Hi, I'm",
      'hero.name': 'Ting Li',
      'hero.role': 'Computer Science · Vocational High School, Year 2 · Nanjing',
      'hero.lead': 'Born in 2009, studying computer science at a vocational school in Nanjing. I love aviation, spaceflight, railways, large language models and Android modding — and I keep turning those interests into real projects.',
      'chip.aviation': 'Aviation',
      'chip.space': 'Spaceflight',
      'chip.rail': 'Railways',
      'chip.llm': 'LLMs',
      'chip.android': 'Android',
      'hero.cta.works': 'See what I do',
      'hero.cta.contact': 'Get in touch',
      'hero.meta.location': 'Nanjing, China',
      'hero.meta.birth': 'Born 2009 · Year 2',

      'stat.label.born': 'Born',
      'stat.value.grade': 'Year 2',
      'stat.label.grade': 'Grade',
      'stat.label.interests': 'Interests',
      'stat.value.major': 'CS',
      'stat.label.major': 'Major',

      'about.title': 'About Me',
      'about.sub': 'A bit of background, a bit of daily life.',
      'about.story.title': 'My story',
      'about.story.p1': "I'm studying computer science at a vocational school in Nanjing, now in my second year. Most of my free time goes to aircraft, rockets and trains — reading route maps and timetables, and noting down the interesting services I find.",
      'about.story.p2': "Once I got into large language models, I found they could help me look things up and build small tools. I'm building a project called Digital Life Platform, and I also enjoy modding Android — like giving old Snapdragon 835 phones a new system to run.",
      'about.now.title': 'What I\u2019m working on',
      'about.list.1.t': 'Computer fundamentals',
      'about.list.1.d': 'Coursework · hands-on practice · solid foundations',
      'about.list.2.t': 'Web development',
      'about.list.2.d': 'HTML · CSS · JavaScript',
      'about.list.3.t': 'LLM applications',
      'about.list.3.d': 'Prompting · research · small tools',
      'about.list.4.t': 'Android modding',
      'about.list.4.d': 'Porting · legacy devices · Snapdragon 835',
      'about.note.lead': 'About this site: ',
      'about.note.body': 'just launched and still growing — always happy to talk aviation, spaceflight, railways, LLMs or Android.',

      'works.title': 'Interests',
      'works.sub': 'Aviation, spaceflight, railways, LLMs, Android — the five things I want to dig deeper into, plus two projects in progress.',
      'work.link': 'Say hi',

      'work.aviation.title': 'Aviation',
      'work.aviation.desc': 'I love learning how aircraft types, routes and airports work. My favourite manufacturer is Airbus and my favourite aircraft is Concorde — those delta wings still look timeless.',
      'work.aviation.tag1': 'Airbus',
      'work.aviation.tag2': 'Concorde',
      'work.aviation.tag3': 'Routes',

      'work.space.title': 'Spaceflight',
      'work.space.desc': 'I follow every SpaceX and Starship test flight, and love watching rockets go from blueprints to reusable machines. They are my favourite space company and rocket.',
      'work.space.tag2': 'Starship',
      'work.space.tag3': 'Reusable',

      'work.rail.title': 'Railways',
      'work.rail.desc': 'Fascinated by train numbers, lines and timetables. I want to turn the routes I ride into clear timelines and station maps — and memorise every platform along the way.',
      'work.rail.tag1': 'Train numbers',
      'work.rail.tag2': 'Lines',
      'work.rail.tag3': 'Timetables',

      'work.llm.title': 'Large Language Models',
      'work.llm.desc': 'I like their digital-twin-like ability, and I keep working on asking better questions. The project I am building, Digital Life Platform, grew out of this.',
      'work.llm.tag1': 'Digital twin',
      'work.llm.tag2': 'Prompting',

      'work.android.title': 'Android',
      'work.android.desc': 'Mostly the software side — flashing ROMs and porting systems. I want to use models to bring Android 17 to old Snapdragon 835 devices and keep them alive for a few more years.',
      'work.android.tag1': 'Flashing',
      'work.android.tag2': 'Porting',
      'work.android.tag3': 'Snapdragon 835',

      'work.digital.title': 'Digital Life Platform',
      'work.digital.desc': 'A project in progress: exploring LLMs and digital-twin ideas, aiming for a digital lifeform that can keep running on its own.',
      'work.digital.tag1': 'In progress',
      'work.digital.tag2': 'LLMs',
      'work.digital.tag3': 'Digital twin',

      'work.bootlog.desc': 'A KernelSU module I wrote: turns every boot into a readable log — total time, unlock delay and each boot phase — with a WebUI dashboard that can switch to Material 3.',
      'work.link.github': 'View on GitHub',

      'fav.title': 'Favourites',
      'fav.make': 'Aircraft maker',
      'fav.make.value': 'Airbus',
      'fav.plane': 'Aircraft',
      'fav.plane.value': 'Concorde',
      'fav.agency': 'Space company',
      'fav.rocket': 'Rocket',
      'fav.rocket.value': 'Starship',

      'skills.title': 'Currently Learning',
      'skills.sub': 'Moving forward at my own pace.',
      'skill.code.title': 'Programming basics',
      'skill.code.desc': 'Learning computer fundamentals from my courses, writing small programs and exercises, getting the syntax and logic down first.',
      'skill.code.level': 'Beginner',
      'skill.web.title': 'Web development',
      'skill.web.desc': 'This site is my practice: layout, colour and dark mode all hand-written, improved as I go.',
      'skill.web.level': 'Learning',
      'skill.llm.title': 'LLM tools',
      'skill.llm.desc': 'Using AI to research, tidy up notes and write small scripts, while slowly learning to write better prompts.',
      'skill.llm.level': 'Daily use',
      'skill.android.title': 'Android tinkering',
      'skill.android.desc': 'Flashing and porting systems for fun — I want to give old Snapdragon 835 phones a new system with help from models.',
      'skill.android.level': 'Tinkering',

      'contact.title': 'Contact',
      'contact.sub': 'Aviation, spaceflight, railways, LLMs, Android — anything is fair game.',
      'contact.card.title': 'Want to chat?',
      'contact.card.desc': 'The site is still growing, so feel free to drop by. Copy the site URL or my personal domain to start.',
      'contact.copy.page': 'Copy site URL',
      'contact.copy.domain': 'Copy domain',
      'toast.page': 'Site URL copied',
      'toast.domain': 'Domain copied: com.zhongling.me',
      'contact.city.title': 'City',
      'contact.city.value': 'Nanjing · vocational school',
      'contact.github.title': 'GitHub',
      'contact.github.chip': 'Open profile',
      'contact.domain.title': 'Personal domain',
      'contact.domain.chip': 'Planned',
      'contact.interests.title': 'Interests',
      'contact.interests.value': 'Aviation · Space · Rail · LLMs · Android',
      'contact.coolapk.title': 'Coolapk',
      'contact.coolapk.chip': 'Best in the app',
      'contact.qq.title': 'QQ',
      'contact.qq.value': '2969484559 · Zhongling Air',
      'contact.qq.chip': 'Tap for QR code',
      'lightbox.caption': 'Scan to add me · QQ 2969484559',
      'lightbox.close': 'Close',
      'alt.avatar': "Ting Li's avatar",
      'alt.qr': 'QQ QR code',

      'footer.copyright': '© 2026 Ting Li · com.zhongling.me',
      'footer.org': 'Zhongling Software Design Bureau',
      'footer.built': 'Built with vanilla HTML / CSS / JavaScript'
    },

    ja: {
      'meta.title': '李頲 · 個人サイト',
      'meta.description': '李頲の個人サイト。南京の工業高校で情報を学ぶ2年生。航空・宇宙・鉄道・大規模言語モデル・Android が好きで、興味分野や制作中のプロジェクト、学習状況、連絡先をまとめています。',

      'app.title': '李頲 · 個人サイト',
      'app.status': 'オンライン',
      'lang.toggle': '言語を切り替え',
      'lang.menu': '言語',
      'nav.theme': 'ダーク / ライト表示を切り替え',

      'nav.home': 'ホーム',
      'nav.about': 'プロフィール',
      'nav.works': '興味分野',
      'nav.skills': '学習中',
      'nav.contact': '連絡先',
      'nav.user.role': '工業高校2年 · 情報',

      'hero.eyebrow': 'こんにちは、',
      'hero.name': '李頲',
      'hero.role': '情報系 · 工業高校2年 · 南京',
      'hero.lead': '2009年生まれ、南京の工業高校で情報を学んでいます。航空・宇宙・鉄道・大規模言語モデル・Android が好きで、興味を少しずつプロジェクトにしています。',
      'chip.aviation': '航空',
      'chip.space': '宇宙',
      'chip.rail': '鉄道',
      'chip.llm': 'LLM',
      'chip.android': 'Android',
      'hero.cta.works': '作っているものを見る',
      'hero.cta.contact': '連絡する',
      'hero.meta.location': '中国 · 南京',
      'hero.meta.birth': '2009年生まれ · 高2',

      'stat.label.born': '生まれ年',
      'stat.value.grade': '高2',
      'stat.label.grade': '学年',
      'stat.label.interests': '興味分野',
      'stat.value.major': '情報',
      'stat.label.major': '専攻',

      'about.title': 'プロフィール',
      'about.sub': '少し経歴と、少し日常。',
      'about.story.title': '私の話',
      'about.story.p1': '南京の工業高校で情報を学んでいる2年生です。普段は飛行機、ロケット、鉄道を調べるのが好きで、路線図や時刻表を見たり、面白い列車をメモしたりしています。',
      'about.story.p2': '大規模言語モデルに触れてから、調べものや小さなツール作りに使えると知りました。今は「Digital Life Platform」というプロジェクトを制作中で、Android のカスタムROMや移植も好きです。Snapdragon 835 のような旧機種に新しいシステムを載せたりしています。',
      'about.now.title': '最近考えていること',
      'about.list.1.t': '情報基礎',
      'about.list.1.d': '授業 · 手を動かす · 基礎固め',
      'about.list.2.t': 'ウェブ制作',
      'about.list.2.d': 'HTML · CSS · JavaScript',
      'about.list.3.t': 'LLM 活用',
      'about.list.3.d': 'プロンプト · 調べもの · 小さなツール',
      'about.list.4.t': 'Android いじり',
      'about.list.4.d': '移植 · 旧機種対応 · Snapdragon 835',
      'about.note.lead': 'このサイト：',
      'about.note.body': '公開したばかりで、内容はこれから増えていきます。航空・宇宙・鉄道・LLM・Android の話は大歓迎です。',

      'works.title': '興味分野',
      'works.sub': '航空・宇宙・鉄道・LLM・Android——もっと深めたい5つと、制作中のプロジェクト2つ。',
      'work.link': '話しかける',

      'work.aviation.title': '航空',
      'work.aviation.desc': '機種や路線、空港の仕組みを見るのが好きです。好きなメーカーはエアバス、好きな機体はコンコルド。あのデルタ翼は今でも色あせません。',
      'work.aviation.tag1': 'エアバス',
      'work.aviation.tag2': 'コンコルド',
      'work.aviation.tag3': '路線',

      'work.space.title': '宇宙',
      'work.space.desc': 'SpaceX と Starship の打ち上げを毎回追っています。ロケットが設計図から再利用できる機械になっていく過程が好きで、好きな企業もロケットもそこです。',
      'work.space.tag2': 'Starship',
      'work.space.tag3': '再使用',

      'work.rail.title': '鉄道',
      'work.rail.desc': '列車番号、路線、時刻表に夢中です。よく乗る路線を分かりやすいタイムラインと駅図にしたい。ついでに各駅のホーム番号も覚えたいです。',
      'work.rail.tag1': '列車番号',
      'work.rail.tag2': '路線',
      'work.rail.tag3': '時刻表',

      'work.llm.title': '大規模言語モデル',
      'work.llm.desc': 'デジタルツインのような能力に惹かれ、うまく問いを立てる方法を研究中です。制作中の「Digital Life Platform」もここから生まれました。',
      'work.llm.tag1': 'デジタルツイン',
      'work.llm.tag2': 'プロンプト',

      'work.android.title': 'Android',
      'work.android.desc': 'ソフトウェア寄りで、カスタムROMや移植が好きです。モデルを使って Snapdragon 835 のような旧機種に Android 17 を持ち込み、もう少し長く使えるようにしたいです。',
      'work.android.tag1': 'カスタムROM',
      'work.android.tag2': '移植',
      'work.android.tag3': 'Snapdragon 835',

      'work.digital.title': 'Digital Life Platform',
      'work.digital.desc': '制作中のプロジェクト。LLM とデジタルツインのアイデアを探り、動き続けられるデジタル生命体を目指しています。',
      'work.digital.tag1': '制作中',
      'work.digital.tag2': 'LLM',
      'work.digital.tag3': 'デジタルツイン',

      'work.bootlog.desc': '自作の KernelSU モジュール。起動時間・ロック解除の所要時間・各起動フェーズを読みやすいログにまとめ、Material 3 に切り替えられる WebUI ダッシュボードも用意しています。',
      'work.link.github': 'GitHub で見る',

      'fav.title': 'お気に入り',
      'fav.make': 'メーカー',
      'fav.make.value': 'エアバス',
      'fav.plane': '機体',
      'fav.plane.value': 'コンコルド',
      'fav.agency': '宇宙企業',
      'fav.rocket': 'ロケット',
      'fav.rocket.value': 'Starship',

      'skills.title': '学習中',
      'skills.sub': '自分のペースで、少しずつ。',
      'skill.code.title': 'プログラミング基礎',
      'skill.code.desc': '授業で情報の基礎を学び、小さなプログラムや課題を書いて、文法と論理を身につけています。',
      'skill.code.level': '入門',
      'skill.web.title': 'ウェブ制作',
      'skill.web.desc': 'このサイトが練習作。レイアウトも配色もダークモードも自分で書いて、作りながら直しています。',
      'skill.web.level': '学習中',
      'skill.llm.title': 'LLM ツール',
      'skill.llm.desc': 'AI で調べものやノート整理、小さなスクリプト作成。より良いプロンプトの書き方も勉強中です。',
      'skill.llm.level': '常用',
      'skill.android.title': 'Android いじり',
      'skill.android.desc': 'ROM 焼きや移植が好き。モデルを使って Snapdragon 835 のような旧機種に新しいシステムを載せたいです。',
      'skill.android.level': '試行中',

      'contact.title': '連絡先',
      'contact.sub': '航空、宇宙、鉄道、LLM、Android、何でもどうぞ。',
      'contact.card.title': '話しませんか？',
      'contact.card.desc': 'サイトはまだ更新中です。お気軽にどうぞ。まずはサイトの URL か個人ドメインをコピーしてください。',
      'contact.copy.page': 'サイト URL をコピー',
      'contact.copy.domain': 'ドメインをコピー',
      'toast.page': 'サイト URL をコピーしました',
      'toast.domain': 'ドメインをコピーしました：com.zhongling.me',
      'contact.city.title': '都市',
      'contact.city.value': '南京 · 工業高校在学',
      'contact.github.title': 'GitHub',
      'contact.github.chip': 'プロフィールを開く',
      'contact.domain.title': '個人ドメイン',
      'contact.domain.chip': '準備中',
      'contact.interests.title': '興味分野',
      'contact.interests.value': '航空 · 宇宙 · 鉄道 · LLM · Android',
      'contact.coolapk.title': 'Coolapk',
      'contact.coolapk.chip': 'アプリ推奨',
      'contact.qq.title': 'QQ',
      'contact.qq.value': '2969484559 · 一架鐘靈航空',
      'contact.qq.chip': 'QR コードを見る',
      'lightbox.caption': 'QR をスキャンして友だち追加 · QQ 2969484559',
      'lightbox.close': '閉じる',
      'alt.avatar': '李頲のアイコン',
      'alt.qr': 'QQ QR コード',

      'footer.copyright': '© 2026 李頲 · com.zhongling.me',
      'footer.org': '鐘靈軟體設計局',
      'footer.built': '素の HTML / CSS / JavaScript で構築'
    }
  };

  var ATTR_MAP = [
    ['data-i18n-aria-label', 'aria-label'],
    ['data-i18n-title', 'title'],
    ['data-i18n-alt', 'alt'],
    ['data-i18n-toast', 'data-toast']
  ];

  function currentLang() {
    var lang = window.__initialLang || document.documentElement.getAttribute('data-lang');
    return DICT[lang] ? lang : 'en';
  }

  function applyLang(lang) {
    if (!DICT[lang]) lang = 'en';
    var dict = DICT[lang];
    var base = DICT['zh-CN'];
    var root = document.documentElement;

    function get(key) {
      return dict[key] != null ? dict[key] : base[key];
    }

    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'zh-TW' ? 'zh-Hant' : lang);

    if (get('meta.title')) document.title = get('meta.title');
    var desc = document.querySelector('meta[name="description"]');
    if (desc && get('meta.description')) desc.setAttribute('content', get('meta.description'));

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var value = get(nodes[i].getAttribute('data-i18n'));
      if (value != null) nodes[i].textContent = value;
    }

    for (var m = 0; m < ATTR_MAP.length; m++) {
      var dataAttr = ATTR_MAP[m][0];
      var realAttr = ATTR_MAP[m][1];
      var els = document.querySelectorAll('[' + dataAttr + ']');
      for (var j = 0; j < els.length; j++) {
        var text = get(els[j].getAttribute(dataAttr));
        if (text != null) els[j].setAttribute(realAttr, text);
      }
    }

    var codeEl = document.getElementById('langCode');
    if (codeEl) codeEl.textContent = CODES[lang] || lang;

    var opts = document.querySelectorAll('.lang__opt');
    for (var k = 0; k < opts.length; k++) {
      var selected = opts[k].getAttribute('data-lang') === lang;
      opts[k].setAttribute('aria-selected', selected ? 'true' : 'false');
    }

    try { document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } })); } catch (e) {}
  }

  function initSwitcher() {
    var toggle = document.getElementById('langToggle');
    var menu = document.getElementById('langMenu');
    if (!toggle || !menu) return;

    function close() {
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    }
    function open() {
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
    }

    toggle.addEventListener('click', function (event) {
      event.stopPropagation();
      if (menu.hidden) open(); else close();
    });

    var opts = menu.querySelectorAll('.lang__opt');
    for (var i = 0; i < opts.length; i++) {
      opts[i].addEventListener('click', function () {
        var lang = this.getAttribute('data-lang');
        try { localStorage.setItem(STORE, lang); } catch (e) {}
        applyLang(lang);
        close();
        toggle.focus();
      });
    }

    document.addEventListener('click', function (event) {
      if (menu.hidden) return;
      if (menu.contains(event.target) || toggle.contains(event.target)) return;
      close();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.hidden) {
        close();
        toggle.focus();
      }
    });
  }

  function boot() {
    applyLang(currentLang());
    initSwitcher();
    var root = document.documentElement;
    root.className = root.className.replace(/\s*i18n-wait/g, '');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.siteI18n = { apply: applyLang, dict: DICT };
})();
