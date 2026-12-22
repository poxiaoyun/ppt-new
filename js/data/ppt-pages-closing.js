/* ==========================================================================
   PPT 页面权威数据 · 解决方案、商业模式、客户案例与封底 (P22–P26)
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  NS._dataKit.registerPptSection("closing", [
    /* P22 解决方案 · 从整机出租升级算力与 Token 零售，消纳 */
    {
      id: "ppt-20",
      chapter: "解决方案",
      eyebrow: "SOLUTION 01 · 区域与运营商智算中心方案",
      title: "从整机出租升级算力与 Token 零售，消纳长尾算力",
      subtitle: "破解本地中小企业“买不起整机、不会配大模型”的接入壁垒，把闲置长尾算力转化为高毛利标准化 API 服务。",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      metrics: [
        {
          id: "p20-m1",
          value: "+45%",
          label: "长尾与碎片算力综合消纳率提升",
          note: "整卡容器出租 + 标准化 Token API 零售组合消纳"
        },
        {
          id: "p20-m2",
          value: "分钟级",
          label: "生态入驻企业自助开户与 API 接入",
          note: "OEM 专属品牌门户即买即用"
        }
      ],
      cards: [
        {
          id: "p20-c1",
          tag: "商业架构解法",
          tone: "blue",
          title: "底层多芯池化常驻国产旗舰模型，上层经独立结算中心分层定价变现",
          body: "智算中心在昇腾或 GPU 池上常驻运行 DeepSeek、通义千问及行业专模，对外可按容器卡时批发算力，也可按输入/输出/缓存 Token 或月度套餐包向政企客户计费。"
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "regional-token-retail"
      }
    },

    /* P23 解决方案 · 一套模块化底座，同时覆盖政企强合规与高校高并 */
    {
      id: "ppt-21",
      chapter: "解决方案",
      eyebrow: "SOLUTION 02 & 03 · 政企专有云与高校科研方案",
      title: "一套模块化底座，同时覆盖政企强合规与高校高并发",
      subtitle: "按买方治理重心组合功能模块，满足金融央国企的内网数据安全要求，并支持高校多课题组并发共享。",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      metrics: [
        {
          id: "p21-m1",
          value: "100% 私域",
          label: "政企核心语料与国密权重不出内网",
          note: "满足等保、密评与全栈信创环境验收"
        },
        {
          id: "p21-m2",
          value: "3~5 倍",
          label: "高校同等显卡并发承载课题团队",
          note: "vGPU/vNPU 分片 + 3 分钟 VSCode 直连"
        }
      ],
      cards: [
        {
          id: "p21-c1",
          tag: "政企 / 金融 / 央国企专有云",
          tone: "violet",
          title: "纯内网离线部署，集团三级硬隔离与加密模型合规审计",
          body: "零公网依赖离线部署并对接企业统一认证，按“集团—子公司—项目空间”严格划分配额；核心行业模型采用密文存储与内存态解密防外泄，全院调用经网关双向敏感词过滤并留痕审计。",
          kv: [
            {
              k: "核心价值",
              v: "核心数据不出私域 · 满足等保密评与信创验收"
            }
          ]
        },
        {
          id: "p21-c2",
          tag: "高校院所 / 企业 AI 创新研究院",
          tone: "emerald",
          title: "vGPU/vNPU 细粒度切分与公共语料预热，缓解师生高峰排卡",
          body: "通过算力分片与空闲自动休眠缓解师生高峰排卡冲突，30+ 预装开发环境 3 分钟 VSCode 直连；魔哈集中托管百 GB 开源基座模型单份预热全校只读共享，Space 一键发布科研在线交互成果。",
          kv: [
            {
              k: "核心价值",
              v: "环境准备降至 3 分钟 · 科研模型血缘永久传承"
            }
          ]
        }
      ],
      media: {
        position: "left",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "dual-scenario-blueprint"
      }
    },

    /* P24 商业模式 · 按加速卡规模阶梯授权，支持 OEM 定制与生 */
    {
      id: "ppt-22",
      chapter: "商业模式",
      eyebrow: "BUSINESS MODEL · 灵活授权与多元合作模式",
      title: "按加速卡规模阶梯授权，支持 OEM 定制与生态联合开发",
      subtitle: "针对不同规模算力中心与政企客户的建设阶段，提供按卡阶梯计价和多种工程合作方式。",
      layout: "split-feature",
      columns: 1,
      accentTone: "amber",
      cards: [
        {
          id: "p22-c1",
          tag: "按 GPU 数量阶梯授权",
          tone: "blue",
          title: "以纳管 GPU / 加速卡数量透明计价，按需选配模块并平滑扩容",
          body: "按实际纳管的加速卡规模阶梯授权，支持按需勾选智算调度、RuneBox、魔哈社区、AIRouter 网关与数字孪生模块；兼容年度订阅或永久买断，从最快 0.5 天免费 POC 交付验证平滑演进至百卡/千卡集群。"
        },
        {
          id: "p22-c2",
          tag: "深度定制与合作开发",
          tone: "emerald",
          title: "支持机构级 OEM 深度定制、行业专版交付与生态联合合作开发",
          body: "面向大型政企、算力运营商与国产硬件伙伴，提供品牌 OEM 深度定制、现有认证/财务系统对接、专属功能联合研发，以及训推一体机预装与智算中心联合运营等合作方式。"
        }
      ],
      media: {
        position: "right",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "commercial-cooperation-models"
      }
    },

    /* P25 客户案例 · 四川 400 卡昇腾中心商业投产，跨四大行业 */
    {
      id: "ppt-23",
      chapter: "客户案例",
      eyebrow: "CUSTOMER SUCCESS · 标杆案例与行业实践",
      title: "四川 400 卡昇腾中心商业投产，跨四大行业长期运行",
      subtitle: "",
      layout: "panoramic-stage",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "p23-c1",
          tag: "区域智算标杆实证",
          tone: "blue",
          title: "四川某大型 400 卡华为昇腾智算中心：上线即投产，月均吞吐百亿级商业 Token",
          body: "跨双机房统一池化 400 张昇腾 910 加速卡，运行 16~32 卡 PD 分离旗舰推理集群，沉淀十余 TB 行业语料，支撑智慧交通、城乡物流路径规划与应急保障等智能体商业化运营。",
          kv: [
            {
              k: "生产实证",
              v: "7×24 小时承载多行业智能体生产调用 · 网关综合健康度 > 97%"
            }
          ]
        },
        {
          id: "p23-c2",
          tag: "跨行业广泛复制",
          tone: "emerald",
          title: "在油气能源、钢铁冶金、智慧城市、民航运输及重点高校投入生产",
          body: "助力能源与钢铁龙头构建私域视觉巡检与安全生产问答底座，支撑民航与智慧城市客户安全托管专属微调模型，并为财经、交通及师范类重点高校提供高并发 AI 教学科研共享平台。"
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "sichuan-benchmark-topology"
      }
    },

    /* P26 封底 · 最快 0.5 天内网实测，把算力投入转化为业 */
    {
      id: "ppt-24",
      chapter: "封底",
      eyebrow: "PARTNER WITH POXIAOSHI · 预约演示与私有化借测",
      title: "最快 0.5 天内网实测，把算力投入转化为业务产出",
      subtitle: "我们提供免费的一对一异构算力架构评估与私有化环境 POC 借测授权，最快 0.5 天即可在贵方内网完成交付并实测全栈能力。",
      layout: "closing-cta",
      columns: 2,
      cards: [
        {
          id: "p24-c1",
          tag: "STEP 01 · 快速验证",
          tone: "blue",
          title: "场景评估与离线 POC 实测",
          body: "梳理现有 GPU / 昇腾硬件与业务负载，通过离线包实测 PD 分离推理、资产加密与网关计费。"
        },
        {
          id: "p24-c2",
          tag: "STEP 02 · 交付运营",
          tone: "emerald",
          title: "高可用生产上线与原厂运维支持",
          body: "完成多集群生产交付、机构级 OEM 品牌定制及 7×24 小时原厂企业级 SLA 技术保障。"
        }
      ],
      media: {
        position: "none",
        ratio: 45,
        sourceType: "diagram",
        diagramId: "hero-prism"
      }
    }
  ]);
});
