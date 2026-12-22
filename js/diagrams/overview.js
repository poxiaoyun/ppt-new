/* ==========================================================================
   宏观背景、公司实力与产品全景架构图 (diagrams/overview.js)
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
    /* 1. 封面主视觉：破晓三叠等轴微缩晶圆与光棱雕塑 */
    "hero-prism": {
      name: "破晓三叠等轴微缩晶圆与光棱雕塑（封面主视觉）",
      render() {
        const isoChips = [];
        for (let r = -1; r <= 1; r += 1) {
          for (let c = -1; c <= 1; c += 1) {
            const dx = (c - r) * 34;
            const dy = (c + r) * 12.5;
            const cx = 430 + dx;
            const cy = 408 + dy;
            isoChips.push(
              `<polygon points="${cx},${cy - 8} ${cx + 22},${cy} ${cx},${cy + 8} ${cx - 22},${cy}" fill="${C_PRI}" fill-opacity="0.18" stroke="${C_PRI}" stroke-width="0.95"/>`,
              `<polygon points="${cx},${cy - 3.5} ${cx + 10},${cy} ${cx},${cy + 3.5} ${cx - 10},${cy}" fill="${C_CYN}" fill-opacity="0.65"/>`
            );
          }
        }

        return wrapArt(`
          <ellipse cx="430" cy="498" rx="200" ry="32" fill="#0F172A" fill-opacity="0.04"/>
          <circle cx="430" cy="276" r="212" fill="none" stroke="${C_LINE}" stroke-width="0.85" stroke-dasharray="2 6"/>
          ${polarTicks(430, 276, 198, 204, 60, C_MUTED, 0.45)}

          <line x1="362" y1="142" x2="362" y2="410" stroke="${C_CYN}" stroke-width="1.15" stroke-dasharray="3 4" stroke-opacity="0.6"/>
          <line x1="498" y1="142" x2="498" y2="410" stroke="${C_ACC}" stroke-width="1.15" stroke-dasharray="3 4" stroke-opacity="0.6"/>
          <rect x="426" y="46" width="8" height="448" rx="4" fill="url(#beamVert)"/>
          <line x1="430" y1="56" x2="430" y2="482" stroke="${C_CYN}" stroke-width="1.4" stroke-opacity="0.85"/>

          <!-- 底层：异构算力晶圆阵列板 -->
          ${isoSlab(430, 408, 222, 76, 15, "glassBlue", C_PRI, 6)}
          <g>${isoChips.join("")}</g>

          <!-- 中层：破晓双脉核心晶板 -->
          ${isoSlab(430, 274, 202, 70, 18, "glassCore", C_ACC, 5)}
          <ellipse cx="430" cy="274" rx="82" ry="28" fill="none" stroke="${C_CYN}" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="4 3"/>
          ${dawnCapsules(430, 274, 26)}

          <!-- 顶层：安全网关与计量光板 -->
          ${isoSlab(430, 142, 184, 64, 13, "glassViolet", C_ACC, 4)}
          <ellipse cx="430" cy="142" rx="66" ry="23" fill="none" stroke="${C_ACC}" stroke-width="1" stroke-opacity="0.45"/>
          <path d="M 372 142 Q 401 126 430 142 T 488 142" fill="none" stroke="${C_CYN}" stroke-width="1.8"/>
          <circle cx="430" cy="142" r="4.5" fill="${C_ACC}"/>
          <circle cx="372" cy="142" r="3" fill="${C_CYN}"/>
          <circle cx="488" cy="142" r="3" fill="${C_CYN}"/>

          <ellipse cx="430" cy="208" rx="18" ry="6.5" fill="none" stroke="${C_CYN}" stroke-width="1.2"/>
          <ellipse cx="430" cy="342" rx="22" ry="8" fill="none" stroke="${C_PRI}" stroke-width="1.2"/>
          <circle cx="430" cy="64" r="4" fill="${C_CYN}" filter="url(#glowSoft)"/>

          ${leaderNote(558, 130, 634, "left", C_ACC, "03 · GATEWAY & LEDGER", "AIRouter 网关与独立账簿", "毫秒级容灾 · 卡时+Token 出账", 112)}
          ${leaderNote(282, 266, 214, "right", C_PRI, "02 · PRIVATE VAULT", "魔哈私域社区与密文防拷", "版本血缘 · 内存态授权解密", 254)}
          ${leaderNote(584, 398, 634, "left", C_CYN, "01 · COMPUTE ENGINE", "Rune Compute 异构池化", "英伟达+国产芯 · P2P 极速预热", 412)}
        `);
      }
    },

    /* 2. 行业背景：多股流线桑基丝带与破晓光学棱镜 */
    "chasm-ribbon": {
      name: "88% 探索浪潮与 <10% 投产窄门的精密流线桑基图",
      render() {
        const streamlines = [-38, -22, -8, 8, 22, 38]
          .map(
            (dy) =>
              `<path d="M 88 ${240 + dy * 2.1} C 235 ${240 + dy * 1.6}, 335 ${250 + dy * 0.32}, 458 ${250 + dy * 0.24}" fill="none" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.48"/>`
          )
          .join("");
        const outStreamlines = [-26, -13, 0, 13, 26]
          .map(
            (dy) =>
              `<path d="M 484 ${250 + dy * 0.35} C 548 ${250 + dy * 0.9}, 584 ${250 + dy * 2.6}, 646 ${250 + dy * 3.1}" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.55"/>`
          )
          .join("");

        return wrapArt(`
          <line x1="86" y1="112" x2="86" y2="436" stroke="${C_INK}" stroke-width="1.6"/>
          ${[0, 0.25, 0.5, 0.75, 1]
            .map((t) => {
              const y = (112 + t * 324).toFixed(1);
              return `<line x1="78" y1="${y}" x2="86" y2="${y}" stroke="${C_INK}" stroke-width="1.2"/>`;
            })
            .join("")}
          <text x="82" y="62" fill="${C_INK}" font-size="34" font-weight="700" letter-spacing="-0.03em">88%</text>
          <text x="82" y="84" fill="${C_MUTED}" font-size="12.8" font-weight="600">企业 AI 试点探索洪流</text>

          <!-- 上下耗散支流（克制冷灰调） -->
          <path d="M 88 128 C 236 128, 298 80, 448 70 L 448 134 C 308 142, 242 206, 88 206 Z" fill="url(#ribbonLoss)"/>
          <path d="M 88 166 C 232 166, 296 114, 386 104" fill="none" stroke="${C_MUTED}" stroke-width="1.1" stroke-dasharray="3 4" marker-end="url(#arrowSlate)"/>
          <text x="266" y="42" fill="${C_SLATE}" font-size="13.6" font-weight="700">瓶颈一：异构算力孤岛与空转（利用率 &lt;35%）</text>
          <text x="266" y="60" fill="${C_MUTED}" font-size="12.2">多品牌 GPU / NPU 割裂，排队与闲置并存</text>

          <path d="M 88 274 C 242 274, 308 362, 448 380 L 448 450 C 294 434, 230 396, 88 396 Z" fill="url(#ribbonLoss)"/>
          <path d="M 88 334 C 238 334, 304 402, 438 416" fill="none" stroke="${C_MUTED}" stroke-width="1.1" stroke-dasharray="3 4" marker-end="url(#arrowSlate)"/>
          <text x="288" y="438" fill="${C_SLATE}" font-size="13.6" font-weight="700">瓶颈二：百 GB 冷启动拥塞与商业结算缺位</text>
          <text x="288" y="456" fill="${C_MUTED}" font-size="12.2">缺国密防拷、安全网关与自动化复式账簿</text>

          <!-- 中央窄门与破晓放大光束 -->
          <path d="M 88 206 C 245 206, 340 232, 460 235 L 460 265 C 340 268, 245 274, 88 274 Z" fill="url(#ribbonMain)"/>
          ${streamlines}
          <path d="M 482 235 C 550 235, 584 168, 646 158 L 646 342 C 584 332, 550 265, 482 265 Z" fill="url(#ribbonMain)" fill-opacity="0.92"/>
          ${outStreamlines}

          <line x1="428" y1="214" x2="428" y2="278" stroke="${C_WARN}" stroke-width="1.2" stroke-dasharray="2 2"/>
          <text x="422" y="216" text-anchor="end" fill="${C_WARN}" font-size="23" font-weight="700">&lt; 10%</text>
          <text x="422" y="196" text-anchor="end" fill="${C_MUTED}" font-size="12.2" font-weight="600">散件拼凑最终投产率</text>

          <g filter="url(#artFloat)">
            <rect x="455" y="126" width="32" height="248" rx="16" fill="#FFFFFF" stroke="${C_LINE}" stroke-width="1.2"/>
            <rect x="460" y="134" width="22" height="232" rx="11" fill="url(#glassCore)"/>
            <line x1="471" y1="148" x2="471" y2="352" stroke="${C_CYN}" stroke-width="1.5" stroke-dasharray="3 4"/>
            <circle cx="471" cy="250" r="5.5" fill="${C_CYN}"/>
          </g>
          <text x="471" y="112" text-anchor="middle" fill="${C_PRI}" font-size="12.8" font-weight="700" letter-spacing="0.05em">破晓石 2.0 四位一体底座</text>

          <line x1="647" y1="150" x2="647" y2="350" stroke="${C_PRI}" stroke-width="2.2"/>
          ${leaderNote(647, 186, 684, "left", C_PRI, "OUTCOME 01", "异构算力利用率 +40%", "多芯池化与潮汐借用")}
          ${leaderNote(647, 250, 684, "left", C_CYN, "OUTCOME 02", "最快 0.5 天私有化极速交付", "P2P 预热与国密防拷")}
          ${leaderNote(647, 314, 684, "left", C_ACC, "OUTCOME 03", "卡时 + Token 自动出账", "安全网关与独立账簿")}
        `);
      }
    },

    /* 3. 公司介绍 (1/2)：破晓双脉解耦母线与跨代际异构晶圆矩阵（去圆表盘同质化） */
    "xinchuang-ecosystem-orbit": {
      name: "破晓双脉解耦母线与全栈国际/国产异构晶圆矩阵（公司基因）",
      render() {
        const topDies = [
          { x: 170, color: C_PRI, name: "NVIDIA 全系 GPU", sub: "Hopper / Ada / Ampere" },
          { x: 450, color: C_CYN, name: "华为昇腾 Ascend", sub: "910B / 310P 原生适配" },
          { x: 730, color: C_ACC, name: "海光 DCU / 沐曦", sub: "国产加速芯标准池化" }
        ];
        const botPillars = [
          { x: 260, tag: "XINCHUANG OS", title: "麒麟 · 统信 · openEuler", sub: "全栈国产操作系统原生兼容" },
          { x: 640, tag: "CRYPTO & AIR-GAP", title: "密文防拷 · 零公网离线包", sub: "满足等保、密评与信创验收" }
        ];

        return wrapArt(`
          <!-- 顶部坐标基准线 -->
          <line x1="64" y1="38" x2="836" y2="38" stroke="${C_LINE}" stroke-width="1"/>
          <text x="64" y="25" fill="${C_MUTED}" font-size="12.2" font-family="JetBrains Mono, monospace" font-weight="600">MULTI-SILICON ABSTRACTION MATRIX · 跨品牌硬件无绑定适配</text>

          <!-- 上排三枚精密硅晶圆封装体 -->
          ${topDies
            .map(
              (d) => `
              ${precisionWaferDie(d.x, 112, 62, d.color, d.name, d.sub)}
              <line x1="${d.x}" y1="186" x2="${d.x}" y2="246" stroke="${d.color}" stroke-width="1.8" marker-end="url(#arrowPri)"/>
            `
            )
            .join("")}

          <!-- 中央：破晓双脉软硬解耦自研内核母线（非圆盘专属硬件总线造型） -->
          <g filter="url(#artFloat)">
            <rect x="76" y="248" width="748" height="72" rx="14" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.5"/>
            <rect x="84" y="255" width="732" height="58" rx="10" fill="url(#glassCore)"/>
            ${dawnCapsules(126, 284, 30)}
            <text x="164" y="279" fill="#FFFFFF" font-size="16" font-weight="700">破晓石云原生中立自研内核（软硬解耦 · 零单一厂商锁定）</text>
            <text x="164" y="299" fill="#E2E8F0" font-size="12.8">统一容器调度器 · 统一卡级遥测归一 · 统一 P2P 预热存储 · 统一安全网关</text>
            <text x="792" y="289" text-anchor="end" fill="${C_CYN}" font-size="12.2" font-family="JetBrains Mono, monospace" font-weight="700">OPEN HAL v2.0</text>
          </g>

          <!-- 下排：全信创操作系统与国密离线交付基座 -->
          ${botPillars
            .map(
              (b) => `
              <line x1="${b.x}" y1="320" x2="${b.x}" y2="372" stroke="${C_SLATE}" stroke-width="1.5" stroke-dasharray="3 3" marker-end="url(#arrowSlate)"/>
              <line x1="${b.x - 130}" y1="378" x2="${b.x + 130}" y2="378" stroke="${C_PRI}" stroke-width="2"/>
              <text x="${b.x}" y="400" text-anchor="middle" fill="${C_PRI}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.08em">${esc(b.tag)}</text>
              <text x="${b.x}" y="423" text-anchor="middle" fill="${C_INK}" font-size="15" font-weight="700">${esc(b.title)}</text>
              <text x="${b.x}" y="444" text-anchor="middle" fill="${C_MUTED}" font-size="12.8">${esc(b.sub)}</text>
            `
            )
            .join("")}
        `);
      }
    },

    /* 4. 公司实力：400 卡双中心仪表环与带量纲坐标的百亿 Token 吞吐曲线 */
    "dual-cluster-pulse": {
      name: "400 卡双中心精密仪表星环与百亿 Token 谐波图",
      render() {
        return wrapArt(`
          <g filter="url(#artFloat)">
            <circle cx="204" cy="192" r="102" fill="#FFFFFF" stroke="${C_LINE}" stroke-width="1.3"/>
          </g>
          ${polarTicks(204, 192, 85, 93, 40, C_PRI, 0.75)}
          <circle cx="204" cy="192" r="75" fill="none" stroke="#E2E8F0" stroke-width="4.5"/>
          <circle cx="204" cy="192" r="75" fill="none" stroke="${C_PRI}" stroke-width="4.5" stroke-dasharray="400 90" stroke-linecap="round"/>
          <text x="204" y="175" text-anchor="middle" fill="${C_PRI}" font-size="11.2" font-weight="600" letter-spacing="0.06em">ZONE A · 生产一区</text>
          <text x="204" y="201" text-anchor="middle" fill="${C_INK}" font-size="25" font-weight="700">200 NPU</text>
          <text x="204" y="221" text-anchor="middle" fill="${C_MUTED}" font-size="10.8">华为昇腾 910 · 统一池化</text>

          <g filter="url(#artFloat)">
            <circle cx="696" cy="192" r="102" fill="#FFFFFF" stroke="${C_LINE}" stroke-width="1.3"/>
          </g>
          ${polarTicks(696, 192, 85, 93, 40, C_ACC, 0.75)}
          <circle cx="696" cy="192" r="75" fill="none" stroke="#E2E8F0" stroke-width="4.5"/>
          <circle cx="696" cy="192" r="75" fill="none" stroke="${C_ACC}" stroke-width="4.5" stroke-dasharray="415 80" stroke-linecap="round"/>
          <text x="696" y="175" text-anchor="middle" fill="${C_ACC}" font-size="11.2" font-weight="600" letter-spacing="0.06em">ZONE B · 生产二区</text>
          <text x="696" y="201" text-anchor="middle" fill="${C_INK}" font-size="25" font-weight="700">200 NPU</text>
          <text x="696" y="221" text-anchor="middle" fill="${C_MUTED}" font-size="10.8">32 卡 PD 分离在线</text>

          <line x1="306" y1="188" x2="382" y2="188" stroke="${C_PRI}" stroke-width="1.5"/>
          <line x1="306" y1="195" x2="382" y2="195" stroke="${C_CYN}" stroke-width="2.2"/>
          <line x1="518" y1="188" x2="594" y2="188" stroke="${C_ACC}" stroke-width="1.5"/>
          <line x1="518" y1="195" x2="594" y2="195" stroke="${C_CYN}" stroke-width="2.2"/>

          <g filter="url(#artFloat)">
            <circle cx="450" cy="192" r="66" fill="url(#glassCore)"/>
            <circle cx="450" cy="192" r="57" fill="none" stroke="${C_CYN}" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="3 3"/>
            <text x="450" y="187" text-anchor="middle" fill="#FFFFFF" font-size="20" font-weight="700">400 卡</text>
            <text x="450" y="207" text-anchor="middle" fill="${C_CYN}" font-size="12.8" font-weight="700">超百 P 统一池化</text>
            <text x="450" y="226" text-anchor="middle" fill="#F1F5F9" font-size="12.8" font-weight="500">7×24 小时零重大故障</text>
          </g>

          <!-- 下半：带 Y 轴量纲刻度与时间基准的生产吞吐曲线 -->
          <g transform="translate(0, 12)">
            <line x1="102" y1="336" x2="102" y2="448" stroke="${C_INK}" stroke-width="1.3"/>
            <line x1="102" y1="352" x2="824" y2="352" stroke="#E2E8F0" stroke-width="0.9" stroke-dasharray="3 4"/>
            <line x1="102" y1="400" x2="824" y2="400" stroke="#E2E8F0" stroke-width="0.9" stroke-dasharray="3 4"/>
            <line x1="102" y1="448" x2="824" y2="448" stroke="${C_INK}" stroke-width="1.3"/>
            <text x="92" y="356" text-anchor="end" fill="${C_MUTED}" font-size="11.8" font-family="JetBrains Mono, monospace">10B</text>
            <text x="92" y="404" text-anchor="end" fill="${C_MUTED}" font-size="11.8" font-family="JetBrains Mono, monospace">5B</text>
            <text x="92" y="451" text-anchor="end" fill="${C_MUTED}" font-size="11.8" font-family="JetBrains Mono, monospace">0</text>
            ${[0, 1, 2, 3, 4, 5, 6]
              .map((i) => {
                const x = 102 + i * 120;
                return `<line x1="${x}" y1="448" x2="${x}" y2="454" stroke="${C_MUTED}" stroke-width="1.1"/>
                        <text x="${x}" y="468" text-anchor="middle" fill="${C_MUTED}" font-size="11.8" font-family="JetBrains Mono, monospace">D-${
                  (6 - i) * 5
                }</text>`;
              })
              .join("")}

            <path d="M 102 440 C 176 434, 232 412, 300 418 C 368 424, 422 380, 492 374 C 562 368, 622 400, 696 380 C 752 366, 790 358, 824 362" fill="none" stroke="${C_ACC}" stroke-width="1.5" stroke-dasharray="4 3"/>
            <path d="M 102 448 C 170 442, 222 402, 290 408 C 358 414, 410 344, 480 338 C 550 332, 602 384, 672 362 C 734 344, 782 334, 824 338 L 824 448 Z" fill="url(#ribbonMain)" fill-opacity="0.16"/>
            <path d="M 102 448 C 170 442, 222 402, 290 408 C 358 414, 410 344, 480 338 C 550 332, 602 384, 672 362 C 734 344, 782 334, 824 338" fill="none" stroke="url(#ribbonMain)" stroke-width="2.8" stroke-linecap="round"/>

            <line x1="480" y1="338" x2="480" y2="448" stroke="${C_CYN}" stroke-width="1" stroke-dasharray="2 3"/>
            <circle cx="480" cy="338" r="6" fill="${C_CYN}" fill-opacity="0.22"/>
            <circle cx="480" cy="338" r="3.4" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="2"/>
            <text x="480" y="318" text-anchor="middle" fill="${C_INK}" font-size="14.9" font-weight="700">月均 100 亿+ 商业 Token 线上吞吐  ·  生产网关健康度 &gt; 97%</text>
          </g>
        `);
      }
    },

    /* 5. 产品全貌 (1/2)：纯粹 3D 等轴光学微结构三叠层（去除板面 2D 白椭圆贴纸，纯几何内芯 + 外置对齐引注） */
    "three-engines-iso": {
      name: "核心能力三叠层纯粹等轴光学协同图（产品全貌）",
      render() {
        const waferGrid = [];
        for (let r = -1; r <= 1; r += 1) {
          for (let c = -1; c <= 1; c += 1) {
            const cx = 445 + (c - r) * 32;
            const cy = 410 + (c + r) * 11.5;
            waferGrid.push(
              `<polygon points="${cx},${cy - 7} ${cx + 20},${cy} ${cx},${cy + 7} ${cx - 20},${cy}" fill="${C_PRI}" fill-opacity="0.20" stroke="${C_PRI}" stroke-width="0.9"/>`
            );
          }
        }
        return wrapArt(`
          <ellipse cx="445" cy="500" rx="210" ry="32" fill="#0F172A" fill-opacity="0.04"/>
          <rect x="442" y="70" width="6" height="390" rx="3" fill="url(#beamVert)"/>

          <!-- 底层：Rune Compute 异构算力晶圆层 -->
          ${isoSlab(445, 410, 226, 74, 15, "glassBlue", C_PRI, 6)}
          <g>${waferGrid.join("")}</g>

          <!-- 层间双向光脉冲耦合柱 -->
          <line x1="312" y1="382" x2="312" y2="316" stroke="${C_CYN}" stroke-width="1.5" stroke-dasharray="3 4" marker-end="url(#arrowCyn)"/>
          <line x1="578" y1="382" x2="578" y2="316" stroke="${C_CYN}" stroke-width="1.5" stroke-dasharray="3 4" marker-end="url(#arrowCyn)"/>

          <!-- 中层：魔哈 Moha 私域资产与国密晶核层 -->
          ${isoSlab(445, 272, 226, 74, 15, "glassEmerald", C_CYN, 6)}
          <polygon points="445,244 522,272 445,300 368,272" fill="${C_CYN}" fill-opacity="0.16" stroke="${C_SEC}" stroke-width="1.3"/>
          <polygon points="445,256 486,272 445,288 404,272" fill="url(#glassCore)"/>
          <circle cx="445" cy="272" r="4" fill="${C_CYN}"/>

          <line x1="312" y1="244" x2="312" y2="178" stroke="${C_ACC}" stroke-width="1.5" stroke-dasharray="3 4" marker-end="url(#arrowAcc)"/>
          <line x1="578" y1="244" x2="578" y2="178" stroke="${C_ACC}" stroke-width="1.5" stroke-dasharray="3 4" marker-end="url(#arrowAcc)"/>

          <!-- 顶层：AIRouter 模型安全网关与计量透镜层 -->
          ${isoSlab(445, 134, 226, 74, 15, "glassViolet", C_ACC, 6)}
          <ellipse cx="445" cy="134" rx="76" ry="26" fill="none" stroke="${C_ACC}" stroke-width="1.2" stroke-opacity="0.55"/>
          <ellipse cx="445" cy="134" rx="40" ry="14" fill="${C_ACC}" fill-opacity="0.16" stroke="${C_ACC}" stroke-width="1.4"/>
          <path d="M 380 134 Q 412 118 445 134 T 510 134" fill="none" stroke="${C_CYN}" stroke-width="2"/>
          <circle cx="445" cy="134" r="4.5" fill="${C_ACC}"/>

          <!-- 左右两侧纯粹水平建筑引注（彻底消除 3D 板面贴 2D 白椭圆遮罩） -->
          ${leaderNote(604, 122, 654, "left", C_ACC, "ENGINE 03 · AIRouter", "大模型安全网关与计费", "双协议容灾 · 敏感词护栏 · Token 账簿")}
          ${leaderNote(286, 266, 232, "right", C_SEC, "ENGINE 02 · 魔哈 Moha", "私域模型社区与密文防拷", "四维资产托管 · 内存态即时解密")}
          ${leaderNote(604, 404, 654, "left", C_PRI, "ENGINE 01 · Rune Compute", "异构算力调度与训推引擎", "英伟达+国产芯池化 · P2P 极速预热")}
          ${leaderNote(286, 404, 232, "right", C_SLATE, "UNIFIED FOUNDATION", "单一身份 · 配额 · 复式账簿", "一套私有化底座替代 7~8 套散件")}
        `);
      }
    },

    /* 6. 产品全貌 (2/2)：五端解耦微缩视窗与统一安全母线（收敛为双主色 + 钛墨灰，消除五色彩虹感） */
    "five-portals-arc": {
      name: "使用侧与运营侧五端解耦精密徽章星轨图",
      render() {
        const medallion = (cx, cy, color, code, title, sub, glyphSvg) => `
          <g filter="url(#artFloat)">
            <circle cx="${cx}" cy="${cy}" r="54" fill="#FFFFFF" stroke="${color}" stroke-width="1.6"/>
            <circle cx="${cx}" cy="${cy}" r="46" fill="${color}" fill-opacity="0.04" stroke="${color}" stroke-opacity="0.22" stroke-width="0.9" stroke-dasharray="3 3"/>
            <g transform="translate(${cx - 14}, ${cy - 34})" style="color:${color};">${glyphSvg}</g>
            <text x="${cx}" y="${cy + 7}" text-anchor="middle" fill="${color}" font-size="11.8" font-weight="600" letter-spacing="0.1em">${esc(
          code
        )}</text>
            <text x="${cx}" y="${cy + 24}" text-anchor="middle" fill="${C_INK}" font-size="14.2" font-weight="700">${esc(
          title
        )}</text>
          </g>
          <text x="${cx}" y="${cy + 74}" text-anchor="middle" fill="${C_MUTED}" font-size="12.2">${esc(sub)}</text>
        `;

        const gPortal = '<rect x="2" y="4" width="24" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="2" y1="9" x2="26" y2="9" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="14.5" r="2" fill="currentColor"/><line x1="13" y1="14.5" x2="22" y2="14.5" stroke="currentColor" stroke-width="1.4"/>';
        const gConsole = '<rect x="2" y="4" width="24" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 10l3.5 2.5L7 15M13 15h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
        const gBoss = '<circle cx="14" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M14 12l4.5-3.5M14 4v3M6 12h3M19 12h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';
        const gBilling = '<rect x="4" y="3" width="20" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 8h12M8 12h8M8 16h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';
        const gTwin = '<path d="M14 3l9 5v8l-9 5-9-5V8l9-5z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M14 13l9-5M14 13L5 8M14 13v8" stroke="currentColor" stroke-width="1.4"/>';

        return wrapArt(`
          <line x1="56" y1="272" x2="844" y2="272" stroke="${C_LINE}" stroke-width="1" stroke-dasharray="3 5"/>
          <path d="M 120 128 Q 450 238 780 128" fill="none" stroke="${C_PRI}" stroke-width="1.2" stroke-dasharray="3 5"/>
          <path d="M 120 408 Q 450 298 780 408" fill="none" stroke="${C_ACC}" stroke-width="1.2" stroke-dasharray="3 5"/>

          <line x1="276" y1="172" x2="376" y2="246" stroke="${C_PRI}" stroke-width="1.5" stroke-opacity="0.55"/>
          <line x1="624" y1="172" x2="524" y2="246" stroke="${C_CYN}" stroke-width="1.5" stroke-opacity="0.55"/>
          <line x1="176" y1="350" x2="356" y2="296" stroke="${C_ACC}" stroke-width="1.5" stroke-opacity="0.55"/>
          <line x1="450" y1="362" x2="450" y2="300" stroke="${C_PRI}" stroke-width="1.5" stroke-opacity="0.55"/>
          <line x1="724" y1="350" x2="544" y2="296" stroke="${C_SLATE}" stroke-width="1.5" stroke-opacity="0.55"/>

          <g filter="url(#artFloat)">
            <rect x="196" y="244" width="508" height="56" rx="28" fill="url(#glassCore)"/>
            ${dawnCapsules(232, 272, 22)}
            <text x="466" y="269" text-anchor="middle" fill="#FFFFFF" font-size="14.2" font-weight="700">统一身份认证 (IAM)  ·  安全接入网关  ·  机构级 OEM 品牌引擎</text>
            <text x="466" y="287" text-anchor="middle" fill="#E2E8F0" font-size="12.2">OIDC / OAuth2 单点贯通五端  ·  开发者自服务与全局运营账务权限严格隔离</text>
          </g>

          <text x="450" y="34" text-anchor="middle" fill="${C_PRI}" font-size="12.2" font-weight="600" letter-spacing="0.14em">SELF-SERVICE · 敏捷使用与生态门户侧</text>
          ${medallion(276, 118, C_PRI, "PORTAL", "公开服务门户", "品牌定制 · 模型广场与套餐选购", gPortal)}
          ${medallion(624, 118, C_CYN, "CONSOLE", "租户研发工作台", "一键训推 · 资产协作与模型评测", gConsole)}

          ${medallion(176, 404, C_ACC, "BOSS", "全局运营中心", "多集群配额与网关渠道治理", gBoss)}
          ${medallion(450, 416, C_PRI, "BILLING", "独立结算中心", "卡时+Token 定价与复式账簿", gBilling)}
          ${medallion(724, 404, C_SLATE, "3D TWIN", "机房数字孪生", "机柜整机与加速卡三维遥测", gTwin)}
        `);
      }
    },

    /* 7. 整体架构：传统横向四层平面精密架构图 + 左右双纵贯体系（极简高阶灰蓝双色收敛，凸显能力且防透方案） */
    "four-layer-iso": {
      name: "破晓石 2.0 传统横向四层平面架构与双纵贯保障图",
      render() {
        const layers = [
          {
            y: 54, h: 84, bar: C_SLATE, dark: false,
            code: "L4 · 门户生态", name: "五端与开放生态", sub: "机构级 OEM 定制",
            items: [
              ["对外服务门户", "模型广场 · 套餐选购"],
              ["研发工作台", "一站式训推协作"],
              ["全局运营中心", "多集群资源治理"],
              ["结算与 3D 孪生", "账务与机房可视"]
            ]
          },
          {
            y: 168, h: 88, bar: C_CYN, dark: true,
            code: "L3 · 核心产品", name: "六大产品与商业化", sub: "破晓石核心差异能力",
            items: [
              ["RuneBox 开发机", "SSH 直连 · 持久快照"],
              ["魔哈 AI 社区", "四维资产 · 魔空间"],
              ["AIRouter 网关", "套餐限速 · 充值券"],
              ["独立结算中心", "卡时+Token 自动出账"]
            ]
          },
          {
            y: 286, h: 84, bar: C_CYN, dark: false,
            code: "L2 · 池化加速", name: "资源池与推理加速", sub: "高利用率 · 低延迟",
            items: [
              ["多资源池治理", "独占 · 分片 · 潮汐"],
              ["多卡协同调度", "同步拉起 · 闲时回填"],
              ["PD 分池加速", "双生态长文提速"],
              ["百 GB 极速预热", "高速分发 · 秒级起服"]
            ]
          },
          {
            y: 400, h: 84, bar: C_PRI, dark: false,
            code: "L1 · 异构底座", name: "多元智算基础设施", sub: "不绑芯片 · 统一纳管",
            items: [
              ["NVIDIA 全系 GPU 集群", "整卡与虚拟切分原生支持"],
              ["华为昇腾与国产加速卡", "昇腾 · 海光 · 沐曦统一池化"],
              ["高速互联与持久化存储", "无损互联 · 共享盘与快照存储"]
            ]
          }
        ];

        const renderDeck = (ly) => {
          const x = 158;
          const w = 816;
          const n = ly.items.length;
          const gap = 10;
          const startX = x + 178;
          const availW = w - 192;
          const cardW = (availW - gap * (n - 1)) / n;
          const cards = ly.items
            .map(([t, s], idx) => {
              const cx = startX + idx * (cardW + gap);
              const cy = ly.y + 13;
              const ch = ly.h - 26;
              return `
                <rect x="${cx.toFixed(1)}" y="${cy}" width="${cardW.toFixed(1)}" height="${ch}" rx="8" fill="#FFFFFF" fill-opacity="${
                  ly.dark ? "0.14" : "1"
                }" stroke="${ly.dark ? "#E2E8F0" : "#CBD5E1"}" stroke-opacity="${ly.dark ? "0.42" : "1"}" stroke-width="1.1"/>
                <text x="${(cx + cardW / 2).toFixed(1)}" y="${cy + ch * 0.44}" text-anchor="middle" fill="${
                  ly.dark ? "#FFFFFF" : C_INK
                }" font-size="13.2" font-weight="700">${esc(t)}</text>
                <text x="${(cx + cardW / 2).toFixed(1)}" y="${cy + ch * 0.78}" text-anchor="middle" fill="${
                  ly.dark ? "#E2E8F0" : C_SLATE
                }" font-size="11.5" font-weight="${ly.dark ? "500" : "400"}">${esc(s)}</text>`;
            })
            .join("");

          return `
            <g filter="url(#artFloat)">
              <rect x="${x}" y="${ly.y}" width="${w}" height="${ly.h}" rx="12" fill="${
                ly.dark ? "url(#glassCore)" : "#F8FAFC"
              }" stroke="${ly.dark ? C_PRI : "#CBD5E1"}" stroke-opacity="${ly.dark ? "0.55" : "0.9"}" stroke-width="1.2"/>
              ${
                ly.dark
                  ? `<rect x="${x + 5}" y="${ly.y + 5}" width="${w - 10}" height="${ly.h - 10}" rx="8" fill="none" stroke="${C_CYN}" stroke-opacity="0.26" stroke-width="1"/>`
                  : `<rect x="${x}" y="${ly.y + 14}" width="3" height="${ly.h - 28}" rx="1.5" fill="${ly.bar}"/>`
              }
            </g>
            <text x="${x + 16}" y="${ly.y + 24}" fill="${ly.dark ? "#67E8F9" : ly.bar}" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="700" letter-spacing="0.04em">${esc(ly.code)}</text>
            <text x="${x + 16}" y="${ly.y + 47}" fill="${ly.dark ? "#FFFFFF" : C_INK}" font-size="14" font-weight="700">${esc(ly.name)}</text>
            <text x="${x + 16}" y="${ly.y + 68}" fill="${ly.dark ? "#F1F5F9" : C_SLATE}" font-size="11.5" font-weight="${ly.dark ? "500" : "400"}">${esc(ly.sub)}</text>
            ${cards}
          `;
        };

        const renderPillar = (x, accent, tag, title, bullets) => `
          <g filter="url(#artFloat)">
            <rect x="${x}" y="54" width="114" height="430" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-opacity="0.9" stroke-width="1.2"/>
            <line x1="${x + 24}" y1="54" x2="${x + 90}" y2="54" stroke="${accent}" stroke-width="2.6" stroke-linecap="round"/>
          </g>
          <text x="${x + 57}" y="78" text-anchor="middle" fill="${accent}" font-size="11.2" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.06em">${esc(tag)}</text>
          <text x="${x + 57}" y="102" text-anchor="middle" fill="${C_INK}" font-size="13.2" font-weight="700">${esc(title)}</text>
          <line x1="${x + 16}" y1="116" x2="${x + 98}" y2="116" stroke="#E2E8F0" stroke-width="1"/>
          ${bullets
            .map(
              ([bt, bs], i) => `
              <rect x="${x + 10}" y="${132 + i * 86}" width="94" height="70" rx="8" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
              <text x="${x + 57}" y="${162 + i * 86}" text-anchor="middle" fill="${C_INK}" font-size="12.4" font-weight="700">${esc(bt)}</text>
              <text x="${x + 57}" y="${184 + i * 86}" text-anchor="middle" fill="${C_MUTED}" font-size="11">${esc(bs)}</text>`
            )
            .join("")}
        `;

        return wrapArt(`
          ${renderPillar(28, C_PRI, "SECURITY", "全域安全", [
            ["多租户隔离", "三级配额边界"],
            ["模型防拷", "国密防外泄"],
            ["统一鉴权", "全链路审计"],
            ["专有合规", "纯内网离线"]
          ])}
          ${renderPillar(990, C_CYN, "RELIABILITY", "全景运维", [
            ["3D 孪生", "机房实时可视"],
            ["健康巡检", "故障秒级隔离"],
            ["断网自治", "集群本地闭环"],
            ["高优保障", "SLA 稳态交付"]
          ])}

          ${layers.map(renderDeck).join("")}

          <!-- 层间垂直双向协同通道（克制灰蓝） -->
          ${[138, 256, 370]
            .map(
              (cy) => `
              <line x1="562" y1="${cy + 3}" x2="562" y2="${cy + 25}" stroke="${C_SLATE}" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#arrowSlate)"/>
              <line x1="712" y1="${cy + 27}" x2="712" y2="${cy + 5}" stroke="${C_PRI}" stroke-opacity="0.72" stroke-width="1.6" marker-end="url(#arrowPri)"/>`
            )
            .join("")}
        `);
      }
    },

    /* 8. 解决问题：带 Y 轴量纲基准的散件拼凑 vs 晓石一体化 TCO 双曲线图 */
    "architecture-tco-curve": {
      name: "开源散件拼凑 vs 破晓石原生闭环 TCO 与周期双曲线图",
      render() {
        return wrapArt(`
          <line x1="104" y1="90" x2="104" y2="440" stroke="${C_INK}" stroke-width="1.5"/>
          <line x1="104" y1="440" x2="824" y2="440" stroke="${C_INK}" stroke-width="1.5"/>
          ${[
            [160, "100%"],
            [230, "75%"],
            [300, "50%"],
            [370, "25%"]
          ]
            .map(
              ([y, lbl]) =>
                `<line x1="104" y1="${y}" x2="814" y2="${y}" stroke="#E2E8F0" stroke-width="0.9" stroke-dasharray="3 5"/>
                 <text x="94" y="${y + 4}" text-anchor="end" fill="${C_MUTED}" font-size="11.8" font-family="JetBrains Mono, monospace">${lbl}</text>`
            )
            .join("")}
          ${[
            [104, "立项启动"],
            [278, "最快 0.5 天"],
            [456, "第 6 个月"],
            [634, "第 12 个月"],
            [808, "第 24 个月"]
          ]
            .map(
              ([x, t]) =>
                `<line x1="${x}" y1="440" x2="${x}" y2="447" stroke="${C_SLATE}" stroke-width="1.2"/>
                 <text x="${x}" y="466" text-anchor="middle" fill="${C_MUTED}" font-size="12.2" font-weight="600">${esc(t)}</text>`
            )
            .join("")}
          <text x="104" y="70" fill="${C_INK}" font-size="13.6" font-weight="700">累计建设与长期运维总拥有成本 (TCO 相对指数)</text>
          <text x="808" y="70" text-anchor="end" fill="${C_MUTED}" font-size="12.2">对比自建 7~8 套开源散件方案测算</text>

          <path d="M 104 416 C 244 370, 434 250, 808 112 L 808 324 C 524 332, 278 352, 278 352 C 228 376, 168 404, 104 416 Z" fill="url(#ribbonMain)" fill-opacity="0.12"/>

          <!-- 上曲线：散件拼凑 -->
          <path d="M 104 416 C 244 370, 434 250, 804 114" fill="none" stroke="${C_WARN}" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#arrowWarn)"/>
          <circle cx="324" cy="318" r="4" fill="#FFFFFF" stroke="${C_WARN}" stroke-width="2"/>
          <text x="324" y="298" text-anchor="middle" fill="${C_WARN}" font-size="12.2" font-weight="600">异构监控与账号打通二开</text>
          <circle cx="564" cy="212" r="4" fill="#FFFFFF" stroke="${C_WARN}" stroke-width="2"/>
          <text x="552" y="190" text-anchor="end" fill="${C_WARN}" font-size="12.2" font-weight="600">升级兼容踩坑 · 月底人工对账</text>
          <text x="800" y="96" text-anchor="end" fill="${C_WARN}" font-size="13.6" font-weight="700">开源散件拼凑（周期 9~12 个月）</text>

          <!-- 下曲线：晓石一体化 -->
          <path d="M 104 416 C 168 404, 228 376, 278 352 C 454 338, 624 330, 804 324" fill="none" stroke="url(#ribbonMain)" stroke-width="3.4" stroke-linecap="round" marker-end="url(#arrowCyn)"/>
          <line x1="278" y1="352" x2="278" y2="440" stroke="${C_PRI}" stroke-width="1.2" stroke-dasharray="3 3"/>
          <circle cx="278" cy="352" r="6" fill="${C_CYN}" fill-opacity="0.22"/>
          <circle cx="278" cy="352" r="3.6" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="2"/>
          <text x="290" y="374" fill="${C_INK}" font-size="13.6" font-weight="700">最快 0.5 天全栈私有化交付就绪</text>
          <text x="290" y="392" fill="${C_MUTED}" font-size="12.2">离线包开箱即用：调度 + 资产仓 + 网关 + 账簿</text>
          <text x="800" y="350" text-anchor="end" fill="${C_PRI}" font-size="13.6" font-weight="700">破晓石 2.0 四位一体底座</text>

          <line x1="748" y1="140" x2="748" y2="318" stroke="${C_PRI}" stroke-width="1.6"/>
          <circle cx="748" cy="140" r="3.2" fill="${C_PRI}"/>
          <circle cx="748" cy="318" r="3.2" fill="${C_PRI}"/>
          <text x="734" y="226" text-anchor="end" fill="${C_PRI}" font-size="24" font-weight="700">TCO -50%+</text>
          <text x="734" y="246" text-anchor="end" fill="${C_SLATE}" font-size="12.2" font-weight="600">省去 8~10 人专职集成团队</text>
        `);
      }
    }
  });
});
