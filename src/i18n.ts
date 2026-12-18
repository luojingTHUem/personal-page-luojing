export type SiteLanguage = "zh" | "en";

const EN: Record<string, string> = {
  "罗静": "Luo Jing",
  "教育": "Education",
  "地图": "Journey",
  "经历": "Experience",
  "项目": "Projects",
  "爱好": "Beyond Work",
  "联系": "Contact",
  "彩蛋": "Easter Egg",
  "联系我": "Contact Me",
  "/ 关于我": "/ ABOUT ME",
  "所有新的概念和范式": "Every new concept and paradigm",
  "都是让 AI 有用，工具好用的方式": "is simply another way to make AI useful and tools delightful.",
  "我希望能做出大众真正愿意用的 AI 产品。过去两年，我先后在蚂蚁支付宝、字节飞书、腾讯 IEG、平安科技参与知识问答、AIGC 生成、内容总结等各类 AI 产品，从 toB 到 toC、从交互到评测，一直在实践中体会 AI 能力如何在真实业务链路中创造价值。": "I want to build AI products that people genuinely choose to use. Over the past two years at Ant Group, Feishu, Tencent IEG and Ping An Technology, I have worked across enterprise search, AIGC, content summarization and conversational products—learning how AI creates value in real workflows, from B2B to consumer experiences and from interaction design to evaluation.",
  "做产品之外，我也在搭建自己的工具链：花期未来账本、工作日志平台、评测集构建 Skill 等，这些 Vibe Coding 项目都源于真实的工作需求和好奇心。": "Beyond product work, I build my own tools—from Huaqi, an AI future-cost ledger, to work-log and evaluation-set Skills. Every Vibe Coding project starts from a real problem and genuine curiosity.",
  "最后~我是罗静，可以叫我老罗，清华大学电子信息专硕在读，可提前实习，意向城市包括上海、深圳等。": "I’m Luo Jing—friends call me Lao Luo. I am pursuing a Master’s in Electronic Information at Tsinghua University, available for internships, and open to opportunities in Shanghai, Shenzhen and beyond.",
  "中南大学": "Central South University",
  "清华大学": "Tsinghua University",
  "信息管理本科": "B.Mgmt., Information Systems",
  "电子信息专硕": "M.Eng., Electronic Information",
  "实习经历": "Internship Experience",
  "问问 AI 助手": "Ask My AI Copilot",
  "教育背景": "Education",
  "技术与产品思维": "Technology and product thinking",
  "从这里并行生长": "have grown here, side by side.",
  "电子信息专业硕士": "M.Eng. in Electronic Information",
  "保研": "Recommended Admission",
  "Open Fiesta | 互联网＋创新设计方向": "Open Fiesta | Internet Innovation & Design",
  "产品设计与开发": "Product Design & Development",
  "机器学习与强化学习": "Machine Learning & Reinforcement Learning",
  "人工智能前沿": "Frontiers of Artificial Intelligence",
  "社会创新设计 · 交叉学科前沿": "Social Innovation · Interdisciplinary Frontiers",
  "信息管理与信息系统": "Information Management & Information Systems",
  "专业第一": "Ranked #1",
  "经济与管理学院": "School of Business",
  "系统分析与设计 · 管理信息系统": "Systems Analysis & Design · MIS",
  "Java 信息系统开发": "Java Information-System Development",
  "Python 大数据分析": "Big Data Analytics with Python",
  "运筹学 · 商务统计": "Operations Research · Business Statistics",
  "实习地图": "Internship Journey",
  "好奇心，是产品人的底色": "Curiosity is the foundation of product thinking.",
  "每一段旅程，都有自己的节奏": "Every journey has its own rhythm.",
  "每一段经历，都在开花": "Every experience blooms in its own time.",
  "好奇心，是创造的起点": "Curiosity is where making begins.",
  "扎实，是一切能力的前提": "Strong foundations make every capability possible.",
  "舞台教会我节奏，也教会我当下": "The stage taught me rhythm—and presence.",
  "每一次连接，都从专注开始": "Every meaningful connection begins with attention.",
  "一起做有趣的人": "Let’s stay curious and interesting.",
  "五家公司 · 三座城市 · 四段 AI 产品实习": "Five companies · Three cities · Four AI product internships",
  "佛山": "Foshan",
  "深圳": "Shenzhen",
  "杭州": "Hangzhou",
  "美的集团": "Midea Group",
  "美的": "Midea",
  "中国平安·平安科技": "Ping An · Ping An Technology",
  "平安科技": "Ping An Tech",
  "腾讯": "Tencent",
  "字节跳动·飞书": "ByteDance · Feishu",
  "飞书": "Feishu",
  "蚂蚁集团·支付宝": "Ant Group · Alipay",
  "蚂蚁": "Ant Group",
  "数据分析实习生": "Data Analytics Intern",
  "AI 产品经理": "AI Product Manager",
  "AI 产品工程师": "AI Product Engineer",
  "至今": "Present",
  "实习经历 · 详情": "INTERNSHIP EXPERIENCE · DETAILS",
  "把 AI 能力转化为": "Turning AI capabilities into",
  "更稳定、更清晰的产品体验": "clearer, more dependable product experiences.",
  "高精力、高执行力、高感知力。": "High energy, strong execution, sharp product instinct.",
  "蚂蚁集团 · 支付宝": "Ant Group · Alipay",
  "APP 端内消息速览+平台内部问答机器人": "In-app Message Digest + Internal Knowledge Assistant",
  "同时负责 to C 的支付宝消息速览工具改版，与 to B 的消息平台智能问答机器人从零搭建，覆盖产品改版、Prompt 开发、评测体系与知识图谱构建。": "Led a consumer-facing redesign of Alipay’s Message Digest while building an internal knowledge assistant from zero, spanning product design, prompt development, evaluation systems and knowledge-graph architecture.",
  "项目一 · 支付宝消息速览（to C）": "Project 1 · Alipay Message Digest (Consumer)",
  "结合 8 场线下用研与线上数据，重新梳理八大消息场景（资金变动、财富收益、快递、行程、医疗、生活服务、安全、权益）与业务规则；主导主页面改版、入口优化与后台管理平台三大模块，其中主页面改版已于 8 月底上线。": "Combined eight in-person research sessions with online data to redefine eight message scenarios and their business rules. Led the home-page redesign, entry optimization and admin platform; the new main experience shipped at the end of August.",
  "Prompt 开发与评测链路": "Prompt Development & Evaluation",
  "独立交付 7 个可上线的提示词；从 0 到 1 重构端到端评测链路与评价指标，协助研发完成基座模型能力评估与选型；沉淀《AI 产品评测方法论与操作手册》并上线评测 Skill，显著提升团队评测优化效率。": "Independently delivered seven production prompts, rebuilt the end-to-end evaluation workflow and metrics, supported foundation-model selection, and turned the methodology into both an operating handbook and a reusable evaluation Skill.",
  "项目二 · 消息平台智能问答机器人（to B）": "Project 2 · Messaging Platform Knowledge Assistant (Enterprise)",
  "消息平台上下游业务复杂，知识分散在代码、文档等各处，咨询效率低、重复性问题多；从零搭建问答机器人，实现对内提效与对外「接客」；采用图检索增强 GraphRAG，设计三层知识结构（L1 业务语义层 → L2 代码层 + mapping 映射 → L3 操作 SOP），接入代码、语雀知识库、数据表等四类知识；最新效果：Know 类基础咨询完成度 90%，Do 类执行咨询完成度 73%，已接入消息运营平台供产运研使用。": "Built a knowledge assistant from zero for a complex messaging ecosystem where answers were scattered across code and documents. Designed a three-layer GraphRAG structure—business semantics, code plus mappings, and operating SOPs—and connected four knowledge sources. It currently reaches 90% completion on Know requests and 73% on Do requests, and is used by product, operations and engineering teams.",
  "消息速览": "Message Digest",
  "Prompt 工程": "Prompt Engineering",
  "评测体系": "Evaluation Systems",
  "知识图谱": "Knowledge Graphs",
  "蚂蚁集团 · 产品截图因安全原因暂不贴出": "Ant Group · Product visuals omitted for confidentiality",
  "字节跳动 · 飞书 · 企业知识问答": "ByteDance · Feishu · Enterprise Knowledge Search",
  "独立推进多项交互需求从 0 到 GA，搭建 Query 洞察体系与评测链路，季度分析效率提升 70%。": "Took multiple interaction features from zero to GA, built a query-insight system and evaluation workflow, and improved quarterly analysis efficiency by 70%.",
  "功能交互类需求": "Interaction Features",
  "独立负责或核心参与 3 项交互型需求的方案设计与推进，具备从轻立项—评审—开发—联调—测试—GA 的完整经验；其中「全点位新增安全盾牌标识」峰值日点击 1.4w，「主对话支持双选答案」点击率 40%+，「输入框支持 @文档/群组」DAU 为大盘 2.15%。": "Owned or played a core role in three interaction initiatives from scoping through GA. A safety-shield treatment reached 14K peak daily clicks, dual-answer selection achieved 40%+ CTR, and @-mentioning documents or groups reached 2.15% of overall DAU.",
  "策略优化与评测": "Strategy Optimization & Evaluation",
  "熟悉对话产品从检索到生成的完整技术链路，搭建涵盖 Scan 深度检索、划词改写、多轮对话、语言判断、数字编码召回、季度 300Q、语种识别等多类评测集；熟练掌握「线上洞察—维度拆解—评测集构建—端到端机评/人评」的完整策略优化链路。": "Built evaluation sets across deep retrieval, selected-text rewriting, multi-turn dialogue, language decisions, numeric-code recall and quarterly 300-query benchmarks, covering the full loop from online insight to dimension design and end-to-end model/human evaluation.",
  "数据洞察": "Data & Query Insights",
  "基于 20 万条线上 Query 独立撰写 prompt，输出《2025 年四季度线上 Query 洞察》报告，系统梳理用户整体意图，并对操作执行、写作、生图等场景的能力短板展开专项分析；推动 Query 意图分类体系建设并实现全链路线上埋点，使季度洞察效率提升 70%，沉淀为后续季度分析的标准方法。": "Analyzed 200K production queries with a purpose-built prompt, authored the Q4 2025 Query Insight report, and identified capability gaps in task execution, writing and image generation. Drove an intent taxonomy and end-to-end instrumentation that improved quarterly insight efficiency by 70%.",
  "知识问答": "Knowledge Search",
  "评测优化": "Evaluation Optimization",
  "交互设计": "Interaction Design",
  "飞书知识问答产品截图": "Feishu enterprise knowledge-search interface",
  "腾讯 IEG · 游戏 AI 玩法与内部平台优化": "Tencent IEG · Game AI Experiences & Internal Platforms",
  "负责多款游戏 AI 内容产品及内部平台调研，四期迭代后评论满意度 95%+，同步完成智能体平台竞品分析与美术平台用研。": "Worked across game-AI content products and internal platform research. Four iterations raised AI-comment satisfaction above 95%, alongside competitive analysis of agent platforms and research for an art-production platform.",
  "元梦之星 · AI 评论": "DreamStar · AI Comments",
  "作为产品负责人输出需求文档、搭建人设 Prompt 与安全审核机制，兼顾评论合规性与拟人化效果；打通数据链路，完成外包人工截图到安全审核图的迁移；经四期迭代，最终实现 95%+ 的评论满意度。": "As product owner, wrote the requirements and designed persona prompts plus safety review, balancing compliance with natural character. Connected the data workflow and reached 95%+ satisfaction after four iterations.",
  "NBA 球星评论分类": "NBA Player Comment Classification",
  "结合虎扑爬虫、游戏数值、评论原声等多源数据，梳理分类规则并持续优化效果，推动项目上线，最终实现 95% 的分类准确率。": "Combined Hupu crawl data, game attributes and authentic user comments to design classification rules, ship the project and reach 95% accuracy.",
  "剑侠情缘 · AIGC 角色生图": "JX Online · AIGC Character Generation",
  "负责玩法与生图方案设计，围绕个性、境界、主灵根、出身四个维度，搭建「选项解析—Prompt 映射—差异化提示词」的完整体系。": "Designed the gameplay and image-generation system around personality, rank, elemental affinity and origin, building a complete option-to-prompt mapping framework.",
  "内部平台调研": "Internal Platform Research",
  "完成 Coze、腾讯元器、蜘蛛智能体工坊的竞品分析，输出功能对比报告并梳理「小智」平台迭代计划；参与美术平台「三谦」用户研究，输出调研问卷、需求洞察与原画师提效报告。": "Benchmarked Coze, Tencent Yuanqi and Spider Agent Studio, produced a feature comparison and iteration roadmap, and conducted user research for an art platform with actionable workflow insights.",
  "游戏 AI": "Game AI",
  "竞品调研": "Competitive Research",
  "竞品分析": "Competitive Analysis",
  "元梦之星 AI 评论截图": "DreamStar AI-comment interface",
  "中国平安 · 平安科技 · 销辅机器人": "Ping An · AI Sales Assistants",
  "参与车险续保机器人与电话销售座席销辅两款 AI 产品，试点组协销率较对照组提升 20%，最终面向 2 万座席开放。": "Worked on an auto-insurance renewal bot and a call-center sales assistant. The pilot improved cross-selling by 20% versus control and ultimately rolled out to 20K agents.",
  "智小安 · 车险续保机器人（to C）": "Zhixiaoan · Auto-Insurance Renewal Bot (Consumer)",
  "跟进各版本需求，覆盖产品解读、异议处理流程、一人名下多车、超级产品等功能；协助梳理业务流程、编写 PRD、维护需求池、补充原型样例、评估版本人力饱和度；对意图识别、异议处理等子模型下发数据标注任务，与工程、算法对接，确保需求高效落地。目前已接入 11 款非车产品，二期在浙江地区全面面客。": "Drove requirements across product explanation, objection handling, multi-car ownership and bundled products; wrote PRDs, maintained the backlog, expanded prototypes, planned capacity and coordinated labeling with engineering and ML teams. The bot now supports 11 non-auto products and serves customers across Zhejiang.",
  "直通 · 电话销售座席销辅机器人（to B）": "Zhitong · Call-Center Sales Assistant (Enterprise)",
  "独立完成 20 余次标注任务下发，涵盖标准制定、过程管控与 Badcase 回收统计，整理优化建议并持续跟踪算法迭代；从意图理解、上下文语义、问答匹配度等维度对蚂小财、度晓保、懂保保开展竞品调研；梳理保险销售服销期、销售期、兜底期各节点的实现情况，明确后续优化方向。": "Independently ran 20+ labeling cycles from standards and quality control to bad-case analysis, tracked model iterations, benchmarked competitors across intent, context and answer relevance, and mapped optimization opportunities across the insurance-sales journey.",
  "成果": "Outcome",
  "已覆盖上海、重庆 6000+ 座席试用，试点组策略采纳率达 70%，非车协销率较对照组提升 20%，最终面向 2 万座席全面开放。": "Piloted with 6,000+ agents in Shanghai and Chongqing, reached 70% strategy adoption and a 20% lift in non-auto cross-selling, then expanded to 20,000 agents.",
  "保险 AI": "Insurance AI",
  "销辅机器人": "Sales Assistant",
  "数据标注": "Data Labeling",
  "意图识别": "Intent Recognition",
  "平安智小安机器人": "Ping An Zhixiaoan Assistant",
  "美的集团 · 家用空调事业部": "Midea Group · Residential Air Conditioning",
  "在转型 AI 产品前完成数据分析基础训练，建立从业务数字中提炼有效信号的基本直觉。": "Built a strong analytics foundation before moving into AI product work, learning to extract meaningful signals from business data.",
  "数据分析": "Data Analytics",
  "负责空调产品线销售数据整理与多维度汇总，借助 SQL 与 Python 支撑销售周报/月报产出；参与「以旧换新」竞品市场分析，输出功能对比报告，为产品定价策略提供数据支撑。": "Prepared multidimensional sales analysis for air-conditioning product lines with SQL and Python, supported weekly and monthly reporting, and contributed trade-in market research and competitive analysis for pricing decisions.",
  "商业智能": "Business Intelligence",
  "美的集团 Logo": "Midea Group logo",
  "能力组合": "Capabilities",
  "懂 AI 也懂产品": "Fluent in both AI and product",
  "也能推动落地": "and able to ship.",
  "AI 产品设计": "AI Product Design",
  "对话体验设计": "Conversational UX",
  "智能体产品": "Agent Products",
  "策略优化": "Strategy Optimization",
  "评测体系搭建": "Evaluation Systems",
  "评测集构建": "Evaluation-Set Design",
  "机评 / 人评": "Model / Human Evaluation",
  "Query 洞察": "Query Insights",
  "Badcase 分析": "Bad-Case Analysis",
  "全链路数据埋点": "End-to-End Instrumentation",
  "指标拆解": "Metric Decomposition",
  "Java 前后端开发": "Java Full-Stack Development",
  "微信小程序": "WeChat Mini Programs",
  "工作与学习之外的我": "Beyond Work and Study",
  "专业之外": "Beyond the profession",
  "还有舞台": "there is also the stage.",
  "曾任清华大学 DK5s 街舞社社长、艺术团街舞队队长。任内课程体量增长 1.6 倍，全年开课 150+ 场、覆盖 8 大舞种、服务 6400+ 人次；以总导演与总策划的身份操办社团 10 周年专场《拾光之旅》——筹备近一年，集结 104 名演员，吸引 900+ 观众，这也是建社以来首场专场演出。": "I served as president of Tsinghua’s DK5s Street Dance Club and captain of the university art troupe’s street dance team. During my term, course volume grew 1.6×, with 150+ classes across eight styles serving 6,400+ attendances. As chief director and producer, I led the club’s first standalone anniversary show after nearly a year of preparation, bringing together 104 performers and 900+ audience members.",
  "舞台让我理解节奏、现场感和团队协作。这些东西渗透进了我做产品的方式里——对节奏的把控，对细节的执行，和在不确定中保持清醒。": "The stage taught me rhythm, presence and teamwork. Those lessons shape how I build products: pacing the work, executing the details, and staying clear-headed amid uncertainty.",
  "街舞社原创 MV《青春赞歌》由我担任导演与制片，完整体验了「把一个想法做成作品」的全过程，抖音收获 20w+ 播放与 3.3w+ 点赞。": "I directed and produced the club’s original music video Youth Anthem, taking an idea all the way to a finished work. It earned 200K+ views and 33K+ likes on Douyin.",
  "观看抖音作品《青春赞歌》": "Watch Youth Anthem on Douyin",
  "街舞 · 舞台表演": "Street Dance · Performance",
  "多次高校冠军": "Multiple University Championships",
  "专场演出总导演": "Chief Director of a Full Show",
  "300 人社群运营": "300-Member Community",
  "大合影": "Company Photo",
  "赛场特写": "Competition",
  "演出瞬间": "On Stage",
  "AIGC 物料": "AIGC Visuals",
  "清华演出": "Tsinghua Performance",
  "原创活动": "Original Event",
  "五星社团": "Five-Star Club",
  "现场表演": "Live Performance",
  "06 — 联系我": "06 — CONTACT",
  "欢迎交流 AI 产品": "Let’s talk AI products,",
  "实习机会与合作可能": "internships and possibilities.",
  "电子邮件": "Email",
  "电话": "Phone",
  "微信": "WeChat",
  "感谢你看到这里": "Thank you for making it this far.",
  "本网站的所有背景图为老罗当前的人格九宫格，我的短期目标是寻找一个心仪的工作，长期目标是做一个有趣的人。所以，无论你是谁，欢迎添加联系方式，一起来做有趣的人~": "Every background image on this site comes from my current personality nine-grid. My short-term goal is to find work I care about; my long-term goal is to remain an interesting person. Whoever you are, feel free to reach out—let’s make life a little more interesting together.",
  "空白九宫格": "Blank Nine-Grid",
  "老罗的人格九宫格": "Luo’s Personality Nine-Grid",
  "罗静 — AI 产品经理 · 清华大学 27 届": "LUO JING — AI PRODUCT MANAGER · TSINGHUA 2027",
  "ICP 备案号：京ICP备00000000号（备案通过后替换）": "ICP filing: Jing ICP 00000000 (placeholder)",
  "Vibe Coding · 精选项目": "VIBE CODING · SELECTED WORK",
  "从需求出发，": "Start from a real need,",
  "快速做出来。": "then build it fast.",
  "2 个产品 · 3 个 Skill，把真实问题变成可以体验、验证与复用的解法": "2 products · 3 reusable Skills — turning real problems into testable, tangible solutions.",
  "查看详情": "View Case Study",
  "返回项目": "Back to Projects",
  "为何设计": "WHY I BUILT IT",
  "核心亮点": "KEY HIGHLIGHTS",
  "完整文档": "Full Documentation",
  "已上线": "Live",
  "开发中": "In Development",
  "产品 · AI 记账": "PRODUCT · AI BOOKKEEPING",
  "产品 · AI 消费管理": "PRODUCT · AI SPENDING MANAGEMENT",
  "花期": "Huaqi",
  "一款从记录延伸到消费决策的 AI 工具：账本记清真实流水，花历展开未来负担，消费管理在付款前调取个人历史，帮助判断下一笔是否值得。": "An AI tool that extends bookkeeping into spending decisions: the ledger captures real transactions, the calendar reveals future obligations, and purchase management brings personal history into the moment before checkout.",
  "传统账本回答钱去了哪里，花期进一步让这些记录参与下一次消费决定。产品由三个主页面组成：账本通过截图、语音、表格或手动输入记录真实流水；花历展示房租、会员、还款等未来负担，并按预计寿命折算耐用品的日均或月均成本；消费管理则在付款前自动查找历史同类、已有替代、预算压力和剩余使用周期，生成可解释的购买建议。": "Traditional ledgers explain where money went; Huaqi lets those records inform the next purchase. Its three main views capture transactions through screenshots, voice, spreadsheets or manual input; reveal rent, subscriptions and repayments alongside the daily or monthly cost of durable goods; and generate explainable pre-purchase advice from similar purchases, substitutes, budget pressure and remaining product life.",
  "人们并不缺账单，而是过去的消费很少重新出现在下一次下单现场。我们常用“以后会经常用”说服自己，却不会记录家里已经有什么、类似商品用了多久、这笔钱会挤压多少预算。花期把购买前、付款后和再次购买串成闭环：记录成为证据，未来成本成为参照，最终决定仍由用户做。": "People do not lack transaction records; they lack a way for past purchases to reappear at the next checkout. We say “I’ll use it often” without checking what we already own, how long similar products lasted or how much budget a new purchase consumes. Huaqi closes the loop from pre-purchase to post-purchase review and the next decision, while leaving the final choice to the user.",
  "账本、花历、消费管理三页面，连接记录—复盘—决策": "Three views connect recording, review and decision-making",
  "订单截图与票据 OCR 自动识别，字段预设后再由用户确认": "OCR extracts orders and receipts, then presets fields for user confirmation",
  "结合历史同类、替代品、预算和使用周期生成可解释建议": "Explainable advice based on similar purchases, substitutes, budget and expected lifetime",
  "支持 AA 分账、分期还款、朋友意见链接等复杂场景": "Supports split bills, instalments and shareable links for friend feedback",
  "AI 识别": "AI Recognition",
  "消费决策": "Spending Decisions",
  "花期账本": "Huaqi Future Ledger",
  "一款同时看清当下流水与未来消费成本的 AI 账本。账本负责轻快记录真实支出，花历把已购商品转化为未来每天需要承接的成本，让“以后会经常用”变成可验证的消费判断。": "An AI ledger that shows both today’s cash flow and tomorrow’s cost of ownership. The ledger captures real spending with minimal friction; the Flower Calendar turns purchases into future daily costs, making “I’ll use it often” a testable claim.",
  "传统账本只保存钱花掉的瞬间，却很难回答一件商品未来是否真正值得。花期以“账本 + 花历”双视角重构记账：账本快捷、准确地记录真实流水；花历则依据商品的使用方式，把消费映射为未来每天需要承接的成本。AI 可通过快捷截图、语音或表格识别多笔账单，并建议即时、连续、指定日期等承接方式，用户只需核对确认。": "Traditional ledgers record the moment money leaves, but cannot tell whether a purchase will prove worthwhile. Huaqi combines a fast, accurate ledger with a Flower Calendar that maps each purchase to the future days expected to justify it. AI can extract multiple transactions from screenshots, voice or spreadsheets, suggest immediate, recurring or date-specific allocation, and leave the final check to the user.",
  "人们常用“以后会经常用”说服自己消费，但这个预期几乎从未被记录和复盘。花期把模糊的使用承诺量化为未来成本：早餐当天计入，会员按周期连续分摊，相机按平均使用周期折算，特定时期消费则归属未来具体日期。它不仅记录花了多少钱，也帮助判断一笔消费是否被未来真实使用所承接。": "People often justify a purchase with “I’ll use it often,” yet that promise is rarely recorded or reviewed. Huaqi converts it into future cost: breakfast belongs to today, memberships spread across their term, cameras across an expected usage cycle, and occasion-specific spending to named future dates. It records not only what was spent, but whether future use actually carries the purchase.",
  "账本 + 花历双视角，同时看清当下流水与未来成本": "Ledger + Flower Calendar: see current cash flow and future cost together",
  "截图、语音、表格识别多笔账单，AI 自动建议承接方式": "AI extracts multiple bills from screenshots, voice and spreadsheets, then suggests allocation",
  "支持即时、连续、指定日期等消费承接规则": "Immediate, recurring and date-specific cost allocation",
  "覆盖 AA 分账、分期与定期还款等复杂记账场景": "Handles split bills, instalments and scheduled repayments",
  "AI 记账": "AI Bookkeeping",
  "未来成本": "Future Cost",
  "花历": "Flower Calendar",
  "工具 · 实习记录": "TOOL · WORK LOG",
  "高效工作助手": "Focused Work Assistant",
  "个人高效工作追踪系统：自动汇聚语雀、钉钉、CodeFuse 等工作碎片，以多维表格替代数据库，AI 自动总结工作产出、提取待办、生成周报月报与汇报材料，并对每项工作经历做 OKR 相关度判断，让精力聚焦在真正重要的事项上。": "A personal work-tracking system that collects fragments from Yuque, DingTalk and CodeFuse, uses a multidimensional sheet as its database, and lets AI summarize output, extract tasks, draft reports and assess OKR relevance.",
  "从实习第一天开始维护的个人工作记录仓库。覆盖 6 种记录类型（语雀文档、钉钉消息、CodeFuse file-history、本地文件、手动录入、语音速记），通过 AI 自动总结为工作记录、提取 Todo、生成周报月报；OKR 看板自动计算每条记录与目标的关联度，支持 7 天趋势追踪；述职与答辩导出可一键生成结构化的 AI 总结报告，显著降低「写汇报」的认知负担。": "A personal work archive maintained from day one of each internship. It supports six input types, summarizes work with AI, extracts todos, creates weekly and monthly reports, tracks OKR relevance over seven days, and exports structured review materials in one click.",
  "高效工作的前提，是让「记录」和「总结」不再消耗额外精力。从第一天就自动沉淀工作碎片，需要汇报时直接筛选组织，而不是从零回忆。这是最低成本的个人知识管理方式。": "Effective work begins when recording and summarizing stop creating extra work. Capture fragments automatically from day one, then filter and organize them at reporting time instead of reconstructing everything from memory.",
  "5 大数据源自动采集（语雀 / 钉钉 / CodeFuse / 本地 / 手动）": "Automatic capture from five major sources",
  "AI 待办提取 + AI 周报月报 + 述职导出": "AI todo extraction, weekly/monthly reports and review exports",
  "OKR 关联度自动计算与 7 天趋势": "Automatic OKR relevance and seven-day trends",
  "零框架依赖，单文件 HTML + Node 脚本部署": "Framework-free deployment with single-file HTML and Node scripts",
  "工作记录": "Work Logging",
  "OKR 追踪": "OKR Tracking",
  "自动报告": "Automated Reports",
  "Skill · 原型": "SKILL · PROTOTYPING",
  "原型转交互 Demo": "Prototype-to-Interactive Demo",
  "把 Figma / Axure / 手绘 / 截图等原型，通过 6 步工作流生产为可分享的单文件 HTML Demo，迭代逼近真实产品体验。": "A six-step workflow that turns Figma, Axure, sketches or screenshots into a shareable single-file HTML demo and iteratively approaches the real product experience.",
  "产品评审和用户测试中，静态原型图往往无法传达真实的交互感。这个 Skill 通过六步闭环（读原型与拆解动线 → 组件化搭建页面 → 资产分离与画布适配 → 实现自然交互 → 截图验证与视觉修正 → 打包与验收），将任意格式原型转化为可在浏览器中直接运行的单文件 HTML Demo。内置 20×20 网格像素级采样对比，实测还原度达 97.5%；单文件零依赖，拷贝到任何设备都能直接打开。": "Static prototypes rarely convey real interaction during reviews or user tests. This Skill uses a six-step loop—understand the flow, componentize the page, separate assets, implement interaction, validate screenshots and package the result—to turn almost any prototype into a browser-ready single-file HTML demo. A 20×20 sampling grid supports pixel-level comparison, reaching 97.5% visual fidelity in testing.",
  "评审会上放一个能点击的 Demo，比展示静态截图效果好 10 倍。但把原型图转成代码通常需要几个小时。六步工作流把这个时间压缩到几分钟，让每次评审都能用上可交互的 Demo。更关键的是，用户调研阶段真实产品往往尚未开发完成，一个可点击的高保真 Demo 能让用户提前进入真实使用情境，获得更有代入感的反馈，而不是对着静态图凭空想象。": "A clickable demo communicates far more than static screenshots, but coding one usually takes hours. This workflow compresses that effort to minutes, making interactive prototypes practical for every review. It also gives research participants a realistic experience before the product exists, producing more grounded feedback.",
  "支持 Figma / Axure / 截图 / 手绘稿等多格式输入": "Accepts Figma, Axure, screenshots and hand-drawn inputs",
  "六步工作流端到端自动化": "Six-step end-to-end workflow",
  "20×20 网格像素级采样验证，还原度 97.5%": "20×20 pixel sampling with 97.5% measured fidelity",
  "单文件 HTML 零依赖，分享即用": "Zero-dependency single-file HTML, ready to share",
  "Skill · 评测": "SKILL · EVALUATION",
  "评测集构建工具": "Evaluation-Set Builder",
  "从需求文本、会议纪要或 AI 听记出发，自动完成需求澄清 → 维度拆解 → 文档撰写 → 表格创建，输出语雀文档 + 钉钉多维表格。": "Starting from a brief, meeting notes or AI transcript, the Skill automates clarification, dimension design, documentation and table creation, producing both a Yuque spec and a DingTalk multidimensional sheet.",
  "评测集构建是 AI 产品中最耗时也最容易出错的环节之一。这个 Skill 遵循无偏、真实、迭代、渐进四大设计原则：你只需输入一句评测需求，模型会主动追问澄清背景、范围与目标；随后自动拆解维度、生成示例 Case，最终产出两份标准化交付物——结构化的语雀需求文档和带 13 列标准字段的钉钉多维表格。在飞书和蚂蚁实习期间持续使用，已沉淀为可复用的工作流。": "Building evaluation sets is one of the most time-consuming and error-prone parts of AI product work. Guided by four principles—unbiased, realistic, iterative and progressive—the Skill starts from one request, asks clarifying questions, decomposes dimensions, generates sample cases, and produces two standardized outputs: a structured Yuque spec and a 13-column DingTalk table. I repeatedly used and refined it during internships at Feishu and Ant Group.",
  "每次搭建评测集都要重复同样的步骤：拆解需求 → 定义维度 → 设计测试用例 → 整理文档。这些步骤有规律可循，却消耗大量时间。把它做成 Skill 后，只需一句好需求，模型就会通过多轮追问补齐上下文，再自动生成两份可用文档，让我把精力放在关键判断而不是格式整理上。": "Evaluation-set work repeats the same sequence: understand the request, define dimensions, design cases and format the deliverables. Turning it into a Skill lets the model gather missing context and generate both documents automatically, leaving human attention for the decisions that matter.",
  "一句需求输入，模型主动追问澄清": "One request in; the model actively clarifies context",
  "自动拆解评测维度与示例 Case": "Automatic evaluation dimensions and sample cases",
  "输出语雀文档 + 钉钉多维表格（13 列标准字段）": "Outputs a Yuque spec and 13-column DingTalk table",
  "沉淀无偏、真实、迭代、渐进的评测原则": "Encodes unbiased, realistic, iterative and progressive evaluation principles",
  "Skill · 内容设计": "SKILL · CONTENT DESIGN",
  "AI 产品宣传卡片": "AI Product Promo Cards",
  "从 guizang-social-card-skill 衍生，聚焦 AI 产品与 Skill 宣传卡；新增离线图标库与截图智能取色，让卡片配色贴合真实产品界面。": "Derived from guizang-social-card-skill for AI products and Skills, with an offline icon library and screenshot-aware color extraction that matches each real interface.",
  "基于 guizang-social-card-skill 的视觉系统，聚焦为 AI 产品与 Skill 生成可直接发的小红书 / 公众号 / 微信横图宣传卡片。在自身实际使用过程中，针对截图裁切、配色情感、呼吸留白、文案表达、功能呈现等问题做了多轮针对性微调；并补上了原版没有的新能力——离线图标库与截图智能取色：给任意产品截图即可自动提取主色 / 辅助色 / 背景 / 文字色，让卡片配色与产品真实界面保持一致。": "Built on the visual system of guizang-social-card-skill, this Skill creates ready-to-publish promo graphics for Xiaohongshu, WeChat articles and social banners. Repeated real-world use drove refinements to cropping, color, whitespace, copy and feature presentation, plus two new capabilities: an offline icon library and screenshot-aware extraction of primary, secondary, background and text colors.",
  "宣传物料最大的成本不是'生成一张图'，而是'生成一张能看的图'。基于实际使用，对截图裁切、配色、文案做了多轮微调，并补上了离线图标库与截图智能取色两个新能力。": "The real cost of promotional material is not generating an image, but generating one worth publishing. Repeated use led to focused refinements in cropping, color and copy, plus offline icons and intelligent screenshot color extraction.",
  "从 guizang 衍生，在实际使用中持续微调版式/文案/配色细节": "Derived from guizang and refined through real use across layout, copy and color",
  "离线图标库：20 个 SVG 图标，断网也能完整渲染": "Offline icon library with 20 SVG icons",
  "截图智能取色：自动提取主色/辅助色/背景/文字色": "Screenshot-aware extraction of primary, secondary, background and text colors",
  "支持小红书 / 公众号 / 微信横图等多平台尺寸": "Supports Xiaohongshu, WeChat article and social-banner formats",
  "原型还原": "Prototype Recreation",
  "像素级验证": "Pixel-Level Validation",
  "自动化": "Automation",
  "语雀": "Yuque",
  "内容设计": "Content Design",
  "智能取色": "Smart Color Extraction",
  "罗静的 AI 助手 · 检索·归纳·回答": "Luo Jing’s AI Copilot · Retrieve · Synthesize · Answer",
  "你好！我是罗静的 AI 助手。你可以问我关于她的实习经历、技术能力或求职意向～": "Hi! I’m Luo Jing’s AI copilot. Ask me about her experience, technical strengths or career interests.",
  "输入你的问题…": "Ask a question…",
  "她适合 AI 产品经理岗位吗？": "Why is she a strong fit for AI product roles?",
  "她如何设计企业智能 Agent？": "How would she design an enterprise AI agent?",
  "她做过哪些 AI 对话产品？": "Which conversational AI products has she built?",
  "她的评测体系经验是什么？": "What is her experience with AI evaluation systems?",
};

const originals = new WeakMap<Node, string>();
const originalAttributes = new WeakMap<Element, Map<string, string>>();

function translateText(value: string): string {
  if (EN[value]) return EN[value];
  let next = value;
  const entries = Object.entries(EN).sort((a, b) => b[0].length - a[0].length);
  for (const [zh, en] of entries) {
    if (next.includes(zh)) next = next.split(zh).join(en);
  }
  return next;
}

function applyTextNode(node: Text, lang: SiteLanguage) {
  if (lang === "zh") {
    const original = originals.get(node);
    if (original !== undefined) node.nodeValue = original;
    return;
  }
  const value = node.nodeValue ?? "";
  if (!/[\u3400-\u9fff]/.test(value)) return;
  originals.set(node, value);
  const leading = value.match(/^\s*/)?.[0] ?? "";
  const trailing = value.match(/\s*$/)?.[0] ?? "";
  const body = value.trim();
  node.nodeValue = `${leading}${translateText(body)}${trailing}`;
}

function applyElementAttributes(element: Element, lang: SiteLanguage) {
  for (const attr of ["alt", "placeholder", "aria-label", "title"]) {
    const value = element.getAttribute(attr);
    if (!value) continue;
    let stored = originalAttributes.get(element);
    if (!stored) {
      stored = new Map();
      originalAttributes.set(element, stored);
    }
    if (lang === "zh") {
      const original = stored.get(attr);
      if (original !== undefined) element.setAttribute(attr, original);
    } else if (/[\u3400-\u9fff]/.test(value)) {
      stored.set(attr, value);
      element.setAttribute(attr, translateText(value));
    }
  }
}

function walk(root: Node, lang: SiteLanguage) {
  if (root.nodeType === Node.TEXT_NODE) applyTextNode(root as Text, lang);
  if (root.nodeType === Node.ELEMENT_NODE) applyElementAttributes(root as Element, lang);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    if (node.nodeType === Node.TEXT_NODE) applyTextNode(node as Text, lang);
    else applyElementAttributes(node as Element, lang);
  }
}

export function applySiteLanguage(lang: SiteLanguage) {
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  document.documentElement.dataset.siteLanguage = lang;
  document.title = lang === "en" ? "Luo Jing · AI Product Manager" : "罗静 · AI 产品经理";
  walk(document.body, lang);

  if (lang === "zh") return () => undefined;
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "characterData") applyTextNode(record.target as Text, "en");
      for (const node of record.addedNodes) walk(node, "en");
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  return () => observer.disconnect();
}
