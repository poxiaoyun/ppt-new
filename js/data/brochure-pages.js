/* ==========================================================================
   A4 白皮书彩页权威数据 · 独立出版封面与全本 12 节 (WP00–WP12)
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  NS._dataKit.registerBrochurePages([
    /* WP00 封面 · RUNE AI 企业级智算平台 2.0 */
    {
      id: "wp-00",
      chapter: "封面",
      eyebrow: "PRODUCT WHITEPAPER · RELEASE 2.0",
      useGlobalTitle: true,
      title: "RUNE AI 企业级智算平台 2.0",
      subtitle: "异构算力调度、私域模型社区、大模型安全网关与独立结算一体交付，最快 0.5 天内网部署上线。",
      lead: "本白皮书系统阐释破晓石 RUNE AI 2.0 的产品全貌、异构算力调度引擎、私域模型资产仓、大模型安全网关与独立计量结算架构，面向区域智算中心、大型政企与科研高校，提供从极速交付到规模化商业运营的完整技术参考。",
      layout: "wp-cover-page",
      columns: 1,
      media: {
        position: "background",
        ratio: 50,
        sourceType: "image",
        diagramId: "hero-prism",
        imageUrl: "assets/brand/cover-brochure-bg.jpg",
        fit: "cover"
      }
    },

    /* WP01 行业背景 · 跨越买卡紧缺期后，打通工程与运营双断层才是投 */
    {
      id: "wp-01",
      chapter: "行业背景",
      eyebrow: "01 · INDUSTRY CONTEXT",
      title: "跨越买卡紧缺期后，打通工程与运营双断层才是投产关键",
      subtitle: "全国智能算力规模突破 1,590 EFLOPS，亟需四位一体建运软件底座打通算力工程与商业变现双断层。",
      lead: "核心判断：中国智能算力建设已跨越早期“买卡紧缺期”，制约产业投资回报的真正瓶颈，是 88% 企业探索热度与不足 10% 规模化投产之间的软件工程与运营断层。破晓石 RUNE AI 2.0 以一套纯私有化软件替代七八套开源散件拼凑，统一池化英伟达与国产加速卡、守护核心模型国密防拷并打通卡时/Token 自动结算，帮政企与智算中心快速跨越投产鸿沟。",
      layout: "wp-standard-page",
      columns: 2,
      metrics: [
        {
          id: "w01-m1",
          value: "1,590 EFLOPS",
          label: "全国智能算力总规模",
          note: "综合公开权威算力统计口径，国产芯片占比快速提升"
        },
        {
          id: "w01-m2",
          value: "88% vs <10%",
          label: "探索渗透率与规模投产差距",
          note: "需要一体化建运软件底座承接"
        }
      ],
      cards: [
        {
          id: "w01-c1",
          tag: "底层工程断层",
          tone: "blue",
          title: "异构算力碎片化与大模型工程失序",
          body: "英伟达与国产加速卡并存却难以统一池化切分，整卡空转与排队并存；百 GB 模型并发拉取易引发存储拥塞，核心微调资产散落缺乏国密级防拷贝手段。"
        },
        {
          id: "w01-c2",
          tag: "上层运营断层",
          tone: "violet",
          title: "智能体流量治理缺位与变现模式单一",
          body: "Agent 高频调用缺乏双向敏感词护栏与工具调用观测；智算中心仅靠裸机卡时出租门槛高、长尾算力难消纳，月底人工拼表对账无法支撑商业扩张。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "chasm-ribbon",
        caption: "Fig 01 — 企业 AI 试点（88%）到规模投产（<10%）的主要损耗与破晓石应对路径"
      }
    },

    /* WP02 公司介绍 · 十年云原生与信创积淀，打造百 P 集群验证的 */
    {
      id: "wp-02",
      chapter: "公司介绍",
      eyebrow: "02 · COMPANY PROFILE",
      title: "十年云原生与信创积淀，打造百 P 集群验证的中立底座",
      subtitle: "坚持软硬解耦与全栈自研，帮助政企与智算运营商掌握不被单一硬件或公有云锁定的核心算力主权。",
      lead: "成都破晓石科技有限公司核心研发团队长期深耕超大规模容器云调度、分布式存储与 AI 平台工程领域（曾主导 KubeGems 等知名云原生开源项目），配备从架构咨询、纯内网离线交付到 7×24 小时原厂 SLA 支持的本地化服务团队。平台全面兼容国际主流 GPU 与国产加速芯片及信创操作系统，并在 400 卡国产智算中心与月均百亿级商业 Token 生产场景中完成严苛验证。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "blue",
      metrics: [
        {
          id: "w02-m1",
          value: "400 卡",
          label: "单中心华为昇腾双集群生产纳管 · 超百 P 算力",
          note: "7×24 小时零重大异常运行"
        },
        {
          id: "w02-m2",
          value: "100 亿+ / 月",
          label: "生产网关月均商业 Token 吞吐",
          note: "大型区域智算中心线上实测，网关健康度 > 97%"
        }
      ],
      cards: [
        {
          id: "w02-c1",
          tag: "全栈自研与信创中立",
          tone: "blue",
          title: "云原生工程积累，兼容国际与国产芯片无硬件绑定",
          body: "算力调度、P2P 节点预热、私域资产仓与模型安全网关全栈自主研发，支持零公网依赖离线制品包交付，客户多期扩容可自由选型硬件。"
        },
        {
          id: "w02-c2",
          tag: "行业投产与原厂交付",
          tone: "emerald",
          title: "覆盖硬件上架、集群部署到持续商业运营的原厂服务",
          body: "已在区域大型智算中心、油气能源、钢铁冶金、民航交通与重点高校规模落地，提供架构规划、国产算力模型调优与商业化运营全套原厂交付保障。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "dual-cluster-pulse",
        caption: "Fig 02 — 跨双机房 400 卡国产算力池化与月均百亿 Token 生产吞吐实测"
      }
    },

    /* WP03 产品介绍 · 六大产品矩阵与五端门户协同，一套平台建运一体 */
    {
      id: "wp-03",
      chapter: "产品介绍",
      eyebrow: "03 · PRODUCT LANDSCAPE",
      title: "六大产品矩阵与五端门户协同，一套平台建运一体",
      subtitle: "在后端贯通算力调度、云开发机、私域模型社区与安全网关结算，在前端清晰分离开发者自服务与运营财务全局治理。",
      lead: "破晓石 RUNE AI 2.0 解决了传统平台“算力不管模型、模型不管网关、网关不管计费”的割裂问题。平台集成 Rune Compute 智算调度引擎、RuneBox 云原生开发机、魔哈（Moha）模型社区与资产仓、AIRouter 大模型安全网关、Billing 独立结算中心与 3D 机房数字孪生六大核心产品；前端拆分为五大独立门户，支持机构级 OEM 品牌定制。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "violet",
      cards: [
        {
          id: "w03-c1",
          tag: "后端六大产品贯通",
          tone: "blue",
          title: "算力调度、云开发机、私域社区与网关结算无缝衔接",
          body: "模型版本与加密权重在魔哈归档后经 P2P 预热直接挂载至 Rune Compute 与 RuneBox 开发机；推理服务一键注册至 AIRouter，即刻具备合规护栏与 Billing 自动出账能力。"
        },
        {
          id: "w03-c2",
          tag: "前端五门户分治",
          tone: "violet",
          title: "使用侧极简自服务与管理侧全局运营账务互不干扰",
          body: "Portal 与 Console 服务生态访客与算法研发；BOSS、独立 Billing 结算中心与 3D 机房数字孪生分别供平台运维、商业财务与基础设施团队日常治理使用。"
        }
      ],
      media: {
        position: "top",
        ratio: 46,
        sourceType: "diagram",
        diagramId: "three-engines-iso",
        caption: "Fig 03 — 异构算力引擎、魔哈私域模型社区与 AIRouter 安全网关核心能力协同模型"
      }
    },

    /* WP04 产品介绍 · 控制面与高速推理面解耦，综合拥有成本降低 5 */
    {
      id: "wp-04",
      chapter: "产品介绍",
      eyebrow: "04 · ARCHITECTURE & DIFFERENTIATION",
      title: "控制面与高速推理面解耦，综合拥有成本降低 50%+",
      subtitle: "以跨集群断网自治配合零数据库瓶颈高速转发，对比自建七八套开源散件方案测算，降低 50% 以上综合拥有成本（TCO）。",
      lead: "平台控制面经统一安全入口收敛身份认证、权限审计与模块化授权；受管算力集群本地独立自治，控制网短暂维护升级不影响在跑训推任务；AIRouter 在线推理转发面不依赖数据库查询，保障智能体高并发流量毫秒级转发。",
      layout: "wp-matrix-page",
      columns: 2,
      accentTone: "blue",
      table: {
        headers: [
          "核心评估维度",
          "主流公有云 AI 平台",
          "单一硬件绑定平台",
          "开源散件自行拼凑",
          "破晓石 RUNE AI 2.0"
        ],
        highlightCol: 4,
        rows: [
          [
            "部署主权与 OEM",
            "公有云托管，专有化极重",
            "支持私有化，软硬强绑定",
            "私有化，缺统一门户贴牌",
            "100% 纯私有化离线交付 + 五端 OEM"
          ],
          [
            "异构加速卡池化",
            "仅限云厂商自有规格",
            "仅限单一芯片体系",
            "采集与调度割裂需二开",
            "NVIDIA + 昇腾 + 国产卡统一池化"
          ],
          [
            "冷启动与模型防拷",
            "无私有预热与本地密钥防拷",
            "常规挂载并发拉取易拥塞",
            "缺 P2P 预热与内存态解密",
            "冷启动快 5~8 倍 + 内存态解密防拷"
          ],
          [
            "资产仓与网关结算",
            "拆分为多个高价独立云产品",
            "缺社区化 Hub 与商业账簿",
            "多套账号割裂，人工拼表",
            "内置魔哈模型仓 + 零数据库瓶颈网关 + 独立账簿"
          ]
        ]
      },
      callout: {
        label: "选型核心判断",
        text: "破晓石在守住 100% 私域数据主权与硬件选型中立的同时，将原本需要近一年的多系统集成周期压缩至最快 0.5 天交付就绪。"
      },
      media: {
        position: "top",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "four-layer-iso",
        caption: "Fig 04 — 控制面集群自治与高并发推理转发面分离的四层架构"
      }
    },

    /* WP05 核心功能 · 保底配额加跨池潮汐借卡，集群算力利用率提升  */
    {
      id: "wp-05",
      chapter: "核心功能",
      eyebrow: "05 · HETEROGENEOUS COMPUTE & SCHEDULING",
      title: "保底配额加跨池潮汐借卡，集群算力利用率提升 40%+",
      subtitle: "统一纳管多种型号 GPU 与国产加速卡，在严守多租户配额边界的前提下提升集群装填效率。",
      lead: "面对企业分批采购形成的混合算力集群，平台通过统一遥测采集器抹平底层硬件指标差异，构建“集群—租户—工作空间”三级配额体系，并针对大模型多卡分布式负载与交互式开发负载的特点实施差异化调度。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "w05-c1",
          tag: "池化切分与潮汐借用",
          tone: "blue",
          title: "整卡独占与 vGPU/vNPU 分片并存，闲时跨池弹性借卡",
          body: "创建任务时实时感知集群碎片余量；核心生产空间享有 Guaranteed 保底算力，微调与离线任务可在波谷借用共享池空闲卡并在高优任务抵达时平滑归还。"
        },
        {
          id: "w05-c2",
          tag: "分布式防死锁与休眠",
          tone: "emerald",
          title: "多卡齐步调度消除互锁等待，开发容器空闲自动休眠回收",
          body: "多机多卡训推实例采用多卡齐步批调度杜绝半数卡空等；交互式开发环境超阈值无负载自动休眠释放显卡，保留工作盘支持次日秒级唤醒。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 48,
        sourceType: "diagram",
        diagramId: "silicon-tidal-pool",
        caption: "Fig 05 — 多元异构芯片统一汇聚、三级潮汐借用配额水位与规格余量实时感知机制"
      }
    },

    /* WP06 核心功能 · 英伟达与昇腾双生态 PD 分离，避免长上下文 */
    {
      id: "wp-06",
      chapter: "核心功能",
      eyebrow: "06 · DISAGGREGATED PD INFERENCE",
      title: "英伟达与昇腾双生态 PD 分离，避免长上下文阻塞",
      subtitle: "同等适配 NVIDIA（vLLM / SGLang / TensorRT-LLM）与华为昇腾（MindIE / vLLM-Ascend），避免长文输入阻塞流式输出。",
      lead: "传统单体大模型推理实例将预填充（Prefill）与逐字解码（Decode）混跑在同一批加速卡上，长文档请求涌入时容易导致正在流式输出的会话卡顿。破晓石 RUNE AI 2.0 支持两阶段分池独立编排与高速 KV-Cache 跨池直传，显著提升高并发吞吐，保持长上下文首字响应平稳。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "violet",
      cards: [
        {
          id: "w06-c1",
          tag: "双池独立弹性编排",
          tone: "blue",
          title: "Prefill 算力池与 Decode 带宽池按业务读写特征灵活配比",
          body: "前端由智能前缀缓存（Prefix-Cache）亲和路由统一分发，两池经 RDMA 高速传输注意力状态缓存，各自按负载水位独立扩缩，最大化单卡有效吞吐。"
        },
        {
          id: "w06-c2",
          tag: "多卡推理服务管理",
          tone: "violet",
          title: "单工作区稳定编排 16~32 卡实例，支持 LoRA 热挂载与一键入网",
          body: "通过可视化界面即可完成多机多卡分布式编排、引擎参数在线微调、实例健康自愈，并按公开/租户/私有三级可见性一键注册至大模型网关。"
        }
      ],
      media: {
        position: "top",
        ratio: 46,
        sourceType: "diagram",
        diagramId: "pd-optical-split",
        caption: "Fig 06 — 智能前缀亲和路由、Prefill/Decode 分池并行与 RDMA KV-Cache 高速直传光路"
      }
    },

    /* WP07 核心功能 · P2P 预热配合 RuneBox，冷启动快  */
    {
      id: "wp-07",
      chapter: "核心功能",
      eyebrow: "07 · P2P DATA WARMUP & RUNEBOX WORKBENCH",
      title: "P2P 预热配合 RuneBox，冷启动快 5~8 倍",
      subtitle: "打通底层高速缓存分发、RuneBox 全盘持久化云开发机与 50+ 模板全流程训推工具链，让研发专注算法创新。",
      lead: "针对百亿及千亿参数模型在多计算节点并发拉起时的对象存储带宽瓶颈，平台自研节点级 P2P 数据预热机制，将计算节点闲置的本地高速 NVMe 盘转化为分布式只读加速缓存，把冷启动从数十分钟压至分钟级；同时配套 50+ 官方核验应用市场，消除繁琐环境编译。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "emerald",
      cards: [
        {
          id: "w07-c1",
          tag: "零回源极速冷启动",
          tone: "emerald",
          title: "节点级 P2P 并发预热 + 全节点完整性校验本地直挂",
          body: "源端仓库仅读取一次，节点间 P2P 高速互传分片；全节点分片哈希强校验一致后生成本地静态只读卷，运行期零网络回源挂载，扩容提速 5~8 倍。"
        },
        {
          id: "w07-c2",
          tag: "RuneBox 与训推一体化",
          tone: "blue",
          title: "RuneBox SSH 直连重启不丢数据，衔接微调与批推理",
          body: "RuneBox 云原生开发机支持 VSCode/Cursor SSH 直连、全盘数据持久化与一键环境快照；配套 50+ 官方模板贯通数据标注、SFT/LoRA 微调与夜间离线批量推理。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 48,
        sourceType: "diagram",
        diagramId: "p2p-constellation",
        caption: "Fig 07 — 节点间 P2P 分片互传、全节点完整性校验与本地 NVMe 只读挂载"
      }
    },

    /* WP08 核心功能 · 毫秒级容灾、双向合规与订阅卡券，构建商业级模 */
    {
      id: "wp-08",
      chapter: "核心功能",
      eyebrow: "08 · AIROUTER GATEWAY & MONETIZATION",
      title: "毫秒级容灾、双向合规与订阅卡券，构建商业级模型网关",
      subtitle: "统一收敛企业内外部大模型调用入口，兼顾业务高可用 SLA、双向内容合规与订阅套餐商业化运营。",
      lead: "随着企业应用从单轮对话演进为高频调用外部系统的多步智能体（Agent），缺乏治理的直连调用将带来严重的安全泄密与单点故障风险。AIRouter 以零数据库阻塞的高速转发面统一兼容 OpenAI 与 Anthropic 协议，构建起企业级大模型流量中枢。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "violet",
      cards: [
        {
          id: "w08-c1",
          tag: "高可用与内容合规",
          tone: "violet",
          title: "多渠道优先级选路容灾 + 双向敏感词实时拦截审计",
          body: "自动探测上游健康度并在异常时毫秒级无感切换；按租户与令牌执行 RPM/TPM 精细流控，对输入与流式输出双向过滤敏感词并全量留痕。"
        },
        {
          id: "w08-c2",
          tag: "订阅套餐与卡券运营",
          tone: "blue",
          title: "多维 Token 计量、周期订阅套餐、分级限速与充值券核销",
          body: "支持输入/输出/思维链精细费率、周期订阅计划与流量套餐包；按套餐等级动态联动 RPM/TPM 并发限速，并支持批量签发充值券、体验券与兑换码一键核销。"
        }
      ],
      media: {
        position: "top",
        ratio: 46,
        sourceType: "diagram",
        diagramId: "gateway-lenses",
        caption: "Fig 08 — 经过流控与敏感词双重校验的高速智能选路及多源模型供给架构"
      }
    },

    /* WP09 核心功能 · 魔哈私域社区守护模型“可用不可拷”，三维机房 */
    {
      id: "wp-09",
      chapter: "核心功能",
      eyebrow: "09 · MOHA COMMUNITY VAULT & 3D DIGITAL TWIN",
      title: "魔哈私域社区守护模型“可用不可拷”，三维机房一屏穿透",
      subtitle: "向内沉淀版本化、防外泄的模型语料社区，向下实现百卡至千卡物理机房的三维可视管理。",
      lead: "企业核心的 AI 竞争壁垒在于私有行业语料与精调垂直模型。魔哈（Moha）将开源社区协作体验引入企业内网，统一托管四维 AI 资产并配套 Moha Python SDK / CLI，以密文存储与内存态解密防止权重外流；3D 数字孪生系统则将底层机房运维升级为四级空间直观可视。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "emerald",
      cards: [
        {
          id: "w09-c1",
          tag: "魔哈社区与密文防拷",
          tone: "emerald",
          title: "四维资产与 SDK 协作 + 内存态即时解密防拷",
          body: "统一托管模型、数据集、容器镜像与“魔空间”交互应用，配套 Moha SDK 一行代码高速拉取与社区评审；加密模型静态落盘全程密文防拷，仅在授权推理容器启动瞬间内存态解密运行。"
        },
        {
          id: "w09-c2",
          tag: "3D 机房数字孪生",
          tone: "blue",
          title: "机房—机柜—整机—加速卡四级三维穿透与秒级预警",
          body: "硬件台账与核心利用率、HBM 带宽、整机功耗（kW）、最高温度（°C）统一经网关自动采集，零人工静态假台账，掉卡或过热多通道秒级定位至机柜槽位。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 46,
        sourceType: "diagram",
        diagramId: "digital-twin-telemetry",
        caption: "Fig 09 — 机房—机柜—整机—加速卡四级三维空间穿透与卡级遥测分级预警联动"
      }
    },

    /* WP10 解决方案 · 模块化架构按需组合，兼顾智算中心变现与政企内 */
    {
      id: "wp-10",
      chapter: "解决方案",
      eyebrow: "10 · INDUSTRY SOLUTIONS",
      title: "模块化架构按需组合，兼顾智算中心变现与政企内网共享",
      subtitle: "围绕算力消纳回报率、私域数据合规与多团队并发研发效率提供可落地的方案组合。",
      lead: "不同性质的算力持有方有着截然不同的运营目标：区域与运营商智算中心追求对外多元创收与长尾算力消纳，而金融央国企与高等院校则聚焦对内严密隔离下的高效协同。破晓石通过五大门户与功能模块的灵活组合，实现开箱即用的场景适配。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "blue",
      metrics: [
        {
          id: "w10-m1",
          value: "+45%",
          label: "区域智算中心算力综合消纳提升",
          note: "整卡容器出租 + 标准化 Token API 零售组合消纳"
        },
        {
          id: "w10-m2",
          value: "3 ~ 5 倍",
          label: "高校与研究院同等显卡并发承载团队",
          note: "细粒度分片 + 空闲自动休眠 + 预热共享"
        }
      ],
      cards: [
        {
          id: "w10-c1",
          tag: "对外商业运营方案",
          tone: "blue",
          title: "区域与运营商智算中心“建运一体”方案",
          body: "跨机房池化多元芯片并常驻托管 DeepSeek、通义千问等高吞吐国产旗舰模型，通过 OEM 专属品牌门户与独立结算中心，同时售卖弹性容器卡时与低门槛商业 Token 套餐。"
        },
        {
          id: "w10-c2",
          tag: "对内安全共享方案",
          tone: "violet",
          title: "政企强合规专有云与高校敏捷 AI 创新工场方案",
          body: "政企采用纯内网离线部署、三级硬隔离、国密模型加密与双向敏感词审计保障 100% 私域合规；高校借助 vGPU/vNPU 分片、3 分钟 VSCode 开发环境与公共语料预热加速科研转化。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "dual-scenario-blueprint",
        caption: "Fig 10 — 政企纯内网三级硬隔离与高校细粒度分片共享双场景架构"
      }
    },

    /* WP11 商业模式 · 独立复式账簿贯通卡时与 Token，按卡阶梯 */
    {
      id: "wp-11",
      chapter: "商业模式",
      eyebrow: "11 · COMMERCIAL MODEL & LICENSING",
      title: "独立复式账簿贯通卡时与 Token，按卡阶梯授权灵活起步",
      subtitle: "提供客户对外商业收费与对内核算的财务账簿，并匹配不同规模集群提供模块化授权与合作方式。",
      lead: "破晓石 RUNE AI 2.0 将商业结算中心（Billing）独立为平台级核心应用，以复式资金账簿替代传统智算中心月底人工拼表对账的低效做法；同时面向客户提供按加速卡规模阶梯计价的授权模式，以及机构级 OEM 深度定制与生态合作开发。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "amber",
      cards: [
        {
          id: "w11-c1",
          tag: "内置计费系统（帮客户收钱与核算）",
          tone: "blue",
          title: "跨服务价格规则、预付费/政企授信与自动化财务对账",
          body: "统一编排智算容器卡时、网关输入/输出/缓存 Token 与周期套餐包定价；支持优惠卡券核销、政企信用授信、欠费自动熔断恢复及 ERP 对账单导出。"
        },
        {
          id: "w11-c2",
          tag: "阶梯授权与生态合作（向破晓石按需选型）",
          tone: "emerald",
          title: "按加速卡数量阶梯授权，支持 OEM 深度定制与联合开发",
          body: "按实际纳管 GPU/加速卡规模与所选功能模块阶梯签发离线许可（支持最快 0.5 天免费 POC 验证、年度订阅或永久买断），并提供机构品牌 OEM 定制、财务认证对接与一体机联合运营。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 48,
        sourceType: "diagram",
        diagramId: "billing-dual-stream",
        caption: "Fig 11 — 算力卡时与网关 Token 双计量流汇聚至独立复式资金账簿的结算流程"
      }
    },

    /* WP12 客户案例 · 400 卡昇腾中心月吞吐百亿 Token，多 */
    {
      id: "wp-12",
      chapter: "客户案例",
      eyebrow: "12 · PROVEN SUCCESS & CONTACT",
      title: "400 卡昇腾中心月吞吐百亿 Token，多行业投入生产",
      subtitle: "欢迎预约一对一产品架构交流或申请私有化 POC 借测授权，最快 0.5 天即可在贵方内网完成交付并实测全栈能力。",
      lead: "在四川省某大型区域智算中心项目中，破晓石科技完成跨双机房共 400 张华为昇腾 910 算力卡的全栈软件交付并正式商业化运营。平台编排运行 16~32 卡昇腾 PD 分离旗舰大模型推理服务，7×24 小时承载多行业智能体生产调用、月均吞吐突破百亿级商业 Token、网关综合健康度保持在 97% 以上，支撑智慧交通、城乡物流与应急保障等商业应用落地。",
      layout: "wp-closing-page",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "w12-c1",
          tag: "能源重工与城市交通",
          tone: "blue",
          title: "油气能源、钢铁冶金、绿色智慧城市与民航运输私域底座",
          body: "构建高可靠混合算力与私域模型训推平台，在核心数据 100% 不出域前提下安全承载工业视觉巡检、安全生产知识问答、智能客服与研发辅助协同。"
        },
        {
          id: "w12-c2",
          tag: "高等院校与算力生态",
          tone: "emerald",
          title: "多所重点高校科研实训平台与区域算力运营伙伴",
          body: "通过细粒度虚拟化切分、30+ 开箱即用开发环境与公共语料预热共享，高并发支撑财经、交通及师范类高校跨学科 AI 实训，并助力多地算力伙伴建好商业服务门户。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 40,
        sourceType: "diagram",
        diagramId: "sichuan-benchmark-topology",
        caption: "Fig 12 — 四川 400 卡华为昇腾双中心商业投产实证与四大行业规模化落地版图"
      }
    }
  ]);
});
