/* ==========================================================================
   PPT 页面权威数据 · 核心功能专题 (P11–P21)
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  NS._dataKit.registerPptSection("core", [
    /* P11 核心功能 · 多池协同调度：异构算力池化，跨池潮汐减少空转 */
    {
      id: "ppt-11",
      chapter: "核心功能",
      eyebrow: "CORE ENGINE 01 · 多资源池与协同调度",
      title: "多池协同调度：异构算力池化，跨池潮汐减少空转",
      subtitle: "屏蔽 NVIDIA 与国产芯片底层差异，按业务 SLA 切分多算力资源池，并与协同调度引擎实时联动实现波峰波谷自动互补。",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      cards: [
        {
          id: "p11-c1",
          tag: "多算力资源池精细管理",
          tone: "blue",
          title: "整卡独占池、虚拟分片池与潮汐共享池统一纳管与弹性扩缩",
          body: "重型训练与旗舰推理进入整卡独占池保障物理拓扑带宽，开发与教学任务分配 vGPU / vNPU 分片池，闲置算力汇入潮汐共享池；平台实时上报各池余量与碎片分布，供调度器探测可调度资源。",
          kv: [
            {
              k: "支持芯片",
              v: "NVIDIA GPU · 华为昇腾 NPU · 海光 DCU · 沐曦 GPU · 阿里平头哥 PPU · 寒武纪 MLU · 昆仑芯 XPU · 天数智芯 GPU"
            }
          ]
        },
        {
          id: "p11-c2",
          tag: "资源池与调度双向协同",
          tone: "emerald",
          title: "按需选池、跨池潮汐借卡与高优先级任务平滑回收",
          body: "调度引擎实时感知各资源池水位与三级资源配额：为高优先级空间预留 Guaranteed（保底）算力，波谷期自动引导微调与批任务跨池借卡，高峰来临按优先级有序回收。"
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "silicon-tidal-pool"
      }
    },

    /* P12 核心功能 · 同步调度与休眠：消除空等闲置，有效算力提升 40%+ */
    {
      id: "ppt-12",
      chapter: "核心功能",
      eyebrow: "CORE ENGINE 02 · 同步调度与空闲休眠",
      title: "同步调度与休眠：消除空等闲置，有效算力提升 40%+",
      subtitle: "解决多机多卡启动互锁空等与开发容器下班占卡空转两类常见算力浪费。",
      layout: "split-feature",
      columns: 1,
      accentTone: "amber",
      metrics: [
        {
          id: "p12-m1",
          value: "+40%",
          label: "集群有效算力利用率提升",
          note: "多池潮汐 + 同步调度 + 空闲休眠对比静态分卡基线实测（2025–2026）"
        },
        {
          id: "p12-m2",
          value: "100%",
          label: "16~32 卡分布式任务全部资源就绪后同步启动",
          note: "避免半卡互锁与部分卡空等"
        }
      ],
      cards: [
        {
          id: "p12-c1",
          tag: "分布式拓扑编排",
          tone: "blue",
          title: "多卡同步批调度与物理拓扑紧凑排布",
          body: "16~32 卡分布式微调或 PD 分离推理任务仅在全部节点资源就齐时同步启动，避免部分卡空等浪费；结合碎片整理，优先在同一交换机与单机拓扑内排满，减少跨节点通信。"
        },
        {
          id: "p12-c2",
          tag: "占卡自动治理",
          tone: "amber",
          title: "交互式开发环境与低频服务空闲超过阈值后自动休眠",
          body: "持续监测加速卡实际计算负载，下班或长时间无负载的开发容器自动暂停并回收显卡供夜间批任务使用，工作盘环境完整保留，次日秒级唤醒。"
        }
      ],
      media: {
        position: "left",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "volcano-gang-matrix"
      }
    },

    /* P13 核心功能 · PD 分离推理：NVIDIA/昇腾兼得高吞吐与低延迟 */
    {
      id: "ppt-13",
      chapter: "核心功能",
      eyebrow: "CORE ENGINE 03 · 双生态 PD 分离推理",
      title: "PD 分离推理：NVIDIA/昇腾兼得高吞吐与低延迟",
      subtitle: "在 NVIDIA 与华为昇腾 GPU 集群上均支持 Prefill 与 Decode 双池独立扩缩，避免长文输入阻塞流式输出。",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      cards: [
        {
          id: "p13-c1",
          tag: "NVIDIA 与昇腾双生态同构",
          tone: "blue",
          title: "NVIDIA（vLLM / SGLang / TensorRT-LLM）与昇腾（MindIE / vLLM-Ascend）同一套机制解耦",
          body: "统一抽象计算密集型 Prefill 池与访存密集型 Decode 池，通过 NVLink / RDMA 与昇腾高速互联直传 KV-Cache（注意力状态缓存），按实际长短文比例弹性配比两池卡数。",
          kv: [
            {
              k: "双生态效果",
              v: "NVIDIA 与昇腾统一编排 · 高并发吞吐提升且首字延迟稳定"
            }
          ]
        },
        {
          id: "p13-c2",
          tag: "生产级多卡服务治理",
          tone: "violet",
          title: "单工作区可编排 16~32 卡分池实例，支持 LoRA 热挂载与一键注册网关",
          body: "研发人员通过浏览器即可按异构算力池一键拉起 NVIDIA 或昇腾多机多卡推理集群、在线调整运行参数，并按公开、租户或私有权限一键注册至 AIRouter 网关。"
        }
      ],
      media: {
        position: "left",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "pd-optical-split"
      }
    },

    /* P14 核心功能 · 节点级 P2P 预热：大模型冷启动与扩容提速 5~8 倍 */
    {
      id: "ppt-14",
      chapter: "核心功能",
      eyebrow: "CORE ENGINE 04 · 节点级 P2P 数据预热",
      title: "节点级 P2P 预热：大模型冷启动与扩容提速 5~8 倍",
      subtitle: "解决多节点并发扩容拉取百 GB 模型权重时的对象存储 I/O 拥塞，预热后由本地 NVMe 直接读取，运行期零跨节点回源。",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      metrics: [
        {
          id: "p14-m1",
          value: "5~8 倍",
          label: "大规模推理冷启动与弹性扩容提速",
          note: "多节点并发扩容对比单点共享存储拉取压测（2025 Q4–2026 Q1）"
        },
        {
          id: "p14-m2",
          value: "1 次",
          label: "源对象存储仅承受单次种子读取",
          note: "运行期纯本地 NVMe 只读，零跨节点回源"
        }
      ],
      cards: [
        {
          id: "p14-c1",
          tag: "节点分片互传",
          tone: "emerald",
          title: "利用节点空闲 NVMe 盘，以星群式 P2P 并发分发模型分片",
          body: "源端仓库仅承受单次种子分片读取，计算节点之间以点对点方式高速互传模型与高频语料分片，集群规模越大、分发聚合带宽越高。"
        },
        {
          id: "p14-c2",
          tag: "一致性校验与本地直读",
          tone: "blue",
          title: "全节点分片一致性校验通过后本地只读直挂，运行期零跨节点回源",
          body: "自动确认所有目标计算节点缓存分片 100% 完整一致后才开放容器挂载，容器运行期直接读取本地 NVMe 盘，不走跨节点网络回源。"
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "p2p-constellation"
      }
    },

    /* P15 核心功能 · 智算应用市场：覆盖 AI 全流程，兼容云原生生态应用 */
    {
      id: "ppt-15",
      chapter: "核心功能",
      eyebrow: "CORE ENGINE 05 · 智算应用市场",
      title: "智算应用市场：覆盖 AI 全流程，兼容云原生生态应用",
      subtitle: "预置 50+ 官方验证应用模板，一键拉起从数据标注、模型开发到训推评测的完整 AI 链路，并无缝承载企业级云原生生态。",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      cards: [
        {
          id: "p15-c1",
          tag: "AI 全流程管理",
          tone: "blue",
          title: "贯穿数据标注、模型开发、训推一体与多维评测，全链路一键编排",
          body: "按生命周期预置 Label Studio（多模态标注）、Jupyter / PyTorch（模型开发）、LLaMA-Factory（微调训练）、vLLM / SGLang / MindIE（多芯推理）及 EvalScope（能力评测与压测），并搭配 Aim / TrackIO 追踪实验指标，全流程衔接魔哈资产仓实现模型迭代闭环。"
        },
        {
          id: "p15-c2",
          tag: "云原生全生态应用",
          tone: "emerald",
          title: "兼容智能体与云原生生态，不止于 AI 更覆盖企业全场景应用",
          body: "除 Dify、Coze Studio、MaxKB、Open WebUI 与 Claude Code / Codex 等 AI 智能体及编程应用外，同步支持 PostgreSQL、MinIO 等基础软件、Cordys CRM 等企业应用及多语言开发与 DevOps 工具箱，助力企业在一套云原生底座上统一交付各类业务系统。"
        }
      ],
      media: {
        position: "left",
        ratio: 52,
        sourceType: "image",
        diagramId: "three-engines-iso",
        imageUrl: "assets/screenshots/rune-app-market-2.png",
        frame: "browser",
        caption: "智算应用市场（支持机构级 OEM 品牌定制，左上“晓石云”为默认示例）：覆盖标注、训推、评测、智能体及基础软件等 50+ 官方核验模板"
      }
    },

    /* P16 核心功能 · RuneBox 云开发机：算力弹性伸缩，重启数据零丢失 */
    {
      id: "ppt-15-runebox",
      chapter: "核心功能",
      eyebrow: "CORE ENGINE 06 · RuneBox 云原生开发机",
      title: "RuneBox 开发机：SSH 直连、弹性伸缩零丢失",
      subtitle: "兼具容器秒级启动、算力规格弹性切换与虚拟机级独立系统环境，支持主流 IDE SSH 原生直连与全盘持久化，解决容器重启后环境重置的痛点。",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      metrics: [
        {
          id: "p15rb-m1",
          value: "SSH 直连",
          label: "VS Code / Cursor / JetBrains / 终端零配置直通",
          note: "保留研发团队最顺手的本地 IDE 编码习惯"
        },
        {
          id: "p15rb-m2",
          value: "全盘持久化",
          label: "重启、休眠释卡与升降配环境无损留存",
          note: "系统依赖包、配置文件与代码目录完整保留"
        }
      ],
      cards: [
        {
          id: "p15rb-c1",
          tag: "SSH 直连与虚拟机级体验",
          tone: "blue",
          title: "容器承载虚拟机级独立系统环境，支持 Root 装包、常驻服务与算力规格热切换",
          body: "支持 OpenSSH 直连主流 IDE 远程开发与断点调试；提供独立文件系统、自由使用 apt/pip/conda 装包与后台常驻进程能力，可按需在无卡调试与多卡 GPU/NPU 间无缝切换规格。"
        },
        {
          id: "p15rb-c2",
          tag: "数据持久化与一键快照",
          tone: "emerald",
          title: "全盘持久化保障重启与休眠不丢环境，一键快照支撑秒级回滚与团队克隆",
          body: "系统盘与数据卷均持久保存，开发机关机、空闲休眠或跨节点重建都会完整保留环境状态；调通后的复杂依赖可一键存为快照，随时回滚或分享给团队成员克隆。"
        }
      ],
      media: {
        position: "right",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "runebox-workspace"
      }
    },

    /* P17 核心功能 · AIRouter 安全网关：毫秒级容灾，双向合规审查 */
    {
      id: "ppt-16",
      chapter: "核心功能",
      eyebrow: "AIROUTER GATEWAY 01 · 智能容灾与合规护栏",
      title: "AIRouter 安全网关：毫秒级容灾，双向合规审查",
      subtitle: "",
      layout: "panoramic-stage",
      columns: 2,
      accentTone: "violet",
      cards: [
        {
          id: "p16-c1",
          tag: "智能选路与容灾",
          tone: "blue",
          title: "多渠道优先级路由与毫秒级无感故障切换（Failover）",
          body: "持续探测上游模型服务健康度，并自动识别视觉、推理、工具调用等能力标签；主渠道拥塞或异常时毫秒级无感切换至备选集群，保障生产业务不中断。"
        },
        {
          id: "p16-c2",
          tag: "合规护栏与流控",
          tone: "violet",
          title: "租户级 RPM/TPM 精细限流与双向敏感词实时拦截审计",
          body: "对输入提示词与流式输出内容双向执行自定义敏感词库审查，配合 IP 白名单与全量调用日志留痕，可满足政企生成式 AI 安全合规监管要求。"
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "gateway-lenses"
      }
    },

    /* P18 核心功能 · AIRouter 商业运营：内置订阅限速与卡券核销 */
    {
      id: "ppt-17",
      chapter: "核心功能",
      eyebrow: "AIROUTER GATEWAY 02 · 订阅套餐、限速与充值券",
      title: "AIRouter 商业运营：内置订阅限速与卡券核销",
      subtitle: "从体验券获客、周期订阅到企业阶梯套餐与分级限速策略，在网关层统一管理大模型商业化计费。",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      cards: [
        {
          id: "p17-c1",
          tag: "多维计量与订阅套餐",
          tone: "blue",
          title: "输入/输出/缓存/思维链 Token 精细计费，灵活编排订阅与套餐",
          body: "按模型分别配置输入、输出、缓存命中与推理思维链阶梯费率；支持按月/按年订阅计划、弹性 Token 加油包与多成员共享套餐，自动按体验券、套餐包、订阅额度与现金余额顺序抵扣。"
        },
        {
          id: "p17-c2",
          tag: "分级限速与充值券运营",
          tone: "violet",
          title: "按套餐等级联动 RPM/TPM 限流，全周期管理充值券与兑换码核销",
          body: "不同订阅等级与 API Key 自动匹配差异化的请求频次、Token 速率与并发上限，防刷防透支熔断；支持批量签发充值券、体验券与渠道兑换码，自定义有效期与适用模型并一键核销入账。"
        }
      ],
      media: {
        position: "left",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "gateway-monetization-loop"
      }
    },

    /* P19 核心功能 · 魔哈 AI 社区：四类资产统一托管，SDK 内网协作 */
    {
      id: "ppt-17-moha-community",
      chapter: "核心功能",
      eyebrow: "MOHA COMMUNITY 01 · 四类 AI 资源与 SDK 协作",
      title: "魔哈 AI 社区：四类资产统一托管，SDK 内网协作",
      subtitle: "在管住模型与语料资产的同时，方便团队在内网查找、下载与复用模型、数据集、镜像与在线应用。",
      layout: "split-feature",
      columns: 1,
      accentTone: "violet",
      cards: [
        {
          id: "p17mc-c1",
          tag: "四类 AI 资源一站托管",
          tone: "blue",
          title: "模型库、数据集、容器镜像仓与“魔空间（Space）”在线应用统一治理",
          body: "统一托管大语言与多模态模型权重、训练评测数据集及训推基础镜像；通过“魔空间（Space）”免部署运行 Gradio / Streamlit 交互式 Demo，业务方打开浏览器即可试用模型效果。"
        },
        {
          id: "p17mc-c2",
          tag: "Moha SDK 与内部协作",
          tone: "violet",
          title: "配套 Moha Python SDK / CLI 快速拉取，内置讨论区、评审与组织共享",
          body: "提供标准 Python SDK 与命令行工具，支持断点续传、大文件分片上传与下载及本地加速缓存；配备模型卡片文档、话题讨论区、评审点赞收藏与跨部门组织权限，沉淀团队最佳实践。",
          kv: [
            {
              k: "开发者接入",
              v: "一行 Moha SDK 代码拉取模型与数据集 · 内网高速直连"
            }
          ]
        }
      ],
      media: {
        position: "right",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "moha-community-hub"
      }
    },

    /* P20 核心功能 · 魔哈资产防拷：血缘全程可溯，密文保护可用不可拷 */
    {
      id: "ppt-18",
      chapter: "核心功能",
      eyebrow: "MOHA COMMUNITY 02 · 资产血缘与模型防拷",
      title: "魔哈资产防拷：血缘全程可溯，密文保护可用不可拷",
      subtitle: "在企业内网提供对标 Hugging Face 的版本协作体验，同时保护高价值行业微调模型的知识产权不外泄。",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      cards: [
        {
          id: "p18-c1",
          tag: "资产血缘与协同",
          tone: "emerald",
          title: "四类 AI 资产统一版本冻结，可视化追踪完整模型谱系",
          body: "统一托管模型（含昇腾量化权重）、数据集、OCI 容器镜像（含漏洞扫描）与 Space 在线应用；清晰展示基模型、微调与量化的完整谱系，支持定时同步外部开源社区。"
        },
        {
          id: "p18-c2",
          tag: "模型防拷保护",
          tone: "amber",
          title: "密文存储与内存态授权解密，防止核心权重外流",
          body: "模型文件从落盘到网络分发全程保持密文状态，运维或外包人员即使接触硬盘也无法拷走使用；仅经授权的推理实例在启动瞬间于内存态即时解密加载。",
          kv: [
            {
              k: "安全承诺",
              v: "磁盘不留明文权重 · 防止高价值行业微调模型被拷走"
            }
          ]
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "moha-vault-lineage"
      }
    },

    /* P21 核心功能 · 3D 机房数字孪生：物理集群映射，单卡状态一屏穿透 */
    {
      id: "ppt-19",
      chapter: "核心功能",
      eyebrow: "DIGITAL TWIN · 四级空间穿透与卡级预警",
      title: "3D 机房数字孪生：物理集群映射，单卡状态一屏穿透",
      subtitle: "",
      layout: "panoramic-stage",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "p19-c1",
          tag: "四级三维穿透",
          tone: "blue",
          title: "程序化生成“机房—机柜—整机—加速卡”四级 3D 数字孪生",
          body: "每一个受管算力集群自动映射为独立三维数字机房，运维团队可在三维空间直观巡检机柜布局，点击任意整机即可下钻查看处理器、加速卡、电源与风扇实时运行状态。"
        },
        {
          id: "p19-c2",
          tag: "卡级告警监控",
          tone: "emerald",
          title: "核心利用率、HBM 带宽、整机功耗与最高温度秒级检测告警",
          body: "统一口径归一化多厂商加速卡遥测曲线，结合容器流式日志与多通道分级告警规则，在加速卡掉线、显存 ECC 异常或局部过热发生时即时预警，并定位到具体机柜槽位。"
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "digital-twin-telemetry"
      }
    }
  ]);
});
