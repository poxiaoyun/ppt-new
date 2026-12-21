/* ==========================================================================
   晓石 PXS 精密工业级无框矢量绘图引擎 (diagrams.js)
   设计特征：等轴微缩晶圆与电路蚀刻、60 刻度精密仪表盘、多股流光丝带、光学透镜折射与细线引注
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 生成圆周精密刻度线 */
  function polarTicks(cx, cy, rInner, rOuter, count, color, opacityEvery5) {
    const out = [];
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * Math.PI * 2 - Math.PI / 2;
      const isMajor = i % 5 === 0;
      const r1 = isMajor ? rInner - 3 : rInner;
      const r2 = isMajor ? rOuter + 2 : rOuter;
      const x1 = (cx + Math.cos(a) * r1).toFixed(1);
      const y1 = (cy + Math.sin(a) * r1).toFixed(1);
      const x2 = (cx + Math.cos(a) * r2).toFixed(1);
      const y2 = (cy + Math.sin(a) * r2).toFixed(1);
      out.push(
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${
          isMajor ? 1.5 : 0.85
        }" stroke-opacity="${isMajor ? opacityEvery5 || 0.65 : 0.28}" stroke-linecap="round"/>`
      );
    }
    return out.join("");
  }

  /* 生成等轴菱形层板上的精密网格蚀刻线 (Isometric Etched Micro-Grid) */
  function isoGridLines(cx, cy, rx, ry, steps, strokeColor, opacity) {
    const lines = [];
    for (let i = 1; i < steps; i += 1) {
      const t = i / steps;
      // 平行于右上-左下边
      const ax1 = cx - rx * (1 - t);
      const ay1 = cy - ry * t;
      const ax2 = cx + rx * t;
      const ay2 = cy + ry * (1 - t);
      // 平行于左上-右下边
      const bx1 = cx + rx * (1 - t);
      const by1 = cy - ry * t;
      const bx2 = cx - rx * t;
      const by2 = cy + ry * (1 - t);
      lines.push(
        `<line x1="${ax1.toFixed(1)}" y1="${ay1.toFixed(1)}" x2="${ax2.toFixed(1)}" y2="${ay2.toFixed(1)}" stroke="${strokeColor}" stroke-width="0.7" stroke-opacity="${opacity}"/>`,
        `<line x1="${bx1.toFixed(1)}" y1="${by1.toFixed(1)}" x2="${bx2.toFixed(1)}" y2="${by2.toFixed(1)}" stroke="${strokeColor}" stroke-width="0.7" stroke-opacity="${opacity}"/>`
      );
    }
    return lines.join("");
  }

  /* 3D 等轴光学玻璃层板（带立体侧边厚度、内部蚀刻网格、内嵌边线、高光倒角） */
  function isoSlab(cx, cy, rx, ry, depth, fillGrad, strokeColor, gridSteps) {
    const top = `${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`;
    const innerScale = 0.88;
    const irx = (rx * innerScale).toFixed(1);
    const iry = (ry * innerScale).toFixed(1);
    const innerDiamond = `${cx},${(cy - iry).toFixed(1)} ${(cx + Number(irx)).toFixed(1)},${cy} ${cx},${(
      cy + Number(iry)
    ).toFixed(1)} ${(cx - Number(irx)).toFixed(1)},${cy}`;
    const sideL = `${cx - rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + depth} ${cx - rx},${cy + depth}`;
    const sideR = `${cx},${cy + ry} ${cx + rx},${cy} ${cx + rx},${cy + depth} ${cx},${cy + ry + depth}`;
    return `
      <g filter="url(#artFloat)">
        <polygon points="${sideL}" fill="${strokeColor}" fill-opacity="0.20"/>
        <polygon points="${sideR}" fill="${strokeColor}" fill-opacity="0.34"/>
        <line x1="${cx}" y1="${cy + ry}" x2="${cx}" y2="${cy + ry + depth}" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.6"/>
        <polygon points="${top}" fill="url(#${fillGrad})" stroke="${strokeColor}" stroke-width="1.35" stroke-linejoin="round"/>
        ${gridSteps ? isoGridLines(cx, cy, rx * 0.86, ry * 0.86, gridSteps, strokeColor, 0.16) : ""}
        <polygon points="${innerDiamond}" fill="none" stroke="${strokeColor}" stroke-width="0.75" stroke-opacity="0.28" stroke-dasharray="3 3"/>
        <polyline points="${cx - rx + 5},${cy} ${cx},${cy - ry + 2.5} ${cx + rx - 5},${cy}" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-opacity="0.92"/>
        <!-- 四个顶点精密定位靶点 -->
        <circle cx="${cx}" cy="${cy - ry + 7}" r="1.8" fill="${strokeColor}" fill-opacity="0.55"/>
        <circle cx="${cx}" cy="${cy + ry - 7}" r="1.8" fill="${strokeColor}" fill-opacity="0.55"/>
        <circle cx="${cx - rx + 11}" cy="${cy}" r="1.8" fill="${strokeColor}" fill-opacity="0.55"/>
        <circle cx="${cx + rx - 11}" cy="${cy}" r="1.8" fill="${strokeColor}" fill-opacity="0.55"/>
      </g>
    `;
  }

  /* 精致折线/水平细线引出式标注（带双环光靶点与微刻度横线） */
  function leaderNote(dotX, dotY, textX, align, accentColor, monoTag, title, desc, elbowY) {
    const anchor = align === "right" ? "end" : "start";
    const lineEndX = align === "right" ? textX + 8 : textX - 8;
    const targetY = elbowY !== undefined ? elbowY : dotY;
    const kneeX = align === "right" ? lineEndX + 22 : lineEndX - 22;
    const pathD =
      elbowY !== undefined && elbowY !== dotY
        ? `M ${dotX} ${dotY} L ${kneeX} ${targetY} L ${lineEndX} ${targetY}`
        : `M ${dotX} ${dotY} L ${lineEndX} ${targetY}`;

    return `
      <g>
        <path d="${pathD}" fill="none" stroke="${accentColor}" stroke-width="1.15" stroke-opacity="0.62"/>
        <circle cx="${dotX}" cy="${dotY}" r="6.5" fill="${accentColor}" fill-opacity="0.16"/>
        <circle cx="${dotX}" cy="${dotY}" r="3.2" fill="#FFFFFF" stroke="${accentColor}" stroke-width="1.8"/>
        <circle cx="${lineEndX}" cy="${targetY}" r="1.8" fill="${accentColor}"/>
        ${
          monoTag
            ? `<text x="${textX}" y="${targetY - 16}" text-anchor="${anchor}" fill="${accentColor}" font-size="10" font-weight="750" letter-spacing="0.10em">${esc(
                monoTag
              )}</text>`
            : ""
        }
        <text x="${textX}" y="${targetY + 4}" text-anchor="${anchor}" fill="#090E1A" font-size="14.8" font-weight="800" letter-spacing="-0.01em">${esc(
          title
        )}</text>
        ${
          desc
            ? `<text x="${textX}" y="${targetY + 22}" text-anchor="${anchor}" fill="#5B6B82" font-size="11.8" font-weight="450">${esc(
                desc
              )}</text>`
            : ""
        }
      </g>
    `;
  }

  /* 精密硅晶圆封装体组件（含金手指引脚阵列、核心计算矩阵与 HBM 高带宽显存堆叠） */
  function precisionWaferDie(cx, cy, size, color, label, subLabel) {
    const half = size / 2;
    const die = size * 0.52;
    const dHalf = die / 2;
    const pins = [];
    const pinCount = 7;
    for (let i = 0; i < pinCount; i += 1) {
      const offset = -dHalf + (die / (pinCount - 1)) * i;
      pins.push(
        `<line x1="${(cx + offset).toFixed(1)}" y1="${(cy - half - 4).toFixed(1)}" x2="${(cx + offset).toFixed(1)}" y2="${(
          cy - half + 3
        ).toFixed(1)}" stroke="${color}" stroke-width="1.4" stroke-linecap="round"/>`,
        `<line x1="${(cx + offset).toFixed(1)}" y1="${(cy + half - 3).toFixed(1)}" x2="${(cx + offset).toFixed(1)}" y2="${(
          cy + half + 4
        ).toFixed(1)}" stroke="${color}" stroke-width="1.4" stroke-linecap="round"/>`,
        `<line x1="${(cx - half - 4).toFixed(1)}" y1="${(cy + offset).toFixed(1)}" x2="${(cx - half + 3).toFixed(1)}" y2="${(
          cy + offset
        ).toFixed(1)}" stroke="${color}" stroke-width="1.4" stroke-linecap="round"/>`,
        `<line x1="${(cx + half - 3).toFixed(1)}" y1="${(cy + offset).toFixed(1)}" x2="${(cx + half + 4).toFixed(1)}" y2="${(
          cy + offset
        ).toFixed(1)}" stroke="${color}" stroke-width="1.4" stroke-linecap="round"/>`
      );
    }
    const cells = [];
    const cellN = 3;
    const cellGap = die / cellN;
    for (let r = 0; r < cellN; r += 1) {
      for (let c = 0; c < cellN; c += 1) {
        cells.push(
          `<rect x="${(cx - dHalf + c * cellGap + 2).toFixed(1)}" y="${(cy - dHalf + r * cellGap + 2).toFixed(
            1
          )}" width="${(cellGap - 4).toFixed(1)}" height="${(cellGap - 4).toFixed(
            1
          )}" rx="1.8" fill="${color}" fill-opacity="${(r + c) % 2 === 0 ? 0.28 : 0.14}"/>`
        );
      }
    }
    return `
      <g filter="url(#artFloat)">
        <circle cx="${cx}" cy="${cy}" r="${half + 14}" fill="#FFFFFF" fill-opacity="0.82" stroke="${color}" stroke-opacity="0.22" stroke-width="1"/>
        ${pins.join("")}
        <rect x="${cx - half}" y="${cy - half}" width="${size}" height="${size}" rx="12" fill="#FFFFFF" stroke="${color}" stroke-width="1.6"/>
        <rect x="${cx - half + 4}" y="${cy - half + 4}" width="${size - 8}" height="${size - 8}" rx="9" fill="${color}" fill-opacity="0.05" stroke="${color}" stroke-opacity="0.25" stroke-width="0.8"/>
        <rect x="${(cx - dHalf).toFixed(1)}" y="${(cy - dHalf).toFixed(1)}" width="${die.toFixed(1)}" height="${die.toFixed(
          1
        )}" rx="4" fill="#FFFFFF" stroke="${color}" stroke-width="1.2"/>
        ${cells.join("")}
        ${
          label
            ? `<text x="${cx}" y="${cy + half + 28}" text-anchor="middle" fill="#090E1A" font-size="13.5" font-weight="800">${esc(
                label
              )}</text>`
            : ""
        }
        ${
          subLabel
            ? `<text x="${cx}" y="${cy + half + 45}" text-anchor="middle" fill="#64748B" font-size="11">${esc(
                subLabel
              )}</text>`
            : ""
        }
      </g>
    `;
  }

  /* 科学仪器级背景辅助坐标十字准星（极淡，营造工业图纸精密度） */
  function fiducials() {
    const pts = [
      [64, 56],
      [836, 56],
      [64, 504],
      [836, 504],
      [450, 56],
      [450, 504]
    ];
    return pts
      .map(
        ([x, y]) => `
        <g opacity="0.32">
          <line x1="${x - 5}" y1="${y}" x2="${x + 5}" y2="${y}" stroke="#94A3B8" stroke-width="0.9"/>
          <line x1="${x}" y1="${y - 5}" x2="${x}" y2="${y + 5}" stroke="#94A3B8" stroke-width="0.9"/>
        </g>`
      )
      .join("");
  }

  function wrapArt(inner, viewBox) {
    const vb = viewBox || "0 0 900 560";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="晓石精密架构设计图" style="font-family: Inter, 'SF Pro Display', -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif; overflow: visible;">
      <defs>
        <filter id="artFloat" x="-40%" y="-40%" width="180%" height="190%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#0F172A" flood-opacity="0.075"/>
          <feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="#1E5EFF" flood-opacity="0.055"/>
        </filter>
        <filter id="glowSoft" x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="10" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>

        <linearGradient id="glassBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F4F9FF" stop-opacity="0.96"/>
          <stop offset="55%" stop-color="#DBEAFE" stop-opacity="0.84"/>
          <stop offset="100%" stop-color="#BFDBFE" stop-opacity="0.72"/>
        </linearGradient>
        <linearGradient id="glassEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F2FDF8" stop-opacity="0.96"/>
          <stop offset="55%" stop-color="#D1FAE5" stop-opacity="0.84"/>
          <stop offset="100%" stop-color="#A7F3D0" stop-opacity="0.70"/>
        </linearGradient>
        <linearGradient id="glassViolet" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F7F5FF" stop-opacity="0.97"/>
          <stop offset="55%" stop-color="#EDE9FE" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#DDD6FE" stop-opacity="0.72"/>
        </linearGradient>
        <linearGradient id="glassAmber" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFDF5" stop-opacity="0.97"/>
          <stop offset="55%" stop-color="#FEF3C7" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#FDE68A" stop-opacity="0.70"/>
        </linearGradient>
        <linearGradient id="glassCore" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0B132B"/>
          <stop offset="50%" stop-color="#1E3A8A"/>
          <stop offset="100%" stop-color="#4338CA"/>
        </linearGradient>
        <linearGradient id="glassWhite" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.98"/>
          <stop offset="100%" stop-color="#F1F5F9" stop-opacity="0.90"/>
        </linearGradient>

        <linearGradient id="ribbonMain" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#1E5EFF" stop-opacity="0.90"/>
          <stop offset="52%" stop-color="#06B6D4" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#10B981" stop-opacity="0.92"/>
        </linearGradient>
        <linearGradient id="ribbonLoss" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.26"/>
          <stop offset="65%" stop-color="#94A3B8" stop-opacity="0.10"/>
          <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.02"/>
        </linearGradient>
        <linearGradient id="ribbonViolet" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#6344F5" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#06B6D4" stop-opacity="0.88"/>
        </linearGradient>
        <linearGradient id="beamVert" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#06B6D4" stop-opacity="0.04"/>
          <stop offset="50%" stop-color="#1E5EFF" stop-opacity="0.62"/>
          <stop offset="100%" stop-color="#6344F5" stop-opacity="0.04"/>
        </linearGradient>
        <radialGradient id="ambientPool" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.15"/>
          <stop offset="55%" stop-color="#6344F5" stop-opacity="0.065"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </radialGradient>
      </defs>
      ${inner}
    </svg>`;
  }

  const DIAGRAMS = {
    /* 1. 封面主视觉：破晓三叠等轴微缩晶圆与光棱雕塑 */
    "hero-prism": {
      name: "破晓三叠等轴微缩晶圆与光棱雕塑（封面主视觉）",
      render() {
        // 底层 3x3 等轴微缩加速卡晶圆阵列
        const isoChips = [];
        for (let r = -1; r <= 1; r += 1) {
          for (let c = -1; c <= 1; c += 1) {
            const dx = (c - r) * 34;
            const dy = (c + r) * 12.5;
            const cx = 430 + dx;
            const cy = 408 + dy;
            isoChips.push(
              `<polygon points="${cx},${cy - 8} ${cx + 22},${cy} ${cx},${cy + 8} ${cx - 22},${cy}" fill="#1E5EFF" fill-opacity="0.22" stroke="#1E5EFF" stroke-width="0.95"/>`,
              `<polygon points="${cx},${cy - 3.5} ${cx + 10},${cy} ${cx},${cy + 3.5} ${cx - 10},${cy}" fill="#06B6D4" fill-opacity="0.55"/>`
            );
          }
        }

        return wrapArt(`
          <ellipse cx="430" cy="290" rx="330" ry="225" fill="url(#ambientPool)"/>
          <ellipse cx="430" cy="500" rx="205" ry="38" fill="#0F172A" fill-opacity="0.05"/>

          <!-- 外围精密天体轨道环与 60 分度刻度 -->
          <circle cx="430" cy="276" r="214" fill="none" stroke="#CBD5E1" stroke-width="0.85" stroke-dasharray="2 6"/>
          ${polarTicks(430, 276, 198, 205, 60, "#64748B", 0.5)}

          <!-- 中央多股贯穿激光束（主轴 + 四角辅助光纤） -->
          <line x1="362" y1="142" x2="362" y2="410" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="3 4" stroke-opacity="0.65"/>
          <line x1="498" y1="142" x2="498" y2="410" stroke="#818CF8" stroke-width="1.2" stroke-dasharray="3 4" stroke-opacity="0.65"/>
          <rect x="426" y="42" width="8" height="456" rx="4" fill="url(#beamVert)"/>
          <line x1="430" y1="54" x2="430" y2="486" stroke="#38BDF8" stroke-width="1.5" stroke-opacity="0.85"/>

          <!-- 第一层（底）：多元异构算力晶圆阵列板 -->
          ${isoSlab(430, 408, 224, 78, 16, "glassBlue", "#2563EB", 6)}
          <g>${isoChips.join("")}</g>
          <ellipse cx="430" cy="408" rx="36" ry="13" fill="none" stroke="#38BDF8" stroke-width="1.2"/>

          <!-- 第二层（中）：晓石 RUNE AI 2.0 建运一体深海晶核板 -->
          ${isoSlab(430, 274, 204, 72, 20, "glassCore", "#4F46E5", 5)}
          <ellipse cx="430" cy="272" rx="88" ry="31" fill="none" stroke="#60A5FA" stroke-opacity="0.42" stroke-width="1" stroke-dasharray="4 3"/>
          <ellipse cx="430" cy="272" rx="58" ry="21" fill="#38BDF8" fill-opacity="0.18" stroke="#7DD3FC" stroke-width="1.2"/>
          <text x="430" y="276" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="850" letter-spacing="0.08em">RUNE AI 2.0</text>

          <!-- 第三层（顶）：AIRouter 流量透镜与商业账簿层 -->
          ${isoSlab(430, 142, 184, 65, 14, "glassViolet", "#6344F5", 4)}
          <!-- 顶层等轴光学波纹与路由节点 -->
          <ellipse cx="430" cy="142" rx="68" ry="24" fill="none" stroke="#6344F5" stroke-width="1" stroke-opacity="0.45"/>
          <ellipse cx="430" cy="142" rx="38" ry="13.5" fill="#6344F5" fill-opacity="0.12" stroke="#6344F5" stroke-width="1.3"/>
          <path d="M 372 142 Q 401 126 430 142 T 488 142" fill="none" stroke="#06B6D4" stroke-width="1.8"/>
          <circle cx="430" cy="142" r="5" fill="#6344F5"/>
          <circle cx="372" cy="142" r="3" fill="#06B6D4"/>
          <circle cx="488" cy="142" r="3" fill="#06B6D4"/>

          <!-- 贯穿光轴能量脉冲环 -->
          <ellipse cx="430" cy="208" rx="18" ry="6.5" fill="none" stroke="#38BDF8" stroke-width="1.3"/>
          <ellipse cx="430" cy="342" rx="22" ry="8" fill="none" stroke="#60A5FA" stroke-width="1.3"/>
          <circle cx="430" cy="64" r="4.5" fill="#06B6D4" filter="url(#glowSoft)"/>

          <!-- 开放式精密折线引注 -->
          ${leaderNote(558, 130, 636, "left", "#6344F5", "03 · GATEWAY & LEDGER", "AIRouter 流量与复式结算", "直通路由容灾 · 卡时+Token 出账", 112)}
          ${leaderNote(282, 266, 214, "right", "#1E5EFF", "02 · ASSET & GOVERNANCE", "魔哈资产仓与统一身份", "模型系谱版本 · 国密 SM4 防拷", 252)}
          ${leaderNote(584, 398, 636, "left", "#0284C7", "01 · HETEROGENEOUS SILICON", "多元异构算力池化底座", "NVIDIA + 昇腾 · PD 分离与 P2P 预热", 412)}
        `);
      }
    },

    /* 2. 行业背景：多股流线桑基丝带与中央消色差光学棱镜组 */
    "chasm-ribbon": {
      name: "88% 探索浪潮与 <10% 投产窄门的精密流线桑基图",
      render() {
        // 内部风洞式流线纹理
        const streamlines = [-38, -22, -8, 8, 22, 38]
          .map(
            (dy) =>
              `<path d="M 88 ${240 + dy * 2.1} C 235 ${240 + dy * 1.6}, 335 ${250 + dy * 0.32}, 458 ${250 + dy * 0.24}" fill="none" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.45"/>`
          )
          .join("");
        const outStreamlines = [-26, -13, 0, 13, 26]
          .map(
            (dy) =>
              `<path d="M 484 ${250 + dy * 0.35} C 548 ${250 + dy * 0.9}, 584 ${250 + dy * 2.6}, 646 ${250 + dy * 3.1}" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.52"/>`
          )
          .join("");

        return wrapArt(`
          <ellipse cx="470" cy="265" rx="340" ry="195" fill="url(#ambientPool)"/>

          <!-- 左侧精密百分比标尺刻度轴 -->
          <line x1="86" y1="104" x2="86" y2="436" stroke="#0F172A" stroke-width="1.8"/>
          ${[0, 0.25, 0.5, 0.75, 1]
            .map((t) => {
              const y = (104 + t * 332).toFixed(1);
              return `<line x1="78" y1="${y}" x2="86" y2="${y}" stroke="#0F172A" stroke-width="1.3"/>`;
            })
            .join("")}
          <text x="86" y="66" fill="#090E1A" font-size="34" font-weight="850" letter-spacing="-0.03em">88%</text>
          <text x="86" y="87" fill="#5B6B82" font-size="12.2" font-weight="650">企业 AI 试点与探索总洪流</text>

          <!-- 上方耗散支流：异构碎片化 -->
          <path d="M 88 122 C 236 122, 294 68, 452 58 L 452 128 C 308 136, 242 206, 88 206 Z" fill="url(#ribbonLoss)"/>
          <path d="M 88 164 C 240 164, 300 104, 444 92" fill="none" stroke="#64748B" stroke-width="1" stroke-dasharray="3 4" stroke-opacity="0.45"/>
          <circle cx="294" cy="116" r="3" fill="#64748B"/>
          <text x="150" y="64" fill="#475569" font-size="13.2" font-weight="780">耗散一：异构芯片孤岛与算力碎片空转</text>
          <text x="150" y="83" fill="#8C9BB0" font-size="11.5">多代际 GPU/NPU 缺乏统一池化切分，排队与闲置并存</text>

          <!-- 下方耗散支流：工程与结算断裂 -->
          <path d="M 88 274 C 242 274, 308 362, 452 380 L 452 454 C 294 436, 230 396, 88 396 Z" fill="url(#ribbonLoss)"/>
          <path d="M 88 334 C 238 334, 304 402, 444 418" fill="none" stroke="#64748B" stroke-width="1" stroke-dasharray="3 4" stroke-opacity="0.45"/>
          <circle cx="294" cy="378" r="3" fill="#64748B"/>
          <text x="306" y="438" fill="#475569" font-size="13.2" font-weight="780">耗散二：大模型冷启动慢与商业结算缺位</text>
          <text x="306" y="457" fill="#8C9BB0" font-size="11.5">百 GB 权重拉取拥塞、无合规护栏与自动化复式账簿</text>

          <!-- 中央窄门有效光束与风洞内部流线 -->
          <path d="M 88 206 C 245 206, 340 232, 460 235 L 460 265 C 340 268, 245 274, 88 274 Z" fill="url(#ribbonMain)"/>
          ${streamlines}

          <!-- 右侧经晓石光学棱镜组放大后的高相干生产光束 -->
          <path d="M 482 235 C 550 235, 584 168, 646 158 L 646 342 C 584 332, 550 265, 482 265 Z" fill="url(#ribbonMain)" fill-opacity="0.92"/>
          ${outStreamlines}

          <!-- 窄门瓶颈读数标注 -->
          <line x1="428" y1="214" x2="428" y2="278" stroke="#E11D48" stroke-width="1.2" stroke-dasharray="2 2"/>
          <text x="422" y="216" text-anchor="end" fill="#E11D48" font-size="24" font-weight="850">&lt; 10%</text>
          <text x="422" y="197" text-anchor="end" fill="#64748B" font-size="11.2" font-weight="650">传统散件模式最终投产率</text>

          <!-- 中央精密多面体消色差光学棱镜柱 -->
          <g filter="url(#artFloat)">
            <rect x="455" y="126" width="32" height="248" rx="16" fill="#FFFFFF" fill-opacity="0.65" stroke="#93C5FD" stroke-width="1.2"/>
            <rect x="460" y="134" width="22" height="232" rx="11" fill="url(#glassCore)"/>
            <line x1="471" y1="148" x2="471" y2="352" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="3 4"/>
            <circle cx="471" cy="250" r="6" fill="#38BDF8"/>
          </g>
          <text x="471" y="114" text-anchor="middle" fill="#1E5EFF" font-size="12.2" font-weight="800" letter-spacing="0.06em">晓石 2.0 建运一体底座</text>

          <!-- 右侧精确锚点与深墨色开放引注 -->
          <line x1="647" y1="148" x2="647" y2="352" stroke="#059669" stroke-width="2.4"/>
          ${leaderNote(647, 186, 686, "left", "#0284C7", "OUTCOME 01", "异构算力利用率 +40%", "多芯统一池化与潮汐借用")}
          ${leaderNote(647, 250, 686, "left", "#059669", "OUTCOME 02", "分钟级训推与网关上线", "P2P 星群预热与双安全透镜")}
          ${leaderNote(647, 314, 686, "left", "#6344F5", "OUTCOME 03", "卡时 + Token 双轮变现", "独立复式账簿自动化出账")}
        `);
      }
    },

    /* 3. 公司介绍 (1/2)：云原生内核与全栈国际/国产异构芯片无锁定星图 */
    "xinchuang-ecosystem-orbit": {
      name: "云原生内核与全栈异构芯片无锁定适配星图（公司基因）",
      render() {
        const chips = [
          { angle: -90, r: 176, color: "#1E5EFF", name: "NVIDIA 全系 GPU", sub: "Hopper / Ada / Ampere · vGPU" },
          { angle: -18, r: 176, color: "#059669", name: "华为昇腾 Ascend", sub: "910B / 310P 原生 PD 分离" },
          { angle: 54, r: 176, color: "#6344F5", name: "海光 DCU 加速卡", sub: "深算系列无缝池化与遥测" },
          { angle: 126, r: 176, color: "#0284C7", name: "沐曦 / 国产生态芯", sub: "标准插件扩展无锁定接入" },
          { angle: 198, r: 176, color: "#D97706", name: "全信创操作系统与国密", sub: "麒麟 / 欧拉 / SM4 信封加密" }
        ];

        return wrapArt(`
          <ellipse cx="450" cy="276" rx="310" ry="210" fill="url(#ambientPool)"/>

          <!-- 三重精密同心罗盘轨道 -->
          <circle cx="450" cy="276" r="204" fill="none" stroke="#CBD5E1" stroke-width="0.9" stroke-dasharray="2 6"/>
          <circle cx="450" cy="276" r="176" fill="none" stroke="#93C5FD" stroke-width="1.2" stroke-opacity="0.75"/>
          <circle cx="450" cy="276" r="122" fill="none" stroke="#C4B5FD" stroke-width="1" stroke-dasharray="4 4"/>
          ${polarTicks(450, 276, 114, 120, 48, "#6344F5", 0.55)}

          <!-- 中心到各芯片生态节点的径向耦合光束 -->
          ${chips
            .map((c) => {
              const rad = (c.angle * Math.PI) / 180;
              const x = (450 + Math.cos(rad) * c.r).toFixed(1);
              const y = (276 + Math.sin(rad) * c.r).toFixed(1);
              return `<line x1="450" y1="276" x2="${x}" y2="${y}" stroke="${c.color}" stroke-width="1.6" stroke-opacity="0.45"/>`;
            })
            .join("")}

          <!-- 中央十年云原生自研微内核罗盘 -->
          <g filter="url(#artFloat)">
            <circle cx="450" cy="276" r="88" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1.5"/>
            <circle cx="450" cy="276" r="76" fill="url(#glassCore)"/>
            <circle cx="450" cy="276" r="65" fill="none" stroke="#38BDF8" stroke-opacity="0.4" stroke-width="1"/>
            <text x="450" y="262" text-anchor="middle" fill="#7DD3FC" font-size="10.5" font-weight="750" letter-spacing="0.12em">CLOUD-NATIVE</text>
            <text x="450" y="283" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="850">晓石中立自研内核</text>
            <text x="450" y="302" text-anchor="middle" fill="#CBD5E1" font-size="10.5">软硬解耦 · 零厂商锁定</text>
          </g>

          <!-- 五大生态环绕节点与精确外置排版 -->
          ${chips
            .map((c) => {
              const rad = (c.angle * Math.PI) / 180;
              const nx = 450 + Math.cos(rad) * c.r;
              const ny = 276 + Math.sin(rad) * c.r;
              const isTop = c.angle === -90;
              const isRight = Math.cos(rad) > 0.25;
              const tx = isTop ? nx : isRight ? nx + 38 : nx - 38;
              const anchor = isTop ? "middle" : isRight ? "start" : "end";
              const ty = isTop ? ny - 50 : ny - 2;
              return `
                <g filter="url(#artFloat)">
                  <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="24" fill="#FFFFFF" stroke="${c.color}" stroke-width="1.8"/>
                  <rect x="${(nx - 9).toFixed(1)}" y="${(ny - 9).toFixed(1)}" width="18" height="18" rx="4" fill="${c.color}" fill-opacity="0.18" stroke="${c.color}" stroke-width="1.2"/>
                  <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="3.2" fill="${c.color}"/>
                </g>
                <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}" fill="#090E1A" font-size="14.5" font-weight="800">${esc(
                c.name
              )}</text>
                <text x="${tx.toFixed(1)}" y="${(ty + 18).toFixed(1)}" text-anchor="${anchor}" fill="#5B6B82" font-size="11.5">${esc(
                c.sub
              )}</text>
              `;
            })
            .join("")}
        `);
      }
    },

    /* 4. 公司实力与标杆实证：400 卡双中心 60 刻度仪表环与双谐波吞吐曲线 */
    "dual-cluster-pulse": {
      name: "400 卡双中心精密仪表星环与百亿 Token 谐波图",
      render() {
        return wrapArt(`
          <ellipse cx="450" cy="245" rx="350" ry="195" fill="url(#ambientPool)"/>

          <!-- 左仪表盘：一区 200 NPU 阵列 -->
          <g filter="url(#artFloat)">
            <circle cx="214" cy="202" r="110" fill="#FFFFFF" fill-opacity="0.88" stroke="#BFDBFE" stroke-width="1.3"/>
          </g>
          ${polarTicks(214, 202, 92, 100, 40, "#1E5EFF", 0.8)}
          <circle cx="214" cy="202" r="82" fill="none" stroke="#E2E8F0" stroke-width="5"/>
          <circle cx="214" cy="202" r="82" fill="none" stroke="#1E5EFF" stroke-width="5" stroke-dasharray="445 100" stroke-linecap="round"/>
          <text x="214" y="186" text-anchor="middle" fill="#1E5EFF" font-size="10" font-weight="750" letter-spacing="0.10em">CLUSTER ZONE A</text>
          <text x="214" y="210" text-anchor="middle" fill="#090E1A" font-size="27" font-weight="850">200 NPU</text>
          <text x="214" y="230" text-anchor="middle" fill="#5B6B82" font-size="11.5">华为昇腾 910 · 稳态池化</text>
          <text x="214" y="247" text-anchor="middle" fill="#059669" font-size="10.2" font-weight="750">● HBM 均值 84% · 61°C</text>

          <!-- 右仪表盘：二区 200 NPU 阵列 -->
          <g filter="url(#artFloat)">
            <circle cx="686" cy="202" r="110" fill="#FFFFFF" fill-opacity="0.88" stroke="#DDD6FE" stroke-width="1.3"/>
          </g>
          ${polarTicks(686, 202, 92, 100, 40, "#6344F5", 0.8)}
          <circle cx="686" cy="202" r="82" fill="none" stroke="#E2E8F0" stroke-width="5"/>
          <circle cx="686" cy="202" r="82" fill="none" stroke="#6344F5" stroke-width="5" stroke-dasharray="460 90" stroke-linecap="round"/>
          <text x="686" y="186" text-anchor="middle" fill="#6344F5" font-size="10" font-weight="750" letter-spacing="0.10em">CLUSTER ZONE B</text>
          <text x="686" y="210" text-anchor="middle" fill="#090E1A" font-size="27" font-weight="850">200 NPU</text>
          <text x="686" y="230" text-anchor="middle" fill="#5B6B82" font-size="11.5">跨中心高速互联纳管</text>
          <text x="686" y="247" text-anchor="middle" fill="#059669" font-size="10.2" font-weight="750">● 32 卡 PD 分离在线</text>

          <!-- 多芯光纤互联束与中央 400 卡枢纽 -->
          <path d="M 324 194 C 356 194, 372 198, 390 198" fill="none" stroke="#1E5EFF" stroke-width="1.5"/>
          <path d="M 324 202 L 390 202" fill="none" stroke="#06B6D4" stroke-width="2.2"/>
          <path d="M 324 210 C 356 210, 372 206, 390 206" fill="none" stroke="#1E5EFF" stroke-width="1.5"/>

          <path d="M 510 198 C 528 198, 544 194, 576 194" fill="none" stroke="#6344F5" stroke-width="1.5"/>
          <path d="M 510 202 L 576 202" fill="none" stroke="#06B6D4" stroke-width="2.2"/>
          <path d="M 510 206 C 528 206, 544 210, 576 210" fill="none" stroke="#6344F5" stroke-width="1.5"/>

          <g filter="url(#artFloat)">
            <circle cx="450" cy="202" r="60" fill="url(#glassCore)"/>
            <circle cx="450" cy="202" r="52" fill="none" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="3 3"/>
            <text x="450" y="196" text-anchor="middle" fill="#FFFFFF" font-size="20" font-weight="850">400 卡</text>
            <text x="450" y="216" text-anchor="middle" fill="#7DD3FC" font-size="11" font-weight="700">超百 P 统一池化</text>
            <text x="450" y="232" text-anchor="middle" fill="#6EE7B7" font-size="9.5" font-weight="700">零重大故障</text>
          </g>

          <!-- 下半：精密时间轴标尺与双谐波 Token 生产吞吐曲线 -->
          <g transform="translate(0, 10)">
            <line x1="84" y1="356" x2="816" y2="356" stroke="#E2E8F0" stroke-width="0.8" stroke-dasharray="3 4"/>
            <line x1="84" y1="402" x2="816" y2="402" stroke="#E2E8F0" stroke-width="0.8" stroke-dasharray="3 4"/>
            <line x1="84" y1="448" x2="816" y2="448" stroke="#94A3B8" stroke-width="1.2"/>
            ${[0, 1, 2, 3, 4, 5, 6]
              .map((i) => {
                const x = 84 + i * 122;
                return `<line x1="${x}" y1="448" x2="${x}" y2="454" stroke="#64748B" stroke-width="1.1"/>
                        <text x="${x}" y="468" text-anchor="middle" fill="#8C9BB0" font-size="10" font-family="JetBrains Mono, monospace">D-${
                  (6 - i) * 5
                }</text>`;
              })
              .join("")}

            <!-- 次谐波（并发调用请求曲线） -->
            <path d="M 84 440 C 160 434, 220 412, 290 418 C 360 424, 415 382, 488 376 C 560 370, 620 404, 695 384 C 750 370, 785 362, 816 366" fill="none" stroke="#818CF8" stroke-width="1.6" stroke-dasharray="4 3"/>

            <!-- 主谐波（百亿 Token 吞吐面积曲线） -->
            <path d="M 84 448 C 154 442, 206 402, 276 408 C 346 414, 398 344, 470 338 C 542 332, 594 386, 666 364 C 728 346, 774 334, 816 340 L 816 448 Z" fill="url(#ribbonMain)" fill-opacity="0.20"/>
            <path d="M 84 448 C 154 442, 206 402, 276 408 C 346 414, 398 344, 470 338 C 542 332, 594 386, 666 364 C 728 346, 774 334, 816 340" fill="none" stroke="url(#ribbonMain)" stroke-width="3" stroke-linecap="round"/>

            <!-- 峰值靶点读数 -->
            <line x1="470" y1="338" x2="470" y2="448" stroke="#06B6D4" stroke-width="1" stroke-dasharray="2 3"/>
            <circle cx="470" cy="338" r="7" fill="#06B6D4" fill-opacity="0.22"/>
            <circle cx="470" cy="338" r="3.6" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/>
            <text x="470" y="318" text-anchor="middle" fill="#090E1A" font-size="15" font-weight="820">月均 100 亿+ 商业 Token 吞吐  ·  网关健康度 &gt; 97%</text>
          </g>
        `);
      }
    },

    /* 5. 产品全貌 (1/2)：三大核心引擎等轴微结构叠层光板 */
    "three-engines-iso": {
      name: "三大核心业务引擎等轴微结构叠层光板（产品全貌）",
      render() {
        return wrapArt(`
          <ellipse cx="445" cy="286" rx="340" ry="215" fill="url(#ambientPool)"/>
          <ellipse cx="445" cy="502" rx="225" ry="38" fill="#0F172A" fill-opacity="0.048"/>

          <!-- 底层：Rune 异构智算与训推底座（柔光衬底避让文字） -->
          ${isoSlab(445, 412, 238, 80, 16, "glassBlue", "#2563EB", 6)}
          <ellipse cx="445" cy="410" rx="138" ry="36" fill="#FFFFFF" fill-opacity="0.66"/>
          <text x="445" y="403" text-anchor="middle" fill="#1E3A8A" font-size="15.5" font-weight="850">Rune 异构智算与训推引擎</text>
          <text x="445" y="421" text-anchor="middle" fill="#3B659C" font-size="11" font-weight="600">Volcano 调度 · PD 分离 · P2P 预热</text>

          <!-- 层间耦合光纤柱（下→中：严格置于两翼净空与层尖间隙，不穿透半透明层板与文字区） -->
          <line x1="292" y1="317" x2="292" y2="390" stroke="#059669" stroke-width="1.5" stroke-dasharray="3 4"/>
          <circle cx="292" cy="390" r="2.2" fill="#059669"/>
          <line x1="445" y1="368" x2="445" y2="378" stroke="#1E5EFF" stroke-width="2.4"/>
          <line x1="598" y1="317" x2="598" y2="390" stroke="#059669" stroke-width="1.5" stroke-dasharray="3 4"/>
          <circle cx="598" cy="390" r="2.2" fill="#059669"/>

          <!-- 中层：魔哈 Moha 资产与国密中心（柔光衬底避让文字） -->
          ${isoSlab(445, 272, 238, 80, 16, "glassEmerald", "#059669", 6)}
          <ellipse cx="445" cy="274" rx="138" ry="36" fill="#FFFFFF" fill-opacity="0.66"/>
          <text x="445" y="269" text-anchor="middle" fill="#064E3B" font-size="15.5" font-weight="850">魔哈 Moha 资产与国密中心</text>
          <text x="445" y="287" text-anchor="middle" fill="#047857" font-size="11" font-weight="600">模型/语料/镜像系谱 · 国密 SM4 密文</text>

          <!-- 层间耦合光纤柱（中→上：严格置于两翼净空与层尖间隙） -->
          <line x1="292" y1="177" x2="292" y2="250" stroke="#6344F5" stroke-width="1.5" stroke-dasharray="3 4"/>
          <circle cx="292" cy="250" r="2.2" fill="#6344F5"/>
          <line x1="445" y1="228" x2="445" y2="238" stroke="#6344F5" stroke-width="2.4"/>
          <line x1="598" y1="177" x2="598" y2="250" stroke="#6344F5" stroke-width="1.5" stroke-dasharray="3 4"/>
          <circle cx="598" cy="250" r="2.2" fill="#6344F5"/>

          <!-- 顶层：AIRouter 聚合网关与商业计量（柔光衬底避让文字） -->
          ${isoSlab(445, 132, 238, 80, 16, "glassViolet", "#6344F5", 6)}
          <ellipse cx="445" cy="134" rx="142" ry="36" fill="#FFFFFF" fill-opacity="0.66"/>
          <text x="445" y="129" text-anchor="middle" fill="#4C1D95" font-size="15.5" font-weight="850">AIRouter 模型网关与商业计量</text>
          <text x="445" y="147" text-anchor="middle" fill="#5B21B6" font-size="11" font-weight="600">直通选路容灾 · 敏感词护栏 · Token 账簿</text>

          <!-- 左右精准引出标注 -->
          ${leaderNote(616, 120, 668, "left", "#6344F5", "ENGINE 03 · TRAFFIC", "统一流量入口与变现", "双协议兼容 · 工具调用可观测")}
          ${leaderNote(274, 264, 190, "right", "#059669", "ENGINE 02 · ASSETS", "私域核心资产复利沉淀", "版本冻结 · 授权内存态即时解密")}
          ${leaderNote(616, 404, 668, "left", "#1E5EFF", "ENGINE 01 · COMPUTE", "异构算力池化与训推", "英伟达+昇腾混部 · 分钟级冷启动")}
        `);
      }
    },

    /* 6. 产品全貌 (2/2)：五端解耦微缩视窗徽章与双弧星轨图 */
    "five-portals-arc": {
      name: "使用侧与运营侧五端解耦精密徽章星轨图",
      render() {
        const medallion = (cx, cy, color, code, title, sub, glyphSvg) => `
          <g filter="url(#artFloat)">
            <circle cx="${cx}" cy="${cy}" r="58" fill="#FFFFFF" stroke="${color}" stroke-width="1.7"/>
            <circle cx="${cx}" cy="${cy}" r="50" fill="${color}" fill-opacity="0.05" stroke="${color}" stroke-opacity="0.24" stroke-width="0.9" stroke-dasharray="3 3"/>
            <g transform="translate(${cx - 14}, ${cy - 36})" style="color:${color};">${glyphSvg}</g>
            <text x="${cx}" y="${cy + 7}" text-anchor="middle" fill="${color}" font-size="9.8" font-weight="800" letter-spacing="0.10em">${esc(
          code
        )}</text>
            <text x="${cx}" y="${cy + 25}" text-anchor="middle" fill="#090E1A" font-size="14" font-weight="820">${esc(
          title
        )}</text>
          </g>
          <text x="${cx}" y="${cy + 80}" text-anchor="middle" fill="#5B6B82" font-size="11.8">${esc(sub)}</text>
        `;

        const gPortal = '<rect x="2" y="4" width="24" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><line x1="2" y1="9" x2="26" y2="9" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="14.5" r="2" fill="currentColor"/><line x1="13" y1="14.5" x2="22" y2="14.5" stroke="currentColor" stroke-width="1.4"/>';
        const gConsole = '<rect x="2" y="4" width="24" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 10l3.5 2.5L7 15M13 15h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
        const gBoss = '<circle cx="14" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M14 12l4.5-3.5M14 4v3M6 12h3M19 12h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';
        const gBilling = '<rect x="4" y="3" width="20" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 8h12M8 12h8M8 16h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';
        const gTwin = '<path d="M14 3l9 5v8l-9 5-9-5V8l9-5z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M14 13l9-5M14 13L5 8M14 13v8" stroke="currentColor" stroke-width="1.4"/>';

        return wrapArt(`
          <ellipse cx="450" cy="276" rx="350" ry="200" fill="url(#ambientPool)"/>

          <!-- 双对称精密抛物星轨 -->
          <path d="M 130 128 Q 450 245 770 128" fill="none" stroke="#3B82F6" stroke-width="1.3" stroke-dasharray="3 5"/>
          <path d="M 135 412 Q 450 295 765 412" fill="none" stroke="#6344F5" stroke-width="1.3" stroke-dasharray="3 5"/>

          <!-- 耦合光路与光珠 -->
          <line x1="276" y1="126" x2="386" y2="254" stroke="#1E5EFF" stroke-width="1.6" stroke-opacity="0.5"/>
          <circle cx="331" cy="190" r="3" fill="#1E5EFF"/>
          <line x1="624" y1="126" x2="514" y2="254" stroke="#0284C7" stroke-width="1.6" stroke-opacity="0.5"/>
          <circle cx="569" cy="190" r="3" fill="#0284C7"/>

          <line x1="186" y1="402" x2="372" y2="288" stroke="#6344F5" stroke-width="1.6" stroke-opacity="0.5"/>
          <circle cx="279" cy="345" r="3" fill="#6344F5"/>
          <line x1="450" y1="418" x2="450" y2="296" stroke="#D97706" stroke-width="1.6" stroke-opacity="0.5"/>
          <circle cx="450" cy="357" r="3" fill="#D97706"/>
          <line x1="714" y1="402" x2="528" y2="288" stroke="#059669" stroke-width="1.6" stroke-opacity="0.5"/>
          <circle cx="621" cy="345" r="3" fill="#059669"/>

          <!-- 中央统一安全与 OEM 品牌光学母线 -->
          <g filter="url(#artFloat)">
            <rect x="216" y="242" width="468" height="60" rx="30" fill="#FFFFFF" fill-opacity="0.7" stroke="#93C5FD" stroke-width="1.2"/>
            <rect x="222" y="247" width="456" height="50" rx="25" fill="url(#glassCore)"/>
            <circle cx="250" cy="272" r="5" fill="#34D399"/>
            <text x="458" y="269" text-anchor="middle" fill="#FFFFFF" font-size="14.2" font-weight="800">统一身份中心 (IAM)  ·  安全接入网关  ·  机构级 OEM 品牌引擎</text>
            <text x="458" y="287" text-anchor="middle" fill="#93C5FD" font-size="10.8">OIDC / OAuth2 单一身份贯通五端  ·  使用侧与运营治理侧权限彻底解耦</text>
          </g>

          <text x="450" y="36" text-anchor="middle" fill="#1E5EFF" font-size="11" font-weight="750" letter-spacing="0.14em">SELF-SERVICE · 敏捷使用与生态自服务侧</text>
          ${medallion(276, 118, "#1E5EFF", "PORTAL", "公开服务门户", "品牌定制 · 模型广场与套餐选购", gPortal)}
          ${medallion(624, 118, "#0284C7", "CONSOLE", "租户研发工作台", "一键训推 · 资产协作与对话调试", gConsole)}

          ${medallion(186, 404, "#6344F5", "BOSS", "平台运营中心", "多集群配额与网关渠道治理", gBoss)}
          ${medallion(450, 418, "#D97706", "BILLING", "独立结算中心", "卡时+Token 定价与复式账簿", gBilling)}
          ${medallion(714, 404, "#059669", "3D TWIN", "机房数字孪生", "机柜整机与加速卡三维遥测", gTwin)}
        `);
      }
    },

    /* 7. 整体架构：四层等轴蚀刻切面与双轨控制/零数据库直通流 */
    "four-layer-iso": {
      name: "控制面与零数据库直通数据面分离的精密四层等轴切面图",
      render() {
        return wrapArt(`
          <ellipse cx="450" cy="284" rx="355" ry="220" fill="url(#ambientPool)"/>
          <ellipse cx="450" cy="508" rx="235" ry="34" fill="#0F172A" fill-opacity="0.045"/>

          <!-- L1：异构硅基与无损网络层 -->
          ${isoSlab(450, 446, 252, 56, 13, "glassBlue", "#2563EB", 6)}
          <ellipse cx="450" cy="450" rx="184" ry="26" fill="#FFFFFF" fill-opacity="0.60"/>
          <text x="450" y="446" text-anchor="middle" fill="#1E3A8A" font-size="13.8" font-weight="820">L1 · 多元异构芯片池 (NVIDIA / 昇腾) 与 RDMA 网络</text>
          <text x="450" y="463" text-anchor="middle" fill="#3B659C" font-size="10.2" font-weight="600">RoCEv2 / InfiniBand · 本地空闲 NVMe 高速盘</text>

          <!-- L2：声明式集群运行与加速层 -->
          ${isoSlab(450, 336, 252, 56, 13, "glassEmerald", "#059669", 6)}
          <ellipse cx="450" cy="340" rx="184" ry="26" fill="#FFFFFF" fill-opacity="0.60"/>
          <text x="450" y="336" text-anchor="middle" fill="#064E3B" font-size="13.8" font-weight="820">L2 · 受管集群 Operator 调度与 P2P 预热缓存层</text>
          <text x="450" y="353" text-anchor="middle" fill="#047857" font-size="10.2" font-weight="600">Volcano 协同准入 · Dragonfly 节点分发 · 卡级指标归一</text>

          <!-- L3：中心治理微服务与零数据库直通数据面 -->
          ${isoSlab(450, 226, 252, 56, 13, "glassViolet", "#6344F5", 6)}
          <ellipse cx="450" cy="230" rx="184" ry="26" fill="#FFFFFF" fill-opacity="0.60"/>
          <text x="450" y="226" text-anchor="middle" fill="#4C1D95" font-size="13.8" font-weight="820">L3 · 中心治理微服务 &amp; 零数据库高速推理网关</text>
          <text x="450" y="243" text-anchor="middle" fill="#5B21B6" font-size="10.2" font-weight="600">IAM / Cloud / Moha / KMS / Batch / 复式账簿 Billing</text>

          <!-- L4：五端门户与开放 SDK -->
          ${isoSlab(450, 116, 252, 56, 13, "glassWhite", "#64748B", 6)}
          <ellipse cx="450" cy="120" rx="184" ry="26" fill="#FFFFFF" fill-opacity="0.60"/>
          <text x="450" y="116" text-anchor="middle" fill="#090E1A" font-size="13.8" font-weight="820">L4 · 五端独立门户与标准 OpenAI / Python SDK</text>
          <text x="450" y="133" text-anchor="middle" fill="#5B6B82" font-size="10.2" font-weight="600">Portal · Console · BOSS · Billing · 3D 数字孪生</text>

          <!-- 左侧双股控制调和回路（端点外移避开层内文字） -->
          <path d="M 254 124 C 204 188, 204 372, 254 440" fill="none" stroke="#1E3A8A" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M 266 130 C 218 192, 218 368, 266 434" fill="none" stroke="#3B82F6" stroke-width="1.1" stroke-dasharray="3 4"/>
          <circle cx="254" cy="124" r="4.5" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="2"/>
          <circle cx="218" cy="230" r="4.5" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="2"/>
          <circle cx="218" cy="336" r="4.5" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="2"/>
          <circle cx="254" cy="440" r="4.5" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="2"/>

          <!-- 右侧零数据库推理高速激光通道 -->
          <path d="M 646 124 C 696 192, 696 372, 646 440" fill="none" stroke="#38BDF8" stroke-opacity="0.24" stroke-width="14" stroke-linecap="round"/>
          <path d="M 646 124 C 696 192, 696 372, 646 440" fill="none" stroke="#06B6D4" stroke-width="3.6" stroke-linecap="round"/>
          <circle cx="646" cy="124" r="5" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.2"/>
          <circle cx="682" cy="230" r="5" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.2"/>
          <circle cx="646" cy="440" r="5" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.2"/>

          ${leaderNote(216, 282, 184, "right", "#1E3A8A", "CONTROL LOOP", "声明式幂等控制流", "统一鉴权审计 · 断网自治")}
          ${leaderNote(684, 282, 716, "left", "#0284C7", "ZERO-DB FAST PATH", "毫秒级推理直通流", "剥离数据库访问 · 极致吞吐")}
        `);
      }
    },

    /* 8. 解决问题：散件拼凑自研 vs 晓石一体化 TCO 与建设周期双曲线图 */
    "architecture-tco-curve": {
      name: "开源散件拼凑 vs 晓石原生闭环 TCO 与周期双曲线图",
      render() {
        return wrapArt(`
          <ellipse cx="470" cy="270" rx="330" ry="190" fill="url(#ambientPool)"/>

          <!-- 精密坐标网格轴 -->
          <line x1="100" y1="90" x2="100" y2="440" stroke="#0F172A" stroke-width="1.6"/>
          <line x1="100" y1="440" x2="820" y2="440" stroke="#0F172A" stroke-width="1.6"/>
          ${[160, 230, 300, 370]
            .map(
              (y) =>
                `<line x1="100" y1="${y}" x2="810" y2="${y}" stroke="#E2E8F0" stroke-width="0.9" stroke-dasharray="3 5"/>`
            )
            .join("")}
          ${[
            [100, "立项启动"],
            [275, "第 1 个月"],
            [450, "第 6 个月"],
            [625, "第 12 个月"],
            [800, "第 24 个月"]
          ]
            .map(
              ([x, t]) =>
                `<line x1="${x}" y1="440" x2="${x}" y2="447" stroke="#475569" stroke-width="1.2"/>
                 <text x="${x}" y="466" text-anchor="middle" fill="#64748B" font-size="11.5" font-weight="600">${esc(t)}</text>`
            )
            .join("")}
          <text x="96" y="72" fill="#090E1A" font-size="12.5" font-weight="750">累计工程投入与运维总成本 (TCO)</text>
          <text x="792" y="72" text-anchor="end" fill="#8C9BB0" font-size="11" font-weight="600">趋势示意 · 时间轴非等比</text>

          <!-- 两曲线之间的节省阴影区 (>50% TCO 节省) -->
          <path d="M 100 416 C 240 370, 430 250, 800 112 L 800 324 C 520 332, 275 352, 275 352 C 225 376, 165 404, 100 416 Z" fill="url(#ribbonMain)" fill-opacity="0.13"/>

          <!-- 上曲线：7~8 套开源散件自行拼凑（持续攀升的二开与运维债） -->
          <path d="M 100 416 C 240 370, 430 250, 800 112" fill="none" stroke="#E11D48" stroke-width="2.8" stroke-dasharray="6 4"/>
          <circle cx="320" cy="318" r="4.5" fill="#FFFFFF" stroke="#E11D48" stroke-width="2"/>
          <text x="320" y="298" text-anchor="middle" fill="#BE123C" font-size="11.5" font-weight="700">异构采集与权限打通二开</text>
          <circle cx="560" cy="212" r="4.5" fill="#FFFFFF" stroke="#E11D48" stroke-width="2"/>
          <text x="548" y="190" text-anchor="end" fill="#BE123C" font-size="11.5" font-weight="700">组件升级兼容踩坑 · 人工对账成本激增</text>
          <circle cx="800" cy="112" r="5" fill="#E11D48"/>
          <text x="792" y="94" text-anchor="end" fill="#9F1239" font-size="13.5" font-weight="800">散件自行拼凑（耗时 9~12 个月）</text>

          <!-- 下曲线：晓石 2.0 原生一体化底座（2~4 周上线后极低斜率平稳运行） -->
          <path d="M 100 416 C 165 404, 225 376, 275 352 C 450 338, 620 330, 800 324" fill="none" stroke="url(#ribbonMain)" stroke-width="3.6" stroke-linecap="round"/>
          <line x1="275" y1="352" x2="275" y2="440" stroke="#059669" stroke-width="1.3" stroke-dasharray="3 3"/>
          <circle cx="275" cy="352" r="7" fill="#10B981" fill-opacity="0.22"/>
          <circle cx="275" cy="352" r="3.8" fill="#FFFFFF" stroke="#059669" stroke-width="2.2"/>
          <text x="286" y="374" fill="#065F46" font-size="13" font-weight="800">2~4 周全栈商业化投产就绪</text>
          <text x="286" y="392" fill="#5B6B82" font-size="11.2">离线包开箱即用：调度 + 资产仓 + 网关 + 账簿</text>

          <circle cx="800" cy="324" r="5" fill="#059669"/>
          <text x="792" y="350" text-anchor="end" fill="#065F46" font-size="13.5" font-weight="800">晓石 2.0 原生闭环底座</text>

          <!-- TCO 节省双向标尺 -->
          <line x1="744" y1="138" x2="744" y2="320" stroke="#1E5EFF" stroke-width="1.8"/>
          <circle cx="744" cy="138" r="3.5" fill="#1E5EFF"/>
          <circle cx="744" cy="320" r="3.5" fill="#1E5EFF"/>
          <text x="730" y="226" text-anchor="end" fill="#1E5EFF" font-size="24" font-weight="850">TCO -50%+</text>
          <text x="730" y="246" text-anchor="end" fill="#475569" font-size="11.5" font-weight="650">省去 8~10 人专职平台集成团队</text>
        `);
      }
    },

    /* 9. 异构算力池化：精密 BGA 晶圆封装体与刻度化潮汐水位仪 */
    "silicon-tidal-pool": {
      name: "精密 BGA 异构晶圆汇聚与三级潮汐配额光谱仪",
      render() {
        return wrapArt(`
          <ellipse cx="525" cy="275" rx="330" ry="200" fill="url(#ambientPool)"/>

          <!-- 左侧三枚精密 BGA 引脚晶圆封装体 -->
          ${precisionWaferDie(118, 106, 68, "#1E5EFF", "NVIDIA GPU", "整卡 / vGPU 显存切分")}
          ${precisionWaferDie(118, 272, 68, "#059669", "华为昇腾 NPU", "910 / 310 原生 vNPU")}
          ${precisionWaferDie(118, 438, 68, "#6344F5", "国产异构加速芯", "海光 / 沐曦标准接入")}

          <!-- 三股多丝流光汇聚束 -->
          <path d="M 170 106 C 265 106, 285 244, 366 254" fill="none" stroke="#1E5EFF" stroke-width="2.4"/>
          <path d="M 170 112 C 260 112, 280 250, 366 260" fill="none" stroke="#38BDF8" stroke-width="1" stroke-opacity="0.55"/>
          <path d="M 170 272 L 366 272" fill="none" stroke="#059669" stroke-width="2.4"/>
          <path d="M 170 438 C 265 438, 285 300, 366 290" fill="none" stroke="#6344F5" stroke-width="2.4"/>
          <circle cx="366" cy="272" r="7" fill="url(#glassCore)"/>

          <!-- 右侧：精密百分比刻度标尺与潮汐水位仪 -->
          <text x="386" y="106" fill="#090E1A" font-size="16.5" font-weight="820">工作空间配额“保底独占 + 空闲潮汐借用”精密水位</text>
          <text x="386" y="128" fill="#5B6B82" font-size="12.2">集群 → 租户 → 工作空间默认拒绝式强准入，实时感知碎片余量</text>

          <!-- 顶部 0%~100% 刻度尺 -->
          <line x1="386" y1="162" x2="854" y2="162" stroke="#CBD5E1" stroke-width="1.1"/>
          ${[0, 25, 50, 75, 100]
            .map((pct) => {
              const x = (386 + (pct / 100) * 468).toFixed(1);
              return `<line x1="${x}" y1="156" x2="${x}" y2="166" stroke="#64748B" stroke-width="1.1"/>
                      <text x="${x}" y="150" text-anchor="middle" fill="#8C9BB0" font-size="10" font-family="JetBrains Mono, monospace">${pct}%</text>`;
            })
            .join("")}

          <!-- 轨道 1：高优在线推理工作空间（胶囊遮罩避免双月牙重叠） -->
          <text x="386" y="198" fill="#090E1A" font-size="13.5" font-weight="780">高优生产推理空间（SLA 强保障）</text>
          <text x="854" y="198" text-anchor="end" fill="#1E5EFF" font-size="12.5" font-weight="800">Guaranteed 65% + 峰值弹性 20%</text>
          <defs>
            <clipPath id="tidalTrack1"><rect x="386" y="210" width="468" height="24" rx="12"/></clipPath>
            <clipPath id="tidalTrack2"><rect x="386" y="296" width="468" height="24" rx="12"/></clipPath>
          </defs>
          <rect x="386" y="210" width="468" height="24" rx="12" fill="#F1F5F9"/>
          <g clip-path="url(#tidalTrack1)">
            <rect x="386" y="210" width="304" height="24" fill="url(#glassCore)"/>
            <rect x="690" y="210" width="94" height="24" fill="#06B6D4" fill-opacity="0.86"/>
          </g>
          <line x1="690" y1="204" x2="690" y2="240" stroke="#0F172A" stroke-width="1.5" stroke-dasharray="2 2"/>

          <!-- 轨道 2：微调与离线批推理空间 -->
          <text x="386" y="284" fill="#090E1A" font-size="13.5" font-weight="780">算法微调与批推理空间（波谷潮汐回填）</text>
          <text x="854" y="284" text-anchor="end" fill="#059669" font-size="12.5" font-weight="800">基础保底 30% + 闲时跨池借用 55%</text>
          <rect x="386" y="296" width="468" height="24" rx="12" fill="#F1F5F9"/>
          <g clip-path="url(#tidalTrack2)">
            <rect x="386" y="296" width="140" height="24" fill="#6344F5"/>
            <rect x="526" y="296" width="258" height="24" fill="url(#ribbonMain)" fill-opacity="0.82"/>
          </g>
          <line x1="526" y1="290" x2="526" y2="326" stroke="#0F172A" stroke-width="1.5" stroke-dasharray="2 2"/>

          <!-- 下方：实时规格余量探测器与综合增益读数 -->
          <line x1="386" y1="358" x2="854" y2="358" stroke="#E2E8F0" stroke-width="1"/>
          <text x="386" y="388" fill="#090E1A" font-size="14.5" font-weight="800">Flavor 规格可调度余量实时探测与实例级卡时归因</text>
          <g transform="translate(386, 406)">
            ${[
              ["8×Ascend 910B", "可调度 · 12 组就绪", "#059669"],
              ["4×NVIDIA H800", "可调度 · 6 组就绪", "#1E5EFF"],
              ["1/4 vNPU 教学分片", "可调度 · 64 份余量", "#6344F5"]
            ]
              .map(
                ([spec, status, clr], idx) => `
                <g transform="translate(${idx * 160}, 0)">
                  <line x1="0" y1="0" x2="146" y2="0" stroke="${clr}" stroke-width="2"/>
                  <text x="0" y="20" fill="#090E1A" font-size="12.5" font-weight="780">${esc(spec)}</text>
                  <text x="0" y="37" fill="${clr}" font-size="11" font-weight="650">● ${esc(status)}</text>
                </g>`
              )
              .join("")}
          </g>
        `);
      }
    },

    /* 10. 分布式协同调度：Volcano Gang 齐步时序矩阵与空闲休眠回收图 */
    "volcano-gang-matrix": {
      name: "Volcano Gang 齐步时序装填矩阵与空闲休眠波形图",
      render() {
        return wrapArt(`
          <ellipse cx="450" cy="270" rx="340" ry="200" fill="url(#ambientPool)"/>

          <!-- 上半：传统碎片化死锁 vs Volcano Gang + Binpack 紧凑齐步装填 -->
          <text x="76" y="64" fill="#090E1A" font-size="15.5" font-weight="820">多机多卡分布式训推时序装填对比（Node 01 ~ Node 04）</text>
          <text x="76" y="84" fill="#5B6B82" font-size="12">All-or-Nothing 齐步拉起消除半数节点空等互锁，碎片整理将零散卡槽压实为整机可用块</text>

          <!-- 左侧：传统无协同调度（碎片与死锁等待） -->
          <text x="76" y="118" fill="#E11D48" font-size="12" font-weight="780">传统调度：部分卡挂起死等 + 跨机碎片闲置</text>
          <g transform="translate(76, 130)">
            ${[0, 1, 2, 3]
              .map(
                (row) => `
                <rect x="0" y="${row * 34}" width="330" height="24" rx="5" fill="#F1F5F9"/>
                <rect x="4" y="${row * 34 + 3}" width="${row % 2 === 0 ? 110 : 76}" height="18" rx="4" fill="#94A3B8" fill-opacity="0.55"/>
                <rect x="${row % 2 === 0 ? 180 : 140}" y="${row * 34 + 3}" width="84" height="18" rx="4" fill="#FDA4AF" stroke="#E11D48" stroke-dasharray="3 2"/>
              `
              )
              .join("")}
            <text x="165" y="154" text-anchor="middle" fill="#8C9BB0" font-size="11">有效算力利用率仅 ~32%（大量红色挂起空转槽）</text>
          </g>

          <!-- 右侧：晓石 Volcano Gang + Binpack -->
          <text x="484" y="118" fill="#059669" font-size="12" font-weight="780">晓石 Volcano 编排：Gang 齐步同步启动 + 紧凑无碎片</text>
          <g transform="translate(484, 130)">
            ${[0, 1, 2, 3]
              .map(
                (row) => `
                <rect x="0" y="${row * 34}" width="340" height="24" rx="5" fill="#F1F5F9"/>
                <rect x="4" y="${row * 34 + 3}" width="196" height="18" rx="4" fill="url(#glassCore)"/>
                <rect x="206" y="${row * 34 + 3}" width="130" height="18" rx="4" fill="url(#ribbonMain)"/>
              `
              )
              .join("")}
            <!-- 齐步同步起跑激光线 -->
            <line x1="4" y1="-6" x2="4" y2="132" stroke="#1E5EFF" stroke-width="2"/>
            <line x1="206" y1="-6" x2="206" y2="132" stroke="#059669" stroke-width="2"/>
            <text x="170" y="154" text-anchor="middle" fill="#065F46" font-size="11.5" font-weight="700">32 卡分布式任务同步就绪率 100% · 有效利用率提升 40%+</text>
          </g>

          <!-- 下半：交互式开发容器空闲自动休眠与秒级唤醒波形 -->
          <line x1="76" y1="316" x2="824" y2="316" stroke="#E2E8F0" stroke-width="1"/>
          <text x="76" y="346" fill="#090E1A" font-size="15" font-weight="820">交互式开发容器空闲自动休眠（Idle Shutdown）与夜间批任务错峰填充</text>

          <line x1="76" y1="468" x2="824" y2="468" stroke="#94A3B8" stroke-width="1.2"/>
          <!-- 日间活跃曲线 -->
          <path d="M 76 468 L 110 388 L 165 394 L 220 376 L 285 386 L 330 462 L 824 462" fill="none" stroke="#1E5EFF" stroke-width="2.6"/>
          <!-- 休眠阈值虚线 -->
          <line x1="76" y1="438" x2="824" y2="438" stroke="#D97706" stroke-width="1" stroke-dasharray="4 4"/>
          <text x="200" y="432" text-anchor="middle" fill="#B45309" font-size="10.5" font-weight="700">空闲判定阈值线</text>

          <!-- 夜间释放出的算力自动被 Batch 离线批推理接管面积 -->
          <path d="M 340 468 C 380 390, 460 374, 560 376 C 660 378, 740 392, 790 468 Z" fill="#10B981" fill-opacity="0.18" stroke="#059669" stroke-width="2"/>
          <circle cx="330" cy="462" r="5" fill="#D97706"/>
          <text x="330" y="490" text-anchor="middle" fill="#B45309" font-size="11" font-weight="750">空闲超阈值自动休眠释放显卡</text>
          <text x="565" y="418" text-anchor="middle" fill="#065F46" font-size="12.5" font-weight="800">夜间波谷算力自动回填 Batch 离线批量推理</text>
          <text x="190" y="490" text-anchor="middle" fill="#1E5EFF" font-size="11" font-weight="700">日间研发在线调试</text>
        `);
      }
    },

    /* 11. 原生 PD 分离推理：前缀路由罗盘、脉动张量阵列与 6 通道 RDMA 光桥 */
    "pd-optical-split": {
      name: "Prefill 脉动张量阵列与 Decode 流式生成双流光路图",
      render() {
        const tensorCells = [];
        for (let r = 0; r < 2; r += 1) {
          for (let c = 0; c < 8; c += 1) {
            tensorCells.push(
              `<rect x="${404 + c * 42}" y="${140 + r * 30}" width="32" height="22" rx="5" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.2"/>`,
              `<rect x="${410 + c * 42}" y="${148 + r * 30}" width="${12 + ((c + r) % 3) * 4}" height="6" rx="3" fill="#1E5EFF"/>`
            );
          }
        }

        return wrapArt(`
          <ellipse cx="470" cy="275" rx="355" ry="205" fill="url(#ambientPool)"/>

          <!-- 左侧：智能 Prefix-Cache 前缀树路由罗盘 -->
          <g filter="url(#artFloat)">
            <circle cx="138" cy="276" r="72" fill="#FFFFFF" stroke="#93C5FD" stroke-width="1.4"/>
            ${polarTicks(138, 276, 60, 66, 36, "#1E5EFF", 0.7)}
            <circle cx="138" cy="276" r="54" fill="url(#glassCore)"/>
            <text x="138" y="269" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="850">智能 Router</text>
            <text x="138" y="288" text-anchor="middle" fill="#7DD3FC" font-size="10.2" font-weight="700">Prefix-Cache 亲和</text>
          </g>

          <!-- 分流光束 -->
          <path d="M 208 250 C 276 220, 302 142, 380 142" fill="none" stroke="#1E5EFF" stroke-width="3" stroke-linecap="round"/>
          <circle cx="288" cy="186" r="4" fill="#1E5EFF"/>
          <text x="268" y="162" text-anchor="end" fill="#1E5EFF" font-size="11.5" font-weight="780">长上下文 Prompt 块</text>

          <path d="M 208 302 C 276 332, 302 410, 380 410" fill="none" stroke="#6344F5" stroke-width="2" stroke-dasharray="4 5"/>

          <!-- 上半：Prefill 计算密集脉动张量阵列 -->
          <g filter="url(#artFloat)">
            <rect x="376" y="68" width="428" height="148" rx="22" fill="#FFFFFF" fill-opacity="0.92" stroke="#BFDBFE" stroke-width="1.4"/>
            <text x="400" y="102" fill="#090E1A" font-size="16" font-weight="820">Prefill 预填充集群（计算密集阵列）</text>
            <text x="784" y="101" text-anchor="end" fill="#1E5EFF" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="750">COMPUTE BOUND</text>
            <text x="400" y="123" fill="#5B6B82" font-size="12">16~32 卡张量并行高吞吐消化海量输入，独立扩缩不阻塞生成阶段</text>
            ${tensorCells.join("")}
          </g>

          <!-- 中间：6 通道 RoCEv2 RDMA KV-Cache 零重算直传光桥 -->
          <rect x="546" y="218" width="64" height="116" fill="url(#beamVert)" fill-opacity="0.55"/>
          ${[-20, -12, -4, 4, 12, 20]
            .map(
              (dx, idx) => `
              <line x1="${578 + dx}" y1="220" x2="${578 + dx}" y2="332" stroke="${
                idx % 2 === 0 ? "#06B6D4" : "#1E5EFF"
              }" stroke-width="1.6" stroke-dasharray="${idx % 2 === 0 ? "none" : "4 3"}"/>
              <circle cx="${578 + dx}" cy="${246 + (idx % 3) * 26}" r="2.6" fill="#06B6D4"/>`
            )
            .join("")}
          <text x="626" y="270" fill="#0284C7" font-size="13.5" font-weight="820">RDMA 高速 KV-Cache 光桥</text>
          <text x="626" y="290" fill="#5B6B82" font-size="11.5">微秒级跨池直传注意力状态缓存</text>

          <!-- 下半：Decode 访存带宽流式生成阵列 -->
          <g filter="url(#artFloat)">
            <rect x="376" y="336" width="428" height="148" rx="22" fill="#FFFFFF" fill-opacity="0.92" stroke="#DDD6FE" stroke-width="1.4"/>
            <text x="400" y="370" fill="#090E1A" font-size="16" font-weight="820">Decode 解码集群（HBM 流式阵列）</text>
            <text x="784" y="369" text-anchor="end" fill="#6344F5" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="750">BANDWIDTH BOUND</text>
            <text x="400" y="391" fill="#5B6B82" font-size="12">Continuous Batching 稳态流式输出，支持 LoRA 权重动态热挂载</text>

            <!-- 流式脉冲波与离散输出 Token 序列粒子 -->
            <line x1="404" y1="442" x2="748" y2="442" stroke="#E2E8F0" stroke-width="1.1"/>
            <path d="M 404 442 Q 430 412 456 442 T 508 442 T 560 442 T 612 442 T 664 442 T 716 442" fill="none" stroke="url(#ribbonViolet)" stroke-width="2.8" stroke-linecap="round"/>
            ${[430, 482, 534, 586, 638, 690]
              .map(
                (tx, ti) => `
                <circle cx="${tx}" cy="${ti % 2 === 0 ? 427 : 457}" r="4" fill="#FFFFFF" stroke="#6344F5" stroke-width="2"/>
                <text x="${tx}" y="${ti % 2 === 0 ? 464 : 474}" text-anchor="middle" fill="#6344F5" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">t${
                  ti + 1
                }</text>`
              )
              .join("")}
          </g>
        `);
      }
    },

    /* 12. 节点级 P2P 数据预热：国密八角封印、8 分片环形缓存节点与一致性锁栓 */
    "p2p-constellation": {
      name: "Dragonfly 六边形星群分片互传与 SHA-256 门控直挂图",
      render() {
        const pts = [
          [450, 146, "Node 01"],
          [582, 206, "Node 02"],
          [582, 322, "Node 03"],
          [450, 382, "Node 04"],
          [318, 322, "Node 05"],
          [318, 206, "Node 06"]
        ];
        const chords = [
          [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
          [0, 3], [1, 4], [2, 5], [1, 5], [2, 4], [0, 2], [3, 5]
        ];

        return wrapArt(`
          <ellipse cx="450" cy="272" rx="330" ry="205" fill="url(#ambientPool)"/>

          <!-- 顶部：源端单次种子读取 -->
          <text x="450" y="38" text-anchor="middle" fill="#090E1A" font-size="15" font-weight="820">魔哈源端百 GB 模型权重（AES-256 / 国密 SM4 密文分片清单）</text>
          <text x="450" y="57" text-anchor="middle" fill="#059669" font-size="11.5" font-weight="650">源对象存储仅承受 1 次种子读取 · 计算节点间 P2P 满速并发互传</text>
          <line x1="450" y1="68" x2="450" y2="110" stroke="#10B981" stroke-width="2.4"/>
          <circle cx="450" cy="90" r="3.5" fill="#10B981"/>

          <!-- 中央雷达同心测距环 -->
          <circle cx="450" cy="264" r="146" fill="none" stroke="#A7F3D0" stroke-width="1" stroke-dasharray="3 5"/>
          <circle cx="450" cy="264" r="92" fill="none" stroke="#93C5FD" stroke-width="0.9" stroke-dasharray="2 4"/>

          <!-- 13 条星群全互联高速分片弦线与传输光珠 -->
          ${chords
            .map(([a, b], idx) => {
              const p1 = pts[a];
              const p2 = pts[b];
              const mx = (p1[0] + p2[0]) / 2;
              const my = (p1[1] + p2[1]) / 2;
              return `
                <line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="#06B6D4" stroke-width="1.4" stroke-opacity="0.46"/>
                ${idx % 2 === 0 ? `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="2.4" fill="#0284C7"/>` : ""}
              `;
            })
            .join("")}

          <!-- 6 个计算节点（带 8 段分片缓存刻度环） -->
          ${pts
            .map(
              ([x, y, label]) => `
              <g filter="url(#artFloat)">
                <circle cx="${x}" cy="${y}" r="36" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
                <circle cx="${x}" cy="${y}" r="31" fill="none" stroke="#10B981" stroke-width="3.2" stroke-dasharray="20 4.3"/>
                <circle cx="${x}" cy="${y}" r="24" fill="#ECFDF5"/>
                <text x="${x}" y="${y - 2}" text-anchor="middle" fill="#064E3B" font-size="11" font-weight="820">${esc(label)}</text>
                <text x="${x}" y="${y + 12}" text-anchor="middle" fill="#059669" font-size="9.2" font-family="JetBrains Mono, monospace" font-weight="700">NVMe 8/8</text>
              </g>`
            )
            .join("")}

          <!-- 中央 Dragonfly P2P 调度晶核 -->
          <g filter="url(#artFloat)">
            <circle cx="450" cy="264" r="44" fill="url(#glassCore)"/>
            <circle cx="450" cy="264" r="37" fill="none" stroke="#34D399" stroke-opacity="0.45" stroke-width="1"/>
            <text x="450" y="261" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="850">Dragonfly</text>
            <text x="450" y="278" text-anchor="middle" fill="#6EE7B7" font-size="10.2" font-weight="700">P2P 预热引擎</text>
          </g>

          <!-- 下方：校验锁栓自真实节点边缘接入 Ready Barrier 门控线 -->
          <path d="M 282 206 L 256 206 L 256 444" fill="none" stroke="#1E5EFF" stroke-width="1.3" stroke-dasharray="2 2"/>
          <circle cx="256" cy="444" r="3" fill="#10B981"/>
          <line x1="318" y1="358" x2="318" y2="444" stroke="#1E5EFF" stroke-width="1.3" stroke-dasharray="2 2"/>
          <circle cx="318" cy="444" r="3" fill="#10B981"/>
          <line x1="450" y1="418" x2="450" y2="444" stroke="#1E5EFF" stroke-width="1.3" stroke-dasharray="2 2"/>
          <circle cx="450" cy="444" r="3" fill="#10B981"/>
          <line x1="582" y1="358" x2="582" y2="444" stroke="#1E5EFF" stroke-width="1.3" stroke-dasharray="2 2"/>
          <circle cx="582" cy="444" r="3" fill="#10B981"/>
          <path d="M 618 206 L 644 206 L 644 444" fill="none" stroke="#1E5EFF" stroke-width="1.3" stroke-dasharray="2 2"/>
          <circle cx="644" cy="444" r="3" fill="#10B981"/>
          <line x1="150" y1="444" x2="750" y2="444" stroke="#1E5EFF" stroke-width="2"/>
          <rect x="316" y="431" width="268" height="26" rx="13" fill="url(#glassCore)"/>
          <text x="450" y="448" text-anchor="middle" fill="#FFFFFF" font-size="11.2" font-weight="750">Ready Barrier · 全节点 SHA-256 强校验门控</text>

          <text x="450" y="488" text-anchor="middle" fill="#090E1A" font-size="15.5" font-weight="820">静态只读卷本机零回源直读  ·  扩容冷启动提速 5~8 倍  ·  KMS 内存态即时解密</text>
        `);
      }
    },

    /* 13. AIRouter 聚合网关：高比例立体光学实验台、双安全透镜与实时观测仪表组 */
    "gateway-lenses": {
      name: "AIRouter 光学实验台双安全透镜与智能容灾光路图",
      render() {
        return wrapArt(`
          <ellipse cx="440" cy="260" rx="390" ry="230" fill="url(#ambientPool)"/>

          <!-- 顶部光学链路阶段标尺 -->
          <line x1="24" y1="38" x2="856" y2="38" stroke="#CBD5E1" stroke-width="1"/>
          <text x="104" y="24" text-anchor="middle" fill="#64748B" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="700">01 · CALLERS</text>
          <text x="364" y="24" text-anchor="middle" fill="#1E5EFF" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="700">02 · SECURITY LENSES</text>
          <text x="576" y="24" text-anchor="middle" fill="#6344F5" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="700">03 · ZERO-DB CORE</text>
          <text x="786" y="24" text-anchor="middle" fill="#059669" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="700">04 · MODEL POOLS</text>

          <!-- 光学主轴基准线 -->
          <line x1="184" y1="268" x2="716" y2="268" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3 4"/>

          <!-- 左侧三路高对比调用源 -->
          <g transform="translate(18, 96)">
            <circle cx="8" cy="14" r="5" fill="#1E5EFF"/>
            <text x="22" y="19" fill="#090E1A" font-size="16.5" font-weight="820">企业智能体 Agents</text>
            <text x="22" y="40" fill="#5B6B82" font-size="13">高频 MCP / Tool Call 编排</text>
          </g>
          <g transform="translate(18, 246)">
            <circle cx="8" cy="14" r="5" fill="#06B6D4"/>
            <text x="22" y="19" fill="#090E1A" font-size="16.5" font-weight="820">AI 编程 IDE &amp; 终端</text>
            <text x="22" y="40" fill="#5B6B82" font-size="13">OpenAI / Anthropic 双协议</text>
          </g>
          <g transform="translate(18, 396)">
            <circle cx="8" cy="14" r="5" fill="#6344F5"/>
            <text x="22" y="19" fill="#090E1A" font-size="16.5" font-weight="820">行业核心业务系统</text>
            <text x="22" y="40" fill="#5B6B82" font-size="13">智慧物流 / 客服 / 知识库</text>
          </g>

          <path d="M 196 118 C 242 118, 252 216, 286 238" fill="none" stroke="#1E5EFF" stroke-width="2.8"/>
          <path d="M 196 268 L 286 268" fill="none" stroke="#06B6D4" stroke-width="3"/>
          <path d="M 196 418 C 242 418, 252 320, 286 298" fill="none" stroke="#6344F5" stroke-width="2.8"/>

          <!-- 透镜 I：鉴权与流控 -->
          <g filter="url(#artFloat)">
            <ellipse cx="308" cy="268" rx="28" ry="172" fill="url(#glassBlue)" stroke="#2563EB" stroke-width="1.8"/>
            <path d="M 300 116 Q 288 268 300 420" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-opacity="0.92"/>
          </g>
          <text x="308" y="78" text-anchor="middle" fill="#1E5EFF" font-size="14" font-weight="820">透镜 I · 鉴权与流控</text>

          <!-- 透镜间准直相干光束带 -->
          <rect x="334" y="218" width="76" height="100" fill="url(#ribbonMain)" fill-opacity="0.26"/>
          <line x1="336" y1="242" x2="408" y2="242" stroke="#38BDF8" stroke-width="1.8"/>
          <line x1="336" y1="268" x2="408" y2="268" stroke="#1E5EFF" stroke-width="2.8"/>
          <line x1="336" y1="294" x2="408" y2="294" stroke="#6344F5" stroke-width="1.8"/>

          <!-- 透镜 II：双向敏感词合规护栏 -->
          <g filter="url(#artFloat)">
            <ellipse cx="428" cy="268" rx="28" ry="172" fill="url(#glassViolet)" stroke="#6344F5" stroke-width="1.8"/>
            <path d="M 420 116 Q 408 268 420 420" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-opacity="0.92"/>
          </g>
          <path d="M 432 196 L 484 94" fill="none" stroke="#E11D48" stroke-width="2.2" stroke-dasharray="5 3"/>
          <circle cx="486" cy="90" r="5" fill="#E11D48"/>
          <text x="498" y="95" fill="#BE123C" font-size="13" font-weight="800">违规敏感内容实时阻断留痕</text>
          <text x="428" y="472" text-anchor="middle" fill="#6344F5" font-size="14" font-weight="820">透镜 II · 双向敏感词合规护栏</text>

          <!-- 聚焦光锥射入零 DB 选路核 -->
          <polygon points="456,234 496,260 496,276 456,302" fill="url(#ribbonViolet)" fill-opacity="0.38"/>
          <line x1="456" y1="268" x2="494" y2="268" stroke="#6344F5" stroke-width="3.2"/>

          <!-- 中央大尺寸 40 刻度零数据库智能选路核心 -->
          <g filter="url(#artFloat)">
            <circle cx="576" cy="268" r="88" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1.5"/>
            ${polarTicks(576, 268, 73, 81, 40, "#6344F5", 0.75)}
            <circle cx="576" cy="268" r="68" fill="url(#glassCore)"/>
            <path d="M 522 228 A 68 68 0 0 1 630 228" fill="none" stroke="#34D399" stroke-width="3.8" stroke-linecap="round"/>
            <text x="576" y="254" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="850">直通选路核</text>
            <text x="576" y="276" text-anchor="middle" fill="#7DD3FC" font-size="12" font-weight="700">毫秒级自动 Failover</text>
            <text x="576" y="297" text-anchor="middle" fill="#6EE7B7" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">TTFT P95 · TCM</text>
          </g>
          <text x="576" y="384" text-anchor="middle" fill="#059669" font-size="13" font-weight="800">● 生产网关健康度 &gt; 97%</text>

          <!-- 右侧三路模型供给高对比折射光束 -->
          <path d="M 656 234 C 684 210, 694 122, 718 122" fill="none" stroke="#1E5EFF" stroke-width="3.2"/>
          <path d="M 664 268 L 718 268" fill="none" stroke="#059669" stroke-width="3"/>
          <path d="M 656 302 C 684 326, 694 414, 718 414" fill="none" stroke="#94A3B8" stroke-width="2.2" stroke-dasharray="5 4"/>

          <circle cx="722" cy="122" r="6" fill="#FFFFFF" stroke="#1E5EFF" stroke-width="2.4"/>
          <text x="736" y="118" fill="#090E1A" font-size="15.5" font-weight="820">本地 Rune 智算池</text>
          <text x="736" y="138" fill="#5B6B82" font-size="12.2">昇腾/GPU 旗舰主力承载</text>

          <circle cx="722" cy="268" r="6" fill="#FFFFFF" stroke="#059669" stroke-width="2.4"/>
          <text x="736" y="264" fill="#090E1A" font-size="15.5" font-weight="820">国密加密垂直模型</text>
          <text x="736" y="284" fill="#5B6B82" font-size="12.2">核心数据 100% 私域闭环</text>

          <circle cx="722" cy="414" r="5.5" fill="#FFFFFF" stroke="#64748B" stroke-width="2.2"/>
          <text x="736" y="410" fill="#090E1A" font-size="15.5" font-weight="820">受控外部商业模型</text>
          <text x="736" y="430" fill="#5B6B82" font-size="12.2">峰值弹性溢出与容灾兜底</text>
        `);
      }
    },

    /* 16. 行业背景 (2/2)：底层异构算力碎片 vs 上层运营闭环断裂 双断层解剖图 */
    "dual-fracture-anatomy": {
      name: "底层算力碎片与上层商业闭环断裂双断层解剖图（行业痛点）",
      render() {
        return wrapArt(`
          <ellipse cx="440" cy="240" rx="380" ry="215" fill="url(#ambientPool)"/>

          <!-- 上半解剖区：上层运营与安全治理断层 -->
          <text x="24" y="34" fill="#6344F5" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="800" letter-spacing="0.10em">UPPER FRACTURE · API GOVERNANCE &amp; MONETIZATION GAP</text>
          <text x="24" y="60" fill="#090E1A" font-size="17.5" font-weight="820">上层运营断层：智能体裸奔直连、安全失控与人工拼表计费</text>

          <g transform="translate(24, 84)">
            <circle cx="26" cy="26" r="22" fill="#F5F3FF" stroke="#6344F5" stroke-width="1.6"/>
            <text x="26" y="30" text-anchor="middle" fill="#4C1D95" font-size="11.5" font-weight="800">Agent</text>
            <circle cx="26" cy="88" r="22" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.6"/>
            <text x="26" y="92" text-anchor="middle" fill="#1E3A8A" font-size="11.5" font-weight="800">业务方</text>

            <path d="M 52 26 C 134 10, 184 80, 260 44" fill="none" stroke="#E11D48" stroke-width="2.2" stroke-dasharray="5 4"/>
            <path d="M 52 88 C 142 100, 188 26, 260 68" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 4"/>

            <circle cx="298" cy="56" r="42" fill="#FFF1F4" stroke="#E11D48" stroke-width="1.8" stroke-dasharray="5 3"/>
            <text x="298" y="52" text-anchor="middle" fill="#BE123C" font-size="13" font-weight="820">缺统一网关</text>
            <text x="298" y="70" text-anchor="middle" fill="#E11D48" font-size="10.8">无敏感词/流控</text>

            <line x1="344" y1="56" x2="426" y2="56" stroke="#FDA4AF" stroke-width="2.2" stroke-dasharray="4 4"/>

            <circle cx="470" cy="56" r="42" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8" stroke-dasharray="5 3"/>
            <text x="470" y="52" text-anchor="middle" fill="#B45309" font-size="13" font-weight="820">缺自动账簿</text>
            <text x="470" y="70" text-anchor="middle" fill="#D97706" font-size="10.8">月底手工导表</text>

            <text x="532" y="48" fill="#090E1A" font-size="16" font-weight="820">仅靠整机出租 · 长尾算力难消纳</text>
            <text x="532" y="72" fill="#5B6B82" font-size="13">中小企业买不起整卡，Token 级零售无法落地</text>
          </g>

          <!-- 中央断裂带锯齿波 -->
          <line x1="24" y1="228" x2="856" y2="228" stroke="#CBD5E1" stroke-width="1.2"/>
          <path d="M 164 228 L 194 215 L 220 241 L 250 217 L 278 239 L 308 228" fill="none" stroke="#E11D48" stroke-width="2.2"/>
          <rect x="328" y="213" width="224" height="30" rx="15" fill="#0F172A"/>
          <text x="440" y="232" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="750">裸硬件与业务价值之间的双重断层</text>
          <path d="M 572 228 L 602 215 L 628 241 L 658 217 L 686 239 L 716 228" fill="none" stroke="#E11D48" stroke-width="2.2"/>

          <!-- 下半解剖区：底层异构算力孤岛与冷启动损耗 -->
          <text x="24" y="280" fill="#1E5EFF" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="800" letter-spacing="0.10em">LOWER FRACTURE · SILICON SILOS &amp; COLD-START BOTTLENECK</text>
          <text x="24" y="306" fill="#090E1A" font-size="17.5" font-weight="820">底层工程断层：多芯孤岛空转（利用率 &lt;35%）与百 GB 拉取拥塞</text>

          <g transform="translate(24, 330)">
            <rect x="0" y="0" width="156" height="90" rx="14" fill="#FFFFFF" stroke="#93C5FD" stroke-width="1.6"/>
            <text x="78" y="26" text-anchor="middle" fill="#1E3A8A" font-size="13.5" font-weight="820">GPU 集群孤岛</text>
            <rect x="18" y="42" width="34" height="22" rx="4" fill="#1E5EFF"/>
            <rect x="61" y="42" width="34" height="22" rx="4" fill="#1E5EFF"/>
            <rect x="104" y="42" width="34" height="22" rx="4" fill="#FDA4AF" stroke="#E11D48" stroke-dasharray="3 2"/>
            <text x="78" y="80" text-anchor="middle" fill="#64748B" font-size="10.5">排队严重 · 碎片不可用</text>

            <line x1="174" y1="8" x2="174" y2="82" stroke="#E11D48" stroke-width="2.2" stroke-dasharray="4 3"/>

            <rect x="192" y="0" width="156" height="90" rx="14" fill="#FFFFFF" stroke="#A7F3D0" stroke-width="1.6"/>
            <text x="270" y="26" text-anchor="middle" fill="#064E3B" font-size="13.5" font-weight="820">国产 NPU 孤岛</text>
            <rect x="210" y="42" width="34" height="22" rx="4" fill="#10B981"/>
            <rect x="253" y="42" width="34" height="22" rx="4" fill="#E2E8F0"/>
            <rect x="296" y="42" width="34" height="22" rx="4" fill="#E2E8F0"/>
            <text x="270" y="80" text-anchor="middle" fill="#64748B" font-size="10.5">整卡闲置 · 无法跨池借用</text>

            <path d="M 372 14 L 452 36 L 452 54 L 372 76 Z" fill="#FEE2E2" stroke="#E11D48" stroke-width="1.5"/>
            <text x="404" y="50" text-anchor="middle" fill="#BE123C" font-size="11" font-weight="820">I/O 拥塞</text>

            <text x="472" y="34" fill="#090E1A" font-size="16" font-weight="820">百 GB 权重单点拉取耗时数十分钟</text>
            <text x="472" y="58" fill="#5B6B82" font-size="13">模型明文散落个人主机硬盘，核心权重极易拷走外流</text>
          </g>
        `);
      }
    },

    /* 14. 解决方案双联画：政企三级同心私域堡垒 vs 高校分片共享创新星云 */
    "dual-scenario-blueprint": {
      name: "政企三级私域堡垒与高校分片共享双场景对称解剖图",
      render() {
        return wrapArt(`
          <ellipse cx="450" cy="275" rx="355" ry="200" fill="url(#ambientPool)"/>

          <!-- 中央精密对称分割轴 -->
          <line x1="450" y1="68" x2="450" y2="488" stroke="#CBD5E1" stroke-width="1.1" stroke-dasharray="4 5"/>

          <!-- 左翼：政企/金融/央国企 三级同心私域安全盾 -->
          <text x="224" y="64" text-anchor="middle" fill="#6344F5" font-size="11" font-weight="800" letter-spacing="0.12em">ENTERPRISE PRIVATE FORTRESS</text>
          <text x="224" y="86" text-anchor="middle" fill="#090E1A" font-size="16" font-weight="820">政企专有云 · 纯内网三级硬隔离</text>

          <circle cx="224" cy="272" r="146" fill="#F5F3FF" fill-opacity="0.45" stroke="#818CF8" stroke-width="1.6" stroke-dasharray="6 4"/>
          <text x="224" y="114" text-anchor="middle" fill="#4C1D95" font-size="10.8" font-weight="750">第一层：纯离线内网制品包 · 集团统一 IAM</text>

          <circle cx="224" cy="282" r="106" fill="#FFFFFF" fill-opacity="0.82" stroke="#6344F5" stroke-width="1.4"/>
          <text x="224" y="158" text-anchor="middle" fill="#5B21B6" font-size="10" font-weight="700">第二层：二级部门配额池</text>
          <text x="224" y="214" text-anchor="middle" fill="#6344F5" font-size="10.2" font-weight="700">第三层：项目组私域工作空间</text>

          <g filter="url(#artFloat)">
            <circle cx="224" cy="292" r="62" fill="url(#glassCore)"/>
            <text x="224" y="286" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="850">国密 SM4 密文仓</text>
            <text x="224" y="305" text-anchor="middle" fill="#C4B5FD" font-size="10.2" font-weight="650">双向敏感词全审计</text>
          </g>
          <text x="224" y="458" text-anchor="middle" fill="#090E1A" font-size="14" font-weight="800">核心语料与模型权重 100% 不出私域</text>
          <text x="224" y="478" text-anchor="middle" fill="#64748B" font-size="11.5">全面满足信创替代、等保与密评合规审查</text>

          <!-- 右翼：高校科研与创新院 细粒度晶圆切分与预热星云 -->
          <text x="676" y="64" text-anchor="middle" fill="#059669" font-size="11" font-weight="800" letter-spacing="0.12em">ACADEMIC AGILE CLOUD</text>
          <text x="676" y="86" text-anchor="middle" fill="#090E1A" font-size="16" font-weight="820">高校创新工场 · 分片共享与秒级实训</text>

          ${polarTicks(676, 272, 126, 136, 40, "#10B981", 0.65)}
          ${[0, 60, 120, 180, 240, 300]
            .map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const nx = (676 + Math.cos(rad) * 108).toFixed(1);
              const ny = (272 + Math.sin(rad) * 108).toFixed(1);
              return `
                <line x1="676" y1="272" x2="${nx}" y2="${ny}" stroke="#10B981" stroke-width="1.4" stroke-opacity="0.55"/>
                <g filter="url(#artFloat)">
                  <circle cx="${nx}" cy="${ny}" r="24" fill="#FFFFFF" stroke="#059669" stroke-width="1.6"/>
                  <text x="${nx}" y="${Number(ny) + 3.5}" text-anchor="middle" fill="#065F46" font-size="9.2" font-weight="800">课题组 0${
                idx + 1
              }</text>
                </g>`;
            })
            .join("")}

          <g filter="url(#artFloat)">
            <circle cx="676" cy="272" r="56" fill="url(#glassEmerald)" stroke="#059669" stroke-width="1.8"/>
            <text x="676" y="267" text-anchor="middle" fill="#064E3B" font-size="13.2" font-weight="850">vGPU / vNPU</text>
            <text x="676" y="285" text-anchor="middle" fill="#047857" font-size="10.5" font-weight="700">共享预热基座库</text>
          </g>
          <text x="676" y="458" text-anchor="middle" fill="#090E1A" font-size="14" font-weight="800">同等显卡规模并发承载团队提升 3 ~ 5 倍</text>
          <text x="676" y="478" text-anchor="middle" fill="#64748B" font-size="11.5">3 分钟拉起 VSCode 开发环境 · Space 一键发布成果</text>
        `);
      }
    },

    /* 15. 商业模式：多丝计量流、SKU 价格时间轴标尺与多面体复式账簿晶体 */
    "billing-dual-stream": {
      name: "算力卡时与网关 Token 双流价格标尺与多面体复式账簿图",
      render() {
        return wrapArt(`
          <ellipse cx="468" cy="276" rx="345" ry="205" fill="url(#ambientPool)"/>

          <!-- 左上流：算力与存储计量多丝流 -->
          <path d="M 56 128 C 190 128, 256 222, 392 256 L 392 276 C 256 248, 190 176, 56 176 Z" fill="url(#ribbonMain)" fill-opacity="0.86"/>
          <path d="M 56 152 C 190 152, 256 235, 392 266" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.55"/>
          <text x="56" y="94" fill="#1E5EFF" font-size="11" font-weight="800" letter-spacing="0.10em">METERING STREAM 01</text>
          <text x="56" y="115" fill="#090E1A" font-size="16.5" font-weight="820">智算容器卡时与高速存储用量</text>

          <!-- 左下流：Token 与套餐订阅多丝流 -->
          <path d="M 56 374 C 190 374, 256 302, 392 276 L 392 298 C 256 326, 190 422, 56 422 Z" fill="url(#ribbonViolet)" fill-opacity="0.86"/>
          <path d="M 56 398 C 190 398, 256 314, 392 287" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.55"/>
          <text x="56" y="452" fill="#6344F5" font-size="11" font-weight="800" letter-spacing="0.10em">METERING STREAM 02</text>
          <text x="56" y="473" fill="#090E1A" font-size="16.5" font-weight="820">输入/输出/缓存 Token 与周期套餐</text>

          <!-- 竖向精密 SKU 价格时间轴快照标尺 -->
          <line x1="316" y1="92" x2="316" y2="446" stroke="#0F172A" stroke-width="1.3" stroke-dasharray="3 3"/>
          <circle cx="316" cy="241" r="4.5" fill="#FFFFFF" stroke="#1E5EFF" stroke-width="2"/>
          <circle cx="316" cy="309" r="4.5" fill="#FFFFFF" stroke="#6344F5" stroke-width="2"/>
          <text x="316" y="76" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="750" letter-spacing="0.02em">SKU 价格规则时间轴</text>

          <!-- 中央立体切面复式账簿八角几何晶体 -->
          <g filter="url(#artFloat)">
            <circle cx="476" cy="276" r="114" fill="none" stroke="#CBD5E1" stroke-width="0.9" stroke-dasharray="2 6"/>
            <polygon points="476,170 554,202 586,276 554,350 476,382 398,350 366,276 398,202" fill="url(#glassCore)"/>
            <!-- 内部立体宝石切面棱线 -->
            <polygon points="476,188 538,214 564,276 538,338 476,364 414,338 388,276 414,214" fill="none" stroke="#60A5FA" stroke-opacity="0.42" stroke-width="1.1"/>
            <line x1="398" y1="202" x2="554" y2="350" stroke="#38BDF8" stroke-opacity="0.16" stroke-width="1"/>
            <line x1="554" y1="202" x2="398" y2="350" stroke="#38BDF8" stroke-opacity="0.16" stroke-width="1"/>
            <text x="476" y="262" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="850">独立 Billing 账簿</text>
            <text x="476" y="284" text-anchor="middle" fill="#7DD3FC" font-size="11.2" font-weight="700">复式平衡分录 · 幂等去重</text>
            <text x="476" y="304" text-anchor="middle" fill="#6EE7B7" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="700">DECIMAL PRECISION</text>
          </g>

          <!-- 右侧商业闭环三条精准引注 -->
          ${leaderNote(572, 218, 634, "left", "#1E5EFF", "SETTLEMENT 01", "预付费充值与权益卡券核销", "套餐包 · 促销码 · 额度重置券", 198)}
          ${leaderNote(586, 276, 634, "left", "#059669", "SETTLEMENT 02", "政企授信账户与欠费熔断恢复", "灵活信用额度 · 充值秒级恢复服务", 276)}
          ${leaderNote(572, 334, 634, "left", "#6344F5", "SETTLEMENT 03", "日/月多维汇总与财务对账单", "一键导出流水 CSV · Webhook 通知", 354)}
        `);
      }
    }
  };

  const ALIASES = {
    "hero-ecosystem": "hero-prism",
    "industry-chasm-visual": "chasm-ribbon",
    "five-portals": "three-engines-iso",
    "four-layer-arch": "four-layer-iso",
    "heterogeneous-scheduling": "silicon-tidal-pool",
    "pd-warmup-pipeline": "pd-optical-split",
    "airouter-gateway": "gateway-lenses",
    "billing-commercial-loop": "billing-dual-stream",
    "solution-matrix-topology": "dual-scenario-blueprint"
  };

  const TIGHT_VIEWBOX = {
    "hero-prism": "37 30 812 520",
    "chasm-ribbon": "66 18 786 455",
    "xinchuang-ecosystem-orbit": "85 24 721 468",
    "dual-cluster-pulse": "59 80 778 413",
    "three-engines-iso": "18 40 824 512",
    "five-portals-arc": "103 12 694 502",
    "four-layer-iso": "42 48 828 506",
    "architecture-tco-curve": "65 46 775 436",
    "silicon-tidal-pool": "50 46 828 487",
    "volcano-gang-matrix": "64 35 772 470",
    "pd-optical-split": "54 56 762 440",
    "p2p-constellation": "138 10 624 496",
    "gateway-lenses": "8 4 876 480",
    "dual-scenario-blueprint": "66 40 760 460",
    "billing-dual-stream": "44 48 795 443",
    "dual-fracture-anatomy": "12 10 856 424"
  };

  NS.DIAGRAMS = DIAGRAMS;

  NS.renderDiagram = function renderDiagram(diagramId) {
    const resolvedId = DIAGRAMS[diagramId] ? diagramId : ALIASES[diagramId] || "hero-prism";
    const rawSvg = DIAGRAMS[resolvedId].render();
    const tightVb = TIGHT_VIEWBOX[resolvedId];
    if (!tightVb) return rawSvg;
    return rawSvg.replace('viewBox="0 0 900 560"', `viewBox="${tightVb}"`);
  };

  NS.getDiagramCatalog = function getDiagramCatalog() {
    return Object.keys(DIAGRAMS).map((id) => ({
      id,
      name: DIAGRAMS[id].name
    }));
  };
});
