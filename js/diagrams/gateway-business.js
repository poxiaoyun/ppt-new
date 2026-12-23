/* ==========================================================================
   大模型网关、计量结算、解决方案与商业模式图 (diagrams/gateway-business.js)
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  const esc = NS.esc;
  const {
    PALETTE: { C_PRI, C_ACC, C_CYN, C_SEC, C_INK, C_SLATE, C_MUTED, C_LINE, C_WARN },
    dawnCapsules,
    polarTicks,
    isoGridLines,
    isoSlab,
    leaderNote,
    precisionWaferDie,
    wrapArt,
    registerDiagrams
  } = NS._diagramKit;

  registerDiagrams({
    /* 13. AIRouter 聚合网关：双凸安全透镜与多棱分光路由晶体（去圆表盘同质化 + 明确光束箭头） */
    "gateway-lenses": {
      name: "AIRouter 光学实验台双安全透镜与多棱分光容灾光路图",
      render() {
        return wrapArt(`
          <line x1="28" y1="38" x2="862" y2="38" stroke="${C_LINE}" stroke-width="1"/>
          <text x="108" y="24" text-anchor="middle" fill="${C_MUTED}" font-size="12.2" font-family="JetBrains Mono, monospace" font-weight="600">01 · CALLERS</text>
          <text x="366" y="24" text-anchor="middle" fill="${C_PRI}" font-size="12.2" font-family="JetBrains Mono, monospace" font-weight="600">02 · DUAL SECURITY LENSES</text>
          <text x="576" y="24" text-anchor="middle" fill="${C_ACC}" font-size="12.2" font-family="JetBrains Mono, monospace" font-weight="600">03 · SMART ROUTING HUB</text>
          <text x="786" y="24" text-anchor="middle" fill="${C_CYN}" font-size="12.2" font-family="JetBrains Mono, monospace" font-weight="600">04 · MODEL POOLS</text>

          <line x1="184" y1="268" x2="708" y2="268" stroke="${C_LINE}" stroke-width="1" stroke-dasharray="3 4"/>

          <g transform="translate(24, 98)">
            <circle cx="8" cy="14" r="4.5" fill="${C_PRI}"/>
            <text x="22" y="19" fill="${C_INK}" font-size="15.5" font-weight="700">企业智能体 Agents</text>
            <text x="22" y="39" fill="${C_MUTED}" font-size="12.8">高频 MCP / 工具调用</text>
          </g>
          <g transform="translate(24, 248)">
            <circle cx="8" cy="14" r="4.5" fill="${C_CYN}"/>
            <text x="22" y="19" fill="${C_INK}" font-size="15.5" font-weight="700">AI 编程 IDE 与终端</text>
            <text x="22" y="39" fill="${C_MUTED}" font-size="12.8">OpenAI / Anthropic 协议</text>
          </g>
          <g transform="translate(24, 398)">
            <circle cx="8" cy="14" r="4.5" fill="${C_ACC}"/>
            <text x="22" y="19" fill="${C_INK}" font-size="15.5" font-weight="700">行业核心业务系统</text>
            <text x="22" y="39" fill="${C_MUTED}" font-size="12.8">客服 / 物流 / 知识库</text>
          </g>

          <path d="M 196 118 C 242 118, 252 216, 282 238" fill="none" stroke="${C_PRI}" stroke-width="2.4" marker-end="url(#arrowPri)"/>
          <path d="M 196 268 L 280 268" fill="none" stroke="${C_CYN}" stroke-width="2.6" marker-end="url(#arrowCyn)"/>
          <path d="M 196 418 C 242 418, 252 320, 282 298" fill="none" stroke="${C_ACC}" stroke-width="2.4" marker-end="url(#arrowAcc)"/>

          <g filter="url(#artFloat)">
            <ellipse cx="308" cy="268" rx="26" ry="166" fill="url(#glassBlue)" stroke="${C_PRI}" stroke-width="1.6"/>
            <path d="M 300 120 Q 289 268 300 416" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-opacity="0.9"/>
          </g>
          <text x="308" y="80" text-anchor="middle" fill="${C_PRI}" font-size="13.6" font-weight="700">校验 I · 鉴权与 RPM/TPM 限流</text>

          <rect x="334" y="222" width="68" height="92" fill="url(#ribbonMain)" fill-opacity="0.22"/>
          <line x1="336" y1="246" x2="400" y2="246" stroke="${C_CYN}" stroke-width="1.6"/>
          <line x1="336" y1="268" x2="400" y2="268" stroke="${C_PRI}" stroke-width="2.4"/>
          <line x1="336" y1="290" x2="400" y2="290" stroke="${C_ACC}" stroke-width="1.6"/>

          <g filter="url(#artFloat)">
            <ellipse cx="426" cy="268" rx="26" ry="166" fill="url(#glassViolet)" stroke="${C_ACC}" stroke-width="1.6"/>
            <path d="M 418 120 Q 407 268 418 416" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-opacity="0.9"/>
          </g>
          <path d="M 432 194 L 480 98" fill="none" stroke="${C_WARN}" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arrowWarn)"/>
          <text x="492" y="96" fill="${C_WARN}" font-size="13.6" font-weight="700">违规敏感词双向阻断留痕</text>
          <text x="426" y="466" text-anchor="middle" fill="${C_ACC}" font-size="13.6" font-weight="700">校验 II · 双向内容合规审查</text>

          <polygon points="452,238 486,258 486,278 452,298" fill="url(#ribbonViolet)" fill-opacity="0.34"/>

          <g filter="url(#artFloat)">
            <polygon points="576,172 676,268 576,364 476,268" fill="url(#glassCore)"/>
            <polygon points="576,186 662,268 576,350 490,268" fill="none" stroke="${C_CYN}" stroke-opacity="0.48" stroke-width="1.1"/>
            <text x="576" y="256" text-anchor="middle" fill="#FFFFFF" font-size="15.2" font-weight="700">智能路由</text>
            <text x="576" y="276" text-anchor="middle" fill="${C_CYN}" font-size="11.6" font-weight="600">毫秒级无感故障切换</text>
            <text x="576" y="295" text-anchor="middle" fill="#F1F5F9" font-size="10.4">高吞吐转发 · 实时健康探测</text>
          </g>
          <text x="576" y="390" text-anchor="middle" fill="${C_PRI}" font-size="13.6" font-weight="700">● 生产网关健康度 &gt; 97%</text>

          <path d="M 634 236 C 670 204, 684 122, 712 122" fill="none" stroke="${C_PRI}" stroke-width="2.8" marker-end="url(#arrowPri)"/>
          <path d="M 676 268 L 712 268" fill="none" stroke="${C_CYN}" stroke-width="2.6" marker-end="url(#arrowCyn)"/>
          <path d="M 634 300 C 670 332, 684 414, 712 414" fill="none" stroke="${C_MUTED}" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arrowSlate)"/>

          <text x="728" y="118" fill="${C_INK}" font-size="15" font-weight="700">本地 Rune Compute 池</text>
          <text x="728" y="138" fill="${C_MUTED}" font-size="12.8">昇腾 / GPU 旗舰主力承载</text>
          <text x="728" y="264" fill="${C_INK}" font-size="15" font-weight="700">国密加密行业专模</text>
          <text x="728" y="284" fill="${C_MUTED}" font-size="12.8">核心数据 100% 私域闭环</text>
          <text x="728" y="410" fill="${C_INK}" font-size="15" font-weight="700">受控外部商业模型</text>
          <text x="728" y="430" fill="${C_MUTED}" font-size="12.8">峰值溢出与容灾兜底</text>
        `);
      }
    },

    /* 16. 行业背景 (2/2)：无框建筑双断层解剖图（去除圆角卡片框，纯几何线与靶点） */
    "dual-fracture-anatomy": {
      name: "底层算力碎片与上层商业闭环断裂双断层解剖图（行业痛点）",
      render() {
        return wrapArt(`
          <text x="28" y="34" fill="${C_ACC}" font-size="12.2" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.1em">UPPER FRACTURE · API GOVERNANCE &amp; MONETIZATION GAP</text>
          <text x="28" y="58" fill="${C_INK}" font-size="17" font-weight="700">上层运营断层：智能体裸奔直连、缺合规护栏与月底手工拼表</text>

          <g transform="translate(28, 84)">
            <circle cx="24" cy="26" r="20" fill="#FFFFFF" stroke="${C_ACC}" stroke-width="1.6"/>
            <text x="24" y="30" text-anchor="middle" fill="${C_INK}" font-size="12.2" font-weight="700">Agent</text>
            <circle cx="24" cy="86" r="20" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.6"/>
            <text x="24" y="90" text-anchor="middle" fill="${C_INK}" font-size="12.2" font-weight="700">业务方</text>

            <path d="M 48 26 C 128 12, 180 78, 250 44" fill="none" stroke="${C_WARN}" stroke-width="2" stroke-dasharray="5 4"/>
            <path d="M 48 86 C 136 98, 184 26, 250 68" fill="none" stroke="${C_MUTED}" stroke-width="1.8" stroke-dasharray="4 4"/>

            <circle cx="292" cy="56" r="40" fill="#FFF1F2" stroke="${C_WARN}" stroke-width="1.6" stroke-dasharray="5 3"/>
            <text x="292" y="52" text-anchor="middle" fill="${C_WARN}" font-size="13.6" font-weight="700">缺安全网关</text>
            <text x="292" y="69" text-anchor="middle" fill="${C_SLATE}" font-size="12.2">无敏感词/流控</text>

            <line x1="336" y1="56" x2="418" y2="56" stroke="${C_WARN}" stroke-width="1.8" stroke-dasharray="4 4"/>

            <circle cx="462" cy="56" r="40" fill="#F8FAFC" stroke="${C_SLATE}" stroke-width="1.6" stroke-dasharray="5 3"/>
            <text x="462" y="52" text-anchor="middle" fill="${C_INK}" font-size="13.6" font-weight="700">缺自动账簿</text>
            <text x="462" y="69" text-anchor="middle" fill="${C_MUTED}" font-size="12.2">月底手工导表</text>

            <text x="524" y="48" fill="${C_INK}" font-size="15.5" font-weight="700">仅靠整机出租 · 长尾算力难消纳</text>
            <text x="524" y="71" fill="${C_MUTED}" font-size="13.6">中小企业买不起整卡，Token 零售无法落地</text>
          </g>

          <line x1="28" y1="226" x2="852" y2="226" stroke="${C_LINE}" stroke-width="1.2"/>
          <path d="M 168 226 L 198 214 L 224 238 L 254 216 L 282 236 L 312 226" fill="none" stroke="${C_WARN}" stroke-width="2"/>
          <rect x="328" y="212" width="224" height="28" rx="14" fill="${C_INK}"/>
          <text x="440" y="230" text-anchor="middle" fill="#FFFFFF" font-size="12.8" font-weight="600">硬件投入与业务产出之间的双重断层</text>
          <path d="M 568 226 L 598 214 L 624 238 L 654 216 L 682 236 L 712 226" fill="none" stroke="${C_WARN}" stroke-width="2"/>

          <text x="28" y="278" fill="${C_PRI}" font-size="12.2" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.1em">LOWER FRACTURE · SILICON SILOS &amp; COLD-START BOTTLENECK</text>
          <text x="28" y="302" fill="${C_INK}" font-size="17" font-weight="700">底层工程断层：多芯孤岛空转（利用率 &lt;35%）与百 GB 拉取拥塞</text>

          <g transform="translate(28, 328)">
            <line x1="0" y1="0" x2="152" y2="0" stroke="${C_PRI}" stroke-width="2.2"/>
            <text x="0" y="22" fill="${C_INK}" font-size="13.9" font-weight="700">GPU 算力孤岛</text>
            <rect x="0" y="34" width="44" height="18" rx="3" fill="${C_PRI}"/>
            <rect x="52" y="34" width="44" height="18" rx="3" fill="${C_PRI}"/>
            <rect x="104" y="34" width="44" height="18" rx="3" fill="#FFE4E6" stroke="${C_WARN}" stroke-dasharray="3 2"/>
            <text x="0" y="72" fill="${C_MUTED}" font-size="12.2">排队严重 · 碎片闲置</text>

            <line x1="176" y1="4" x2="176" y2="76" stroke="${C_WARN}" stroke-width="2" stroke-dasharray="4 3"/>

            <line x1="200" y1="0" x2="352" y2="0" stroke="${C_CYN}" stroke-width="2.2"/>
            <text x="200" y="22" fill="${C_INK}" font-size="13.9" font-weight="700">国产 NPU 孤岛</text>
            <rect x="200" y="34" width="44" height="18" rx="3" fill="${C_CYN}"/>
            <rect x="252" y="34" width="44" height="18" rx="3" fill="#E2E8F0"/>
            <rect x="304" y="34" width="44" height="18" rx="3" fill="#E2E8F0"/>
            <text x="200" y="72" fill="${C_MUTED}" font-size="12.2">整卡空转 · 无法互借</text>

            <polygon points="376,16 446,34 446,52 376,70" fill="#FFF1F2" stroke="${C_WARN}" stroke-width="1.4"/>
            <text x="406" y="47" text-anchor="middle" fill="${C_WARN}" font-size="12.2" font-weight="700">I/O 拥塞</text>

            <text x="468" y="32" fill="${C_INK}" font-size="15.5" font-weight="700">百 GB 模型单点拉取耗时数十分钟</text>
            <text x="468" y="56" fill="${C_MUTED}" font-size="13.6">核心微调权重明文散落磁盘，极易被拷走外流</text>
          </g>
        `);
      }
    },

    /* 14. 解决方案双联画：政企三级同心安全盾 vs 高校晶圆分片共享网（收敛双主色） */
    "dual-scenario-blueprint": {
      name: "政企三级私域堡垒与高校分片共享双场景对称解剖图",
      render() {
        return wrapArt(`
          <line x1="450" y1="64" x2="450" y2="486" stroke="${C_LINE}" stroke-width="1.1" stroke-dasharray="4 5"/>

          <text x="224" y="62" text-anchor="middle" fill="${C_PRI}" font-size="12.2" font-weight="600" letter-spacing="0.12em">ENTERPRISE PRIVATE FORTRESS</text>
          <text x="224" y="85" text-anchor="middle" fill="${C_INK}" font-size="16" font-weight="700">政企专有云 · 纯内网三级硬隔离</text>

          <circle cx="224" cy="272" r="144" fill="none" stroke="${C_PRI}" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="6 4"/>
          <text x="224" y="114" text-anchor="middle" fill="${C_SLATE}" font-size="12.2" font-weight="600">第一层：零公网离线制品包 · 集团统一 IAM</text>
          <circle cx="224" cy="282" r="104" fill="#FFFFFF" stroke="${C_ACC}" stroke-width="1.3"/>
          <text x="224" y="160" text-anchor="middle" fill="${C_ACC}" font-size="11.8" font-weight="600">第二层：子公司配额池</text>
          <text x="224" y="212" text-anchor="middle" fill="${C_PRI}" font-size="11.8" font-weight="600">第三层：项目组私域空间</text>

          <g filter="url(#artFloat)">
            <circle cx="224" cy="292" r="62" fill="url(#glassCore)"/>
            <text x="224" y="287" text-anchor="middle" fill="#FFFFFF" font-size="13.6" font-weight="700">加密密文模型仓</text>
            <text x="224" y="305" text-anchor="middle" fill="${C_CYN}" font-size="11.8" font-weight="600">双向敏感词全审计</text>
          </g>
          <text x="224" y="458" text-anchor="middle" fill="${C_INK}" font-size="14.4" font-weight="700">核心语料与模型权重 100% 不出私域</text>
          <text x="224" y="478" text-anchor="middle" fill="${C_MUTED}" font-size="12.2">满足信创替代、等保与密评验收</text>

          <text x="676" y="62" text-anchor="middle" fill="${C_SEC}" font-size="12.2" font-weight="600" letter-spacing="0.12em">ACADEMIC AGILE CLOUD</text>
          <text x="676" y="85" text-anchor="middle" fill="${C_INK}" font-size="16" font-weight="700">高校创新工场 · 分片共享与秒级实训</text>

          ${[0, 60, 120, 180, 240, 300]
            .map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const nx = (676 + Math.cos(rad) * 114).toFixed(1);
              const ny = (272 + Math.sin(rad) * 114).toFixed(1);
              return `
                <line x1="676" y1="272" x2="${nx}" y2="${ny}" stroke="${C_CYN}" stroke-width="1.4" stroke-opacity="0.6"/>
                <g filter="url(#artFloat)">
                  <rect x="${(Number(nx) - 32).toFixed(1)}" y="${(Number(ny) - 16).toFixed(1)}" width="64" height="32" rx="8" fill="#FFFFFF" stroke="${C_CYN}" stroke-width="1.4"/>
                  <text x="${nx}" y="${(Number(ny) + 4).toFixed(1)}" text-anchor="middle" fill="${C_INK}" font-size="11.8" font-weight="700">课题组 0${
                idx + 1
              }</text>
                </g>`;
            })
            .join("")}

          <g filter="url(#artFloat)">
            <rect x="618" y="232" width="116" height="80" rx="16" fill="url(#glassEmerald)" stroke="${C_CYN}" stroke-width="1.6"/>
            <text x="676" y="268" text-anchor="middle" fill="${C_INK}" font-size="13.9" font-weight="700">vGPU / vNPU</text>
            <text x="676" y="287" text-anchor="middle" fill="${C_SLATE}" font-size="12.2" font-weight="600">共享预热基座库</text>
          </g>
          <text x="676" y="458" text-anchor="middle" fill="${C_INK}" font-size="14.4" font-weight="700">同等显卡并发承载团队提升 3 ~ 5 倍</text>
          <text x="676" y="478" text-anchor="middle" fill="${C_MUTED}" font-size="12.2">3 分钟拉起 VSCode 环境 · Space 一键发布</text>
        `);
      }
    },

    /* 15. 商业模式：多丝计量流、SKU 价格时间轴标尺与多面体复式账簿晶体 */
    "billing-dual-stream": {
      name: "算力卡时与网关 Token 双流价格标尺与多面体复式账簿图",
      render() {
        return wrapArt(`
          <path d="M 56 128 C 190 128, 256 222, 392 256 L 392 276 C 256 248, 190 176, 56 176 Z" fill="url(#ribbonMain)" fill-opacity="0.86"/>
          <path d="M 56 152 C 190 152, 256 235, 392 266" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.55"/>
          <text x="56" y="94" fill="${C_PRI}" font-size="12.2" font-weight="600" letter-spacing="0.1em">METERING STREAM 01</text>
          <text x="56" y="115" fill="${C_INK}" font-size="16" font-weight="700">智算容器卡时与高速存储用量</text>

          <path d="M 56 374 C 190 374, 256 302, 392 276 L 392 298 C 256 326, 190 422, 56 422 Z" fill="url(#ribbonViolet)" fill-opacity="0.86"/>
          <path d="M 56 398 C 190 398, 256 314, 392 287" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.55"/>
          <text x="56" y="452" fill="${C_ACC}" font-size="12.2" font-weight="600" letter-spacing="0.1em">METERING STREAM 02</text>
          <text x="56" y="473" fill="${C_INK}" font-size="16" font-weight="700">输入/输出/缓存 Token 与周期套餐</text>

          <line x1="316" y1="92" x2="316" y2="446" stroke="${C_INK}" stroke-width="1.3" stroke-dasharray="3 3"/>
          <circle cx="316" cy="241" r="4.2" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="2"/>
          <circle cx="316" cy="309" r="4.2" fill="#FFFFFF" stroke="${C_ACC}" stroke-width="2"/>
          <text x="316" y="76" text-anchor="middle" fill="${C_INK}" font-size="12.2" font-weight="700">SKU 价格规则时间轴</text>

          <g filter="url(#artFloat)">
            <polygon points="476,170 554,202 586,276 554,350 476,382 398,350 366,276 398,202" fill="url(#glassCore)"/>
            <polygon points="476,188 538,214 564,276 538,338 476,364 414,338 388,276 414,214" fill="none" stroke="${C_CYN}" stroke-opacity="0.45" stroke-width="1.1"/>
            <text x="476" y="264" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="700">独立 Billing 账簿</text>
            <text x="476" y="285" text-anchor="middle" fill="${C_CYN}" font-size="12.2" font-weight="600">复式平衡分录 · 幂等去重</text>
            <text x="476" y="304" text-anchor="middle" fill="#E2E8F0" font-size="11.8" font-family="JetBrains Mono, monospace">DECIMAL LEDGER</text>
          </g>

          ${leaderNote(572, 218, 634, "left", C_PRI, "SETTLEMENT 01", "预付费充值与优惠卡券核销", "套餐包 · 促销码 · 额度重置", 198)}
          ${leaderNote(586, 276, 634, "left", C_CYN, "SETTLEMENT 02", "政企授信账户与欠费熔断恢复", "灵活信用额度 · 充值秒级恢复", 276)}
          ${leaderNote(572, 334, 634, "left", C_ACC, "SETTLEMENT 03", "日/月多维汇总与 ERP 对账单", "一键导出财务流水 CSV", 354)}
        `);
      }
    },

    /* 19. 区域与运营商智算中心方案：国产旗舰模型池 + 垂直 OEM 定价棱柱 + 双路商业变现（去圆表盘） */
    "regional-token-retail": {
      name: "区域智算中心“整卡批发 + 国产旗舰模型 Token 零售”建运一体变现图",
      render() {
        return wrapArt(`
          <text x="118" y="38" text-anchor="middle" fill="${C_PRI}" font-size="12.2" font-family="JetBrains Mono, monospace" font-weight="600">DOMESTIC MODEL SUPPLY</text>
          ${precisionWaferDie(118, 114, 60, C_PRI, "DeepSeek / Qwen 旗舰池", "昇腾 910 / GPU 原生 PD 分离")}
          ${precisionWaferDie(118, 272, 60, C_CYN, "政务与行业精调专模", "魔哈国密托管 · 租户隔离")}
          ${precisionWaferDie(118, 430, 60, C_ACC, "弹性容器与算力分片池", "整卡独占 + vGPU/vNPU 潮汐")}

          <path d="M 168 114 C 258 114, 294 226, 366 248" fill="none" stroke="${C_PRI}" stroke-width="2.2" marker-end="url(#arrowPri)"/>
          <path d="M 168 272 L 364 272" fill="none" stroke="${C_CYN}" stroke-width="2.4" marker-end="url(#arrowCyn)"/>
          <path d="M 168 430 C 258 430, 294 318, 366 296" fill="none" stroke="${C_ACC}" stroke-width="2.2" marker-end="url(#arrowAcc)"/>

          <!-- 中央：垂直几何 OEM 品牌门户与分层定价棱柱（替代重复圆盘） -->
          <g filter="url(#artFloat)">
            <rect x="374" y="138" width="164" height="268" rx="18" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.5"/>
            <rect x="382" y="146" width="148" height="252" rx="13" fill="url(#glassCore)"/>
            ${dawnCapsules(456, 186, 26)}
            <text x="456" y="226" text-anchor="middle" fill="${C_CYN}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">OEM &amp; PRICING HUB</text>
            <text x="456" y="250" text-anchor="middle" fill="#FFFFFF" font-size="14.9" font-weight="700">专属品牌门户与定价</text>
            <line x1="404" y1="268" x2="508" y2="268" stroke="#334155" stroke-width="1"/>
            <text x="456" y="290" text-anchor="middle" fill="#E2E8F0" font-size="12.2" font-weight="600">输入 / 输出 / 缓存费率</text>
            <text x="456" y="312" text-anchor="middle" fill="#E2E8F0" font-size="11.8">包月套餐 · 促销卡券</text>
            <text x="456" y="334" text-anchor="middle" fill="#E2E8F0" font-size="11.8">预付费充值 · 政企授信</text>
            <text x="456" y="372" text-anchor="middle" fill="${C_CYN}" font-size="12.2" font-weight="700">● 分钟级自助开户</text>
          </g>

          ${leaderNote(538, 196, 608, "left", C_PRI, "REVENUE 01 · 算力整租批发", "裸金属与弹性容器按卡时出租", "锁定科研院所与头部企业基线营收", 156)}
          ${leaderNote(538, 272, 608, "left", C_CYN, "REVENUE 02 · 标准 API 零售", "中小企业零门槛按 Token 消费", "消除买卡高门槛 · 综合消纳率 +45%", 272)}
          ${leaderNote(538, 348, 608, "left", C_ACC, "REVENUE 03 · 财务自动闭环", "独立 Billing 复式账簿一键出账", "欠费自动熔断与 ERP 对账 · 零人工拼表", 388)}
        `);
      }
    },

    /* 20. 客户案例实证：双区 5x4 昇腾晶圆机柜矩阵 + 破晓中轴 + 无框细线四大行业版图（去圆表盘、去灰底卡片框） */
    "sichuan-benchmark-topology": {
      name: "四川 400 卡华为昇腾智算中心生产实证与跨行业落地拓扑图",
      render() {
        const buildNpuMatrix = (ox, oy, clr) => {
          const cells = [];
          for (let r = 0; r < 3; r += 1) {
            for (let c = 0; c < 6; c += 1) {
              cells.push(
                `<rect x="${ox + c * 31}" y="${oy + r * 20}" width="24" height="13" rx="2.5" fill="${clr}" fill-opacity="${
                  (r + c) % 3 === 0 ? 0.82 : 0.26
                }"/>`
              );
            }
          }
          return cells.join("");
        };

        const pillars = [
          ["01 · 区域智算运营", "智慧交通与城乡物流", "路径规划与应急保障智能体", C_PRI, 60],
          ["02 · 能源与重工", "油气能源与钢铁冶金", "私域视觉巡检与安全知识问答", C_CYN, 260],
          ["03 · 制造与城治", "工业制造与绿色智慧城市", "专属微调模型防拷 · 数据不出域", C_ACC, 460],
          ["04 · 高教与科研", "财经 / 交通 / 师范高校", "算力分片共享 · 秒级教学实训", C_SLATE, 660]
        ];

        return wrapArt(`
          <!-- 左翼：一区 200 张昇腾 910 晶圆阵列矩阵（与下方 01 栏及右翼严格镜像对称） -->
          <line x1="60" y1="68" x2="240" y2="68" stroke="${C_PRI}" stroke-width="2.2"/>
          <text x="60" y="92" fill="${C_PRI}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">ASCEND ZONE A · 一区池化</text>
          <text x="60" y="122" fill="${C_INK}" font-size="25" font-weight="700">200 NPU</text>
          <text x="176" y="120" fill="${C_MUTED}" font-size="12.2">华为昇腾 910</text>
          ${buildNpuMatrix(60, 138, C_PRI)}

          <!-- 右翼：二区 200 张昇腾 910 晶圆阵列矩阵（与下方 04 栏及左翼严格镜像对称） -->
          <line x1="660" y1="68" x2="840" y2="68" stroke="${C_ACC}" stroke-width="2.2"/>
          <text x="660" y="92" fill="${C_ACC}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">ASCEND ZONE B · 二区联动</text>
          <text x="660" y="122" fill="${C_INK}" font-size="25" font-weight="700">200 NPU</text>
          <text x="776" y="120" fill="${C_MUTED}" font-size="12.2">32 卡 PD 分离</text>
          ${buildNpuMatrix(661, 138, C_ACC)}

          <!-- 跨中心高速汇聚光束（垂直居中于晶圆矩阵，两端严格留白 15px / 8px 零穿插） -->
          <line x1="254" y1="165" x2="322" y2="165" stroke="${C_PRI}" stroke-width="2.2" marker-end="url(#arrowPri)"/>
          <line x1="646" y1="165" x2="578" y2="165" stroke="${C_ACC}" stroke-width="2.2" marker-end="url(#arrowAcc)"/>

          <!-- 中央：破晓标杆核心晶碑 -->
          <g filter="url(#artFloat)">
            <rect x="330" y="68" width="240" height="164" rx="18" fill="url(#glassCore)"/>
            ${dawnCapsules(450, 98, 22)}
            <text x="450" y="142" text-anchor="middle" fill="#FFFFFF" font-size="24" font-weight="700">400 卡 · 超百 P</text>
            <text x="450" y="168" text-anchor="middle" fill="${C_CYN}" font-size="13.6" font-weight="700">月均 100 亿+ 商业 Token</text>
            <text x="450" y="192" text-anchor="middle" fill="#F1F5F9" font-size="12.8" font-weight="500">7×24 小时运行 · 健康度 &gt; 97%</text>
          </g>

          <!-- 行业分发光学母线 -->
          <line x1="450" y1="232" x2="450" y2="286" stroke="${C_PRI}" stroke-width="2.2"/>
          <line x1="150" y1="286" x2="750" y2="286" stroke="${C_INK}" stroke-width="1.4"/>

          <!-- 下半：无底框纯粹建筑细线四大行业实证栏 -->
          ${pillars
            .map(
              ([tag, title, desc, clr, x]) => `
              <line x1="${x + 90}" y1="286" x2="${x + 90}" y2="334" stroke="${clr}" stroke-width="1.5" stroke-dasharray="3 3" marker-end="url(#arrowSlate)"/>
              <g transform="translate(${x}, 346)">
                <line x1="0" y1="0" x2="180" y2="0" stroke="${clr}" stroke-width="2.4"/>
                <text x="0" y="24" fill="${clr}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">${esc(tag)}</text>
                <text x="0" y="50" fill="${C_INK}" font-size="15" font-weight="700">${esc(title)}</text>
                <text x="0" y="74" fill="${C_MUTED}" font-size="12.8">${esc(desc)}</text>
              </g>`
            )
            .join("")}
        `);
      }
    },

    /* 22. AIRouter 商业化运营：订阅计划、套餐包、充值券、分级限速与多维 Token 计量计费闭环（纯平面无框风格） */
    "gateway-monetization-loop": {
      name: "AIRouter 计量计费、订阅计划、套餐包、分级限速与充值券全链路图",
      render() {
        const plans = [
          ["Pro 周期订阅", "月度额度 · 满额平滑降级", C_PRI],
          ["Team 团队套餐包", "多成员共享 · 弹性加油包", C_CYN],
          ["Enterprise 专属版", "自定义费率 · 阶梯折扣", C_ACC]
        ];
        const rates = [
          ["企业专属级", "10,000 RPM · 20M TPM", 224, C_PRI],
          ["标准订阅级", "2,000 RPM · 4M TPM", 156, C_CYN],
          ["体验 / 券码级", "300 RPM · 500K TPM", 88, C_ACC]
        ];

        return wrapArt(`
          <!-- 顶部三段建筑基准标尺 -->
          <line x1="34" y1="52" x2="866" y2="52" stroke="${C_LINE}" stroke-width="1"/>
          <text x="148" y="40" text-anchor="middle" fill="${C_PRI}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">01 · PLANS &amp; VOUCHERS</text>
          <text x="445" y="40" text-anchor="middle" fill="${C_ACC}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">02 · METERING &amp; BILLING CORE</text>
          <text x="748" y="40" text-anchor="middle" fill="${C_CYN}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">03 · RATE LIMIT &amp; LEDGER</text>

          <!-- 左侧上：周期订阅计划与流量套餐包 -->
          <text x="34" y="82" fill="${C_INK}" font-size="15" font-weight="700">订阅计划与阶梯套餐包</text>
          ${plans
            .map(
              ([name, sub, clr], idx) => `
              <g transform="translate(34, ${102 + idx * 58})">
                <line x1="0" y1="0" x2="226" y2="0" stroke="${clr}" stroke-width="2"/>
                <text x="0" y="21" fill="${C_INK}" font-size="13.6" font-weight="700">${esc(name)}</text>
                <text x="0" y="39" fill="${C_MUTED}" font-size="11.8">${esc(sub)}</text>
              </g>`
            )
            .join("")}

          <!-- 左侧下：充值券与兑换码中心（极简票券轮廓） -->
          <text x="34" y="306" fill="${C_SEC}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">VOUCHERS &amp; COUPONS</text>
          <g filter="url(#artFloat)">
            <path d="M 34 322 L 260 322 L 260 374 A 9 9 0 0 0 260 392 L 260 448 L 34 448 L 34 392 A 9 9 0 0 0 34 374 Z" fill="#FFFFFF" stroke="${C_SEC}" stroke-width="1.4"/>
            <line x1="50" y1="383" x2="244" y2="383" stroke="${C_SEC}" stroke-opacity="0.45" stroke-width="1.1" stroke-dasharray="4 4"/>
            <text x="50" y="348" fill="${C_INK}" font-size="13.9" font-weight="700">充值券 / 兑换码 / 体验券</text>
            <text x="50" y="368" fill="${C_MUTED}" font-size="11.8">批量签发 · 效期与模型范围管控</text>
            <text x="50" y="408" fill="${C_SEC}" font-size="12.2" font-weight="700">● 一键核销入账 · 渠道拉新促活</text>
            <text x="50" y="428" fill="${C_MUTED}" font-size="11.8">自动抵扣优先于账户现金余额</text>
          </g>

          <!-- 左侧汇聚箭头 -->
          <path d="M 268 182 C 292 182, 294 222, 316 222" fill="none" stroke="${C_PRI}" stroke-width="2" marker-end="url(#arrowPri)"/>
          <path d="M 268 386 C 292 386, 294 318, 316 318" fill="none" stroke="${C_SEC}" stroke-width="2" marker-end="url(#arrowCyn)"/>

          <!-- 中央：AIRouter 平面精工计费治理核心 -->
          <g filter="url(#artFloat)">
            <rect x="322" y="122" width="246" height="264" rx="16" fill="url(#glassCore)"/>
            <rect x="330" y="130" width="230" height="248" rx="12" fill="none" stroke="${C_CYN}" stroke-opacity="0.32" stroke-width="1"/>
          </g>
          ${dawnCapsules(352, 158, 20)}
          <text x="372" y="158" fill="#FFFFFF" font-size="15" font-weight="700">AIRouter 计费治理中枢</text>
          <text x="372" y="177" fill="${C_CYN}" font-size="11.8" font-weight="600">多维计量 · 阶梯定价 · 防透支熔断</text>
          ${[
            ["多维 Token 精细计量", "输入 / 输出 / 思维链 / 缓存命中分别计价"],
            ["智能扣费抵扣顺序", "体验券 → 套餐包 → 订阅额度 → 余额"],
            ["实时额度校验与出账", "按模型 / 租户 / 密钥独立生成对账单"]
          ]
            .map(
              ([t, s], i) => `
              <line x1="342" y1="${196 + i * 58}" x2="548" y2="${196 + i * 58}" stroke="${C_CYN}" stroke-opacity="0.22" stroke-width="1"/>
              <circle cx="348" cy="${215 + i * 58}" r="3" fill="${C_CYN}"/>
              <text x="358" y="${219 + i * 58}" fill="#FFFFFF" font-size="12.8" font-weight="700">${esc(t)}</text>
              <text x="358" y="${237 + i * 58}" fill="#F1F5F9" font-size="11.8">${esc(s)}</text>`
            )
            .join("")}

          <!-- 右侧输出箭头 -->
          <path d="M 574 222 C 598 222, 602 182, 622 182" fill="none" stroke="${C_PRI}" stroke-width="2" marker-end="url(#arrowPri)"/>
          <path d="M 574 318 C 598 318, 602 376, 622 376" fill="none" stroke="${C_ACC}" stroke-width="2" marker-end="url(#arrowAcc)"/>

          <!-- 右侧上：按订阅等级联动的分级限速阀门 -->
          <text x="630" y="82" fill="${C_INK}" font-size="15" font-weight="700">分级动态限速与并发配额</text>
          <text x="630" y="102" fill="${C_MUTED}" font-size="11.8">按租户 / 套餐等级自动联动 RPM、TPM 与并发阈值</text>
          ${rates
            .map(
              ([lvl, spec, w, clr], i) => `
              <g transform="translate(630, ${122 + i * 60})">
                <text x="0" y="14" fill="${C_INK}" font-size="12.8" font-weight="700">${esc(lvl)}</text>
                <text x="236" y="14" text-anchor="end" fill="${clr}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">${esc(spec)}</text>
                <rect x="0" y="24" width="236" height="14" rx="7" fill="#F1F5F9"/>
                <rect x="0" y="24" width="${w}" height="14" rx="7" fill="${clr}" fill-opacity="0.86"/>
              </g>`
            )
            .join("")}

          <!-- 右侧下：商业化运营报表闭环 -->
          <line x1="630" y1="318" x2="866" y2="318" stroke="${C_PRI}" stroke-width="2"/>
          <text x="630" y="340" fill="${C_PRI}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">REVENUE LEDGER</text>
          <text x="630" y="366" fill="${C_INK}" font-size="14.6" font-weight="700">全周期商业变现与财务对账</text>
          <text x="630" y="390" fill="${C_MUTED}" font-size="12.2">● 订阅续费 / 套餐消耗 / 券码核销率一目了然</text>
          <text x="630" y="414" fill="${C_MUTED}" font-size="12.2">● 余额不足自动预警与温和限流，零坏账风险</text>
          <text x="630" y="438" fill="${C_MUTED}" font-size="12.2">● 原始 Token 用量可追溯，支持企业级月结对账</text>
        `);
      }
    },

    /* 24. 商业模式：按 GPU 数量阶梯授权 + 深度定制 + 生态合作开发多维合作架构（纯平面无框风格） */
    "commercial-cooperation-models": {
      name: "按 GPU 数量阶梯授权、深度定制与合作开发多元商业模式图",
      render() {
        const tiers = [
          ["起步验证集群", "8 ~ 32 卡", "快速上线核心训推与网关", 96, C_CYN],
          ["生产主力集群", "64 ~ 256 卡", "多租户池化与全栈商业闭环", 174, C_PRI],
          ["多中心大型算力", "400+ 卡集群", "跨机房统一调度与 3D 孪生", 248, C_ACC]
        ];
        const modes = [
          {
            y: 92, clr: C_PRI, tag: "MODE 02 · DEEP CUSTOMIZATION", title: "机构级 OEM 与深度定制交付",
            items: ["专属品牌视觉、域名与五端门户 OEM 定制", "对接既有统一身份、审批流与财务 ERP 系统", "按行业安全与合规要求交付专属私域专版"]
          },
          {
            y: 286, clr: C_CYN, tag: "MODE 03 · CO-DEVELOPMENT & ALLIANCE", title: "联合研发与算力生态合作开发",
            items: ["面向核心场景共创专属调度策略与行业插件", "携手硬件与国产芯伙伴打造训推一体机预装版", "支持区域智算中心与运营商建运一体联合运营"]
          }
        ];

        return wrapArt(`
          <!-- 顶部双段建筑基准标尺 -->
          <line x1="34" y1="52" x2="866" y2="52" stroke="${C_LINE}" stroke-width="1"/>
          <text x="206" y="40" text-anchor="middle" fill="${C_PRI}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">01 · PER-GPU TIERED LICENSING</text>
          <text x="640" y="40" text-anchor="middle" fill="${C_ACC}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">02 · CUSTOMIZATION &amp; CO-DEVELOPMENT</text>

          <!-- 左侧：按 GPU 数量阶梯授权矩阵 -->
          <text x="34" y="84" fill="${C_INK}" font-size="15.5" font-weight="700">按纳管 GPU / 加速卡数量阶梯授权</text>
          <text x="34" y="106" fill="${C_MUTED}" font-size="12.2">随算力规模平滑扩容 · 支持年度订阅或永久买断 · 按需勾选模块</text>

          ${tiers
            .map(
              ([name, cap, desc, barW, clr], idx) => `
              <g transform="translate(34, ${132 + idx * 82})">
                <text x="0" y="16" fill="${C_INK}" font-size="13.6" font-weight="700">${esc(name)}</text>
                <text x="344" y="16" text-anchor="end" fill="${clr}" font-size="12.8" font-family="JetBrains Mono, monospace" font-weight="700">${esc(cap)}</text>
                <rect x="0" y="26" width="344" height="14" rx="7" fill="#F1F5F9"/>
                <rect x="0" y="26" width="${barW}" height="14" rx="7" fill="${clr}" fill-opacity="0.86"/>
                <text x="0" y="57" fill="${C_MUTED}" font-size="12.2">${esc(desc)}</text>
              </g>`
            )
            .join("")}

          <line x1="34" y1="392" x2="378" y2="392" stroke="${C_PRI}" stroke-width="2"/>
          <text x="34" y="416" fill="${C_INK}" font-size="13.6" font-weight="700">灵活计价 · 零绑定起步</text>
          <text x="34" y="438" fill="${C_MUTED}" font-size="10.8">免费 POC 借测（0.5 天交付）→ 按卡阶梯扩容，保障投入产出</text>

          <!-- 中央连接光桥 -->
          <line x1="406" y1="78" x2="406" y2="454" stroke="${C_LINE}" stroke-width="1" stroke-dasharray="4 4"/>
          <circle cx="406" cy="186" r="5" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="2.2"/>
          <line x1="412" y1="186" x2="448" y2="186" stroke="${C_PRI}" stroke-width="1.8" marker-end="url(#arrowPri)"/>
          <circle cx="406" cy="368" r="5" fill="#FFFFFF" stroke="${C_CYN}" stroke-width="2.2"/>
          <line x1="412" y1="368" x2="448" y2="368" stroke="${C_CYN}" stroke-width="1.8" marker-end="url(#arrowCyn)"/>

          <!-- 右侧：深度定制与合作开发双模式 -->
          ${modes
            .map(
              (m) => `
              <g transform="translate(458, ${m.y})">
                <line x1="0" y1="0" x2="408" y2="0" stroke="${m.clr}" stroke-width="2.4"/>
                <text x="0" y="22" fill="${m.clr}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">${esc(m.tag)}</text>
                <text x="0" y="48" fill="${C_INK}" font-size="15.2" font-weight="700">${esc(m.title)}</text>
                ${m.items
                  .map(
                    (it, i) => `
                    <circle cx="6" cy="${76 + i * 28}" r="3" fill="${m.clr}"/>
                    <text x="18" y="${80 + i * 28}" fill="${C_SLATE}" font-size="12.8" font-weight="500">${esc(it)}</text>`
                  )
                  .join("")}
              </g>`
            )
            .join("")}
        `);
      }
    }
  });
});
