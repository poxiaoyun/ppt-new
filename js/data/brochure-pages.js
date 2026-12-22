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

    /* WP02 公司介绍 · 十年云原生积淀，打造百 PFLOPS 级验证的中立底座 */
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
      partners: [
        {
          id: "w02-pt1",
          name: "巴士拉石油公司（BOC）",
          logoUrl: "assets/customers/basra.png"
        },
        {
          id: "w02-pt2",
          name: "安东石油",
          logoUrl: "assets/customers/anton.png"
        },
        {
          id: "w02-pt3",
          name: "中国移动",
          logoUrl: "assets/customers/china-mobile.png"
        },
        {
          id: "w02-pt4",
          name: "NVIDIA",
          logoUrl: "assets/customers/nvidia.png"
        },
        {
          id: "w02-pt5",
          name: "中国地震台网中心",
          logoUrl: "assets/customers/cenc.png"
        },
        {
          id: "w02-pt6",
          name: "西南财经大学",
          logoUrl: "assets/customers/swufe.png"
        },
        {
          id: "w02-pt7",
          name: "西安交通大学",
          logoUrl: "assets/customers/swjtu.png"
        },
        {
          id: "w02-pt8",
          name: "达闼机器人",
          logoUrl: "assets/customers/cloudminds.png"
        },
        {
          id: "w02-pt9",
          name: "万物智联",
          logoUrl: "assets/customers/wanwuzhilian.png"
        }
      ],
      media: {
        position: "bottom",
        ratio: 40,
        sourceType: "diagram",
        diagramId: "dual-cluster-pulse",
        caption: "图 02｜跨双机房 400 卡国产算力池化与月均百亿 Token 生产吞吐实测"
      }
    },

    /* WP03 产品介绍 · 产品全貌：六大核心产品集成，一套软件交付全栈智算 */
    {
      id: "wp-03",
      chapter: "产品介绍",
      eyebrow: "03 · PRODUCT OVERVIEW",
      title: "产品全貌：六大核心产品集成，一套软件交付全栈智算",
      subtitle: "从多元异构算力池化、RuneBox 云原生开发机、私域模型社区到商业化模型网关、独立结算与 3D 机房数字孪生，开箱即用、彼此贯通。",
      lead: "",
      layout: "wp-product-cards",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "w03-c1",
          tag: "01 · 算力调度引擎",
          tone: "blue",
          logoUrl: "assets/brand/products/rune.svg",
          logoFit: "contain",
          title: "Rune Compute 智算调度引擎",
          body: "屏蔽 NVIDIA 与国产加速卡差异，统一池化管理并提升集群有效算力利用率。",
          kv: [
            {
              k: "核心成效",
              v: "有效算力利用率提升 40%+"
            }
          ],
          bullets: [
            "NVIDIA 与华为昇腾、海光 DCU 等异构芯片统一纳管",
            "多算力资源池精细治理，潮汐借用兼顾保底配额与弹性扩展",
            "NVIDIA 与昇腾双生态 PD 分离加速及百 GB 模型快速预热"
          ]
        },
        {
          id: "w03-c2",
          tag: "02 · 云原生开发机",
          tone: "emerald",
          logoUrl: "assets/brand/products/runebox.png",
          logoFit: "contain",
          title: "RuneBox 云原生开发机",
          body: "兼具容器秒级启动与虚拟机级独立系统环境，算法工程师直接上手写代码。",
          kv: [
            {
              k: "核心特色",
              v: "SSH 直连 · 全盘持久化"
            }
          ],
          bullets: [
            "VS Code / Cursor / JetBrains / OpenSSH 终端原生直连",
            "全盘系统与数据持久化，重启、休眠、改配均无损留存",
            "一键环境快照固化、秒级回滚与跨团队一键克隆"
          ]
        },
        {
          id: "w03-c3",
          tag: "03 · 私域 AI 社区",
          tone: "violet",
          logoUrl: "assets/brand/products/moha.svg",
          logoFit: "contain",
          title: "魔哈（Moha）模型社区与资产仓",
          body: "对标 Hugging Face 的企业内网私域社区，集成四类 AI 资产托管、SDK 工具链、内部社区协作与密文防拷。",
          kv: [
            {
              k: "安全承诺",
              v: "四类资产托管 · 可用不可拷"
            }
          ],
          bullets: [
            "模型、数据集、容器镜像与“魔空间（Space）”在线应用统一托管",
            "Moha Python SDK / CLI 快速拉取与团队讨论评审共享",
            "密文存储与内存态授权解密，防止核心模型权重外泄"
          ]
        },
        {
          id: "w03-c4",
          tag: "04 · 大模型安全网关",
          tone: "amber",
          logoUrl: "assets/brand/products/airouter.svg",
          logoFit: "contain",
          title: "AIRouter 大模型安全网关",
          body: "企业级高可用模型路由与商业化运营中枢，兼顾稳定容灾、内容合规与多维变现。",
          kv: [
            {
              k: "商业能力",
              v: "订阅套餐 · 分级限速 · 卡券核销"
            }
          ],
          bullets: [
            "多渠道自动故障切换与双向敏感词拦截，保障服务连续性",
            "支持多维 Token 计量、周期订阅计划与阶梯流量套餐包",
            "按套餐等级实施分级 RPM/TPM 限速，支持充值券与兑换码全周期核销"
          ]
        },
        {
          id: "w03-c5",
          tag: "05 · 独立财务结算",
          tone: "blue",
          logoUrl: "assets/brand/products/billing.png",
          logoFit: "contain",
          title: "Billing 独立结算中心",
          body: "替代月底人工导表对账，把底层卡时消耗与上层 Token 计费统一到同一套账簿。",
          kv: [
            {
              k: "账务精度",
              v: "复式账簿 · 实时可追溯"
            }
          ],
          bullets: [
            "同一账簿并行支撑卡时租赁、在线 Token 与订阅包月",
            "支持预付费充值、阶梯折扣、成本分摊与余额自动预警",
            "财务级明细对账单自动生成，适配内部核算与对外运营"
          ]
        },
        {
          id: "w03-c6",
          tag: "06 · 3D 机房运维",
          tone: "slate",
          logoUrl: "assets/brand/products/digital-twin.png",
          logoFit: "contain",
          title: "3D 机房数字孪生",
          body: "把三维物理机房与集群运行状态实时对应，硬件台账自动采集，无需人工维护。",
          kv: [
            {
              k: "运维体验",
              v: "机房 → 机柜 → 整机 → 单卡穿透"
            }
          ],
          bullets: [
            "四级三维空间穿透，实时掌控单卡温度、功耗与负载热力",
            "硬件台账与健康度全自动采集，故障卡秒级定位与隔离",
            "对接多集群全局运营视角，支撑展厅汇报与日常值守"
          ]
        }
      ],
      media: {
        position: "none",
        ratio: 46,
        sourceType: "diagram",
        diagramId: "three-engines-iso"
      }
    },

    /* WP04 产品介绍 · 控制面与高速推理面解耦，总拥有成本降低 50%+ */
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

    /* WP07 核心功能 · P2P 预热配合 RuneBox，冷启动快 5~8 倍 */
    {
      id: "wp-07",
      chapter: "核心功能",
      eyebrow: "06 · P2P DATA WARMUP & RUNEBOX WORKBENCH",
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
          tag: "RuneBox 与应用市场",
          tone: "blue",
          title: "RuneBox SSH 直连且全盘持久化，应用市场贯通全流程",
          body: "RuneBox 云原生开发机支持 VS Code / Cursor 等 IDE 通过 SSH 直连、全盘数据持久化与一键环境快照；智算应用市场预置 50+ 官方验证模板，贯通数据标注、模型开发、训推评测与云原生生态应用。"
        }
      ],
      media: {
        position: "bottom",
        ratio: 48,
        sourceType: "diagram",
        diagramId: "p2p-constellation",
        caption: "图 06｜节点间 P2P 分片互传、全节点一致性校验与本地 NVMe 只读挂载"
      }
    },

    /* WP08 核心功能 · AIRouter 网关全面介绍 */
    {
      id: "wp-08",
      chapter: "核心功能",
      eyebrow: "07 · AIROUTER MODEL GATEWAY",
      title: "AIRouter 网关：毫秒级容灾、双向合规与商业运营",
      subtitle: "兼容 OpenAI 与 Anthropic 标准协议，将智能路由容灾、双向内容合规护栏与多维订阅套餐运营融为一体。",
      lead: "面向企业级智能体（Agent）高并发与多源模型治理场景，AIRouter 大模型安全网关采用不依赖数据库查询的高速转发架构，支持零代码接入私有推理集群与受控外部模型池，在网关层统一提供高可用容灾切换、双向敏感词合规审查、精细化 Token 计量、分级限速与充值卡券核销，让模型调用既安全可控又开箱即可商业运营。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "violet",
      cards: [
        {
          id: "w08-c1",
          tag: "智能路由与双向合规护栏",
          tone: "violet",
          title: "多渠道优先级选路、毫秒级无感容灾与全链路内容安全审计",
          body: "实时探测上游集群健康度并自动识别视觉、推理、工具调用等能力标签，主渠道拥塞或异常时毫秒级切换至备选池；支持租户与 API Key 级 RPM/TPM 精细限流、IP 白名单、输入提示词与流式输出双向敏感词实时拦截及全量调用日志留痕。",
          kv: [
            {
              k: "协议与性能",
              v: "兼容 OpenAI / Anthropic 协议 · 转发面无数据库单点瓶颈"
            }
          ]
        },
        {
          id: "w08-c2",
          tag: "计量计费与商业化运营",
          tone: "blue",
          title: "多维 Token 计量、周期订阅套餐、分级限速与充值卡券闭环",
          body: "按模型精细区分输入、输出、缓存命中与思维链阶梯费率；支持按月/按年订阅计划、弹性流量加油包与多成员共享套餐，按套餐等级自动匹配差异化限速与防透支熔断，并提供体验券、充值券与兑换码批量签发核销，无缝对接 Billing 独立复式账簿出账。",
          kv: [
            {
              k: "抵扣与变现",
              v: "体验券 → 套餐包 → 订阅额度 → 现金余额自动顺序抵扣"
            }
          ]
        }
      ],
      media: {
        position: "top",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "gateway-lenses",
        caption: "图 07｜AIRouter 双安全透镜（限流/合规）与多渠道智能容灾转发架构"
      }
    },

    /* WP09 核心功能 · 魔哈 AI 社区与资产仓全面介绍 */
    {
      id: "wp-09",
      chapter: "核心功能",
      eyebrow: "08 · MOHA AI COMMUNITY & VAULT",
      title: "魔哈 AI 社区：四类资产托管、SDK 协作与密文防拷",
      subtitle: "对标 Hugging Face 的企业内网私域 AI 社区，打通模型、数据集、镜像与魔空间托管、开发者协作与全链路防拷保护。",
      lead: "企业的核心 AI 资产沉淀在私有行业语料、微调权重与实验谱系中。魔哈（Moha）模型社区与资产仓将开源社区高效的协作体验完整引入企业内网，统一托管四类核心 AI 资产并配套 Python SDK / CLI 工具链与组织讨论评审机制，同时通过全链路密文存储与推理内存态即时解密，守护高价值行业模型“可用不可拷”。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "emerald",
      cards: [
        {
          id: "w09-c1",
          tag: "四类资产与内网开发者社区",
          tone: "violet",
          title: "模型、数据集、镜像与魔空间统一治理，Moha SDK 高速接入",
          body: "一站托管大语言/多模态模型权重（含昇腾量化权重）、训练评测数据集、OCI 容器镜像及“魔空间（Space）”免部署 Gradio / Streamlit 在线演示应用；提供 Moha Python SDK 与 CLI 支持分片断点续传与本地加速缓存，内置模型卡片文档、讨论区、评审点赞与跨部门组织权限。",
          kv: [
            {
              k: "开发体验",
              v: "一行 Moha SDK 代码拉取资产 · 支持定时同步外部开源社区"
            }
          ]
        },
        {
          id: "w09-c2",
          tag: "资产血缘与全链路密文防拷",
          tone: "emerald",
          title: "版本冻结与模型谱系可追溯，内存态授权解密防止核心权重外泄",
          body: "完整记录基座模型、微调实验、量化压缩与数据集的血缘谱系并支持不可变版本冻结；高价值行业模型从落盘存储到网络分发全程保持密文状态，运维或外包人员接触硬盘亦无法拷走复用，仅授权推理容器在启动瞬间于内存态即时解密运行。",
          kv: [
            {
              k: "安全承诺",
              v: "磁盘不留明文权重 · 守护核心行业模型知识产权"
            }
          ]
        }
      ],
      media: {
        position: "bottom",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "moha-community-hub",
        caption: "图 08｜魔哈（Moha）四类 AI 资产托管、魔空间演示、SDK 接入与组织协作全景"
      }
    },

    /* WP09-TWIN 核心功能 · 3D 机房数字孪生全面介绍 */
    {
      id: "wp-09-twin",
      chapter: "核心功能",
      eyebrow: "09 · 3D DIGITAL TWIN TELEMETRY",
      title: "3D 机房数字孪生：物理集群实时映射，单卡一屏穿透",
      subtitle: "将底层物理机房与受管逻辑算力集群一一对应，实现硬件台账全自动采集、四级空间穿透巡检与卡级异常秒级定位。",
      lead: "面对百卡至千卡规模的多品牌异构机房，传统表格监控难以直观定位物理机柜槽位与局部散热瓶颈。破晓石 3D 机房数字孪生面向每个受管算力集群自动程序化生成独立三维数字机房，无需人工维护硬件台账，让基础设施与运维团队在一屏之内完成从全局机房巡检到单张加速卡实时健康度诊断的穿透式治理。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "w09t-c1",
          tag: "四级三维空间穿透",
          tone: "blue",
          title: "自动生成“机房—机柜—整机—加速卡”四级三维数字机房",
          body: "受管集群自动映射为三维物理机房与机柜布局，硬件台账与拓扑关系由采集代理全自动同步；运维人员可在三维空间自由漫游巡检，点击任意机柜与服务器节点即可逐级下钻，实时查看处理器、加速卡槽位、电源模块与风扇运行状态。",
          kv: [
            {
              k: "运维效率",
              v: "硬件台账零人工维护 · 兼顾展厅大屏汇报与日常值守"
            }
          ]
        },
        {
          id: "w09t-c2",
          tag: "多芯归一化遥测与秒级预警",
          tone: "emerald",
          title: "单卡负载、HBM 带宽、功耗与温度秒级监控，故障精准定位到槽位",
          body: "统一口径归一化 NVIDIA 与华为昇腾、海光等异构加速卡遥测曲线，实时监测核心利用率、显存/HBM 带宽、整机功耗与最高温度热力分布；结合容器流式日志与多通道分级告警规则，在掉卡、显存 ECC 异常或局部过热时秒级预警并直接高亮定位故障槽位。",
          kv: [
            {
              k: "告警闭环",
              v: "卡级实时遥测 + 故障卡秒级定位隔离，保障 7×24 稳定运行"
            }
          ]
        }
      ],
      media: {
        position: "top",
        ratio: 44,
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

    /* WP11 商业模式 · 按加速卡规模阶梯授权，支持 OEM 定制与生态联合开发 */
    {
      id: "wp-11",
      chapter: "商业模式",
      eyebrow: "11 · BUSINESS MODEL & COOPERATION",
      title: "按加速卡规模阶梯授权，支持 OEM 定制与生态联合开发",
      subtitle: "针对不同规模算力中心与政企客户的建设阶段，提供按加速卡数量阶梯计价和多种合作模式。",
      lead: "破晓石 RUNE AI 2.0 面向不同建设体量的算力中心、政企专有云与生态伙伴，摒弃硬件强绑定或黑盒收费方式：一方面按实际纳管 GPU / 加速卡规模与选购模块透明阶梯授权，支持先做免费内网 POC 验证并平滑扩容；另一方面提供机构级 OEM 深度定制、行业专版联合研发与一体机生态合作，陪伴客户从百卡起步演进至千卡运营。",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "amber",
      cards: [
        {
          id: "w11-c1",
          tag: "按 GPU 数量阶梯授权",
          tone: "blue",
          title: "以纳管 GPU / 加速卡数量透明计价，按需选配模块并平滑扩容",
          body: "按实际纳管的加速卡规模阶梯授权，可按需选择智算调度、RuneBox、魔哈社区、AIRouter 网关、Billing 结算与 3D 数字孪生模块；兼容年度订阅或永久买断，支持先做免费 POC（概念验证）验证，同一架构可从百卡平滑扩展至千卡集群。",
          kv: [
            {
              k: "起步方式",
              v: "按卡透明阶梯计价 · 支持免费 POC 验证与订阅/买断"
            }
          ]
        },
        {
          id: "w11-c2",
          tag: "深度定制与合作开发",
          tone: "emerald",
          title: "支持机构级 OEM 深度定制、行业专版交付与生态联合开发",
          body: "面向大型政企、算力运营商与国产硬件伙伴，提供全栈五端品牌 OEM 深度定制、现有认证/财务系统对接、专属功能联合研发，以及训推一体机预装与智算中心联合运营等合作模式。",
          kv: [
            {
              k: "生态合作",
              v: "机构级 OEM 定制 · 一体机预装 · 区域智算联合运营"
            }
          ]
        }
      ],
      media: {
        position: "bottom",
        ratio: 46,
        sourceType: "diagram",
        diagramId: "commercial-cooperation-models",
        caption: "图 11｜按 GPU 数量阶梯授权、机构级 OEM 深度定制与生态联合开发商业合作模式"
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
