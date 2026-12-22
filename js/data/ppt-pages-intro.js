/* ==========================================================================
   PPT 页面权威数据 · 封面、行业背景、公司介绍与产品介绍 (P01–P10)
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  NS._dataKit.registerPptSection("intro", [
    /* P01 封面 · RUNE AI 企业级智算平台 2.0 */
    {
      id: "ppt-01",
      chapter: "封面",
      eyebrow: "ENTERPRISE AI OPERATING SYSTEM · RELEASE 2.0",
      useGlobalTitle: true,
      title: "RUNE AI 企业级智算平台 2.0",
      subtitle: "异构算力调度、私域模型社区、大模型安全网关与独立结算一体交付，最快 0.5 天内网部署上线。",
      layout: "cover-hero",
      columns: 2,
      cards: [
        {
          id: "p01-c1",
          tag: "管好异构算力与私域模型",
          tone: "blue",
          title: "多芯混合池化提效 40%+，核心模型国密防拷",
          body: "100% 私有化统管英伟达与国产加速卡，替代七八套开源散件拼凑，实现百 GB 模型分钟级冷启动与权重“可用不可拷”。"
        },
        {
          id: "p01-c2",
          tag: "管住智能体调用与算力账单",
          tone: "violet",
          title: "企业级大模型安全网关与卡时/Token 自动结算",
          body: "统一承载智能体高并发调用、毫秒级故障切换与双向内容合规；对内支撑集团成本核算，对外支撑智算中心多模式商业运营。"
        }
      ],
      media: {
        position: "background",
        ratio: 48,
        sourceType: "image",
        diagramId: "hero-prism",
        imageUrl: "assets/brand/cover-ppt-bg.jpg",
        fit: "cover"
      }
    },

    /* P02 行业背景 · 算力已过买卡紧缺期，规模投产率不足 10%  */
    {
      id: "ppt-02",
      chapter: "行业背景",
      eyebrow: "INDUSTRY CONTEXT 01 · 行业现状",
      title: "算力已过买卡紧缺期，规模投产率不足 10% 才是真瓶颈",
      subtitle: "全国智能算力规模已突破 1,590 EFLOPS，但多数企业与智算中心仍停留在“硬件上架易、业务规模跑起来难”的阶段。",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      metrics: [
        {
          id: "p02-m1",
          value: "1,590 EFLOPS",
          label: "全国智能算力总规模",
          note: "综合公开权威算力统计口径，国产加速卡占比快速攀升"
        },
        {
          id: "p02-m2",
          value: "88% → <10%",
          label: "试点渗透率到规模化投产率骤降",
          note: "近八成项目卡在异构软件整合与商业运营断层"
        }
      ],
      cards: [
        {
          id: "p02-c1",
          tag: "建设范式转移",
          tone: "blue",
          title: "考核重心已从“硬件上架点亮”转向“有效利用率与商业可持续”",
          body: "只买服务器无法自动产出业务价值。必须通过软件平台统一调度异构芯片、接通模型服务与计费分发，硬件投入才能转为持续的业务产出。"
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "chasm-ribbon"
      }
    },

    /* P03 行业背景 · 底层算力碎片与上层运营缺位，拖慢算力业务化 */
    {
      id: "ppt-03",
      chapter: "行业背景",
      eyebrow: "INDUSTRY CONTEXT 02 · 两大结构性痛点",
      title: "底层算力碎片与上层运营缺位，拖慢算力业务化",
      subtitle: "缺少统一的智算管理平台，运维团队反复处理环境冲突，运营团队则难以把闲置算力卖出去。",
      layout: "split-feature",
      columns: 1,
      accentTone: "violet",
      cards: [
        {
          id: "p03-c1",
          tag: "上层运营断层",
          tone: "violet",
          title: "智能体调用缺乏安全合规护栏，仅靠整机租赁难以消纳算力",
          body: "Agent 高频调用外部工具缺乏速率流控与双向敏感词拦截；智算中心只卖裸金属卡时则接入高门槛，月底依赖人工导表核对账单更无法支撑商业扩张。",
          kv: [
            {
              k: "核心诉求",
              v: "企业级大模型安全网关 + 卡时与 Token 自动化复式结算"
            }
          ]
        },
        {
          id: "p03-c2",
          tag: "底层工程断层",
          tone: "blue",
          title: "异构算力孤岛林立，百 GB 大模型冷启动慢与资产管控失序",
          body: "英伟达与华为昇腾等多种型号芯片无法统一池化切分，整卡闲置与任务排队并存，传统集群有效利用率普遍低于 35%；大模型拉取易打满存储带宽，微调权重散落也容易外泄。",
          kv: [
            {
              k: "核心诉求",
              v: "多芯统一池化 + 节点级预热加速 + 国密资产防拷保护"
            }
          ]
        }
      ],
      media: {
        position: "right",
        ratio: 56,
        sourceType: "diagram",
        diagramId: "dual-fracture-anatomy"
      }
    },

    /* P04 公司介绍 · 十年云原生工程积淀，软硬解耦的中立智算底座 */
    {
      id: "ppt-04",
      chapter: "公司介绍",
      eyebrow: "ABOUT POXIAOSHI 01 · 核心基因与定位",
      title: "十年云原生工程积淀，软硬解耦的中立智算底座",
      subtitle: "坚持软硬件解耦与开放生态路线，帮助客户摆脱单一硬件绑定或公有云黑盒锁定，沉淀自主演进的智能基础设施。",
      layout: "split-feature",
      columns: 1,
      cards: [
        {
          id: "p04-c1",
          tag: "核心班底与原厂服务",
          tone: "blue",
          title: "十年超大规模容器调度积淀与全周期原厂本地化交付",
          body: "核心研发团队源自超大规模容器云、分布式存储与异构调度领域（曾主导 KubeGems 等知名云原生开源项目），具备从架构规划、私有化部署到 7×24 小时企业级 SLA 保障的原厂服务体系。",
          kv: [
            {
              k: "全栈自研",
              v: "算力调度、高速存储预热、私域资产仓与模型网关核心代码自主可控"
            }
          ]
        },
        {
          id: "p04-c2",
          tag: "全栈信创与硬件中立",
          tone: "emerald",
          title: "全面贯通国际与国产芯片及信创操作系统，保护长期投资",
          body: "全面兼容 NVIDIA 全系 GPU、华为昇腾 910/310、海光、沐曦等国产加速卡及麒麟、欧拉等主流信创操作系统，多期扩容可自由选型硬件，不被单一厂商绑定。",
          kv: [
            {
              k: "合规验收",
              v: "纯内网零公网依赖离线制品包交付 · 满足信创、等保与密评合规要求"
            }
          ]
        }
      ],
      media: {
        position: "left",
        ratio: 53,
        sourceType: "diagram",
        diagramId: "xinchuang-ecosystem-orbit"
      }
    },

    /* P05 公司介绍 · 已在百 P 国产集群与四大行业投产，经生产环 */
    {
      id: "ppt-05",
      chapter: "公司介绍",
      eyebrow: "ABOUT POXIAOSHI 02 · 规模化生产实绩",
      title: "已在百 P 国产集群与四大行业投产，经生产环境检验",
      subtitle: "平台已在大型国产智算中心与能源、民航、高校等头部客户持续运行，经过高并发生产环境验证。",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      metrics: [
        {
          id: "p05-m1",
          value: "400 卡",
          label: "单中心华为昇腾 910 双集群生产纳管 · 超百 P 算力",
          note: "7×24 小时卡级遥测零重大故障"
        },
        {
          id: "p05-m2",
          value: "100 亿+ / 月",
          label: "生产网关月均商业 Token 吞吐",
          note: "大型区域智算中心线上实测，网关健康度 > 97%"
        }
      ],
      cards: [
        {
          id: "p05-c1",
          tag: "商业交付版图",
          tone: "blue",
          title: "50+ 官方核验模板开箱即用，规模覆盖智算运营、能源、民航与高校",
          body: "覆盖跨机房百卡异构池化、多机多卡 PD 分离推理与多租户自动商业出账，最快 0.5 天完成内网部署并直接投入运营。"
        }
      ],
      media: {
        position: "right",
        ratio: 53,
        sourceType: "diagram",
        diagramId: "dual-cluster-pulse"
      }
    },

    /* P06 产品介绍 · 六大核心产品协同集成，一套软件交付全栈智算能 */
    {
      id: "ppt-06",
      chapter: "产品介绍",
      eyebrow: "PRODUCT OVERVIEW 01 · 六大核心产品能力",
      title: "六大核心产品协同集成，一套软件交付全栈智算能力",
      subtitle: "从多元异构算力池化、云原生开发机、私域模型社区到商业化模型网关、独立结算与 3D 机房孪生，开箱即用、彼此贯通。",
      layout: "product-cards",
      columns: 3,
      accentTone: "blue",
      cards: [
        {
          id: "p06-c1",
          tag: "01 · 算力调度引擎",
          tone: "blue",
          logoUrl: "assets/brand/products/rune.svg",
          logoFit: "contain",
          title: "Rune Compute 智算调度引擎",
          body: "屏蔽英伟达与国产加速卡差异，统一池化管理并大幅提升集群有效利用率。",
          kv: [
            {
              k: "核心成效",
              v: "有效算力利用率 +40%+"
            }
          ],
          bullets: [
            "NVIDIA 与华为昇腾、海光等异构芯片统一纳管",
            "多算力资源池精细治理，潮汐借用兼顾保底与弹性",
            "英伟达/昇腾双生态 PD 分离加速与百 GB 模型快速预热"
          ]
        },
        {
          id: "p06-c2",
          tag: "02 · 云原生开发机",
          tone: "emerald",
          logoUrl: "assets/brand/products/runebox.png",
          logoFit: "contain",
          title: "RuneBox 云原生开发机",
          body: "兼具容器秒级启动与虚拟机级独立系统环境，算法工程师直接上手写代码。",
          kv: [
            {
              k: "核心特色",
              v: "SSH 直连 · 0 数据丢失"
            }
          ],
          bullets: [
            "VSCode / Cursor / JetBrains / 终端 OpenSSH 原生直连",
            "全盘系统与数据持久化，重启、休眠、改配均不丢数据",
            "一键环境快照固化、秒级回滚与跨团队一键复刻"
          ]
        },
        {
          id: "p06-c3",
          tag: "03 · 私域 AI 社区",
          tone: "violet",
          logoUrl: "assets/brand/products/moha.svg",
          logoFit: "contain",
          title: "魔哈 Moha 模型社区与资产仓",
          body: "企业内网版 HuggingFace，集成四维资产托管、SDK 工具链、内部社区协作与密文防拷。",
          kv: [
            {
              k: "安全承诺",
              v: "四维托管 · 可用不可拷"
            }
          ],
          bullets: [
            "模型、数据集、容器镜像与魔空间（在线应用）统一托管",
            "Moha Python SDK / CLI 快捷拉取与团队讨论评审共享",
            "密文存储与内存态授权解密，防止核心模型权重外泄"
          ]
        },
        {
          id: "p06-c4",
          tag: "04 · 大模型安全网关",
          tone: "amber",
          logoUrl: "assets/brand/products/airouter.svg",
          logoFit: "contain",
          title: "AIRouter 大模型安全网关",
          body: "企业级高可用模型路由与商业化运营中枢，兼顾稳定容灾、内容合规与多维变现。",
          kv: [
            {
              k: "商业能力",
              v: "订阅套餐 · 限速 · 卡券"
            }
          ],
          bullets: [
            "多渠道自动故障切换与双向敏感词拦截，保障服务连续",
            "支持多维 Token 计量、周期订阅计划与阶梯流量套餐包",
            "按等级分级 RPM/TPM 限速与充值券、兑换码全周期核销"
          ]
        },
        {
          id: "p06-c5",
          tag: "05 · 独立财务结算",
          tone: "blue",
          logoUrl: "assets/brand/products/billing.png",
          logoFit: "contain",
          title: "Billing 独立计量结算中心",
          body: "替代月底人工拉表对账，把底层卡时消耗与上层 Token 计费统一到同一套账簿。",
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
          id: "p06-c6",
          tag: "06 · 3D 机房运维",
          tone: "slate",
          logoUrl: "assets/brand/products/digital-twin.png",
          logoFit: "contain",
          title: "3D 机房数字孪生运维",
          body: "把三维物理机房与集群运行状态实时对应，硬件台账自动采集，无需人工维护。",
          kv: [
            {
              k: "运维体验",
              v: "园区 → 机柜 → 单卡穿透"
            }
          ],
          bullets: [
            "四级三维空间穿透，实时掌控单卡温度、功耗与负载热力",
            "硬件清单与健康度全自动采集，故障卡秒级定位与隔离",
            "对接多集群全局运营视角，支撑高规格展厅汇报与值守"
          ]
        }
      ],
      media: {
        position: "none",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "three-engines-iso"
      }
    },

    /* P07 产品介绍 · 使用侧与运营侧五端解耦，兼顾极简自服务与机构 */
    {
      id: "ppt-07",
      chapter: "产品介绍",
      eyebrow: "PRODUCT OVERVIEW 02 · 五端独立门户",
      title: "使用侧与运营侧五端解耦，兼顾极简自服务与机构 OEM",
      subtitle: "算法开发者不被复杂的底层集群运维干扰，运营与财务管理员亦无需侵入租户空间即可统筹全局资源与账务。",
      layout: "split-feature",
      columns: 1,
      accentTone: "violet",
      cards: [
        {
          id: "p07-c1",
          tag: "使用与生态侧",
          tone: "blue",
          title: "Portal 公开服务门户 & Console 租户敏捷工作台",
          body: "Portal 支持客户定制专属品牌门户展示模型广场与算力套餐；Console 为研发团队提供推理、微调、RuneBox 云开发与魔哈资产协作的自助工作台。"
        },
        {
          id: "p07-c2",
          tag: "治理与商业侧",
          tone: "violet",
          title: "BOSS 全局运营中心、Billing 独立结算中心 & 3D 机房数字孪生",
          body: "分别面向平台运维、商业财务与基础设施团队，独立执掌多集群配额与网关渠道、跨服务复式资金账簿，以及物理机柜到加速卡的三维实时遥测。"
        }
      ],
      media: {
        position: "left",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "five-portals-arc"
      }
    },

    /* P08 产品介绍 · 四层解耦架构加安全运维支撑，自主可控且升级不 */
    {
      id: "ppt-08",
      chapter: "产品介绍",
      eyebrow: "SYSTEM ARCHITECTURE · 整体平台架构",
      title: "四层解耦架构加安全运维支撑，自主可控且升级不断服",
      subtitle: "",
      layout: "panoramic-stage",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "p08-c1",
          tag: "横向四层松耦合",
          tone: "blue",
          title: "底座、池化、核心引擎与五端门户清晰分层，向下兼容多芯、向上按需演进",
          body: "L1 至 L4 层级边界分明：底层屏蔽多品牌加速卡与存储网络差异，中层统筹资源池化与三大核心引擎协同，顶层以五端门户承接差异化角色，各层可独立扩展升级。"
        },
        {
          id: "p08-c2",
          tag: "安全运维与自治交付",
          tone: "emerald",
          title: "安全合规与机房监控覆盖全栈，控制与计算分离保障升级不断服",
          body: "多租户隔离、模型防拷、统一审计与 3D 机房监控覆盖全部四层；控制面与集群运行面解耦，跨机房扩容和版本升级期间在跑训推任务不受影响。"
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "four-layer-iso"
      }
    },

    /* P09 产品介绍 · 一套软件替代七八套开源散件，最快 0.5 天 */
    {
      id: "ppt-09",
      chapter: "产品介绍",
      eyebrow: "PROBLEM SOLVING · 核心解决价值",
      title: "一套软件替代七八套开源散件，最快 0.5 天部署上线",
      subtitle: "省去自建团队反复拼装调度器、模型仓、推理框架、API 网关与计费系统的漫长研发周期。",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      metrics: [
        {
          id: "p09-m1",
          value: "0.5 天",
          label: "最快实现纯内网全栈私有化开箱交付",
          note: "替代传统 9~12 个月多系统二开拼凑"
        },
        {
          id: "p09-m2",
          value: "-50%+",
          label: "综合集成与长期运维 TCO 降幅",
          note: "省去 8~10 人专职平台集成维护团队"
        }
      ],
      cards: [
        {
          id: "p09-c1",
          tag: "权限与账务同源",
          tone: "blue",
          title: "统一账号、配额与计费数据，避免多系统权限与账目错乱",
          body: "组织成员、工作空间配额、加速卡实时遥测与订单扣费天然同源贯通，无需维护脆弱的双向同步脚本，每一次实例启停与 Token 消耗皆可精确审计。"
        },
        {
          id: "p09-c2",
          tag: "纯内网私域部署",
          tone: "emerald",
          title: "提供公有云级自助使用体验，数据 100% 留在企业内网",
          body: "通过官方核验的离线制品包最快 0.5 天即可在纯内网环境完整交付投产，核心业务语料、微调权重与调用对话全程不出企业安全边界。"
        }
      ],
      media: {
        position: "left",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "architecture-tco-curve"
      }
    },

    /* P10 产品介绍 · 不受公有云和单一硬件绑定，一套软件兼顾调度与 */
    {
      id: "ppt-10",
      chapter: "产品介绍",
      eyebrow: "COMPETITIVE DIFFERENTIATION · 竞品差异化优势",
      title: "不受公有云和单一硬件绑定，一套软件兼顾调度与运营",
      subtitle: "在保护企业硬件议价权与数据主权的同时，内置完整的模型资产社区、高速网关与独立复式结算中心。",
      layout: "comparison-matrix",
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
            "部署主权与品牌定制",
            "公有云黑盒托管，专有化极重",
            "支持私有化，但软硬件强绑定",
            "私有化，缺统一门户与 OEM",
            "100% 纯私有化离线交付 + 五端 OEM"
          ],
          [
            "异构加速卡混合池化",
            "仅限云厂商自有实例规格",
            "仅支持单一品牌芯片，异构受限",
            "监控与调度口径割裂，需大量二开",
            "NVIDIA + 昇腾 + 国产卡统一池化归一"
          ],
          [
            "冷启动加速与模型防拷",
            "无私有节点预热与本地密钥防拷",
            "常规共享存储挂载，并发拉取慢",
            "缺 P2P 预热与推理内存态解密",
            "冷启动快 5~8 倍（P2P 预热）+ 内存态解密防拷"
          ],
          [
            "资产仓与模型网关集成",
            "拆分为多个高价云产品独立计费",
            "偏重硬件纳管，缺社区 Hub 与网关",
            "多套账号割裂，无双向内容合规护栏",
            "内置魔哈私域模型仓 + 零数据库瓶颈安全网关"
          ],
          [
            "商业计量与财务出账",
            "仅云厂商向客户单向收费",
            "偏内部运维，缺商业套餐与账簿",
            "无复式账簿，月底靠人工汇总报表",
            "独立 Billing 账簿：卡时 + Token 统一出账"
          ]
        ]
      },
      callout: {
        label: "核心选型结论",
        text: "破晓石是业内极少数能用一套私有化软件同时交付“异构算力调度 + 类 HuggingFace 模型资产中心 + 高性能模型网关 + 商业计费结算”的中立厂商。"
      },
      media: {
        position: "none",
        ratio: 50,
        sourceType: "diagram",
        diagramId: "three-engines-iso"
      }
    }
  ]);
});
