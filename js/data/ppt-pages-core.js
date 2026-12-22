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
    /* P11 核心功能 · 异构算力统一池化，跨池潮汐调度减少排队与空转 */
    {
      id: "ppt-11",
      chapter: "核心功能",
      eyebrow: "CORE ENGINE 01 · 多资源池与协同调度",
      title: "异构算力统一池化，跨池潮汐调度减少排队与空转",
      subtitle: "屏蔽英伟达与国产芯片底层差异，按业务 SLA 切分多算力资源池，并与协同调度引擎实时联动实现波峰波谷自动互补。",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      cards: [
        {
          id: "p11-c1",
          tag: "多算力资源池精细管理",
          tone: "blue",
          title: "整卡独占池、虚拟分片池与潮汐共享池统一纳管与弹性划界",
          body: "重型训练与旗舰推理进入整卡独占池保障物理拓扑带宽，开发教学分配 vGPU / vNPU 分片池，闲置算力汇入潮汐共享池；实时上报各池余量与碎片画像供前端可调度探测。",
          kv: [
            {
              k: "支持芯片",
              v: "NVIDIA 全系 GPU · 华为昇腾 910/310 · 海光 · 沐曦"
            }
          ]
        },
        {
          id: "p11-c2",
          tag: "资源池与调度双向协同",
          tone: "emerald",
          title: "按需选池、跨池潮汐借卡与高优任务平滑回收",
          body: "调度引擎实时感知各资源池水位与三级硬隔离配额：为高优空间锁死 Guaranteed 保底算力，波谷期自动引导微调与批任务跨池借卡，高峰来临按优先级有序回收。"
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "silicon-tidal-pool"
      }
    },

    /* P12 核心功能 · 多卡齐步编排配合空闲休眠，有效算力利用率提升 */
    {
      id: "ppt-12",
      chapter: "核心功能",
      eyebrow: "CORE ENGINE 02 · 齐步编排与空闲休眠",
      title: "多卡齐步编排配合空闲休眠，有效算力利用率提升 40%+",
      subtitle: "解决多机多卡启动互锁空等与开发容器下班占卡空转两类常见算力浪费。",
      layout: "split-feature",
      columns: 1,
      accentTone: "amber",
      metrics: [
        {
          id: "p12-m1",
          value: "+40%",
          label: "集群综合有效算力利用率提升",
          note: "消除跨机碎片与开发容器夜间空转"
        },
        {
          id: "p12-m2",
          value: "100%",
          label: "16~32 卡分布式任务齐步就绪",
          note: "资源就齐同步拉起，避免半卡互锁"
        }
      ],
      cards: [
        {
          id: "p12-c1",
          tag: "分布式拓扑编排",
          tone: "blue",
          title: "多卡齐步批调度与物理拓扑紧凑装填",
          body: "16~32 卡分布式微调或 PD 分离推理任务仅在全部节点资源就齐时同步启动，杜绝部分卡空等浪费；结合碎片整理优先填满单机与同交换机拓扑。"
        },
        {
          id: "p12-c2",
          tag: "占卡自动治理",
          tone: "amber",
          title: "交互式开发环境与低频服务空闲超阈值自动休眠",
          body: "持续监测加速卡真实计算水位，下班或长时间无负载的开发容器自动暂停并回收显卡供夜间批任务使用，工作盘环境完整保留，次日秒级唤醒。"
        }
      ],
      media: {
        position: "left",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "volcano-gang-matrix"
      }
    },

    /* P13 核心功能 · 英伟达与昇腾双生态 PD 分离，兼得高吞吐与 */
    {
      id: "ppt-13",
      chapter: "核心功能",
      eyebrow: "CORE ENGINE 03 · 双生态 PD 分离推理",
      title: "英伟达与昇腾双生态 PD 分离，兼得高吞吐与低延迟",
      subtitle: "在华为昇腾与 NVIDIA 全系 GPU 集群上均支持 Prefill 与 Decode 双池独立扩缩，避免长文输入阻塞流式输出。",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      cards: [
        {
          id: "p13-c1",
          tag: "英伟达与昇腾双生态同构",
          tone: "blue",
          title: "NVIDIA（vLLM / SGLang / TensorRT-LLM）与昇腾（MindIE / vLLM-Ascend）同等解耦",
          body: "统一抽象计算密集型 Prefill 池与带宽密集型 Decode 池，通过 NVLink / RDMA 与昇腾高速互联直传 KV-Cache，按实际长短文比例弹性配比两池卡数。",
          kv: [
            {
              k: "双生态效果",
              v: "英伟达与昇腾统一编排 · 高并发吞吐提升且首字延迟平稳"
            }
          ]
        },
        {
          id: "p13-c2",
          tag: "生产级多卡服务治理",
          tone: "violet",
          title: "单工作区稳定编排 16~32 卡分池实例，支持 LoRA 热挂载与一键入网",
          body: "研发人员通过浏览器即可按异构算力池一键拉起 NVIDIA 或昇腾多机多卡推理集群、在线调优参数，并按公开、租户或私有权限一键注册至 AIRouter 网关。"
        }
      ],
      media: {
        position: "left",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "pd-optical-split"
      }
    },

    /* P14 核心功能 · 节点级 P2P 并发预热，大模型冷启动提速  */
    {
      id: "ppt-14",
      chapter: "核心功能",
      eyebrow: "CORE ENGINE 04 · 节点级 P2P 数据预热",
      title: "节点级 P2P 并发预热，大模型冷启动提速 5~8 倍",
      subtitle: "解决多节点并发扩容拉取百 GB 模型权重时的对象存储 I/O 拥塞，支持本地 NVMe 直接读取。",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      metrics: [
        {
          id: "p14-m1",
          value: "5~8 倍",
          label: "大规模推理冷启动与弹性扩容提速",
          note: "节点间满速互传，冷启动压至分钟级"
        },
        {
          id: "p14-m2",
          value: "1 次",
          label: "源对象存储仅承受单次种子读取",
          note: "运行期纯本地 NVMe 只读零回源"
        }
      ],
      cards: [
        {
          id: "p14-c1",
          tag: "节点分片互传",
          tone: "emerald",
          title: "利用节点空闲 NVMe 盘，通过 P2P 并发分发模型分片",
          body: "源端仓库仅承受单次种子分片读取，计算节点之间高速互传模型与高频语料分片，集群规模越大、分发聚合带宽越高。"
        },
        {
          id: "p14-c2",
          tag: "完整性校验与本地直读",
          tone: "blue",
          title: "全节点分片完整性强校验后本地只读直挂，运行期零网络抖动",
          body: "自动确认所有目标计算节点缓存分片 100% 完整一致后才开放容器挂载，容器运行期直接读取本地高速盘，不走跨节点网络回源。"
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "p2p-constellation"
      }
    },

    /* P15 核心功能 · 预置 50+ 官方模板覆盖训推全流程，省去环 */
    {
      id: "ppt-15",
      chapter: "核心功能",
      eyebrow: "CORE ENGINE 05 · 全流程训推工作台",
      title: "预置 50+ 官方模板覆盖训推全流程，省去环境搭建",
      subtitle: "从交互式开发调试到夜间大规模离线批量推理，在同一个工作空间内完成模型迭代。",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      cards: [
        {
          id: "p15-c1",
          tag: "交互式开发与微调",
          tone: "blue",
          title: "3 分钟拉起 30+ 开发环境并支持 VSCode 直连，无缝衔接微调与标注",
          body: "内置 PyTorch、Claude Code、Codex 等开发套件并通过标准 OpenSSH 安全直连；配套默认对接魔哈存储的数据标注、LoRA/SFT 微调及实验指标可视化追踪。"
        },
        {
          id: "p15-c2",
          tag: "评测与离线批推理",
          tone: "amber",
          title: "内置多维基准压测指导选型，离线批推理公平排队高效消纳夜间算力",
          body: "提供性能压测与多领域评测对比报告；独立离线批量推理引擎支持多团队公平排队、超时自动回收与断点续跑，直连对象存储高吞吐处理海量非实时语料。"
        }
      ],
      media: {
        position: "left",
        ratio: 52,
        sourceType: "image",
        diagramId: "three-engines-iso",
        imageUrl: "assets/screenshots/rune-app-market.png",
        frame: "browser",
        caption: "智算应用市场（支持机构 OEM 品牌定制，左上“晓石云”为默认示例）：预置 MindIE、vLLM-ENX 等 50+ 官方核验模板"
      }
    },

    /* P16 核心功能 · SSH 直连加全盘持久化，重启不丢数据的云开 */
    {
      id: "ppt-15-runebox",
      chapter: "核心功能",
      eyebrow: "CORE ENGINE 06 · RuneBox 云原生开发机",
      title: "SSH 直连加全盘持久化，重启不丢数据的云开发机",
      subtitle: "兼具容器秒级启动、算力规格弹性切换和独立云主机的完整系统体验，解决容器重启后环境重置的痛点。",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      metrics: [
        {
          id: "p15rb-m1",
          value: "SSH 直连",
          label: "VSCode / Cursor / JetBrains / 终端零配置直通",
          note: "保留研发团队最顺手的本地 IDE 编码习惯"
        },
        {
          id: "p15rb-m2",
          value: "重启不丢数",
          label: "重启、休眠释卡与升降配全盘数据持久化",
          note: "系统依赖包、配置文件与代码目录完整留存"
        }
      ],
      cards: [
        {
          id: "p15rb-c1",
          tag: "SSH 直连与虚拟机级体验",
          tone: "blue",
          title: "容器承载虚拟机级独立系统环境，支持 Root 装包、常驻服务与算力热切换",
          body: "支持 OpenSSH 直连主流 IDE 远程开发与断点调试；提供独立文件系统、自由 apt/pip/conda 装包与后台常驻进程能力，可按需在无卡调试与多卡 GPU/NPU 间无缝切换规格。"
        },
        {
          id: "p15rb-c2",
          tag: "数据持久化与一键快照",
          tone: "emerald",
          title: "全盘持久化保障重启与休眠不丢环境，一键环境快照支撑秒级回滚与团队复刻",
          body: "系统盘与数据卷均持久保存，开发机关机省费、空闲休眠或跨节点重建都会完整保留环境状态；调通的复杂依赖可一键存为快照，随时回滚或分享给团队成员克隆。"
        }
      ],
      media: {
        position: "right",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "runebox-workspace"
      }
    },

    /* P17 核心功能 · 多渠道毫秒级故障切换与双向内容合规，稳住生产 */
    {
      id: "ppt-16",
      chapter: "核心功能",
      eyebrow: "AIROUTER GATEWAY 01 · 智能容灾与合规护栏",
      title: "多渠道毫秒级故障切换与双向内容合规，稳住生产调用",
      subtitle: "兼容 OpenAI 与 Anthropic 标准协议，让内部智能体零改码接入私有模型及受控外部模型池。",
      layout: "panoramic-stage",
      columns: 2,
      accentTone: "violet",
      cards: [
        {
          id: "p16-c1",
          tag: "智能选路与容灾",
          tone: "blue",
          title: "多渠道优先级路由与毫秒级故障无感切换（Failover）",
          body: "持续探测上游模型服务健康度并自动识别视觉、推理、工具调用能力标签；主渠道拥塞或异常时毫秒级无感降级至备选集群，保障生产业务不中断。"
        },
        {
          id: "p16-c2",
          tag: "合规护栏与流控",
          tone: "violet",
          title: "租户级 RPM / TPM 精细限流与双向敏感词实时拦截审计",
          body: "对输入提示词与流式输出内容双向执行自定义敏感词库审查，配合 IP 白名单与全量调用日志留痕，全面满足政企生成式 AI 安全合规监管。"
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "gateway-lenses"
      }
    },

    /* P18 核心功能 · 内置订阅套餐、分级限速与卡券核销，开箱即可商 */
    {
      id: "ppt-17",
      chapter: "核心功能",
      eyebrow: "AIROUTER GATEWAY 02 · 订阅套餐、限速与充值券",
      title: "内置订阅套餐、分级限速与卡券核销，开箱即可商业运营",
      subtitle: "从体验券拉新、周期订阅包月到企业阶梯套餐与分级限速策略，在网关层统一管理大模型商业化计费。",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      cards: [
        {
          id: "p17-c1",
          tag: "多维计量与订阅套餐",
          tone: "blue",
          title: "输入/输出/思维链精细 Token 计费，灵活编排周期订阅计划与流量套餐包",
          body: "按模型分别配置输入、输出、推理思维链与缓存命中阶梯费率；支持按月/年订阅计划、弹性 Token 加油包与多成员共享套餐，自动按体验券、套餐包、订阅额度与现金余额顺序抵扣。"
        },
        {
          id: "p17-c2",
          tag: "分级限速与充值券运营",
          tone: "violet",
          title: "按套餐等级动态联动 RPM / TPM 并发限速，全周期管控充值券与兑换码核销",
          body: "不同订阅等级与密钥自动匹配差异化请求频次、Token 速率与并发上限，防刷防透支熔断；支持批量签发充值券、体验券与渠道兑换码，自定义有效期与适用模型并一键核销入账。"
        }
      ],
      media: {
        position: "left",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "gateway-monetization-loop"
      }
    },

    /* P19 核心功能 · 四维资产托管加 SDK 接入，把开源社区体验 */
    {
      id: "ppt-17-moha-community",
      chapter: "核心功能",
      eyebrow: "MOHA COMMUNITY 01 · 四维资源与 SDK 协作",
      title: "四维资产托管加 SDK 接入，把开源社区体验搬进内网",
      subtitle: "在管住模型与语料资产的同时，把开源社区的协作体验引入企业内网，方便团队查找、下载和复用。",
      layout: "split-feature",
      columns: 1,
      accentTone: "violet",
      cards: [
        {
          id: "p17mc-c1",
          tag: "四维 AI 资源一站托管",
          tone: "blue",
          title: "模型库、数据集、容器镜像仓与“魔空间”在线交互应用统一治理",
          body: "统一托管大语言与多模态模型权重、训练评测数据集及训推基础镜像；通过“魔空间（Space）”免部署运行 Gradio / Streamlit 交互式 Demo，业务方打开浏览器即可试用模型效果。"
        },
        {
          id: "p17mc-c2",
          tag: "Moha SDK 与内部协作",
          tone: "violet",
          title: "配套 Moha Python SDK / CLI 快捷拉取，内置讨论区、评审与组织共享",
          body: "提供标准 Python SDK 与命令行工具，支持断点续传、大文件分片上传下载与本地加速缓存；配备模型卡片文档、话题讨论区、评审点赞收藏与跨部门组织权限，沉淀团队最佳实践。",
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

    /* P20 核心功能 · 资产血缘可追溯，全程密文保护模型可用不可拷 */
    {
      id: "ppt-18",
      chapter: "核心功能",
      eyebrow: "MOHA COMMUNITY 02 · 资产血缘与模型防拷",
      title: "资产血缘可追溯，全程密文保护模型可用不可拷",
      subtitle: "在企业内网提供类似 HuggingFace 的版本协作体验，同时保护高价值行业微调模型的知识产权不外泄。",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      cards: [
        {
          id: "p18-c1",
          tag: "资产血缘与协同",
          tone: "emerald",
          title: "四类 AI 资产统一版本冻结，可视化追踪完整模型演化系谱",
          body: "统一托管模型（含昇腾量化权重）、数据集、OCI 容器镜像（含漏洞扫描）与 Space 在线应用；清晰展示基模型、微调与量化的完整谱系，支持定时同步外部开源社区。"
        },
        {
          id: "p18-c2",
          tag: "模型防拷保护",
          tone: "amber",
          title: "密文存储与内存态授权解密，防止核心权重外流",
          body: "模型文件静态落盘与网络分发全程保持密文状态，运维或外包人员即使接触硬盘也无法拷走运行；仅经授权的推理实例在启动瞬间于内存态即时解密加载。",
          kv: [
            {
              k: "安全承诺",
              v: "明文权重不落盘 · 防止高价值行业微调模型被拷走"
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

    /* P21 核心功能 · 三维物理机房映射逻辑集群，单卡温功耗与负载一 */
    {
      id: "ppt-19",
      chapter: "核心功能",
      eyebrow: "DIGITAL TWIN · 四级空间穿透与卡级预警",
      title: "三维物理机房映射逻辑集群，单卡温功耗与负载一屏穿透",
      subtitle: "",
      layout: "panoramic-stage",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "p19-c1",
          tag: "四级三维穿透",
          tone: "blue",
          title: "程序化生成“机房—机柜—服务器—加速卡”四级 3D 数字孪生",
          body: "每一个受管算力集群自动映射为独立三维数字机房，运维团队可在三维空间直观巡检机柜布局，点击任意整机即可下钻查看处理器、加速卡、电源与风扇实时工况。"
        },
        {
          id: "p19-c2",
          tag: "卡级告警监控",
          tone: "emerald",
          title: "核心利用率、HBM 带宽、整机功耗与最高温度毫秒级告警联动",
          body: "统一归一多厂商加速卡遥测曲线，结合容器流式日志与多通道分级告警规则，在掉卡、显存 ECC 异常或局部过热发生前主动预警，并定位到具体机柜槽位。"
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
