/**
 * 黄欣铭个人网站 v5 — 高阶视觉作品集与轻量个人名片配置
 * 微信二维码：assets/wechat-qr.jpg（已启用）；如需更换，直接覆盖该图片即可。
 */

window.SITE_CONFIG = {
  contact: {
    wechatQr: "assets/wechat-qr.jpg",
    wechatId: "",     // 可选：填入公开微信号后，联系卡会出现「一键复制微信号」按钮
    wechatNote: "添加时请备注来意，如：PPT 定制 / 视频合作",
    githubUrl: "https://github.com/hxm583631682-ui/nocturne-doc-guardian"
  },

  // 名片数据条（用数字代替头衔）
  stats: [
    { num: "59", label: "个 PPT 项目" },
    { num: "48+", label: "期成语动画" },
    { num: "4", label: "门专业课" },
    { num: "V16", label: "自研点名助手" }
  ],

  // 个人轻量标签（自然克制，去简历化）
  identityTags: [
    { label: "机电一体化 · 中级工程师", primary: true },
    { label: "高校双师型教师" },
    { label: "电工高级工" },
    { label: "机械设计本科" }
  ],

  profileFocus: [
    { label: "PPT 全案", value: "工业智造 · 新国风 · 电影感汇报" },
    { label: "动态影像", value: "硬核科普 · 自动化视觉分镜" },
    { label: "教学与工具", value: "机电实训 · 点名助手 · 开源规则" }
  ],

  // 首屏电影感自动转场舞台（5 张最具高级感的代表作）
  heroSlides: [
    {
      src: "assets/ppt/ppt-ind-01.webp",
      tag: "暗夜光铸黑金 · 工业宣传",
      title: "以精立业 · 精密制造与自动化全案",
      actionType: "ppt",
      actionId: "ppt-ind"
    },
    {
      src: "assets/ppt/ppt-eco-02.webp",
      tag: "3D 剖面沙盘 · 生态环保",
      title: "绿脉焕新 · 多阶人工湿地 3D 沙盘与数据全案",
      actionType: "ppt",
      actionId: "ppt-eco"
    },
    {
      src: "assets/ppt/ppt-epic-01.webp",
      tag: "电影级暗金 · 古今镜鉴",
      title: "关中策 · 大型标杆工程三联视觉目录",
      actionType: "ppt",
      actionId: "ppt-epic"
    },
    {
      src: "assets/ppt/ppt-edu-01.webp",
      tag: "新中式纵轴 · 讲课比赛",
      title: "祖国的首都北京 · 地理讲课比赛标杆课件",
      actionType: "ppt",
      actionId: "ppt-edu"
    },
    {
      src: "assets/ppt/ppt-celadon-01.webp",
      tag: "青瓷高定 · 翡翠织锦",
      title: "重大疾病诊治中心 · 翡翠织锦烫金银杏全案",
      actionType: "ppt",
      actionId: "ppt-celadon"
    },
    {
      src: "assets/video/vid-sci-breaker.webp",
      tag: "硬核科普 · 在线成片",
      title: "空气开关为何有时秒跳，有时等一会儿？",
      actionType: "video",
      actionId: "vid-breaker"
    }
  ],

  // PPT 同页分层拉幕对比：生图与组件层 vs 原生文字成品
  styleCompare: {
    title: "一页 PPT 的两层做法",
    subtitle: "左右拖动中线：左边是底图与透明组件，右边是叠上原生文字后的成品（新中式 2.5D 地学讲课模板 · 封面）。",
    leftLabel: "底图 + 透明组件",
    leftSrc: "assets/ppt/ppt-layers-raw.webp",
    rightLabel: "原生文字成品",
    rightSrc: "assets/ppt/ppt-layers-final.webp"
  },

  // 6 组高阶 PPT 全案（16:9 全幅出图 · 悬停自动转场内页 · 客户信息均已脱敏）
  pptCases: [
    {
      id: "ppt-ind",
      index: "01",
      category: "暗夜光铸黑金 × 精密工业",
      title: "精密制造与智能自动化 · 企业宣传全案",
      cover: "assets/ppt/ppt-ind-01.webp",
      hoverSrc: "assets/ppt/ppt-ind-02.webp",
      highlights: [
        "暗夜光铸黑金封面以六轴焊接机械臂与炙热焊花为核心视觉锚点，冷蓝轮廓光与琥珀金主标瞬间拉满德系精工气场。",
        "章节过渡页用斜切激光蓝光束串联自动化高速冲压产线与 3D 全息地球，彻底打破传统工业宣传册的沉闷拼图。",
        "产品样件页采用金属拉丝玻璃态展柜与高精度实物光影统一处理，客户企业信息已完成无痕脱敏。"
      ],
      slides: [
        { src: "assets/ppt/ppt-ind-01.webp", caption: "暗夜光铸黑金封面 · 工业焊接机械臂与冷暖逆光氛围" },
        { src: "assets/ppt/ppt-ind-02.webp", caption: "章节过渡页 · 激光斜切光束与自动化高速冲压产线" },
        { src: "assets/ppt/ppt-ind-03.webp", caption: "市场定位过渡页 · 3D 蓝光全息地球与金属样件实景" },
        { src: "assets/ppt/ppt-ind-04.webp", caption: "核心产品样件页 · 拉丝金属玻璃展框与高精密冲压件" }
      ]
    },
    {
      id: "ppt-edu",
      index: "02",
      category: "新中式纵轴 × 讲课比赛",
      title: "祖国的首都北京 · 地理讲课比赛标杆课件",
      cover: "assets/ppt/ppt-edu-01.webp",
      hoverSrc: "assets/ppt/ppt-edu-02.webp",
      pages: "15 页·精选 4",
      highlights: [
        "以「一条中轴线」为叙事主线，左侧压线纵轴导航贯穿 15 页，四站航线把一节 45 分钟的课讲成一次打卡之旅。",
        "暖宣米白底配故宫朱红、墨藏青与黛青松绿克制四色，实绘地图、原生可编辑图表与拍立得实拍墙按页型轮换，相邻两页不重复骨架。",
        "内含 PPT 原生触发器「点击归位」课堂小游戏，并配套教学设计、导学案与逐字稿四件套，页码严丝合缝。"
      ],
      slides: [
        { src: "assets/ppt/ppt-edu-01.webp", caption: "情境导入 · 中轴线申遗成功与四站航线" },
        { src: "assets/ppt/ppt-edu-02.webp", caption: "自然地理 · 实绘地形图与地形 / 河流 / 气候三叠卡" },
        { src: "assets/ppt/ppt-edu-03.webp", caption: "城市职能 · 八边形辐射四大中心定位" },
        { src: "assets/ppt/ppt-edu-04.webp", caption: "古都礼序 · 旧城平面图、大数字与世界遗产拍立得墙" }
      ]
    },
    {
      id: "ppt-eco",
      index: "03",
      category: "新国风青绿 × 3D 生态沙盘",
      title: "绿脉焕新 · 创新大赛生态治水全案",
      cover: "assets/ppt/ppt-eco-01.webp",
      hoverSrc: "assets/ppt/ppt-eco-02.webp",
      highlights: [
        "封面融合千里江山青绿烟岚、鎏金肌理书法与实景生态湿地，水波流光自然串联核心标题与赛道信息。",
        "项目概述页以 3D 剖面生态湿地沙盘镇场，上方悬浮三枚鎏金底座核心数据，四周暗翠琉璃框形成高密度有序结构。",
        "内页涵盖峡谷大字时间轴与 3D 立体地形流域风险图，每一页版式各不相同且统一青绿鎏金格调。"
      ],
      slides: [
        { src: "assets/ppt/ppt-eco-01.webp", caption: "新国风青绿封面 · 烟岚远山、鎏金肌理书法与湿地实景融合" },
        { src: "assets/ppt/ppt-eco-02.webp", caption: "3D 生态沙盘总览 · 四阶湿地剖面模型与鎏金指标底座" },
        { src: "assets/ppt/ppt-eco-03.webp", caption: "缘起脉络页 · 青绿峡谷河流与半透明墨绿时间轴" },
        { src: "assets/ppt/ppt-eco-04.webp", caption: "行业痛点页 · 3D 立体流域地形图与多维实证案例卡" }
      ]
    },
    {
      id: "ppt-open",
      index: "04",
      category: "蓝金动态开场 × 竞赛答辩",
      title: "双幕开场 · 一页内从现场对话切入项目封面",
      cover: "assets/ppt/ppt-open-01.webp",
      video: "assets/ppt/ppt-open-loop.mp4",
      pages: "1 页·原生动画",
      highlights: [
        "答辩开场不急着亮标题：A / B 两位角色的四句对白逐条揭示，再映射到现场暴露的三个问题，最后用一句反问收束。",
        "全部为 PPT 原生动画与可编辑文字，讲完提问单击一次，同页约 0.6 秒淡出切入正式封面，不跳页、不卡顿。",
        "已沉淀为可复用模板：对白、问题、现场图与封面标题都能直接替换，换个题目就是新的开场。"
      ],
      slides: [
        { src: "assets/ppt/ppt-open-01.webp", video: "assets/ppt/ppt-open-loop.mp4", caption: "动态预览 · 对白逐条揭示 → 现场问题 → 反问 → 同页切入封面" },
        { src: "assets/ppt/ppt-open-01.webp", caption: "第一幕 · 现场对话与三个问题" },
        { src: "assets/ppt/ppt-open-02.webp", caption: "第二幕 · 同页淡出后的项目封面" }
      ]
    },
    {
      id: "ppt-epic",
      index: "05",
      category: "暗金电影感 × 古今镜鉴",
      title: "关中策 · 大型标杆工程暗金史诗全案",
      cover: "assets/ppt/ppt-epic-01.webp",
      hoverSrc: "assets/ppt/ppt-epic-02.webp",
      highlights: [
        "跳出传统工程汇报的呆板蓝白模板，以「楚汉镜鉴·萧何镇关中」为叙事母题，打造三联电影海报级暗金目录页。",
        "封面将古代雄关城楼与远景现代超级厂房、塔吊暮光融于同一幅画卷，鎏金飞白书法配朱红篆印气势磅礴。",
        "内页既有暖光粮仓沙盘的叙事过渡，也用暗黑鎏金仪表圆环稳稳托住 98.44% 等一线工程量化实绩。"
      ],
      slides: [
        { src: "assets/ppt/ppt-epic-01.webp", caption: "三联电影级目录 · 前线困局 / 后方托举 / 体系固本" },
        { src: "assets/ppt/ppt-epic-02.webp", caption: "暗金史诗主封面 · 古今建筑同框与鎏金飞白主标" },
        { src: "assets/ppt/ppt-epic-03.webp", caption: "第二篇章过渡页 · 暖灯粮仓实景与立体战略沙盘" },
        { src: "assets/ppt/ppt-epic-04.webp", caption: "量化成效页 · 暗金环形仪表与现场实景双框排布" }
      ]
    },
    {
      id: "ppt-celadon",
      index: "06",
      category: "宋瓷翡翠织锦 × 医疗高定",
      title: "青瓷高定 · 重点学科申报汇报全案",
      cover: "assets/ppt/ppt-celadon-01.webp",
      hoverSrc: "assets/ppt/ppt-celadon-02.webp",
      highlights: [
        "以深翠织锦丝绸肌理搭配鎏金银杏叶刺绣作底，将现代曲面玻璃建筑柔和融入东方雅致色调，高级克制不浮夸。",
        "目录页采用深青瓷中式切角牌匾配暖白细金边长条与立体金徽，视觉呼吸感与层次感兼备。",
        "数据与架构内页在温润青白底上构筑 2.5D 悬浮卡片与闭环流程图，兼顾评审高密度阅读与画册级美感（院名已脱敏）。"
      ],
      slides: [
        { src: "assets/ppt/ppt-celadon-01.webp", caption: "青瓷高定封面 · 翡翠丝绸织锦、烫金银杏刺绣与现代建筑" },
        { src: "assets/ppt/ppt-celadon-02.webp", caption: "翡翠织锦目录页 · 中式切角牌匾与立体金徽阶梯排布" },
        { src: "assets/ppt/ppt-celadon-03.webp", caption: "学科优势对比页 · 青白柔光底上的 2.5D 指标矩阵" },
        { src: "assets/ppt/ppt-celadon-04.webp", caption: "诊疗模式架构页 · 急危重症救治与多学科协同闭环图" }
      ]
    }
  ],

  // 可悬停自动播放 + 点击全屏有声的硬核科普视频
  scienceVideos: [
    {
      id: "vid-breaker",
      tag: "电工原理",
      title: "空气开关为何有时秒跳，有时等一会儿？",
      cover: "assets/video/vid-sci-breaker.webp",
      videoSrc: "assets/video/vid-sci-breaker.mp4",
      note: "结合电工电子教学，拆解双金属片热脱扣（过载延时）与电磁线圈瞬时脱扣（短路秒断）。"
    },
    {
      id: "vid-can",
      tag: "机械结构",
      title: "易拉罐拉环往上抬，盖片怎么往里折？",
      cover: "assets/video/vid-sci-can.webp",
      videoSrc: "assets/video/vid-sci-can.mp4",
      note: "用 3D 剖面动画拆解铆钉支点、两段式杠杆切换与预刻痕应力集中设计。"
    },
    {
      id: "vid-lighter",
      tag: "压电物理",
      title: "打火机没电池，按一下怎么有电火花？",
      cover: "assets/video/vid-sci-lighter.webp",
      videoSrc: "assets/video/vid-sci-lighter.mp4",
      note: "呈现压电陶瓷受撞击瞬间产生数千伏高压电弧的物理机制与暗棚视觉表达。"
    }
  ],

  // 胶片画廊无缝滚动画卷（成语故事 48+ 期 × 手绘视觉分镜 15+ 期）
  reelWorks: [
    {
      id: "reel-geqian",
      tag: "手绘分镜视觉",
      title: "搁浅 · 海滩油画风",
      src: "assets/video/vid-art-geqian.webp",
      note: "歌词情绪自动化视觉转译实验（尊重原曲版权，仅展示静态分镜画作）。"
    },
    {
      id: "reel-koumi",
      tag: "成语故事 · 四件套",
      title: "口蜜腹剑 · 嘴上好听心里害人",
      src: "assets/video/vid-idiom-koumifujian.webp",
      note: "古风成语系列代表作：角色一致性控图 + 个人主页卡 / 分享卡 / 视频 / 文案自动交付。"
    },
    {
      id: "reel-beilu",
      tag: "手绘分镜视觉",
      title: "一路向北 · 雨夜山路",
      src: "assets/video/vid-art-yiluxiangbei.webp",
      note: "冷蓝雨夜与暖黄街灯倒影氛围控制，探索电影感自动分镜与色调锚定。"
    },
    {
      id: "reel-zhongliu",
      tag: "成语故事 · 四件套",
      title: "中流击楫 · 立誓收复失土",
      src: "assets/video/vid-idiom-zhongliujiji.webp",
      note: "大场景群像构图配合书法主标，兼顾手机端小屏标题安全区与画面张力。"
    },
    {
      id: "reel-mimi",
      tag: "手绘分镜视觉",
      title: "不能说的秘密 · 暖光图书馆",
      src: "assets/video/vid-art-mimi.webp",
      note: "左留白题字 + 右逆光插画杂志感构图，配套代码渲染古诗词动效《山居秋暝》等实验。"
    },
    {
      id: "reel-haishi",
      tag: "成语故事 · 四件套",
      title: "海市蜃楼 · 眼见不一定为实",
      src: "assets/video/vid-idiom-haishishenlou.webp",
      note: "将古人远眺奇观与光学折射认知自然结合，批量化稳定生产 48+ 期成语内容。"
    }
  ],

  // 抽屉内容 01：高校工科课程
  courses: [
    {
      code: "01",
      title: "液压与气压传动及实训",
      meta: "理实一体 · 机电一体化核心课",
      desc: "系统建设课程标准、教案、实训大纲与实训指导书，聚焦典型液压回路搭建与故障排查。"
    },
    {
      code: "02",
      title: "电工电子技术 / 电工实训",
      meta: "专业基础 · 物联网 / 无人机专业",
      desc: "编写洞洞板焊接、八路抢答器电路板实操及整机排故指南，把电路原理落到动手实训。"
    },
    {
      code: "03",
      title: "智能产品安装与调试",
      meta: "项目化教学 · 智能电子专业",
      desc: "围绕装配工艺、调试规范与教学工作手册形成闭环，注重规范化排障思维训练。"
    },
    {
      code: "04",
      title: "机械制图 CAD 与专业建设",
      meta: "机电一体化中级工程师 · 双师型教师",
      desc: "机械设计制造及其自动化本科背景，深度参与 2022–2026 级多专业人才培养方案编制与中青年课题。"
    }
  ],

  // 抽屉内容 02：课堂点名助手体验版名单（脱敏虚拟数据）
  demoStudents: [
    { id: "01", name: "林致远", major: "机电 1 班" },
    { id: "02", name: "陈知夏", major: "机电 1 班" },
    { id: "03", name: "周明轩", major: "机电 1 班" },
    { id: "04", name: "苏清禾", major: "机电 1 班" },
    { id: "05", name: "许嘉木", major: "机电 2 班" },
    { id: "06", name: "郑安然", major: "机电 2 班" },
    { id: "07", name: "沈星河", major: "物联网 2 班" },
    { id: "08", name: "唐语桐", major: "物联网 2 班" },
    { id: "09", name: "顾景行", major: "无人机 1 班" },
    { id: "10", name: "陆思源", major: "无人机 1 班" },
    { id: "11", name: "叶书宁", major: "智能电子 2 班" },
    { id: "12", name: "何予安", major: "智能电子 2 班" }
  ],

  // 抽屉内容 03：AI 实战笔记（精选 5 篇，带可复制提示词）
  articles: [
    {
      id: "art-qa",
      tag: "质量控制",
      title: "别让 AI 替你交稿：一套“红黄绿”交付前质检法",
      body: "拿到初稿别急着润色，先把问题分三层：红色问题（姓名、日期、金额、政策、附件、完成状态）必须回原始依据，绝不能顺手补齐；黄色问题（结论边界、语气、责任人）由责任人拍板；绿色问题（错别字、冗长句、术语统一）才交给 AI 批量修正。",
      prompt: `你是“交付前质检员”，不是代写者。请检查我提供的初稿，只发现问题，不直接重写全文，也不补充任何未提供的事实。
按“红色（须核依据）/ 黄色（须人判断）/ 绿色（文字规范）”列出问题，引用最短原文并说明风险与建议动作；无法确认的一律标“待核验”，最后输出不超过 8 项发送前人工确认清单。`
    },
    {
      id: "art-doc",
      tag: "MIT 开源",
      title: "填 Word 模板最怕格式被改乱：我开源了一套固定模板填写规则",
      body: "申报书、标书、合同与教学手册真正难的是填完后样式与表格原封不动。项目已 MIT 开源至 GitHub（nocturne-doc-guardian）：坚守四条底线——原件不可覆盖、逐项检查文本/结构/渲染效果、失败回滚重写、允许自然分页不强行压页破坏样式。",
      url: "https://github.com/hxm583631682-ui/nocturne-doc-guardian",
      prompt: `把【原始模板.docx】作为不可修改的原件，仅在副本工作。每次只写入一个明确项，完成后分别检查位置、结构与渲染视觉；不通过则回退至最近干净检查点重写，允许内容自然顺延分页，不得擅自改样式。`
    },
    {
      id: "art-drill",
      tag: "汇报预演",
      title: "别让 AI 先替你写汇报：先让它扮演那个会追问的人",
      body: "汇报卡住往往不是文笔，而是关键问题没提前答。让 AI 只问不写：第一轮问目标与优先级，第二轮区分已核实证据与推测，第三轮逼出明确的取舍与拍板请求，把回答归类为「可直接讲 / 需补证据 / 需对方决策」。",
      prompt: `你是我的汇报预演搭档，只问不写、不补事实。根据我提供的脱敏材料分三轮提问：第一轮目标与优先级，第二轮证据与风险，第三轮取舍与决策请求。每轮最多 5 题，缺依据直接标“待补证据”。`
    },
    {
      id: "art-meeting",
      tag: "效率工作流",
      title: "把会议记录变成行动清单：上班族可直接复制的 AI 工作流",
      body: "脱敏整理会议纪要后，要求 AI 拆成四部分：已确认决定、行动项表（事项/负责人/截止时间/依赖/下一步）、待确认问题、风险提示。发出去前花三分钟人工核对负责人是否真的认领、日期是否出自原话。",
      prompt: `根据脱敏会议记录输出：1.已确认决定；2.行动项表（事项、负责人、截止时间、依赖项、下一步）；3.待确认问题（凡负责人/日期/结论不明确均列入）；4.风险提示。禁止补充未出现事实，日期不全写“待确认”。`
    },
    {
      id: "art-split",
      tag: "任务拆解",
      title: "先别急着开工：用 AI 把模糊任务拆成行动计划",
      body: "面对只说半句的模糊任务，先列出四个缺口，问不到的让 AI 给 2–3 个清晰选项拿着去找发起人做选择题，再做一页小样中途对齐，把最易返工的节点前移到第一天。",
      prompt: `你是我的任务拆解助手，不要直接写终稿。先提出最多 5 个必须确认的关键问题，对不确定项给 2-3 个选项；随后拆成不超过 7 步执行计划，标出最易返工节点与一份 30 分钟立即可执行的行动清单。`
    }
  ]
};
