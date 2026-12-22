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
      subtitle: "异构算力调度、私域模型社区、大模型安全网关与独立结算一体交付，标准场景最快 0.5 天完成内网部署并跑通首个推理服务。",
      lead: "本白皮书系统阐释破晓石 RUNE AI 2.0 的产品全貌（六大核心产品）、异构算力调度引擎、私域模型资产仓、大模型安全网关与独立结算架构，面向区域智算中心、大型政企与科研高校，提供从快速交付到规模化商业运营的产品与方案参考。",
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
      title: "走过买卡紧缺期后，弥合工程与运营断层才是投产关键",
      subtitle: "全国智能算力规模突破 1,590 EFLOPS，亟需算力、模型、网关、结算一体化的建运软件底座弥合工程与商业变现断层。",
      lead: "核心判断：中国智能算力建设已走过早期“买卡紧缺期”，制约产业投资回报的真正瓶颈，是约 88% 企业处于探索试点阶段、规模化投产不足 10% 之间的软件工程与运营断层。破晓石 RUNE AI 2.0 以一套纯私有化软件替代七八套开源散件，统一池化 NVIDIA 与国产加速卡，以密文存储与内存态授权解密守护核心模型，并打通卡时与 Token 自动结算，帮助政企与智算中心快速跨越投产鸿沟。",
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
          label: "企业探索渗透率与规模投产率落差",
          note: "需要一体化建运软件底座支撑"
        }
      ],
      cards: [
        {
          id: "w01-c1",
          tag: "底层工程断层",
          tone: "blue",
          title: "异构算力碎片化与大模型工程失序",
          body: "NVIDIA 与国产加速卡并存却难以统一池化切分，整卡空转与排队并存；百 GB 模型并发拉取易引发存储拥塞，核心微调资产散落、缺乏密文防拷手段。"
        },
        {
          id: "w01-c2",
          tag: "上层运营断层",
          tone: "violet",
          title: "智能体流量治理缺位与变现模式单一",
          body: "智能体（Agent）高频调用缺乏双向敏感词护栏与工具调用观测；智算中心仅靠裸金属卡时租赁，接入门槛高、长尾算力难消纳，月底人工导表对账无法支撑商业扩张。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "chasm-ribbon",
        caption: "图 01｜企业 AI 探索试点（88%）到规模投产（不足 10%）的主要损耗与破晓石应对路径"
      }
    },

    /* WP02 公司介绍 · 十年云原生与信创积淀，打造百 P 集群验证的 */
    {
      id: "wp-02",
      chapter: "公司介绍",
      eyebrow: "02 · COMPANY PROFILE",
      title: "十年云原生积淀，打造百 PFLOPS 级验证的中立底座",
      subtitle: "坚持软硬解耦与全栈自研，帮助政企与智算运营商掌握不被单一硬件或公有云锁定的核心算力主权。",
      lead: "成都破晓石科技有限公司核心研发团队长期深耕超大规模容器云调度、分布式存储与 AI 平台工程领域（曾主导 KubeGems 等知名云原生开源项目），拥有覆盖架构咨询、纯内网离线交付到 7×24 小时原厂 SLA 支持的本地化服务团队。平台全面兼容国际主流 GPU 与国产加速芯片及信创操作系统，并在 400 卡国产智算中心（百 PFLOPS 级）与月均百亿级商业 Token 生产场景中完成生产环境验证。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "blue",
      metrics: [
        {
          id: "w02-m1",
          value: "400 卡",
          label: "单中心华为昇腾双机房双集群生产纳管 · 超百 PFLOPS 算力",
          note: "7×24 小时零重大生产事故"
        },
        {
          id: "w02-m2",
          value: "100 亿+/月",
          label: "生产网关月均商业 Token 吞吐",
          note: "大型区域智算中心线上实测，网关综合健康度 > 97%"
        }
      ],
      cards: [
        {
          id: "w02-c1",
          tag: "全栈自研与信创中立",
          tone: "blue",
          title: "云原生工程积累，兼容国际与国产芯片且无硬件绑定",
          body: "算力调度、节点级 P2P 星群预热、私域资产仓与模型安全网关等核心引擎全栈自主研发，支持零公网依赖离线制品包交付，客户多期扩容可自由选型硬件。"
        },
        {
          id: "w02-c2",
          tag: "行业投产与原厂交付",
          tone: "emerald",
          title: "覆盖硬件上架、集群部署到持续商业运营的原厂服务",
          body: "已在区域大型智算中心、油气能源、钢铁冶金、智慧城市与重点高校规模落地，提供架构规划、国产算力模型调优与商业化运营全套原厂交付保障。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "dual-cluster-pulse",
        caption: "图 02｜跨双机房 400 卡国产算力池化与月均百亿 Token 生产吞吐实测"
      }
    },

    /* WP03 产品介绍 · 六大产品矩阵与五端门户协同，一套平台建运一体 */
    {
      id: "wp-03",
      chapter: "产品介绍",
      eyebrow: "03 · PRODUCT LANDSCAPE",
      title: "六大产品矩阵与五端门户协同，一套平台建运一体",
      subtitle: "在后端贯通算力调度、云原生开发机、私域模型社区、大模型安全网关与独立结算，在前端清晰分离开发者自服务与运营、财务的全局治理。",
      lead: "破晓石 RUNE AI 2.0 解决了传统平台“算力不管模型、模型不管网关、网关不管计费”的割裂问题。平台集成 Rune Compute 智算调度引擎、RuneBox 云原生开发机、魔哈（Moha）模型社区与资产仓、AIRouter 大模型安全网关、Billing 独立结算中心与 3D 机房数字孪生六大核心产品；前端拆分为五端独立门户，支持机构级 OEM 品牌定制。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "violet",
      cards: [
        {
          id: "w03-c1",
          tag: "后端六大产品贯通",
          tone: "blue",
          title: "算力调度、云原生开发机、私域社区与网关、结算贯通",
          body: "模型版本与加密权重在魔哈归档后经节点级 P2P 预热直接挂载至 Rune Compute 与 RuneBox 开发机；推理服务一键注册至 AIRouter，即可获得合规护栏，并由 Billing 自动出账。"
        },
        {
          id: "w03-c2",
          tag: "前端五门户分治",
          tone: "violet",
          title: "使用侧极简自服务与管理侧全局运营账务互不干扰",
          body: "Portal 与 Console 服务生态访客与算法研发；BOSS、Billing 独立结算中心与 3D 机房数字孪生分别供平台运营、财务与基础设施团队日常治理使用。"
        }
      ],
      media: {
        position: "top",
        ratio: 46,
        sourceType: "diagram",
        diagramId: "three-engines-iso",
        caption: "图 03｜异构算力引擎、魔哈私域模型社区与 AIRouter 安全网关核心能力协同模型"
      }
    },

    /* WP04 产品介绍 · 控制面与高速推理面解耦，综合拥有成本降低 5 */
    {
      id: "wp-04",
      chapter: "产品介绍",
      eyebrow: "04 · ARCHITECTURE & DIFFERENTIATION",
      title: "控制面与高速推理面解耦，总拥有成本降低 50%+",
      subtitle: "平台以跨集群断网自治与控制面隔离，配合不依赖数据库查询的高速转发，对比自建七八套开源散件方案，可降低 50% 以上总拥有成本（TCO）。",
      lead: "平台控制面经统一安全入口集中承载身份认证、权限审计与模块化授权；受管算力集群本地独立自治，控制网短暂维护或升级期间，运行中的训推任务不受影响；AIRouter 在线推理转发面不依赖数据库查询，保障智能体高并发流量毫秒级转发。",
      layout: "wp-matrix-page",
      columns: 2,
      accentTone: "blue",
      table: {
        headers: [
          "核心评估维度",
          "主流公有云 AI 平台",
          "单一硬件绑定智算平台",
          "开源散件自行拼凑",
          "破晓石 RUNE AI 2.0"
        ],
        highlightCol: 4,
        rows: [
          [
            "部署主权与 OEM",
            "公有云托管，私有化部署门槛高",
            "支持私有化，软硬件强绑定",
            "私有化，缺统一门户与 OEM 能力",
            "纯私有化离线交付 + 五端 OEM 定制"
          ],
          [
            "异构加速卡池化",
            "仅限云厂商自有规格",
            "仅限单一品牌芯片体系",
            "采集与调度割裂，需二次开发",
            "NVIDIA 与昇腾等国产卡统一池化"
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
            "多套账号割裂，人工导表",
            "内置魔哈模型仓 + 无数据库单点瓶颈的推理网关 + 独立账簿"
          ]
        ]
      },
      callout: {
        label: "选型核心判断",
        text: "破晓石在保障全量私域数据主权与硬件选型中立的同时，将原本需要近一年的多系统集成周期压缩至最快 0.5 天完成内网部署并跑通首个推理服务。"
      },
      media: {
        position: "top",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "four-layer-iso",
        caption: "图 04｜控制面集群自治与高并发推理转发面分离的四层架构"
      }
    },

    /* WP05 核心功能 · 保底配额加跨池潮汐借卡，集群算力利用率提升  */
    {
      id: "wp-05",
      chapter: "核心功能",
      eyebrow: "05 · HETEROGENEOUS COMPUTE & SCHEDULING",
      title: "保底配额加潮汐借卡，集群有效算力利用率提升 40%+",
      subtitle: "统一纳管多种型号 GPU 与国产加速卡，在严守多租户配额边界的前提下提升集群有效算力利用率。",
      lead: "面对企业分批采购形成的混合算力集群，平台通过统一遥测采集器抹平底层硬件指标差异，构建“集群—租户—工作空间”三级资源配额体系，并针对大模型多卡分布式负载与交互式开发负载的特点实施差异化调度。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "w05-c1",
          tag: "池化切分与潮汐借用",
          tone: "blue",
          title: "整卡独占与 vGPU/vNPU 分片并存，闲时跨池弹性借卡",
          body: "创建任务时实时感知集群碎片余量；核心生产空间享有 Guaranteed（保底）算力，微调与离线任务可在波谷借用共享池空闲卡，并在高优先级任务抵达时平滑归还。"
        },
        {
          id: "w05-c2",
          tag: "分布式防死锁与休眠",
          tone: "emerald",
          title: "多卡齐步调度避免互锁等待，开发容器空闲自动休眠回收",
          body: "多机多卡训推实例采用多卡齐步批调度，避免半数卡空等；交互式开发环境空闲超过阈值且无负载时自动休眠释放显卡，保留工作盘并支持次日秒级唤醒。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 48,
        sourceType: "diagram",
        diagramId: "silicon-tidal-pool",
        caption: "图 05｜三类资源池按水位潮汐借卡与规格余量实时感知机制"
      }
    },

    /* WP06 核心功能 · 英伟达与昇腾双生态 PD 分离，避免长上下文 */
    {
      id: "wp-06",
      chapter: "核心功能",
      eyebrow: "06 · DISAGGREGATED PD INFERENCE",
      title: "NVIDIA 与昇腾双生态 PD 分离，避免阻塞流式输出",
      subtitle: "同一套机制兼容 NVIDIA（vLLM / SGLang / TensorRT-LLM）与华为昇腾（MindIE / vLLM-Ascend），两类生态均可实现 PD 分池独立扩缩。",
      lead: "传统单体大模型推理实例将预填充（Prefill）与逐字解码（Decode）混跑在同一批加速卡上，长文档请求涌入时容易导致正在流式输出的会话卡顿。破晓石 RUNE AI 2.0 支持两阶段分池独立编排与 KV-Cache（注意力状态缓存）跨池直传，显著提升高并发吞吐，保持长上下文首字延迟稳定。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "violet",
      cards: [
        {
          id: "w06-c1",
          tag: "双池独立弹性编排",
          tone: "blue",
          title: "Prefill 计算密集池与 Decode 访存密集池按业务负载灵活配比",
          body: "前端由智能前缀缓存（Prefix-Cache）亲和路由统一分发，两池经 RDMA 高速传输 KV-Cache，各自按负载水位独立扩缩，最大化单卡有效吞吐。"
        },
        {
          id: "w06-c2",
          tag: "多卡推理服务管理",
          tone: "violet",
          title: "单工作区可编排 16~32 卡实例，支持 LoRA 热挂载与一键注册网关",
          body: "通过可视化界面即可完成多机多卡分布式编排、引擎运行参数在线调整、实例健康自愈，并按公开/租户/私有三级可见性一键注册至大模型网关。"
        }
      ],
      media: {
        position: "top",
        ratio: 46,
        sourceType: "diagram",
        diagramId: "pd-optical-split",
        caption: "图 06｜智能前缀亲和路由、Prefill/Decode 分池并行与 RDMA KV-Cache 直传链路"
      }
    },

    /* WP07 核心功能 · P2P 预热配合 RuneBox，冷启动快  */
    {
      id: "wp-07",
      chapter: "核心功能",
      eyebrow: "07 · P2P DATA WARMUP & RUNEBOX WORKBENCH",
      title: "节点预热提速 5~8 倍，RuneBox 打通训推全流程",
      subtitle: "从节点级预热缓解存储瓶颈，到 RuneBox 全盘持久化开发机与 50+ 官方验证模板，把环境准备压至分钟级。",
      lead: "针对百亿至千亿参数模型在多计算节点并发拉起时的对象存储带宽瓶颈，平台自研节点级 P2P 星群并发预热机制，将计算节点闲置的本地高速 NVMe 盘转化为分布式只读加速缓存，把冷启动从数十分钟压至分钟级；同时配套 50+ 官方验证应用市场，减少繁琐环境编译。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "emerald",
      cards: [
        {
          id: "w07-c1",
          tag: "零回源极速冷启动",
          tone: "emerald",
          title: "节点级 P2P 并发预热 + 全节点一致性校验本地直挂",
          body: "源端仓库仅需一次种子分片读取，节点间以 P2P 方式高速互传分片；全节点分片经哈希一致性校验通过后生成本地静态只读卷，运行期零网络回源挂载，扩容提速 5~8 倍。"
        },
        {
          id: "w07-c2",
          tag: "RuneBox 与训推一体化",
          tone: "blue",
          title: "RuneBox SSH 直连且重启不丢数据，衔接微调与批推理",
          body: "RuneBox 云原生开发机支持 VS Code / Cursor 等 IDE 通过 SSH 直连、全盘数据持久化与一键环境快照；配套 50+ 官方验证模板贯通数据标注、SFT/LoRA 微调与夜间离线批量推理。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 48,
        sourceType: "diagram",
        diagramId: "p2p-constellation",
        caption: "图 07｜节点间 P2P 分片互传、全节点一致性校验与本地 NVMe 只读挂载"
      }
    },

    /* WP08 核心功能 · 毫秒级容灾、双向合规与订阅卡券，构建商业级模 */
    {
      id: "wp-08",
      chapter: "核心功能",
      eyebrow: "08 · AIROUTER GATEWAY & MONETIZATION",
      title: "毫秒级容灾与双向内容合规，构建可运营的商业级模型网关",
      subtitle: "统一接入企业内外部大模型调用，兼顾业务高可用 SLA、双向内容合规与订阅套餐商业化运营。",
      lead: "随着企业应用从单轮对话演进为高频调用外部工具的多步智能体（Agent），缺乏治理的直连调用将带来严重的数据泄密与单点故障风险。AIRouter 以不依赖数据库查询的高速转发面统一兼容 OpenAI 与 Anthropic 协议，构建起企业级大模型流量中枢。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "violet",
      cards: [
        {
          id: "w08-c1",
          tag: "高可用与内容合规",
          tone: "violet",
          title: "多渠道优先级选路容灾 + 双向敏感词实时拦截审计",
          body: "自动探测上游健康度并在异常时毫秒级无感切换；按租户与 API Key 执行 RPM/TPM 精细流控，对输入与流式输出双向过滤敏感词并全量留痕。"
        },
        {
          id: "w08-c2",
          tag: "订阅套餐与卡券运营",
          tone: "blue",
          title: "多维 Token 计量、周期订阅套餐、分级限速与充值券核销",
          body: "支持输入/输出/缓存/思维链精细费率、周期订阅计划与流量套餐包；按套餐等级动态联动 RPM/TPM 限流，并支持批量签发充值券、体验券与兑换码一键核销。"
        }
      ],
      media: {
        position: "top",
        ratio: 46,
        sourceType: "diagram",
        diagramId: "gateway-lenses",
        caption: "图 08｜经过流控与敏感词双重校验的高速智能选路及多源模型供给架构"
      }
    },

    /* WP09 核心功能 · 魔哈私域社区守护模型“可用不可拷”，三维机房 */
    {
      id: "wp-09",
      chapter: "核心功能",
      eyebrow: "09 · MOHA COMMUNITY VAULT & 3D DIGITAL TWIN",
      title: "核心资产看得见、管得住：模型可用不可拷，机房一屏穿透",
      subtitle: "在模型侧以版本化社区与密文防拷守护知识资产，在机房侧以四级三维孪生实现卡级状态可视与秒级预警。",
      lead: "企业核心的 AI 竞争壁垒在于私有行业语料与精调垂直模型。魔哈（Moha）将开源社区协作体验引入企业内网，统一托管四类 AI 资产并配套 Moha Python SDK / CLI，以密文存储与内存态解密防止权重外流；3D 数字孪生则将底层机房运维升级为四级三维可视。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "emerald",
      cards: [
        {
          id: "w09-c1",
          tag: "魔哈社区与密文防拷",
          tone: "emerald",
          title: "四类 AI 资产与 SDK 协作 + 内存态即时解密防拷",
          body: "统一托管模型、数据集、容器镜像与“魔空间（Space）”交互应用，配套 Moha SDK 一行代码高速拉取与社区评审；加密模型从落盘到分发全程保持密文，仅在授权推理容器启动瞬间于内存态解密运行。"
        },
        {
          id: "w09-c2",
          tag: "3D 机房数字孪生",
          tone: "blue",
          title: "机房—机柜—整机—加速卡四级三维穿透与秒级预警",
          body: "硬件台账与核心利用率、HBM 带宽、整机功耗、最高温度统一由平台采集代理自动采集，无需人工维护台账；加速卡掉线或过热时，多通道分级告警秒级定位至机柜槽位。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 46,
        sourceType: "diagram",
        diagramId: "digital-twin-telemetry",
        caption: "图 09｜机房—机柜—整机—加速卡四级三维空间穿透与卡级遥测分级预警联动"
      }
    },

    /* WP10 解决方案 · 模块化架构按需组合，兼顾智算中心变现与政企内 */
    {
      id: "wp-10",
      chapter: "解决方案",
      eyebrow: "10 · INDUSTRY SOLUTIONS",
      title: "模块化架构按需组合，兼顾智算中心变现与政企内网共享",
      subtitle: "围绕算力消纳回报率、私域数据合规与多团队并发研发效率，提供可按场景组合的方案。",
      lead: "不同性质的算力持有方，运营目标差异明显：区域与运营商智算中心追求对外多元创收与长尾算力消纳，而金融、央国企与高等院校则聚焦对内严密隔离下的高效协同。破晓石通过五端门户与功能模块的灵活组合，实现按场景即选即用的方案组合。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "blue",
      metrics: [
        {
          id: "w10-m1",
          value: "+45%",
          label: "区域智算中心算力综合消纳率提升",
          note: "整卡容器出租 + 标准化 Token API 零售组合消纳"
        },
        {
          id: "w10-m2",
          value: "3~5 倍",
          label: "同等显卡规模下高校与研究院并发承载的团队数",
          note: "细粒度分片 + 空闲自动休眠 + 预热共享"
        }
      ],
      cards: [
        {
          id: "w10-c1",
          tag: "对外商业运营方案",
          tone: "blue",
          title: "区域与运营商智算中心“建运一体”方案",
          body: "跨机房池化多元芯片，常驻运行 DeepSeek、通义千问等国产旗舰模型，通过 OEM 专属品牌门户与独立结算中心，对外提供弹性容器卡时与低门槛商业 Token 套餐。"
        },
        {
          id: "w10-c2",
          tag: "对内安全共享方案",
          tone: "violet",
          title: "政企强合规专有云与高校敏捷 AI 创新工场方案",
          body: "政企采用纯内网离线部署、三级组织隔离、密文模型加密与双向敏感词审计，满足私域合规要求；高校借助 vGPU/vNPU 分片、3 分钟 VS Code 开发环境与公共语料预热加速科研转化。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "dual-scenario-blueprint",
        caption: "图 10｜政企纯内网三级组织隔离与高校细粒度分片共享双场景架构"
      }
    },

    /* WP11 商业模式 · 独立复式账簿贯通卡时与 Token，按卡阶梯 */
    {
      id: "wp-11",
      chapter: "商业模式",
      eyebrow: "11 · COMMERCIAL MODEL & LICENSING",
      title: "独立复式账簿贯通卡时与 Token，按卡阶梯授权灵活起步",
      subtitle: "为客户提供对外商业收费与对内核算的财务账簿，并针对不同规模集群提供模块化授权与合作模式。",
      lead: "破晓石 RUNE AI 2.0 将 Billing 独立结算中心定位为平台级核心应用，以复式资金账簿替代传统智算中心月底人工导表对账的低效做法；同时面向客户提供按加速卡规模阶梯计价的授权模式，以及机构级 OEM 深度定制与生态联合开发。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "amber",
      cards: [
        {
          id: "w11-c1",
          tag: "内置计费系统（对外创收 · 对内核算）",
          tone: "blue",
          title: "跨服务价格规则、预付费/政企授信与自动化财务对账",
          body: "统一编排智算容器卡时、网关输入/输出/缓存/思维链 Token 与周期套餐包定价；支持优惠卡券核销、政企授信、欠费自动熔断与恢复及 ERP 对账单导出。"
        },
        {
          id: "w11-c2",
          tag: "按卡阶梯授权（客户按需选购模块）",
          tone: "emerald",
          title: "按加速卡数量阶梯授权，支持 OEM 深度定制与联合开发",
          body: "按实际纳管 GPU/加速卡规模与所选功能模块签发离线许可，支持年度订阅或永久买断；并提供机构级 OEM 品牌定制、财务认证对接与一体机联合运营。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 48,
        sourceType: "diagram",
        diagramId: "billing-dual-stream",
        caption: "图 11｜算力卡时与网关 Token 双计量流汇聚至独立复式资金账簿的结算流程"
      }
    },

    /* WP12 客户案例 · 400 卡昇腾中心月吞吐百亿 Token，多 */
    {
      id: "wp-12",
      chapter: "客户案例",
      eyebrow: "12 · PROVEN SUCCESS & CONTACT",
      title: "400 卡昇腾中心月吞吐百亿 Token，多行业投入生产",
      subtitle: "跨双机房交付 400 卡全栈软件并正式商业化运营，7×24 小时承载多行业智能体生产调用。",
      lead: "在四川某大型区域智算中心项目中，破晓石科技完成跨双机房共 400 张华为昇腾 910 算力卡的全栈软件交付，并正式投入商业化运营。平台编排运行 16~32 卡昇腾 PD 分离推理服务，7×24 小时承载多行业智能体生产调用，月均商业 Token 吞吐突破百亿，网关综合健康度保持在 97% 以上，支撑智慧交通、城乡物流与应急保障等商业应用落地。",
      layout: "wp-closing-page",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "w12-c1",
          tag: "能源冶金与城市交通",
          tone: "blue",
          title: "油气能源、钢铁冶金、智慧城市与高校科研私域底座",
          body: "构建高可靠混合算力与私域模型训推平台，在核心数据不出域的前提下，安全承载工业视觉巡检、安全生产知识问答、智能客服与研发辅助协同。"
        },
        {
          id: "w12-c2",
          tag: "高等院校与算力生态",
          tone: "emerald",
          title: "多所重点高校科研实训平台与区域算力运营伙伴",
          body: "通过细粒度虚拟化切分、30+ 开箱即用开发环境与公共语料预热共享，高并发支撑财经、交通及师范类高校跨学科 AI 实训，并助力多地算力伙伴建设商业服务门户。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 40,
        sourceType: "diagram",
        diagramId: "sichuan-benchmark-topology",
        caption: "图 12｜四川 400 卡华为昇腾双机房商业投产实证与多行业规模化落地版图"
      }
    }
  ]);
});
