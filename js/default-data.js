/* ==========================================================================
   晓石 PXS 产品 PPT 与白皮书彩页权威内容源 (default-data.js)
   写作铁律：每页只立 1 个核心观点，围绕该观点展开说明，每页支撑论点严格不超过 2 个（超出则独立成页）
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  NS.THEME_PRESETS = {
    "aurora-xiaoshi": {
      name: "破晓钴蓝·幻紫（旗舰无界柔光）",
      primary: "#1E5EFF",
      secondary: "#0D9488",
      accent: "#6344F5",
      cyan: "#06B6D4"
    },
    "sky-teal": {
      name: "冰川晴空·翡翠青",
      primary: "#0284C7",
      secondary: "#059669",
      accent: "#2563EB",
      cyan: "#22D3EE"
    },
    "royal-amber": {
      name: "深海信创蓝·暖金",
      primary: "#1D4ED8",
      secondary: "#0F766E",
      accent: "#D97706",
      cyan: "#60A5FA"
    },
    "slate-minimal": {
      name: "极简钛墨·冷青",
      primary: "#0F172A",
      secondary: "#059669",
      accent: "#4F46E5",
      cyan: "#64748B"
    }
  };

  NS.CHAPTER_OPTIONS = [
    "封面",
    "行业背景",
    "公司介绍",
    "产品介绍",
    "核心功能",
    "解决方案",
    "商业模式",
    "客户案例",
    "封底"
  ];

  NS.LAYOUT_OPTIONS = {
    ppt: [
      { id: "cover-hero", name: "画廊封面（核心主张 + 双支撑主线 + 右侧无框光棱雕塑）" },
      { id: "split-feature", name: "无框图文分栏（1 个核心观点 + ≤2 个细线论点 + 雕塑图形/视窗）" },
      { id: "comparison-matrix", name: "无框极简三线对比表（核心判断 + 赛道差异矩阵）" },
      { id: "closing-cta", name: "画廊封底（合作主张 + 两步落地路径 + 极简二维码）" }
    ],
    brochure: [
      { id: "wp-masthead-page", name: "白皮书首屏刊头页（双线书刊头 + 深度导语 + ≤2 论点 + 插画）" },
      { id: "wp-standard-page", name: "白皮书深度专题页（1 个核心观点 + 叙事长文 + ≤2 论点 + 插画）" },
      { id: "wp-matrix-page", name: "白皮书架构对比页（立体架构图 + 无框三线对比表）" },
      { id: "wp-closing-page", name: "白皮书实证封底页（标杆案例叙事 + ≤2 实证点 + 极简联系栏）" }
    ]
  };

  NS.BUILTIN_IMAGES = [
    { id: "img-boss-dashboard", name: "BOSS 全局运营大盘", url: "assets/screenshots/boss-dashboard.png" },
    { id: "img-digital-twin", name: "RUNE 3D 机房数字孪生系统", url: "assets/screenshots/digital-twin.png" },
    { id: "img-app-market", name: "智算应用市场 (50+ 官方模板)", url: "assets/screenshots/rune-app-market.png" },
    { id: "img-moha-genealogy", name: "魔哈 Moha 模型详情与系谱追踪", url: "assets/screenshots/moha-model-genealogy.png" },
    { id: "img-airouter-compare", name: "ChatApp 双模型深度思考同屏对比", url: "assets/screenshots/airouter-compare.png" },
    { id: "img-airouter-market", name: "AIRouter 企业级模型广场", url: "assets/screenshots/airouter-marketplace.png" },
    { id: "img-airouter-pricing", name: "AIRouter 多维 Token 费率表", url: "assets/screenshots/airouter-pricing.png" },
    { id: "img-product-arch", name: "晓石 AI 平台 · 产品功能架构图", url: "assets/screenshots/product-arch.png" },
    { id: "img-tech-arch", name: "晓石 AI 平台 · 技术架构大图", url: "assets/screenshots/tech-arch.png" }
  ];

  function createDefaultState() {
    return {
      schemaVersion: 1,
      globalConfig: {
        logoUrl: "assets/brand/logo.svg",
        brandName: "晓石 RUNE AI",
        docTitle: "晓石 Rune AI 企业级智算平台 2.0",
        docSubtitle: "以“算力服务 + Token 运营”双轮驱动，打通从异构硬件上架到智能生产力变现的完整闭环。",
        companyName: "成都破晓石科技有限公司",
        slogan: "原生无界 · 破晓时刻",
        presenter: "产品与解决方案架构团队",
        versionDate: "2026.12 · V2.0 对外公开版",
        website: "https://poxiaoshi.cn",
        email: "support@xiaoshiai.cn",
        phone: "181-8052-3455",
        qrCodeUrl: "assets/brand/qrcode.jpg",
        qrCodeLabel: "扫码预约 POC 借测与产品演示",
        confidentialTag: "产品介绍与技术白皮书 · 对外公开版",
        themePreset: "aurora-xiaoshi",
        customColors: {
          primary: "#1E5EFF",
          secondary: "#0D9488",
          accent: "#6344F5",
          cyan: "#06B6D4"
        },
        showHeaderBrand: true,
        showFooterMeta: true,
        showPageNumber: true
      },

      /* ======================================================================
         24 页 16:9 外部展示 PPT（严格遵循：1 页 1 个核心观点，最多 2 个无框论点）
         ====================================================================== */
      pptPages: [
        /* P01 封面 */
        {
          id: "ppt-01",
          chapter: "封面",
          eyebrow: "ENTERPRISE AI OPERATING SYSTEM · RELEASE 2.0",
          useGlobalTitle: true,
          title: "晓石 Rune AI 企业级智算平台 2.0",
          subtitle: "以“算力服务 + Token 运营”双轮驱动，打通从异构硬件上架到智能生产力变现的完整闭环。",
          lead: "",
          layout: "cover-hero",
          columns: 2,
          accentTone: "auto",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p01-c1",
              tag: "算力与资产主权",
              tone: "blue",
              title: "多元异构池化与私域模型工程",
              body: "100% 私有化统管英伟达与国产加速卡，贯通 P2P 预热、PD 分离推理与国密资产保护。",
              kv: [],
              bullets: []
            },
            {
              id: "p01-c2",
              tag: "流量与商业闭环",
              tone: "violet",
              title: "零数据库直通聚合网关与独立复式结算",
              body: "统一承载企业智能体高并发调用、安全审查与工具调用观测，实现卡时与 Token 自动出账。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 48,
            sourceType: "diagram",
            diagramId: "hero-prism",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P02 行业背景 (1/2) */
        {
          id: "ppt-02",
          chapter: "行业背景",
          eyebrow: "INDUSTRY CONTEXT 01 · 宏观趋势与剪刀差",
          useGlobalTitle: false,
          title: "智算基建已跨越“买卡紧缺期”，真正的瓶颈是 88% 探索热度与不足 10% 规模投产的落地鸿沟",
          subtitle: "全国智能算力规模已突破 1,590 EFLOPS，但绝大多数企业与智算中心仍困在“机房点亮容易、业务规模运转难”的剪刀差之中。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "blue",
          hidden: false,
          metrics: [
            { id: "p02-m1", value: "1,590 EFLOPS", label: "全国智能算力总规模", note: "数据来源：公开行业统计，以官方发布为准" },
            { id: "p02-m2", value: "88% → <10%", label: "试点渗透率到规模化投产率骤降", note: "近八成项目卡在软件工程与运营断层" }
          ],
          cards: [
            {
              id: "p02-c1",
              tag: "建设范式转移",
              tone: "blue",
              title: "考核重心已从“硬件上架点亮”转向“有效利用率与商业可持续”",
              body: "单纯堆砌服务器无法自动产出智能应用；唯有通过平台层抹平异构芯片差异并建立服务化分发机制，百 P 级固定资产投入才能转化为持续业务产出。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 54,
            sourceType: "diagram",
            diagramId: "chasm-ribbon",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P03 行业背景 (2/2) */
        {
          id: "ppt-03",
          chapter: "行业背景",
          eyebrow: "INDUSTRY CONTEXT 02 · 两大结构性痛点",
          useGlobalTitle: false,
          title: "阻碍算力转化为生产力的根源，在于“底层资源碎片化”与“上层变现单一化”两大断层",
          subtitle: "缺少一体化智算操作系统时，技术团队疲于救火底层环境冲突，而运营团队则面临长尾算力难以消纳的营收压力。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "violet",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p03-c1",
              tag: "底层工程断层",
              tone: "blue",
              title: "异构算力孤岛林立，百 GB 大模型冷启动与资产管控失序",
              body: "英伟达与华为昇腾等多代际芯片无法统一池化切分，整卡闲置与任务排长队并存，传统集群有效利用率普遍低于 35%；大模型拉取易打满存储带宽，微调权重散落极易外泄。",
              kv: [{ k: "核心诉求", v: "多芯统一池化 + 节点级预热加速 + 国密资产保护" }],
              bullets: []
            },
            {
              id: "p03-c2",
              tag: "上层运营断层",
              tone: "violet",
              title: "智能体 API 缺乏安全合规护栏，仅靠整机租赁难以消纳算力",
              body: "Agent 高频调用外部工具缺乏速率流控与双向敏感词拦截；智算中心只卖裸金属卡时则接入高门槛，月底依赖人工导表核对账单更无法支撑商业扩张。",
              kv: [{ k: "核心诉求", v: "企业级聚合网关 + 卡时与 Token 自动化复式结算" }],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 56,
            sourceType: "diagram",
            diagramId: "dual-fracture-anatomy",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P04 公司介绍 (1/2) */
        {
          id: "ppt-04",
          chapter: "公司介绍",
          eyebrow: "ABOUT POXIAOSHI 01 · 技术基因与定位",
          useGlobalTitle: false,
          title: "成都破晓石科技：深耕云原生与 AI 平台工程，做政企掌控基础设施主权的中立底座厂商",
          subtitle: "坚持软硬件解耦与开放生态路线，帮助客户摆脱单一硬件绑定或公有云黑盒锁定，沉淀自主演进的智能基础设施。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "auto",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p04-c1",
              tag: "工程底蕴",
              tone: "blue",
              title: "源自十年超大规模 Kubernetes 调度与开源社区实践",
              body: "核心研发团队拥有深厚的容器云、分布式存储与异构计算调度积淀（曾主导 KubeGems 等知名云原生开源项目），以严谨的声明式架构替代脆弱的脚本集成。",
              kv: [{ k: "自研边界", v: "从底层调度器、P2P 存储驱动到零数据库直通模型网关全栈自主可控" }],
              bullets: []
            },
            {
              id: "p04-c2",
              tag: "信创中立",
              tone: "emerald",
              title: "全面贯通国际芯片与国产信创算力生态，保护长期投资",
              body: "原生深度适配 NVIDIA 全系 GPU 以及华为昇腾 910/310、海光、沐曦等国产加速芯片与主流国产操作系统，让客户在多期扩容中拥有充分的硬件选型自由度。",
              kv: [{ k: "合规交付", v: "支持零公网依赖离线制品包交付与全套信创环境验收" }],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "left",
            ratio: 53,
            sourceType: "diagram",
            diagramId: "xinchuang-ecosystem-orbit",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P05 公司介绍 (2/2) */
        {
          id: "ppt-05",
          chapter: "公司介绍",
          eyebrow: "ABOUT POXIAOSHI 02 · 规模化生产实绩",
          useGlobalTitle: false,
          title: "不止于实验室原型，平台已在百 P 级国产智算集群与百亿 Token 商业洪峰中完成实战淬炼",
          subtitle: "以真实投产的大型国产算力中心与跨行业头部客户稳态运行数据，验证高并发、高可靠的工程成熟度。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "blue",
          hidden: false,
          metrics: [
            { id: "p05-m1", value: "400 卡", label: "单中心华为昇腾 910 双集群生产纳管 · 超百 P 算力", note: "7×24 小时卡级遥测零重大故障" },
            { id: "p05-m2", value: "100 亿+ / 月", label: "生产级大模型网关商业 Token 吞吐", note: "项目实测，具体以交付环境为准" }
          ],
          cards: [
            {
              id: "p05-c1",
              tag: "实战背书",
              tone: "blue",
              title: "覆盖区域智算运营商、能源工业、民航交通与重点高校",
              body: "从跨机房异构资源池化、32 卡昇腾原生 PD 分离旗舰推理到多租户自动化商业出账，完整跑通“上线即投产、投产即运营”的交付闭环。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 53,
            sourceType: "diagram",
            diagramId: "dual-cluster-pulse",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P06 产品介绍 · 产品全貌 (1/2) */
        {
          id: "ppt-06",
          chapter: "产品介绍",
          eyebrow: "PRODUCT OVERVIEW 01 · 三大业务引擎",
          useGlobalTitle: false,
          title: "产品全貌：三大核心业务引擎原生咬合，贯通“异构算力—私域资产—模型流量”全价值链",
          subtitle: "摒弃拼凑式烟囱架构，Rune 智算底座、魔哈资产中心与 AIRouter 聚合网关共享同一身份、配额与计量账簿。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "blue",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p06-c1",
              tag: "算力与资产咬合",
              tone: "blue",
              title: "魔哈托管的模型与语料，无需手工搬运即可直供 Rune 极速训推",
              body: "模型版本、量化分支与国密加密权重在魔哈中心统一归档，通过节点级 P2P 预热直接挂载至异构算力实例，彻底消除人工拷贝与环境不一致。",
              kv: [],
              bullets: []
            },
            {
              id: "p06-c2",
              tag: "训推与商业咬合",
              tone: "violet",
              title: "Rune 部署就绪的推理服务，一键注册至 AIRouter 对外安全变现",
              body: "底层集群拉起的分布式推理端点自动接入聚合网关，即刻获得标准协议封装、敏感词合规护栏与精确到每一次调用的商业计费能力。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 54,
            sourceType: "diagram",
            diagramId: "three-engines-iso",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P07 产品介绍 · 产品全貌 (2/2) */
        {
          id: "ppt-07",
          chapter: "产品介绍",
          eyebrow: "PRODUCT OVERVIEW 02 · 五端独立门户",
          useGlobalTitle: false,
          title: "前端解耦为“敏捷使用侧”与“全局运营侧”五大专业门户，兼顾自服务体验与机构级 OEM",
          subtitle: "算法开发者不被复杂的底层集群运维干扰，运营与财务管理员亦无需侵入租户空间即可统筹全局资源与账务。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "violet",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p07-c1",
              tag: "使用与生态侧",
              tone: "blue",
              title: "Portal 公开服务门户 & Console 租户敏捷工作台",
              body: "Portal 支持客户定制专属品牌门户展示模型广场与算力套餐；Console 为研发团队提供推理、微调、资产协作与双模型对比的一站式自服务空间。",
              kv: [],
              bullets: []
            },
            {
              id: "p07-c2",
              tag: "治理与商业侧",
              tone: "violet",
              title: "BOSS 全局运营中心、Billing 独立结算中心 & 3D 机房数字孪生",
              body: "分别面向平台运维、商业财务与基础设施团队，独立执掌多集群配额与网关渠道、跨服务复式资金账簿，以及物理机柜到加速卡的三维实时遥测。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "left",
            ratio: 54,
            sourceType: "diagram",
            diagramId: "five-portals-arc",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P08 产品介绍 · 整体架构 */
        {
          id: "ppt-08",
          chapter: "产品介绍",
          eyebrow: "SYSTEM ARCHITECTURE · 整体技术架构",
          useGlobalTitle: false,
          title: "整体架构：控制面声明式治理与数据面零数据库直通分离，兼得跨中心扩展与毫秒级转发",
          subtitle: "单一安全网关统一收敛认证、审计与模块化授权，受管算力集群高度自治，推理流量走极致精简的内存直通路径。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "blue",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p08-c1",
              tag: "架构原则一",
              tone: "blue",
              title: "中心控制面 + 多受管集群 Operator 幂等自治",
              body: "一套中心控制面可跨机房纳管多套异构 Kubernetes 集群；应用安装、配额准入与预热缓存在集群内声明式闭环调和，中心网络短暂抖动不影响在跑训推业务。",
              kv: [],
              bullets: []
            },
            {
              id: "p08-c2",
              tag: "架构原则二",
              tone: "emerald",
              title: "AIRouter 推理数据面彻底剥离数据库直连",
              body: "在线模型网关转发面由架构级测试强制拦截任何数据库依赖，仅凭进程内快照与高速缓存完成鉴权、限流与故障切换，轻松抵御智能体突发流量冲击。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 54,
            sourceType: "diagram",
            diagramId: "four-layer-iso",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P09 产品介绍 · 解决问题 (1/2) */
        {
          id: "ppt-09",
          chapter: "产品介绍",
          eyebrow: "PROBLEM SOLVING · 核心解决价值",
          useGlobalTitle: false,
          title: "解决问题：用一套原生闭环底座替代七八套开源散件拼凑，将建设周期从近一年缩短至 2~4 周",
          subtitle: "帮助企业跳过“自己招十人团队整合调度器、模型仓、推理框架、API 网关与计费账本”的漫长试错泥潭。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "emerald",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p09-c1",
              tag: "工程确定性",
              tone: "blue",
              title: "单一权威事实源，彻底根除多套系统权限与计量对不上账",
              body: "组织成员、工作空间配额、加速卡实时遥测与订单扣费天然同源贯通，无需维护脆弱的双向同步脚本，每一次实例启停与 Token 消耗皆可精确审计。",
              kv: [{ k: "成本节省", v: "对比自建开源散件方案测算，TCO 降低 50% 以上" }],
              bullets: []
            },
            {
              id: "p09-c2",
              tag: "安全确定性",
              tone: "emerald",
              title: "兼具公有云般的丝滑自服务体验与 100% 私域数据主权",
              body: "通过官方核验的离线 Bundle 制品包即可在纯内网环境 2~4 周完整拉起投产，核心业务语料、微调权重与调用对话全程不出企业安全边界。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "left",
            ratio: 54,
            sourceType: "diagram",
            diagramId: "architecture-tco-curve",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P10 产品介绍 · 竞品差异化对比 (2/2) */
        {
          id: "ppt-10",
          chapter: "产品介绍",
          eyebrow: "COMPETITIVE DIFFERENTIATION · 竞品差异化优势",
          useGlobalTitle: false,
          title: "竞品差异化：相比公有云黑盒托管与单一硬件绑定平台，晓石兼具“异构中立”与“商业可运营”",
          subtitle: "在保护企业硬件议价权与数据主权的同时，内置完整的模型资产社区、高速网关与独立复式结算中心。",
          lead: "",
          layout: "comparison-matrix",
          columns: 2,
          accentTone: "blue",
          hidden: false,
          metrics: [],
          cards: [],
          table: {
            headers: ["核心评估维度", "主流公有云 AI 平台", "单一硬件绑定智算平台", "开源散件自行拼凑", "晓石 Rune AI 2.0"],
            highlightCol: 4,
            rows: [
              ["部署主权与品牌定制", "公有云黑盒托管，专有化极重", "支持私有化，但软硬件强绑定", "私有化，缺统一门户与 OEM", "100% 纯私有化离线交付 + 五端 OEM"],
              ["异构加速卡混合池化", "仅限云厂商自有实例规格", "仅支持单一品牌芯片，异构受限", "监控与调度口径割裂，需大量二开", "NVIDIA + 昇腾 + 国产卡统一池化归一"],
              ["冷启动加速与模型防拷", "无私有节点预热与本地密钥防拷", "常规共享存储挂载，并发拉取慢", "缺 P2P 预热与推理内存态解密", "Dragonfly P2P 预热 + 国密 SM4 信封加密"],
              ["资产仓与模型网关集成", "拆分为多个高价云产品独立计费", "偏重硬件纳管，缺社区 Hub 与网关", "多套账号割裂，无双向内容合规护栏", "原生内置魔哈资产仓 + 零数据库直通聚合网关"],
              ["商业计量与财务出账", "仅云厂商向客户单向收费", "偏内部运维，缺商业套餐与账簿", "无复式账簿，月底靠人工汇总报表", "独立 Billing 账簿：卡时 + Token 统一出账"]
            ]
          },
          callout: {
            label: "核心选型结论",
            text: "晓石是业内极少数能用一套私有化软件同时交付“异构算力调度 + 类 HuggingFace 模型资产中心 + 高性能模型网关 + 商业计费结算”的中立厂商。"
          },
          media: {
            position: "none",
            ratio: 50,
            sourceType: "diagram",
            diagramId: "three-engines-iso",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P11 核心功能 01 · 异构算力池化 */
        {
          id: "ppt-11",
          chapter: "核心功能",
          eyebrow: "CORE CAPABILITY 01 · 异构池化与潮汐配额",
          useGlobalTitle: false,
          title: "将多元异构加速卡纳入统一资源池，以“保底独占 + 空闲潮汐借用”终结排队与空转",
          subtitle: "屏蔽英伟达与国产芯片底层差异，在严守多租户硬隔离底线的同时实现算力波峰波谷自动互补。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "blue",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p11-c1",
              tag: "多芯同池与虚拟切分",
              tone: "blue",
              title: "整卡独占池与 vGPU / vNPU 分片池同台精细分配",
              body: "重型训练与旗舰推理分配整卡独占池保障极致带宽，轻量开发与教学实训切分虚拟算力分片；创建实例时实时感知集群碎片余量，不可调度规格前置提示。",
              kv: [{ k: "原生兼容", v: "NVIDIA 全系 GPU · 华为昇腾 910/310 · 海光 · 沐曦" }],
              bullets: []
            },
            {
              id: "p11-c2",
              tag: "三级弹性配额",
              tone: "emerald",
              title: "集群—租户—工作空间硬准入，闲时借用、忙时平滑归还",
              body: "既为重点生产空间锁定 Guaranteed 保底算力，又允许低优微调与批任务在波谷期跨池借用空闲加速卡，高优任务抵达时按优先级有序回收。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 54,
            sourceType: "diagram",
            diagramId: "silicon-tidal-pool",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P12 核心功能 02 · Volcano 协同调度与碎片治理 */
        {
          id: "ppt-12",
          chapter: "核心功能",
          eyebrow: "CORE CAPABILITY 02 · 分布式协同调度",
          useGlobalTitle: false,
          title: "面向分布式训推定制 Volcano 齐步编排与空闲休眠回收，将集群综合有效利用率提升 40%+",
          subtitle: "从调度算法层面根除“多机多卡互锁死等”与“个人开发容器长期占卡空转”两大算力黑洞。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "amber",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p12-c1",
              tag: "分布式拓扑编排",
              tone: "blue",
              title: "Gang 齐步批调度与多卡拓扑紧凑装填（Binpack）",
              body: "16~32 卡分布式微调或 PD 分离推理任务仅在全部节点资源就齐时同步启动，杜绝部分卡空等浪费；结合碎片整理调度优先填满单机与同交换机拓扑。",
              kv: [{ k: "调度实效", v: "多机多卡零死锁 · 集群综合有效利用率提升 40%+" }],
              bullets: []
            },
            {
              id: "p12-c2",
              tag: "占卡自动治理",
              tone: "amber",
              title: "交互式开发环境与低频服务空闲超阈值自动休眠",
              body: "持续监测加速卡真实计算水位，下班或长时间无负载的开发容器自动暂停释放显卡资源供夜间批任务回填，工作盘环境完整保留，次日秒级唤醒。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "left",
            ratio: 55,
            sourceType: "diagram",
            diagramId: "volcano-gang-matrix",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P13 核心功能 03 · 昇腾/GPU 原生 PD 分离推理 */
        {
          id: "ppt-13",
          chapter: "核心功能",
          eyebrow: "CORE CAPABILITY 03 · 原生 PD 分离推理",
          useGlobalTitle: false,
          title: "原生解耦预填充（Prefill）与解码（Decode）阶段，在昇腾与 GPU 上释放极致并发吞吐",
          subtitle: "消除长上下文输入对流式生成阶段的算力抢占，在百亿至千亿参数旗舰模型上同时守住首字响应与输出流畅度。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "blue",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p13-c1",
              tag: "计算与访存分池",
              tone: "blue",
              title: "计算密集型 Prefill 与带宽密集型 Decode 独立弹性扩缩",
              body: "深度集成 vLLM、vLLM-Ascend、华为 MindIE 与 SGLang，通过 RDMA 高速直传注意力 KV-Cache，按实际输入输出长度比灵活配比两池卡数。",
              kv: [],
              bullets: []
            },
            {
              id: "p13-c2",
              tag: "生产级服务治理",
              tone: "violet",
              title: "单工作区稳定编排 16~32 卡实例，支持 LoRA 热挂载与一键入网",
              body: "研发人员通过浏览器即可拉起多机多卡推理集群、在线调优引擎参数，并按公开、租户或私有三级权限一键注册至 AIRouter 网关对外服务。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "left",
            ratio: 55,
            sourceType: "diagram",
            diagramId: "pd-optical-split",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P14 核心功能 04 · 节点级 P2P 数据预热 */
        {
          id: "ppt-14",
          chapter: "核心功能",
          eyebrow: "CORE CAPABILITY 04 · 节点级 P2P 数据预热",
          useGlobalTitle: false,
          title: "利用计算节点空闲高速盘构建 P2P 预热星群，把百 GB 大模型冷启动从数十分钟压缩至分钟级、扩容提速 5~8 倍",
          subtitle: "彻底攻克多节点并发扩容拉取巨型模型权重时的对象存储 I/O 拥塞瓶颈，实现本地 NVMe 零回源直读。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "emerald",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p14-c1",
              tag: "星群分片互传",
              tone: "emerald",
              title: "自动纳管节点空闲 NVMe 块设备，经 Dragonfly P2P 并发分发",
              body: "源端仓库仅承受单次种子分片读取，计算节点之间高速互传模型与高频语料分片，集群规模越大、分发聚合带宽越高。",
              kv: [{ k: "扩容实效", v: "大规模推理冷启动与弹性扩容提速 5 ~ 8 倍" }],
              bullets: []
            },
            {
              id: "p14-c2",
              tag: "强校验只读挂载",
              tone: "blue",
              title: "全节点 Ready Barrier 哈希强校验后生成本地静态只读卷",
              body: "确保所有目标节点缓存分片 100% 完整一致后才开放工作负载挂载，容器运行期纯本地磁盘直读，彻底杜绝跨节点网络回源抖动。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 54,
            sourceType: "diagram",
            diagramId: "p2p-constellation",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P15 核心功能 05 · 全流程敏捷训推工作台 */
        {
          id: "ppt-15",
          chapter: "核心功能",
          eyebrow: "CORE CAPABILITY 05 · 全流程训推工作台",
          useGlobalTitle: false,
          title: "预置 50+ 官方核验模板贯通标注、开发、微调、评测与批推理，让算法团队零基础设施负担",
          subtitle: "从交互式写码调试到夜间大规模离线批量推理，在同一个工作空间内闭环完成模型迭代全流程。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "blue",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p15-c1",
              tag: "交互式开发与微调",
              tone: "blue",
              title: "3 分钟拉起 30+ 开发环境并支持 VSCode 直连，无缝衔接微调与标注",
              body: "内置 PyTorch、Claude Code、Codex 等开发套件并通过标准 OpenSSH 安全直连；配套默认对接魔哈存储的数据标注、LoRA/SFT 微调及实验指标可视化追踪。",
              kv: [],
              bullets: []
            },
            {
              id: "p15-c2",
              tag: "评测与离线批推理",
              tone: "amber",
              title: "多维学科基准压测指导选型，Batch 公平租约高效消纳夜间算力",
              body: "内置性能压测与多领域评测对比报告；独立离线批推理引擎支持公平领取、租约自动回收与断点续跑，直连对象存储高吞吐处理海量非实时语料。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "left",
            ratio: 52,
            sourceType: "image",
            diagramId: "three-engines-iso",
            imageUrl: "assets/screenshots/rune-app-market.png",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "browser",
            caption: "智算应用市场：预置加密推理 vLLM-ENX、华为昇腾 MindIE、SGLang、Codex 等 50+ 官方核验模板"
          }
        },

        /* P16 核心功能 06 · AIRouter 企业级聚合网关 */
        {
          id: "ppt-16",
          chapter: "核心功能",
          eyebrow: "CORE CAPABILITY 06 · AIRouter 大模型网关",
          useGlobalTitle: false,
          title: "为智能体时代构建统一大模型流量中枢，以双重安全滤镜守住高可用 SLA 与内容合规底线",
          subtitle: "同时兼容 OpenAI 与 Anthropic 标准协议，让内部智能体与研发工具零改码接入私有模型及受控外部模型池。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "violet",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p16-c1",
              tag: "智能选路与容灾",
              tone: "blue",
              title: "多渠道优先级路由与毫秒级故障无感切换（Failover）",
              body: "持续探测上游模型服务健康度并自动识别视觉、推理、工具调用能力标签；主渠道拥塞或异常时毫秒级无感降级至备选集群，保障生产业务不中断。",
              kv: [],
              bullets: []
            },
            {
              id: "p16-c2",
              tag: "合规护栏与流控",
              tone: "violet",
              title: "租户级 RPM / TPM 精细限流与双向敏感词实时拦截审计",
              body: "对输入提示词与流式输出内容双向执行自定义敏感词库审查，配合 IP 白名单与全量调用日志留痕，全面满足政企生成式 AI 安全合规监管。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 54,
            sourceType: "diagram",
            diagramId: "gateway-lenses",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P17 核心功能 07 · 智能体可观测与双模型竞技场 */
        {
          id: "ppt-17",
          chapter: "核心功能",
          eyebrow: "CORE CAPABILITY 07 · 工具调用观测与模型体验",
          useGlobalTitle: false,
          title: "全新引入智能体工具调用（TCM）观测与双模型同屏竞技场，让生成质量与延迟开销一目了然",
          subtitle: "针对复杂 Agent 多步工具编排场景升级网关监控体系，并为业务团队提供零代码的提示词调试与横向评估游乐场。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "blue",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p17-c1",
              tag: "Agent 时代可观测",
              tone: "blue",
              title: "实时追踪首字延迟（TTFT P95）与智能体工具调用（TCM）每分钟 Top 10",
              body: "除常规请求速率与 Token 吞吐外，精准下钻智能体调用各类外部工具的频次分布与错误率，支持按租户、应用与令牌多维度导出分析。",
              kv: [],
              bullets: []
            },
            {
              id: "p17-c2",
              tag: "沉浸式模型对比",
              tone: "violet",
              title: "内置 ChatApp 支持双模型并排比对深度思考（Reasoning）链条",
              body: "同一提示词同步驱动两款模型，直观对比思维链推理过程、回答准确性与输入输出 Token 消耗，验证满意后一键签发 API Key 交付业务集成。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "left",
            ratio: 52,
            sourceType: "image",
            diagramId: "gateway-lenses",
            imageUrl: "assets/screenshots/airouter-compare.png",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "browser",
            caption: "内置 ChatApp 模型对比工作台：同屏对照双模型深度思考推理链与精确 Token 计量"
          }
        },

        /* P18 核心功能 08 · 魔哈资产仓与国密模型保护 */
        {
          id: "ppt-18",
          chapter: "核心功能",
          eyebrow: "CORE CAPABILITY 08 · 魔哈资产仓与国密保护",
          useGlobalTitle: false,
          title: "魔哈（Moha）将模型、语料与镜像沉淀为可追溯企业资产，并以国密加密实现“可用不可拷”",
          subtitle: "在企业私域内构建媲美 HuggingFace 的版本协作体验，同时为高价值行业微调模型筑起知识产权防泄密铁壁。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "emerald",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p18-c1",
              tag: "资产血缘与协同",
              tone: "emerald",
              title: "四类 AI 资产统一版本冻结，可视化追踪完整模型演化系谱",
              body: "统一托管模型（含昇腾量化权重）、数据集、OCI 容器镜像（含漏洞扫描）与 Space 在线应用；清晰呈现基模型、适配器、微调与量化的全链路谱系，支持外部开源社区定时镜像同步。",
              kv: [],
              bullets: []
            },
            {
              id: "p18-c2",
              tag: "国密信封加密",
              tone: "amber",
              title: "KMS 信封加密（AES-256 / 国密 SM4）守护核心模型权重不外流",
              body: "模型文件静态落盘与分发全程保持密文状态，运维或外包人员即使接触磁盘也无法拷走复用；仅经授权的推理实例在启动瞬间通过 KMS 完成内存态即时解密。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 51,
            sourceType: "image",
            diagramId: "three-engines-iso",
            imageUrl: "assets/screenshots/moha-model-genealogy.png",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "browser",
            caption: "魔哈（Moha）企业级模型中心：完整记录模型系谱、关联训练数据集并支持一键部署"
          }
        },

        /* P19 核心功能 09 · 全景运维与 3D 机房数字孪生 */
        {
          id: "ppt-19",
          chapter: "核心功能",
          eyebrow: "CORE CAPABILITY 09 · 全景运维与 3D 数字孪生",
          useGlobalTitle: false,
          title: "打通三维物理机房与云原生逻辑集群，让每一张加速卡的功耗、温度与负载透明可追溯",
          subtitle: "所有硬件资产状态均经统一网关自动采集，彻底告别人工维护静态台账导致的账实不符与故障定位滞后。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "blue",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p19-c1",
              tag: "四级三维穿透",
              tone: "blue",
              title: "程序化生成“机房—机柜—服务器—加速卡”四级 3D 数字孪生",
              body: "每一个受管算力集群自动映射为独立三维数字机房，运维团队可在三维空间直观巡检机柜布局，点击任意整机即可下钻查看处理器、加速卡、电源与风扇实时工况。",
              kv: [],
              bullets: []
            },
            {
              id: "p19-c2",
              tag: "卡级稳态守护",
              tone: "emerald",
              title: "核心利用率、HBM 带宽、整机功耗与最高温度毫秒级告警联动",
              body: "统一归一多厂商加速卡遥测曲线，结合容器流式日志与多通道分级告警规则，在掉卡、显存ECC异常或局部过热发生前主动预警处置。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 55,
            sourceType: "image",
            diagramId: "dual-cluster-pulse",
            imageUrl: "assets/screenshots/digital-twin.png",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "browser",
            caption: "晓石 RUNE 3D 数字孪生系统：400 卡昇腾集群三维机柜拓扑与卡级遥测实时联动"
          }
        },

        /* P20 解决方案 01 · 区域与运营商智算中心 */
        {
          id: "ppt-20",
          chapter: "解决方案",
          eyebrow: "SOLUTION 01 · 区域与运营商智算中心方案",
          useGlobalTitle: false,
          title: "区域智算中心方案：从“低频整机租赁”升级为“弹性算力 + 商业 Token 零售”的建运一体平台",
          subtitle: "破解本地中小企业“买不起整机、不会配大模型”的接入壁垒，把闲置长尾算力转化为高毛利标准化 API 服务。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "blue",
          hidden: false,
          metrics: [
            { id: "p20-m1", value: "+45%", label: "长尾与碎片算力综合消纳率提升", note: "区域智算中心场景口径，区别于全局集群利用率 40%+" },
            { id: "p20-m2", value: "分钟级", label: "生态入驻企业自助开户与 API 接入", note: "OEM 专属品牌门户即买即用" }
          ],
          cards: [
            {
              id: "p20-c1",
              tag: "商业架构解法",
              tone: "blue",
              title: "底层多芯池化托管旗舰模型，上层经独立结算中心分层定价变现",
              body: "智算中心在昇腾或 GPU 池上常驻运行高吞吐 PD 分离大模型，对外既可按容器卡时出租开发微调算力，又可按输入/输出/缓存百万 Token 或月度套餐包向政企客户精细计费。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 51,
            sourceType: "image",
            diagramId: "billing-dual-stream",
            imageUrl: "assets/screenshots/airouter-pricing.png",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "browser",
            caption: "商业化多维费率中心：支持输入、输出、上下文缓存读写与按次调用灵活定价"
          }
        },

        /* P21 解决方案 02 · 政企高安全专有云与高校科研创新工场 */
        {
          id: "ppt-21",
          chapter: "解决方案",
          eyebrow: "SOLUTION 02 & 03 · 政企专有云与高校科研方案",
          useGlobalTitle: false,
          title: "以同一套模块化底座，精准匹配政企“纯内网强合规私域”与高校“高并发敏捷共享”两类场景",
          subtitle: "按买方治理重心灵活组合功能模块，既能筑牢金融央国企的数据安全防线，也能释放高校跨学科课题组的创新活力。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "emerald",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p21-c1",
              tag: "政企 / 金融 / 央国企专有云",
              tone: "violet",
              title: "100% 私域离线闭环，集团三级硬隔离与国密模型合规护航",
              body: "零公网依赖离线部署并对接企业既有统一认证，按“集团—子公司—项目空间”严格划分配额；核心行业垂直模型经国密 SM4 加密防外泄，全院业务调用经网关双向敏感词过滤并留痕审计。",
              kv: [{ k: "核心价值", v: "核心数据不出私域 · 满足等保密评与信创验收" }],
              bullets: []
            },
            {
              id: "p21-c2",
              tag: "高校院所 / 企业 AI 创新研究院",
              tone: "emerald",
              title: "vGPU/vNPU 细粒度切分与公共语料预热共享，并发承载提升 3~5 倍",
              body: "通过算力分片与空闲自动休眠化解师生高峰排卡冲突，30+ 预装开发环境 3 分钟 VSCode 直连；魔哈集中托管百 GB 开源基座模型单份预热全校只读共享，Space 一键发布科研在线交互成果。",
              kv: [{ k: "核心价值", v: "环境准备降至 3 分钟 · 科研模型血缘永久传承" }],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "left",
            ratio: 54,
            sourceType: "diagram",
            diagramId: "dual-scenario-blueprint",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P22 商业模式 */
        {
          id: "ppt-22",
          chapter: "商业模式",
          eyebrow: "BUSINESS MODEL · 双层商业飞轮与灵活交付",
          useGlobalTitle: false,
          title: "商业模式：独立复式账簿赋能客户持续算力变现，模块化阶梯授权大幅降低初期起步门槛",
          subtitle: "不仅交付先进好用的智算软件，更替智算运营商与集团共享中心建好可直接对外营业收费、对内清晰核算的财务闭环。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "amber",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p22-c1",
              tag: "赋能客户变现侧",
              tone: "blue",
              title: "独立 Billing 复式账簿：卡时、Token、套餐卡券与政企授信一站出账",
              body: "跨服务统一编排商品 SKU 与价格时间轴，原生支持预付费充值、优惠促销码核销、企业信用授信、欠费熔断恢复以及对接 ERP 的多维财务报表导出。",
              kv: [],
              bullets: []
            },
            {
              id: "p22-c2",
              tag: "灵活授权合作侧",
              tone: "emerald",
              title: "按启用模块与算力卡数阶梯授权，三档架构从 POC 平滑演进至多中心联邦",
              body: "支持按智算、资产仓、网关、数字孪生分模块离线 RSA 签发；提供单机免费借测版、生产高可用集群版（年度订阅或永久买断）、训推一体机预装及智算中心联合运营合作。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 54,
            sourceType: "diagram",
            diagramId: "billing-dual-stream",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        },

        /* P23 客户案例 */
        {
          id: "ppt-23",
          chapter: "客户案例",
          eyebrow: "CUSTOMER SUCCESS · 标杆案例与行业实践",
          useGlobalTitle: false,
          title: "客户案例：成功交付四川 400 卡华为昇腾大型智算中心，并在能源、民航与高校规模化落地",
          subtitle: "在超百 P 国产算力底座与高密度智能体生产调用场景中，全面兑现“建好算力、管好模型、运营好 Token”的商业承诺。",
          lead: "",
          layout: "split-feature",
          columns: 1,
          accentTone: "blue",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p23-c1",
              tag: "区域智算标杆实证",
              tone: "blue",
              title: "四川某大型 400 卡华为昇腾智算中心：上线即投产，月均吞吐百亿级商业 Token",
              body: "跨双机房统一池化 400 张昇腾 910 加速卡，稳定运行 16~32 卡原生 PD 分离旗舰推理集群，沉淀十余 TB 行业语料，成功支撑智慧交通、城乡物流路径规划与应急保障等多款智能体商业化运营。",
              kv: [{ k: "生产指标", v: "近 30 天约 30 万次 API 调用 · 网关健康度 > 97%" }],
              bullets: []
            },
            {
              id: "p23-c2",
              tag: "跨行业广泛复制",
              tone: "emerald",
              title: "在大型油气能源、钢铁绿城、民航运输及多所重点高校持续稳态运行",
              body: "助力能源与制造龙头构建私域视觉巡检与知识问答底座，支撑航空与网联出行企业安全托管专属微调模型，并为财经、交通及师范类重点高校提供高并发 AI 教学科研共享平台。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "right",
            ratio: 50,
            sourceType: "image",
            diagramId: "dual-cluster-pulse",
            imageUrl: "assets/screenshots/boss-dashboard.png",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "browser",
            caption: "生产运营门户全局大盘：一屏统揽多集群异构算力、魔哈模型资产与大模型网关实时流量"
          }
        },

        /* P24 封底 */
        {
          id: "ppt-24",
          chapter: "封底",
          eyebrow: "PARTNER WITH XIAOSHI · 预约演示与私有化借测",
          useGlobalTitle: false,
          title: "携手破晓石，让每一份算力高效转化为触手可及的智能生产力",
          subtitle: "我们提供免费的一对一异构算力架构评估与私有化环境 POC 借测授权，最快 1~3 个工作日即可在贵方内网实测全栈能力。",
          lead: "",
          layout: "closing-cta",
          columns: 2,
          accentTone: "auto",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "p24-c1",
              tag: "STEP 01 · 快速验证",
              tone: "blue",
              title: "场景评估与离线 POC 实测",
              body: "梳理现有 GPU / 昇腾硬件与业务负载，通过离线包实测 PD 分离推理、资产加密与网关计费。",
              kv: [],
              bullets: []
            },
            {
              id: "p24-c2",
              tag: "STEP 02 · 建运陪跑",
              tone: "emerald",
              title: "高可用生产上线与运营护航",
              body: "完成多集群生产交付、机构级 OEM 品牌定制及 7×24 小时原厂企业级 SLA 技术保障。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "none",
            ratio: 45,
            sourceType: "diagram",
            diagramId: "hero-prism",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: ""
          }
        }
      ],

      /* ======================================================================
         12 页 A4 产品白皮书彩页（无框书籍排版：1 页 1 核心观点 + 叙事正文 + ≤2 个支撑论点）
         ====================================================================== */
      brochurePages: [
        /* WP01 刊头与行业背景 */
        {
          id: "wp-01",
          chapter: "行业背景",
          eyebrow: "01 · INDUSTRY CONTEXT",
          useGlobalTitle: true,
          title: "晓石 Rune AI 企业级智算平台 2.0",
          subtitle: "以“算力服务 + Token 运营”双轮驱动，打通从异构硬件上架到智能生产力变现的完整闭环。",
          lead: "核心观点：中国智能算力建设已跨越早期“买卡紧缺期”，当前制约产业投资回报的真正瓶颈，是 88% 企业探索热度与不足 10% 规模化投产之间的软件工程与商业运营断层。单纯点亮服务器机房无法自然产出业务价值，企业亟需一套能够统一池化异构硬件、加速大模型训推上线并实现精细化 API 商业结算的智算操作系统。",
          layout: "wp-masthead-page",
          columns: 2,
          accentTone: "auto",
          hidden: false,
          metrics: [
            { id: "w01-m1", value: "1,590 EFLOPS", label: "全国智能算力规模", note: "数据来源：公开行业统计，以官方发布为准" },
            { id: "w01-m2", value: "88% vs <10%", label: "探索渗透率与规模投产剪刀差", note: "亟需建运一体软件底座承接" }
          ],
          cards: [
            {
              id: "w01-c1",
              tag: "底层工程断层",
              tone: "blue",
              title: "异构算力碎片化与大模型工程失序",
              body: "英伟达与国产加速卡并存却难以统一池化切分，整卡空转与排队并存；百 GB 模型并发拉取易引发存储拥塞，核心微调资产散落缺乏国密级防拷贝手段。",
              kv: [],
              bullets: []
            },
            {
              id: "w01-c2",
              tag: "上层运营断层",
              tone: "violet",
              title: "智能体流量治理缺位与变现模式单一",
              body: "Agent 高频调用缺乏双向敏感词护栏与工具调用观测；智算中心仅靠裸机卡时出租门槛高、长尾算力难消纳，月底人工拼表对账无法支撑商业扩张。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "bottom",
            ratio: 44,
            sourceType: "diagram",
            diagramId: "chasm-ribbon",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: "Fig 01 — 企业 AI 探索浪潮（88%）与规模化投产窄门（<10%）损耗解构及晓石破局路径"
          }
        },

        /* WP02 公司介绍 */
        {
          id: "wp-02",
          chapter: "公司介绍",
          eyebrow: "02 · COMPANY PROFILE",
          useGlobalTitle: false,
          title: "破晓石科技：以十年云原生与信创工程积淀，打造中立可控且经百 P 集群实战验证的智算底座",
          subtitle: "坚持软硬解耦与全栈自研，帮助政企与智算运营商掌握不被单一硬件或公有云锁定的核心技术主权。",
          lead: "成都破晓石科技有限公司核心研发团队长期深耕超大规模 Kubernetes 容器调度、分布式存储与 AI 平台工程化领域（主导过 KubeGems 等知名云原生开源项目）。平台不仅完成了从国际主流 GPU 到华为昇腾、海光、沐曦等国产芯片的全栈信创适配，更在 400 卡规模国产智算中心与月均百亿级商业 Token 吞吐场景中完成了严苛的生产验证。",
          layout: "wp-standard-page",
          columns: 2,
          accentTone: "blue",
          hidden: false,
          metrics: [
            { id: "w02-m1", value: "400 卡", label: "单中心华为昇腾双集群稳态纳管 · 超百 P 算力", note: "7×24 小时零重大异常运行" },
            { id: "w02-m2", value: "100 亿+ / 月", label: "生产网关商业化 Token 吞吐", note: "项目实测，具体以交付环境为准" }
          ],
          cards: [
            {
              id: "w02-c1",
              tag: "技术中立性",
              tone: "blue",
              title: "深厚云原生掌控力与全栈国产芯片无锁定适配",
              body: "从多级配额调度器、P2P 节点预热存储驱动到零数据库模型网关全栈自主研发，支持纯内网离线制品包一键交付，赋予客户跨代际硬件自由选型能力。",
              kv: [],
              bullets: []
            },
            {
              id: "w02-c2",
              tag: "商业成熟度",
              tone: "emerald",
              title: "从底层硬件点亮直达可持续商业运营的全周期陪跑",
              body: "已在区域大型智算中心、油气能源、民航交通与重点高校规模落地，提供架构规划、国产算力模型调优与 Token 商业化运营全套交付保障。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "bottom",
            ratio: 44,
            sourceType: "diagram",
            diagramId: "dual-cluster-pulse",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: "Fig 02 — 跨双机房 400 卡国产算力统一池化与月均百亿级 Token 稳态生产吞吐实证"
          }
        },

        /* WP03 产品介绍 · 产品全貌 */
        {
          id: "wp-03",
          chapter: "产品介绍",
          eyebrow: "03 · PRODUCT LANDSCAPE",
          useGlobalTitle: false,
          title: "产品全貌：三大核心业务引擎与五大专业门户解耦协同，重塑企业级“建运一体”体验",
          subtitle: "在后端贯通算力、资产与网关全链路，在前端清晰分离开发者敏捷自服务与运营财务全局治理。",
          lead: "晓石 Rune AI 2.0 彻底告别了传统平台“算力不管模型、模型不管网关、网关不管计费”的割裂形态。底层由 Rune 智算底座、魔哈（Moha）私有资产中心与 AIRouter 大模型聚合网关构成铁三角；上层重构为五大职责纯粹的独立门户应用，全面满足政企机构级 OEM 专属品牌视觉交付诉求。",
          layout: "wp-standard-page",
          columns: 2,
          accentTone: "violet",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "w03-c1",
              tag: "后端三引擎贯通",
              tone: "blue",
              title: "魔哈资产直供 Rune 训推，推理端点一键入网变现",
              body: "模型版本与加密权重在魔哈归档后经 P2P 预热直接挂载至训推容器；在 Rune 部署就绪的模型服务一键注册至 AIRouter，即刻具备标准 API 限流护栏与计量能力。",
              kv: [],
              bullets: []
            },
            {
              id: "w03-c2",
              tag: "前端五门户分治",
              tone: "violet",
              title: "使用侧极简自服务与管理侧全局运营账务互不干扰",
              body: "Portal 与 Console 服务生态访客与算法研发；BOSS、独立 Billing 结算中心与 3D 机房数字孪生分别赋能平台运维、商业财务与基础设施团队精细化治理。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "bottom",
            ratio: 48,
            sourceType: "diagram",
            diagramId: "three-engines-iso",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: "Fig 03 — Rune 异构底座、魔哈资产中心与 AIRouter 聚合网关立体三叠协同模型"
          }
        },

        /* WP04 产品介绍 · 整体架构与竞品差异化 */
        {
          id: "wp-04",
          chapter: "产品介绍",
          eyebrow: "04 · ARCHITECTURE & DIFFERENTIATION",
          useGlobalTitle: false,
          title: "整体架构与竞品差异：控制面与零数据库数据面分离，建立相对公有云与散件拼凑的代际优势",
          subtitle: "以声明式集群自治配合内存态高速流量转发，按自建七八套开源散件方案对比测算，降低 50% 以上综合拥有成本（TCO）。",
          lead: "平台控制面经统一安全网关执行认证、RBAC 审查与模块化授权校验，受管算力集群通过声明式 Operator 幂等调和负载；AIRouter 在线推理数据面完全剥离数据库查询，保障智能体高频请求毫秒级无阻转发。",
          layout: "wp-matrix-page",
          columns: 2,
          accentTone: "blue",
          hidden: false,
          metrics: [],
          cards: [],
          table: {
            headers: ["核心评估维度", "主流公有云 AI 平台", "单一硬件绑定平台", "开源散件自行拼凑", "晓石 Rune AI 2.0"],
            highlightCol: 4,
            rows: [
              ["部署主权与 OEM", "公有云托管，专有化极重", "支持私有化，软硬强绑定", "私有化，缺统一门户贴牌", "100% 纯私有化离线交付 + 五端 OEM"],
              ["异构加速卡池化", "仅限云厂商自有规格", "仅限单一芯片体系", "采集与调度割裂需二开", "NVIDIA + 昇腾 + 国产卡统一池化"],
              ["冷启动与模型防拷", "无私有预热与本地密钥防拷", "常规挂载并发拉取易拥塞", "缺 P2P 预热与内存态解密", "Dragonfly P2P 预热 + 国密 SM4 加密"],
              ["资产仓与网关结算", "拆分为多个高价独立云产品", "缺社区化 Hub 与商业账簿", "多套账号割裂，人工拼表", "内置魔哈仓 + 零数据库直通网关 + 独立账簿"]
            ]
          },
          callout: {
            label: "选型核心判断",
            text: "晓石在守住 100% 私域数据主权与硬件选型中立的同时，将原本需要近一年的多系统集成周期压缩至 2~4 周生产就绪。"
          },
          media: {
            position: "top",
            ratio: 44,
            sourceType: "diagram",
            diagramId: "four-layer-iso",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: "Fig 04 — 声明式控制调和流与零数据库高速推理直通流分离的四层云原生架构"
          }
        },

        /* WP05 核心功能 · 异构算力池化与协同调度 */
        {
          id: "wp-05",
          chapter: "核心功能",
          eyebrow: "05 · HETEROGENEOUS COMPUTE & SCHEDULING",
          useGlobalTitle: false,
          title: "异构算力池化与协同调度：以“保底 + 潮汐借用”结合 Volcano 批编排，释放 40%+ 潜藏算力",
          subtitle: "统一纳管多代际 GPU 与国产加速卡，在严守多租户硬准入边界的前提下最大化集群整机装填效率。",
          lead: "面对企业跨代际采购形成的混合算力集群，平台通过节点统一遥测采集器抹平底层硬件指标差异，构建“集群—租户—工作空间”三级配额治理体系，并针对大模型分布式负载与交互式开发负载的截然不同特征实施精细化编排。",
          layout: "wp-standard-page",
          columns: 2,
          accentTone: "blue",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "w05-c1",
              tag: "池化切分与潮汐借用",
              tone: "blue",
              title: "整卡独占与 vGPU/vNPU 分片并存，闲时跨池弹性借卡",
              body: "创建任务时实时感知集群碎片余量；核心生产空间享有 Guaranteed 保底算力，微调与离线任务可在波谷借用共享池空闲卡并在高优任务抵达时平滑归还。",
              kv: [],
              bullets: []
            },
            {
              id: "w05-c2",
              tag: "分布式防死锁与休眠",
              tone: "emerald",
              title: "Gang 齐步批调度消除互锁，开发容器空闲自动休眠回收",
              body: "多机多卡训推实例采用 All-or-Nothing 齐步拉起杜绝半数卡空等；交互式开发环境超阈值无负载自动休眠释放显卡，保留工作盘支持次日秒级唤醒。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "bottom",
            ratio: 48,
            sourceType: "diagram",
            diagramId: "silicon-tidal-pool",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: "Fig 05 — 多元异构晶圆汇聚、三级潮汐借用配额水位与 Volcano 齐步调度机制"
          }
        },

        /* WP06 核心功能 · 原生 PD 分离推理 */
        {
          id: "wp-06",
          chapter: "核心功能",
          eyebrow: "06 · DISAGGREGATED PD INFERENCE",
          useGlobalTitle: false,
          title: "原生 PD 分离分布式推理：解耦计算密集与访存密集阶段，在昇腾与 GPU 上兼得高吞吐与低延迟",
          subtitle: "深度适配 vLLM-Ascend、MindIE 与 SGLang，彻底消除长上下文输入对流式解码输出阶段的算力阻塞。",
          lead: "传统单体大模型推理实例将预填充（Prefill）与逐字解码（Decode）混跑在同一批加速卡上，当长文档请求涌入时极易导致正在流式输出的会话出现明显卡顿。晓石 2.0 原生支持两阶段分池独立编排与高速 KV-Cache 跨池直传，让国产与国际算力集群稳定承载生产级高并发流量。",
          layout: "wp-standard-page",
          columns: 2,
          accentTone: "violet",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "w06-c1",
              tag: "双池独立弹性编排",
              tone: "blue",
              title: "Prefill 算力池与 Decode 带宽池按业务读写特征灵活配比",
              body: "前端由智能前缀缓存（Prefix-Cache）亲和 Router 统一分发，两池经 RDMA 高速传输注意力状态缓存，各自按负载水位独立扩缩，最大化单卡有效吞吐。",
              kv: [],
              bullets: []
            },
            {
              id: "w06-c2",
              tag: "生产级全生命周期治理",
              tone: "violet",
              title: "单工作区稳定编排 16~32 卡实例，支持 LoRA 挂载与一键入网",
              body: "通过可视化界面即可完成多机多卡分布式编排、引擎参数在线微调、实例健康自愈，并按公开/租户/私有三级可见性一键注册至聚合网关。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "bottom",
            ratio: 48,
            sourceType: "diagram",
            diagramId: "pd-optical-split",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: "Fig 06 — 智能前缀亲和路由、Prefill/Decode 分池并行与 RDMA KV-Cache 高速直传光路"
          }
        },

        /* WP07 核心功能 · 节点级 P2P 预热与全流程训推工作台 */
        {
          id: "wp-07",
          chapter: "核心功能",
          eyebrow: "07 · P2P DATA WARMUP & AI WORKBENCH",
          useGlobalTitle: false,
          title: "节点级 P2P 预热与全流程工作台：冷启动从数十分钟压缩至分钟级、扩容提速 5~8 倍，50+ 官方模板实现分钟级训推交付",
          subtitle: "打通底层高速缓存分发与上层标注、开发、微调、评测及离线批量推理工具链，让研发专注算法创新。",
          lead: "针对百亿及千亿参数模型在多计算节点拉起时的存储带宽瓶颈，平台自研节点级数据预热引擎（Warmup-CSI），将计算节点闲置的本地高速 NVMe 盘转化为分布式只读加速缓存；同时配套开箱即用的全栈应用市场，消除繁琐环境编译。",
          layout: "wp-standard-page",
          columns: 2,
          accentTone: "emerald",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "w07-c1",
              tag: "零回源极速冷启动",
              tone: "emerald",
              title: "Dragonfly 星群并发预热 + 全节点哈希强校验本地直挂",
              body: "源端仅读取一次，节点间 P2P 高速互传分片；达成 Ready Barrier 全节点一致性校验后生成静态只读卷，本地磁盘零网络回源挂载，扩容提速 5~8 倍。",
              kv: [],
              bullets: []
            },
            {
              id: "w07-c2",
              tag: "训推批处理一体化",
              tone: "blue",
              title: "30+ 开发环境 VSCode 直连，贯通微调评测与离线批推理",
              body: "预置默认直连魔哈的数据标注、SFT/LoRA 微调、实验追踪与学科基准压测，并内置公平租约调度的 Batch 离线批推理引擎高效消纳夜间算力。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "bottom",
            ratio: 48,
            sourceType: "diagram",
            diagramId: "p2p-constellation",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: "Fig 07 — 六边形星群节点间 P2P 分片互传、一致性门控与本地 NVMe 秒级只读挂载"
          }
        },

        /* WP08 核心功能 · AIRouter 聚合网关与工具调用治理 */
        {
          id: "wp-08",
          chapter: "核心功能",
          eyebrow: "08 · AIROUTER GATEWAY & AGENT OBSERVABILITY",
          useGlobalTitle: false,
          title: "AIRouter 企业级聚合网关：双重安全滤镜、毫秒级容灾切换与智能体工具调用（TCM）全景可观测",
          subtitle: "统一收敛企业内外部大模型调用入口，同时保障业务连续性 SLA、生成式内容合规与模型选型透明度。",
          lead: "随着企业应用从单轮对话演进为高频调用外部系统的多步智能体（Agent），缺乏治理的直连调用将带来严重的安全泄密与单点故障风险。AIRouter 以零数据库高速数据面统一兼容 OpenAI 与 Anthropic 协议，构建起企业级大模型流量中枢。",
          layout: "wp-standard-page",
          columns: 2,
          accentTone: "violet",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "w08-c1",
              tag: "高可用与内容合规",
              tone: "violet",
              title: "多渠道优先级选路容灾 + 双向敏感词实时拦截审计",
              body: "自动探测上游健康度并在异常时毫秒级无感 Failover；按租户与令牌执行 RPM/TPM 精细流控，对输入与流式输出双向过滤敏感词并全量留痕。",
              kv: [],
              bullets: []
            },
            {
              id: "w08-c2",
              tag: "智能体观测与对比",
              tone: "blue",
              title: "TTFT P95 / TCM 工具调用看板与 ChatApp 双模同屏竞技",
              body: "2.0 全新性能看板实时下钻每分钟工具调用 Top 10 趋势；内置 ChatApp 支持并排比对双模型深度思考（Reasoning）链条与 Token 成本。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "bottom",
            ratio: 48,
            sourceType: "diagram",
            diagramId: "gateway-lenses",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: "Fig 08 — 经过流控与敏感词双重安全透镜的零数据库直通智能选路及多源模型供给光路"
          }
        },

        /* WP09 核心功能 · 魔哈资产仓、国密保护与 3D 数字孪生 */
        {
          id: "wp-09",
          chapter: "核心功能",
          eyebrow: "09 · MOHA ASSET VAULT & 3D DIGITAL TWIN",
          useGlobalTitle: false,
          title: "私域资产沉淀与基础设施孪生：国密加密守护核心模型“可用不可拷”，三维机房一屏穿透到底",
          subtitle: "向内沉淀版本化、高安全复利的模型语料资产，向下实现对百卡至千卡物理算力设施的零盲区数字孪生掌控。",
          lead: "企业最核心的 AI 竞争壁垒在于私有行业语料与精调垂直模型。魔哈（Moha）为团队提供完整的 Git+LFS 版本冻结与演化系谱追踪，配合 KMS 信封加密彻底阻断权重外流；而 3D 数字孪生系统则将底层机房运维从繁杂命令行升级为直观空间可视。",
          layout: "wp-standard-page",
          columns: 2,
          accentTone: "emerald",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "w09-c1",
              tag: "魔哈资产与国密防拷",
              tone: "emerald",
              title: "四位一体资产血缘追踪 + KMS 国密 SM4 内存态即时解锁",
              body: "统一管理模型、数据集、OCI 镜像与 Space 应用并支持开源社区镜像同步；加密模型静态落盘全程密文，仅在授权推理容器内存态解密运行。",
              kv: [],
              bullets: []
            },
            {
              id: "w09-c2",
              tag: "3D 机房数字孪生",
              tone: "blue",
              title: "机房—机柜—整机—加速卡四级三维映射与实时遥测告警",
              body: "硬件清单与核心利用率、HBM 带宽、整机功耗（kW）、最高温度（°C）统一经网关自动采集，零人工虚假台账，异常毫秒级多通道预警。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "bottom",
            ratio: 44,
            sourceType: "image",
            diagramId: "dual-cluster-pulse",
            imageUrl: "assets/screenshots/digital-twin.png",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "browser",
            caption: "Fig 09 — 晓石 RUNE 3D 机房数字孪生系统：400 卡昇腾集群三维机柜拓扑与实时硬件遥测"
          }
        },

        /* WP10 行业解决方案 */
        {
          id: "wp-10",
          chapter: "解决方案",
          eyebrow: "10 · INDUSTRY SOLUTIONS",
          useGlobalTitle: false,
          title: "行业解决方案：一套模块化架构，精准赋能“智算中心商业变现”与“政企高校安全集约共享”",
          subtitle: "围绕买方最关心的算力消纳回报率、私域数据合规边界与多团队并发研发效率提供标准化落地配方。",
          lead: "不同性质的算力持有方有着截然不同的运营目标：区域与运营商智算中心追求对外多元创收与长尾算力消纳，而金融央国企与高等院校则聚焦对内严密隔离下的高效协同。晓石通过五大门户与功能模块的灵活组合，实现开箱即用的场景适配。",
          layout: "wp-standard-page",
          columns: 2,
          accentTone: "blue",
          hidden: false,
          metrics: [
            { id: "w10-m1", value: "+45%", label: "区域智算中心算力综合消纳提升", note: "区域智算中心场景口径，区别于全局集群利用率 40%+" },
            { id: "w10-m2", value: "3 ~ 5 倍", label: "高校与研究院同等显卡并发承载团队", note: "细粒度分片 + 空闲自动休眠 + 预热共享" }
          ],
          cards: [
            {
              id: "w10-c1",
              tag: "对外商业运营配方",
              tone: "blue",
              title: "区域与运营商智算中心“建运一体”方案",
              body: "跨机房池化多元芯片并常驻托管高吞吐 PD 分离旗舰模型，通过 OEM 专属品牌门户与独立结算中心，向入驻企业同时售卖弹性容器卡时与低门槛商业 Token 套餐。",
              kv: [],
              bullets: []
            },
            {
              id: "w10-c2",
              tag: "对内安全共享配方",
              tone: "violet",
              title: "政企强合规专有云与高校敏捷 AI 创新工场方案",
              body: "政企采用纯内网离线部署、三级硬隔离、国密模型加密与双向敏感词审计保障 100% 私域合规；高校借助 vGPU/vNPU 分片、3 分钟 VSCode 开发环境与公共语料预热加速科研转化。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "bottom",
            ratio: 44,
            sourceType: "diagram",
            diagramId: "dual-scenario-blueprint",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: "Fig 10 — 政企纯内网三级同心私域堡垒与高校细粒度分片共享创新云双场景架构"
          }
        },

        /* WP11 商业模式 */
        {
          id: "wp-11",
          chapter: "商业模式",
          eyebrow: "11 · COMMERCIAL MODEL & LICENSING",
          useGlobalTitle: false,
          title: "商业模式：独立复式账簿打通“卡时 + Token”出账闭环，三阶模块化授权支持按需平滑演进",
          subtitle: "既赋予客户直接对外商业化收费的财务结算能力，又以透明灵活的离线授权机制降低初期建设门槛。",
          lead: "晓石 2.0 首次将结算中心（Billing）独立为平台级核心应用，采用严谨的十进制高精度复式记账引擎，彻底终结了传统智算中心月底依靠监控报表人工统计卡时与 Token 费用的低效易错模式；同时提供匹配客户不同发展阶段的软件合作方案。",
          layout: "wp-standard-page",
          columns: 2,
          accentTone: "amber",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "w11-c1",
              tag: "客户侧商业造血引擎",
              tone: "blue",
              title: "跨服务 SKU 价格时间轴、预付费/授信与自动化财务对账",
              body: "统一编排智算容器卡时、网关输入/输出/缓存 Token 与周期套餐包定价；原生支持促销码与价值权益核销、政企信用授信、欠费自动熔断恢复及 ERP 对账 CSV 导出。",
              kv: [],
              bullets: []
            },
            {
              id: "w11-c2",
              tag: "破晓石灵活交付体系",
              tone: "emerald",
              title: "按模块与卡数阶梯签发离线许可，覆盖订阅、买断与联合运营",
              body: "提供单机免费借测 POC 版（1~3 工作日就绪）、生产高可用集群版（年度订阅或永久许可+维保）以及跨中心多集群联邦版，亦支持联合硬件伙伴一体机预装与区域智算联合运营。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "bottom",
            ratio: 48,
            sourceType: "diagram",
            diagramId: "billing-dual-stream",
            imageUrl: "",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "clean",
            caption: "Fig 11 — 算力卡时与网关 Token 双计量流汇聚至独立复式资金账簿的商业闭环"
          }
        },

        /* WP12 客户案例与合作封底 */
        {
          id: "wp-12",
          chapter: "客户案例",
          eyebrow: "12 · PROVEN SUCCESS & CONTACT",
          useGlobalTitle: false,
          title: "客户案例实证：四川 400 卡华为昇腾智算中心成功商业投产，并在多行业头部客户稳态运行",
          subtitle: "欢迎预约一对一产品架构交流或申请私有化 POC 借测授权，亲身验证“建运一体”智算底座的工程实力。",
          lead: "在四川省某大型区域智算中心项目中，破晓石科技圆满完成跨双机房共 400 张华为昇腾 910 算力卡的全栈软件交付并正式商业化运行。平台稳定编排 16~32 卡昇腾原生 PD 分离旗舰大模型推理服务，近 30 天聚合网关承载近 30 万次生产调用、月均吞吐突破百亿级 Token、综合健康度稳定在 97% 以上，成功赋能智慧交通、城乡物流与应急保障等多款行业智能体落地。",
          layout: "wp-closing-page",
          columns: 2,
          accentTone: "blue",
          hidden: false,
          metrics: [],
          cards: [
            {
              id: "w12-c1",
              tag: "能源工业与民航交通",
              tone: "blue",
              title: "大型油气能源、钢铁绿城与航空网联企业私域底座",
              body: "构建高可靠混合容器与私域模型训推平台，在数据 100% 不出域前提下安全承载工业视觉巡检、生产知识问答、智能客服与研发辅助协同。",
              kv: [],
              bullets: []
            },
            {
              id: "w12-c2",
              tag: "高等院校与算力生态",
              tone: "emerald",
              title: "多所重点高校科研实训平台与国产芯片运营伙伴",
              body: "通过细粒度虚拟化切分、30+ 开箱即用开发环境与公共语料预热共享，高并发支撑跨学科 AI 教学科研，并助力多地算力伙伴构建标准化商业服务门户。",
              kv: [],
              bullets: []
            }
          ],
          table: null,
          callout: null,
          media: {
            position: "bottom",
            ratio: 38,
            sourceType: "image",
            diagramId: "dual-cluster-pulse",
            imageUrl: "assets/screenshots/boss-dashboard.png",
            fit: "contain",
            zoom: 100,
            focalX: 50,
            focalY: 50,
            frame: "browser",
            caption: "Fig 12 — 晓石 RUNE AI 平台全局运营大盘：多集群异构算力、魔哈模型资产与网关流量一屏统揽"
          }
        }
      ]
    };
  }

  NS.createDefaultState = createDefaultState;
});
