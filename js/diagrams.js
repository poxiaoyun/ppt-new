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

  const C_PRI = "var(--brand-primary, #3B4EFF)";
  const C_ACC = "var(--brand-accent, #615DFF)";
  const C_CYN = "var(--brand-cyan, #14B8D4)";
  const C_SEC = "var(--brand-secondary, #0E9F9A)";
  const C_INK = "#090E1A";
  const C_SLATE = "#334155";
  const C_MUTED = "#64748B";
  const C_LINE = "#CBD5E1";
  const C_WARN = "#E11D48";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 品牌超级符号：破晓不对称双竖圆角胶囊（源自官方 logo.svg 几何比例） */
  function dawnCapsules(cx, cy, hTall) {
    const h1 = hTall || 34;
    const h2 = Math.round(h1 * 0.52);
    const w = Math.max(6, Math.round(h1 * 0.24));
    const gap = Math.max(3, Math.round(w * 0.36));
    const r = (w / 2).toFixed(1);
    const x1 = (cx - w - gap / 2).toFixed(1);
    const x2 = (cx + gap / 2).toFixed(1);
    const yTop = (cy - h1 / 2).toFixed(1);
    return `
      <g>
        <rect x="${x1}" y="${yTop}" width="${w}" height="${h1}" rx="${r}" fill="${C_CYN}"/>
        <rect x="${x2}" y="${yTop}" width="${w}" height="${h2}" rx="${r}" fill="${C_ACC}"/>
      </g>
    `;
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
          isMajor ? 1.4 : 0.85
        }" stroke-opacity="${isMajor ? opacityEvery5 || 0.62 : 0.24}" stroke-linecap="round"/>`
      );
    }
    return out.join("");
  }

  /* 生成等轴菱形层板上的精密网格蚀刻线 */
  function isoGridLines(cx, cy, rx, ry, steps, strokeColor, opacity) {
    const lines = [];
    for (let i = 1; i < steps; i += 1) {
      const t = i / steps;
      const ax1 = cx - rx * (1 - t);
      const ay1 = cy - ry * t;
      const ax2 = cx + rx * t;
      const ay2 = cy + ry * (1 - t);
      const bx1 = cx + rx * (1 - t);
      const by1 = cy - ry * t;
      const bx2 = cx - rx * t;
      const by2 = cy + ry * (1 - t);
      lines.push(
        `<line x1="${ax1.toFixed(1)}" y1="${ay1.toFixed(1)}" x2="${ax2.toFixed(1)}" y2="${ay2.toFixed(1)}" stroke="${strokeColor}" stroke-width="0.65" stroke-opacity="${opacity}"/>`,
        `<line x1="${bx1.toFixed(1)}" y1="${by1.toFixed(1)}" x2="${bx2.toFixed(1)}" y2="${by2.toFixed(1)}" stroke="${strokeColor}" stroke-width="0.65" stroke-opacity="${opacity}"/>`
      );
    }
    return lines.join("");
  }

  /* 3D 等轴光学玻璃层板（纯粹几何通透立体，不贴 2D 白椭圆遮罩） */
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
        <polygon points="${sideL}" fill="${strokeColor}" fill-opacity="0.18"/>
        <polygon points="${sideR}" fill="${strokeColor}" fill-opacity="0.30"/>
        <line x1="${cx}" y1="${cy + ry}" x2="${cx}" y2="${cy + ry + depth}" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.65"/>
        <polygon points="${top}" fill="url(#${fillGrad})" stroke="${strokeColor}" stroke-width="1.3" stroke-linejoin="round"/>
        ${gridSteps ? isoGridLines(cx, cy, rx * 0.86, ry * 0.86, gridSteps, strokeColor, 0.14) : ""}
        <polygon points="${innerDiamond}" fill="none" stroke="${strokeColor}" stroke-width="0.75" stroke-opacity="0.26" stroke-dasharray="3 3"/>
        <polyline points="${cx - rx + 5},${cy} ${cx},${cy - ry + 2.5} ${cx + rx - 5},${cy}" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.9"/>
        <circle cx="${cx}" cy="${cy - ry + 7}" r="1.8" fill="${strokeColor}" fill-opacity="0.5"/>
        <circle cx="${cx}" cy="${cy + ry - 7}" r="1.8" fill="${strokeColor}" fill-opacity="0.5"/>
        <circle cx="${cx - rx + 11}" cy="${cy}" r="1.8" fill="${strokeColor}" fill-opacity="0.5"/>
        <circle cx="${cx + rx - 11}" cy="${cy}" r="1.8" fill="${strokeColor}" fill-opacity="0.5"/>
      </g>
    `;
  }

  /* 精致折线/水平细线引出式标注（原生 600/700 字重，清晰锐利） */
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
        <circle cx="${dotX}" cy="${dotY}" r="5.5" fill="${accentColor}" fill-opacity="0.14"/>
        <circle cx="${dotX}" cy="${dotY}" r="2.8" fill="#FFFFFF" stroke="${accentColor}" stroke-width="1.7"/>
        <circle cx="${lineEndX}" cy="${targetY}" r="1.8" fill="${accentColor}"/>
        ${
          monoTag
            ? `<text x="${textX}" y="${targetY - 15}" text-anchor="${anchor}" fill="${accentColor}" font-size="10" font-weight="600" letter-spacing="0.10em">${esc(
                monoTag
              )}</text>`
            : ""
        }
        <text x="${textX}" y="${targetY + 4}" text-anchor="${anchor}" fill="${C_INK}" font-size="14.5" font-weight="700">${esc(
          title
        )}</text>
        ${
          desc
            ? `<text x="${textX}" y="${targetY + 22}" text-anchor="${anchor}" fill="${C_MUTED}" font-size="11.6" font-weight="400">${esc(
                desc
              )}</text>`
            : ""
        }
      </g>
    `;
  }

  /* 精密硅晶圆封装体组件 */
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
        ).toFixed(1)}" stroke="${color}" stroke-width="1.3" stroke-linecap="round"/>`,
        `<line x1="${(cx + offset).toFixed(1)}" y1="${(cy + half - 3).toFixed(1)}" x2="${(cx + offset).toFixed(1)}" y2="${(
          cy + half + 4
        ).toFixed(1)}" stroke="${color}" stroke-width="1.3" stroke-linecap="round"/>`,
        `<line x1="${(cx - half - 4).toFixed(1)}" y1="${(cy + offset).toFixed(1)}" x2="${(cx - half + 3).toFixed(1)}" y2="${(
          cy + offset
        ).toFixed(1)}" stroke="${color}" stroke-width="1.3" stroke-linecap="round"/>`,
        `<line x1="${(cx + half - 3).toFixed(1)}" y1="${(cy + offset).toFixed(1)}" x2="${(cx + half + 4).toFixed(1)}" y2="${(
          cy + offset
        ).toFixed(1)}" stroke="${color}" stroke-width="1.3" stroke-linecap="round"/>`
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
          )}" rx="1.6" fill="${color}" fill-opacity="${(r + c) % 2 === 0 ? 0.28 : 0.12}"/>`
        );
      }
    }
    return `
      <g filter="url(#artFloat)">
        <rect x="${cx - half}" y="${cy - half}" width="${size}" height="${size}" rx="11" fill="#FFFFFF" stroke="${color}" stroke-width="1.5"/>
        ${pins.join("")}
        <rect x="${cx - half + 4}" y="${cy - half + 4}" width="${size - 8}" height="${size - 8}" rx="8" fill="${color}" fill-opacity="0.04" stroke="${color}" stroke-opacity="0.22" stroke-width="0.8"/>
        <rect x="${(cx - dHalf).toFixed(1)}" y="${(cy - dHalf).toFixed(1)}" width="${die.toFixed(1)}" height="${die.toFixed(
          1
        )}" rx="4" fill="#FFFFFF" stroke="${color}" stroke-width="1.1"/>
        ${cells.join("")}
        ${
          label
            ? `<text x="${cx}" y="${cy + half + 24}" text-anchor="middle" fill="${C_INK}" font-size="13.2" font-weight="700">${esc(
                label
              )}</text>`
            : ""
        }
        ${
          subLabel
            ? `<text x="${cx}" y="${cy + half + 41}" text-anchor="middle" fill="${C_MUTED}" font-size="11">${esc(
                subLabel
              )}</text>`
            : ""
        }
      </g>
    `;
  }

  function wrapArt(inner, viewBox) {
    const vb = viewBox || "0 0 900 560";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="晓石精密架构设计图" style="font-family: Inter, 'SF Pro Display', -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif; overflow: visible;">
      <defs>
        <filter id="artFloat" x="-40%" y="-40%" width="180%" height="190%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#0F172A" flood-opacity="0.06"/>
          <feDropShadow dx="0" dy="1" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.04"/>
        </filter>
        <filter id="glowSoft" x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="8" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>

        <!-- 微距方向箭头（赋予所有控制流与数据流明确的物理流向语义） -->
        <marker id="arrowPri" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" style="fill:${C_PRI};"/>
        </marker>
        <marker id="arrowCyn" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" style="fill:${C_CYN};"/>
        </marker>
        <marker id="arrowAcc" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" style="fill:${C_ACC};"/>
        </marker>
        <marker id="arrowSlate" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569"/>
        </marker>
        <marker id="arrowWarn" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="${C_WARN}"/>
        </marker>

        <!-- 主题联动光学玻璃与丝带渐变（100% 绑定全局 CSS 主题变量，切换主题时 20 幅矢量图同步换肤） -->
        <linearGradient id="glassBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#FFFFFF;stop-opacity:0.96"/>
          <stop offset="60%" style="stop-color:${C_PRI};stop-opacity:0.13"/>
          <stop offset="100%" style="stop-color:${C_PRI};stop-opacity:0.24"/>
        </linearGradient>
        <linearGradient id="glassEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#FFFFFF;stop-opacity:0.96"/>
          <stop offset="60%" style="stop-color:${C_CYN};stop-opacity:0.14"/>
          <stop offset="100%" style="stop-color:${C_SEC};stop-opacity:0.24"/>
        </linearGradient>
        <linearGradient id="glassViolet" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#FFFFFF;stop-opacity:0.97"/>
          <stop offset="60%" style="stop-color:${C_ACC};stop-opacity:0.13"/>
          <stop offset="100%" style="stop-color:${C_ACC};stop-opacity:0.25"/>
        </linearGradient>
        <linearGradient id="glassAmber" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#FFFFFF;stop-opacity:0.97"/>
          <stop offset="100%" style="stop-color:#E2E8F0;stop-opacity:0.65"/>
        </linearGradient>
        <linearGradient id="glassCore" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#090E1A"/>
          <stop offset="58%" style="stop-color:#152246"/>
          <stop offset="100%" style="stop-color:${C_PRI}"/>
        </linearGradient>
        <linearGradient id="glassWhite" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.98"/>
          <stop offset="100%" stop-color="#F1F5F9" stop-opacity="0.88"/>
        </linearGradient>

        <linearGradient id="ribbonMain" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:${C_PRI};stop-opacity:0.90"/>
          <stop offset="55%" style="stop-color:${C_ACC};stop-opacity:0.86"/>
          <stop offset="100%" style="stop-color:${C_CYN};stop-opacity:0.92"/>
        </linearGradient>
        <linearGradient id="ribbonLoss" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#64748B" stop-opacity="0.20"/>
          <stop offset="65%" stop-color="#94A3B8" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.01"/>
        </linearGradient>
        <linearGradient id="ribbonViolet" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:${C_ACC};stop-opacity:0.88"/>
          <stop offset="100%" style="stop-color:${C_CYN};stop-opacity:0.88"/>
        </linearGradient>
        <linearGradient id="beamVert" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:${C_CYN};stop-opacity:0.05"/>
          <stop offset="50%" style="stop-color:${C_PRI};stop-opacity:0.58"/>
          <stop offset="100%" style="stop-color:${C_ACC};stop-opacity:0.05"/>
        </linearGradient>
        <radialGradient id="ambientPool" cx="50%" cy="50%" r="50%">
          <stop offset="0%" style="stop-color:${C_CYN};stop-opacity:0.045"/>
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
          ${leaderNote(282, 266, 214, "right", C_PRI, "02 · PRIVATE VAULT", "魔哈私域模型与国密防拷", "版本血缘 · SM4 内存态解密", 254)}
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
          <text x="82" y="84" fill="${C_MUTED}" font-size="12" font-weight="600">企业 AI 试点探索洪流</text>

          <!-- 上下耗散支流（克制冷灰调） -->
          <path d="M 88 128 C 236 128, 298 80, 448 70 L 448 134 C 308 142, 242 206, 88 206 Z" fill="url(#ribbonLoss)"/>
          <path d="M 88 166 C 232 166, 296 114, 386 104" fill="none" stroke="${C_MUTED}" stroke-width="1.1" stroke-dasharray="3 4" marker-end="url(#arrowSlate)"/>
          <text x="266" y="42" fill="${C_SLATE}" font-size="13.2" font-weight="700">耗散一：异构算力孤岛与空转（利用率 &lt;35%）</text>
          <text x="266" y="60" fill="${C_MUTED}" font-size="11.4">多代际 GPU / NPU 割裂，排队与闲置并存</text>

          <path d="M 88 274 C 242 274, 308 362, 448 380 L 448 450 C 294 434, 230 396, 88 396 Z" fill="url(#ribbonLoss)"/>
          <path d="M 88 334 C 238 334, 304 402, 438 416" fill="none" stroke="${C_MUTED}" stroke-width="1.1" stroke-dasharray="3 4" marker-end="url(#arrowSlate)"/>
          <text x="288" y="438" fill="${C_SLATE}" font-size="13.2" font-weight="700">耗散二：百 GB 冷启动拥塞与商业结算缺位</text>
          <text x="288" y="456" fill="${C_MUTED}" font-size="11.4">缺国密防拷、安全网关与自动化复式账簿</text>

          <!-- 中央窄门与破晓放大光束 -->
          <path d="M 88 206 C 245 206, 340 232, 460 235 L 460 265 C 340 268, 245 274, 88 274 Z" fill="url(#ribbonMain)"/>
          ${streamlines}
          <path d="M 482 235 C 550 235, 584 168, 646 158 L 646 342 C 584 332, 550 265, 482 265 Z" fill="url(#ribbonMain)" fill-opacity="0.92"/>
          ${outStreamlines}

          <line x1="428" y1="214" x2="428" y2="278" stroke="${C_WARN}" stroke-width="1.2" stroke-dasharray="2 2"/>
          <text x="422" y="216" text-anchor="end" fill="${C_WARN}" font-size="23" font-weight="700">&lt; 10%</text>
          <text x="422" y="196" text-anchor="end" fill="${C_MUTED}" font-size="11.2" font-weight="600">散件拼凑最终投产率</text>

          <g filter="url(#artFloat)">
            <rect x="455" y="126" width="32" height="248" rx="16" fill="#FFFFFF" stroke="${C_LINE}" stroke-width="1.2"/>
            <rect x="460" y="134" width="22" height="232" rx="11" fill="url(#glassCore)"/>
            <line x1="471" y1="148" x2="471" y2="352" stroke="${C_CYN}" stroke-width="1.5" stroke-dasharray="3 4"/>
            <circle cx="471" cy="250" r="5.5" fill="${C_CYN}"/>
          </g>
          <text x="471" y="112" text-anchor="middle" fill="${C_PRI}" font-size="12" font-weight="700" letter-spacing="0.05em">晓石 2.0 四位一体底座</text>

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
          { x: 640, tag: "CRYPTO & AIR-GAP", title: "国密 SM4 · 零公网离线包", sub: "满足等保、密评与信创验收" }
        ];

        return wrapArt(`
          <!-- 顶部坐标基准线 -->
          <line x1="64" y1="38" x2="836" y2="38" stroke="${C_LINE}" stroke-width="1"/>
          <text x="64" y="25" fill="${C_MUTED}" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="600">MULTI-SILICON ABSTRACTION MATRIX · 跨代际硬件无锁定适配</text>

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
            <text x="164" y="279" fill="#FFFFFF" font-size="16" font-weight="700">晓石云原生中立自研内核（软硬解耦 · 零单一厂商锁定）</text>
            <text x="164" y="299" fill="#94A3B8" font-size="11.5">统一容器调度器 · 统一卡级遥测归一 · 统一 P2P 预热存储 · 统一安全网关</text>
            <text x="792" y="289" text-anchor="end" fill="${C_CYN}" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700">OPEN HAL v2.0</text>
          </g>

          <!-- 下排：全信创操作系统与国密离线交付基座 -->
          ${botPillars
            .map(
              (b) => `
              <line x1="${b.x}" y1="320" x2="${b.x}" y2="372" stroke="${C_SLATE}" stroke-width="1.5" stroke-dasharray="3 3" marker-end="url(#arrowSlate)"/>
              <line x1="${b.x - 130}" y1="378" x2="${b.x + 130}" y2="378" stroke="${C_PRI}" stroke-width="2"/>
              <text x="${b.x}" y="400" text-anchor="middle" fill="${C_PRI}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.08em">${esc(b.tag)}</text>
              <text x="${b.x}" y="423" text-anchor="middle" fill="${C_INK}" font-size="15" font-weight="700">${esc(b.title)}</text>
              <text x="${b.x}" y="444" text-anchor="middle" fill="${C_MUTED}" font-size="11.6">${esc(b.sub)}</text>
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
          <text x="204" y="175" text-anchor="middle" fill="${C_PRI}" font-size="9.8" font-weight="600" letter-spacing="0.1em">ZONE A · 生产一区</text>
          <text x="204" y="201" text-anchor="middle" fill="${C_INK}" font-size="25" font-weight="700">200 NPU</text>
          <text x="204" y="221" text-anchor="middle" fill="${C_MUTED}" font-size="11.2">华为昇腾 910 · 稳态池化</text>

          <g filter="url(#artFloat)">
            <circle cx="696" cy="192" r="102" fill="#FFFFFF" stroke="${C_LINE}" stroke-width="1.3"/>
          </g>
          ${polarTicks(696, 192, 85, 93, 40, C_ACC, 0.75)}
          <circle cx="696" cy="192" r="75" fill="none" stroke="#E2E8F0" stroke-width="4.5"/>
          <circle cx="696" cy="192" r="75" fill="none" stroke="${C_ACC}" stroke-width="4.5" stroke-dasharray="415 80" stroke-linecap="round"/>
          <text x="696" y="175" text-anchor="middle" fill="${C_ACC}" font-size="9.8" font-weight="600" letter-spacing="0.1em">ZONE B · 生产二区</text>
          <text x="696" y="201" text-anchor="middle" fill="${C_INK}" font-size="25" font-weight="700">200 NPU</text>
          <text x="696" y="221" text-anchor="middle" fill="${C_MUTED}" font-size="11.2">32 卡 PD 分离在线</text>

          <line x1="306" y1="188" x2="382" y2="188" stroke="${C_PRI}" stroke-width="1.5"/>
          <line x1="306" y1="195" x2="382" y2="195" stroke="${C_CYN}" stroke-width="2.2"/>
          <line x1="518" y1="188" x2="594" y2="188" stroke="${C_ACC}" stroke-width="1.5"/>
          <line x1="518" y1="195" x2="594" y2="195" stroke="${C_CYN}" stroke-width="2.2"/>

          <g filter="url(#artFloat)">
            <circle cx="450" cy="192" r="66" fill="url(#glassCore)"/>
            <circle cx="450" cy="192" r="57" fill="none" stroke="${C_CYN}" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="3 3"/>
            <text x="450" y="187" text-anchor="middle" fill="#FFFFFF" font-size="20" font-weight="700">400 卡</text>
            <text x="450" y="207" text-anchor="middle" fill="${C_CYN}" font-size="11" font-weight="600">超百 P 统一池化</text>
            <text x="450" y="224" text-anchor="middle" fill="#CBD5E1" font-size="9.6">7×24h 零重大故障</text>
          </g>

          <!-- 下半：带 Y 轴量纲刻度与时间基准的生产吞吐曲线 -->
          <g transform="translate(0, 12)">
            <line x1="102" y1="336" x2="102" y2="448" stroke="${C_INK}" stroke-width="1.3"/>
            <line x1="102" y1="352" x2="824" y2="352" stroke="#E2E8F0" stroke-width="0.9" stroke-dasharray="3 4"/>
            <line x1="102" y1="400" x2="824" y2="400" stroke="#E2E8F0" stroke-width="0.9" stroke-dasharray="3 4"/>
            <line x1="102" y1="448" x2="824" y2="448" stroke="${C_INK}" stroke-width="1.3"/>
            <text x="92" y="356" text-anchor="end" fill="${C_MUTED}" font-size="10" font-family="JetBrains Mono, monospace">10B</text>
            <text x="92" y="404" text-anchor="end" fill="${C_MUTED}" font-size="10" font-family="JetBrains Mono, monospace">5B</text>
            <text x="92" y="451" text-anchor="end" fill="${C_MUTED}" font-size="10" font-family="JetBrains Mono, monospace">0</text>
            ${[0, 1, 2, 3, 4, 5, 6]
              .map((i) => {
                const x = 102 + i * 120;
                return `<line x1="${x}" y1="448" x2="${x}" y2="454" stroke="${C_MUTED}" stroke-width="1.1"/>
                        <text x="${x}" y="468" text-anchor="middle" fill="${C_MUTED}" font-size="10" font-family="JetBrains Mono, monospace">D-${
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
            <text x="480" y="318" text-anchor="middle" fill="${C_INK}" font-size="14.5" font-weight="700">月均 100 亿+ 商业 Token 稳态吞吐  ·  生产网关健康度 &gt; 97%</text>
          </g>
        `);
      }
    },

    /* 5. 产品全貌 (1/2)：纯粹 3D 等轴光学微结构三叠层（去除板面 2D 白椭圆贴纸，纯几何内芯 + 外置对齐引注） */
    "three-engines-iso": {
      name: "三大核心业务引擎纯粹等轴光学叠层图（产品全貌）",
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
          ${leaderNote(286, 266, 232, "right", C_SEC, "ENGINE 02 · 魔哈 Moha", "私域资产仓与国密防拷", "内网版 HuggingFace · SM4 内存解密")}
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
            <text x="${cx}" y="${cy + 7}" text-anchor="middle" fill="${color}" font-size="9.6" font-weight="600" letter-spacing="0.1em">${esc(
          code
        )}</text>
            <text x="${cx}" y="${cy + 24}" text-anchor="middle" fill="${C_INK}" font-size="13.8" font-weight="700">${esc(
          title
        )}</text>
          </g>
          <text x="${cx}" y="${cy + 74}" text-anchor="middle" fill="${C_MUTED}" font-size="11.4">${esc(sub)}</text>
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
            <text x="466" y="269" text-anchor="middle" fill="#FFFFFF" font-size="13.8" font-weight="700">统一身份认证 (IAM)  ·  安全接入网关  ·  机构级 OEM 品牌引擎</text>
            <text x="466" y="287" text-anchor="middle" fill="#94A3B8" font-size="10.6">OIDC / OAuth2 单点贯通五端  ·  开发者自服务与全局运营账务权限彻底隔离</text>
          </g>

          <text x="450" y="34" text-anchor="middle" fill="${C_PRI}" font-size="10.8" font-weight="600" letter-spacing="0.14em">SELF-SERVICE · 敏捷使用与生态门户侧</text>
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
      name: "晓石 2.0 传统横向四层平面架构与双纵贯保障图",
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
            code: "L3 · 核心引擎", name: "三大引擎与商业化", sub: "晓石核心差异能力",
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
              ["多卡协同调度", "齐步拉起 · 闲时回填"],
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
          const x = 142;
          const w = 614;
          const n = ly.items.length;
          const gap = 8;
          const startX = x + 136;
          const availW = w - 148;
          const cardW = (availW - gap * (n - 1)) / n;
          const cards = ly.items
            .map(([t, s], idx) => {
              const cx = startX + idx * (cardW + gap);
              const cy = ly.y + 13;
              const ch = ly.h - 26;
              return `
                <rect x="${cx.toFixed(1)}" y="${cy}" width="${cardW.toFixed(1)}" height="${ch}" rx="8" fill="#FFFFFF" fill-opacity="${
                  ly.dark ? "0.10" : "1"
                }" stroke="${ly.dark ? "#FFFFFF" : "#E2E8F0"}" stroke-opacity="${ly.dark ? "0.24" : "1"}" stroke-width="1"/>
                <text x="${(cx + cardW / 2).toFixed(1)}" y="${cy + ch * 0.44}" text-anchor="middle" fill="${
                  ly.dark ? "#FFFFFF" : C_INK
                }" font-size="12.4" font-weight="700">${esc(t)}</text>
                <text x="${(cx + cardW / 2).toFixed(1)}" y="${cy + ch * 0.78}" text-anchor="middle" fill="${
                  ly.dark ? "#CBD5E1" : C_MUTED
                }" font-size="10.2">${esc(s)}</text>`;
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
            <text x="${x + 16}" y="${ly.y + 24}" fill="${ly.dark ? C_CYN : ly.bar}" font-size="9.8" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.06em">${esc(ly.code)}</text>
            <text x="${x + 16}" y="${ly.y + 47}" fill="${ly.dark ? "#FFFFFF" : C_INK}" font-size="13.4" font-weight="700">${esc(ly.name)}</text>
            <text x="${x + 16}" y="${ly.y + 67}" fill="${ly.dark ? "#94A3B8" : C_MUTED}" font-size="10.2">${esc(ly.sub)}</text>
            ${cards}
          `;
        };

        const renderPillar = (x, accent, tag, title, bullets) => `
          <g filter="url(#artFloat)">
            <rect x="${x}" y="54" width="96" height="430" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-opacity="0.9" stroke-width="1.2"/>
            <line x1="${x + 20}" y1="54" x2="${x + 76}" y2="54" stroke="${accent}" stroke-width="2.6" stroke-linecap="round"/>
          </g>
          <text x="${x + 48}" y="78" text-anchor="middle" fill="${accent}" font-size="9.2" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.06em">${esc(tag)}</text>
          <text x="${x + 48}" y="102" text-anchor="middle" fill="${C_INK}" font-size="13.2" font-weight="700">${esc(title)}</text>
          <line x1="${x + 16}" y1="116" x2="${x + 80}" y2="116" stroke="#E2E8F0" stroke-width="1"/>
          ${bullets
            .map(
              ([bt, bs], i) => `
              <rect x="${x + 10}" y="${132 + i * 86}" width="76" height="70" rx="8" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
              <text x="${x + 48}" y="${162 + i * 86}" text-anchor="middle" fill="${C_INK}" font-size="11.6" font-weight="700">${esc(bt)}</text>
              <text x="${x + 48}" y="${184 + i * 86}" text-anchor="middle" fill="${C_MUTED}" font-size="9.8">${esc(bs)}</text>`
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
          ${renderPillar(774, C_CYN, "RELIABILITY", "全景运维", [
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
              <line x1="449" y1="${cy + 3}" x2="449" y2="${cy + 25}" stroke="${C_SLATE}" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#arrowSlate)"/>
              <line x1="569" y1="${cy + 27}" x2="569" y2="${cy + 5}" stroke="${C_PRI}" stroke-opacity="0.72" stroke-width="1.6" marker-end="url(#arrowPri)"/>`
            )
            .join("")}
        `);
      }
    },

    /* 8. 解决问题：带 Y 轴量纲基准的散件拼凑 vs 晓石一体化 TCO 双曲线图 */
    "architecture-tco-curve": {
      name: "开源散件拼凑 vs 晓石原生闭环 TCO 与周期双曲线图",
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
                 <text x="94" y="${y + 4}" text-anchor="end" fill="${C_MUTED}" font-size="10" font-family="JetBrains Mono, monospace">${lbl}</text>`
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
                 <text x="${x}" y="466" text-anchor="middle" fill="${C_MUTED}" font-size="11.4" font-weight="600">${esc(t)}</text>`
            )
            .join("")}
          <text x="104" y="70" fill="${C_INK}" font-size="12.5" font-weight="700">累计建设与长期运维总拥有成本 (TCO 相对指数)</text>
          <text x="808" y="70" text-anchor="end" fill="${C_MUTED}" font-size="10.8">对比自建 7~8 套开源散件方案测算</text>

          <path d="M 104 416 C 244 370, 434 250, 808 112 L 808 324 C 524 332, 278 352, 278 352 C 228 376, 168 404, 104 416 Z" fill="url(#ribbonMain)" fill-opacity="0.12"/>

          <!-- 上曲线：散件拼凑 -->
          <path d="M 104 416 C 244 370, 434 250, 804 114" fill="none" stroke="${C_WARN}" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#arrowWarn)"/>
          <circle cx="324" cy="318" r="4" fill="#FFFFFF" stroke="${C_WARN}" stroke-width="2"/>
          <text x="324" y="298" text-anchor="middle" fill="${C_WARN}" font-size="11.4" font-weight="600">异构监控与账号打通二开</text>
          <circle cx="564" cy="212" r="4" fill="#FFFFFF" stroke="${C_WARN}" stroke-width="2"/>
          <text x="552" y="190" text-anchor="end" fill="${C_WARN}" font-size="11.4" font-weight="600">升级兼容踩坑 · 月底人工对账</text>
          <text x="800" y="96" text-anchor="end" fill="${C_WARN}" font-size="13.2" font-weight="700">开源散件拼凑（周期 9~12 个月）</text>

          <!-- 下曲线：晓石一体化 -->
          <path d="M 104 416 C 168 404, 228 376, 278 352 C 454 338, 624 330, 804 324" fill="none" stroke="url(#ribbonMain)" stroke-width="3.4" stroke-linecap="round" marker-end="url(#arrowCyn)"/>
          <line x1="278" y1="352" x2="278" y2="440" stroke="${C_PRI}" stroke-width="1.2" stroke-dasharray="3 3"/>
          <circle cx="278" cy="352" r="6" fill="${C_CYN}" fill-opacity="0.22"/>
          <circle cx="278" cy="352" r="3.6" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="2"/>
          <text x="290" y="374" fill="${C_INK}" font-size="13" font-weight="700">最快 0.5 天全栈私有化交付就绪</text>
          <text x="290" y="392" fill="${C_MUTED}" font-size="11.2">离线包开箱即用：调度 + 资产仓 + 网关 + 账簿</text>
          <text x="800" y="350" text-anchor="end" fill="${C_PRI}" font-size="13.2" font-weight="700">晓石 2.0 四位一体底座</text>

          <line x1="748" y1="140" x2="748" y2="318" stroke="${C_PRI}" stroke-width="1.6"/>
          <circle cx="748" cy="140" r="3.2" fill="${C_PRI}"/>
          <circle cx="748" cy="318" r="3.2" fill="${C_PRI}"/>
          <text x="734" y="226" text-anchor="end" fill="${C_PRI}" font-size="24" font-weight="700">TCO -50%+</text>
          <text x="734" y="246" text-anchor="end" fill="${C_SLATE}" font-size="11.4" font-weight="600">省去 8~10 人专职集成团队</text>
        `);
      }
    },

    /* 9. 异构算力池化：异构晶圆 → 多算力资源池管理 ⇄ 协同调度棱镜 → 工作空间配额水位（纯平面无框风格） */
    "silicon-tidal-pool": {
      name: "多元异构芯片、多算力资源池管理与调度双向协同图",
      render() {
        const pools = [
          { y: 112, clr: C_PRI, name: "整卡独占训推池", sub: "大参数训练 · 物理拓扑亲和", pct: "78% 在用", w: 138 },
          { y: 222, clr: C_CYN, name: "vGPU / vNPU 分片池", sub: "1/2 ~ 1/8 算力显存硬隔离", pct: "64 份就绪", w: 108 },
          { y: 332, clr: C_ACC, name: "跨池潮汐共享池", sub: "波谷空闲回填 · 高优秒级抢占", pct: "弹性借用", w: 124 }
        ];

        return wrapArt(`
          <!-- 顶部三段建筑基准标尺 -->
          <line x1="32" y1="54" x2="866" y2="54" stroke="${C_LINE}" stroke-width="1"/>
          <text x="32" y="42" text-anchor="start" fill="${C_PRI}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">01 · HETEROGENEOUS SILICON</text>
          <text x="348" y="42" text-anchor="middle" fill="${C_CYN}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">02 · MULTI-POOL &amp; SCHEDULER SYNERGY</text>
          <text x="720" y="42" text-anchor="middle" fill="${C_ACC}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">03 · WORKSPACE QUOTA &amp; FLAVOR</text>

          <!-- 区块 1：异构芯片晶圆封装 -->
          ${precisionWaferDie(86, 132, 48, C_PRI, "NVIDIA GPU", "整卡 / vGPU")}
          ${precisionWaferDie(86, 260, 48, C_CYN, "华为昇腾 NPU", "910 / 310 vNPU")}
          ${precisionWaferDie(86, 388, 48, C_ACC, "海光 / 沐曦", "标准插件纳管")}

          <path d="M 122 132 C 152 132, 160 144, 184 144" fill="none" stroke="${C_PRI}" stroke-width="1.8" marker-end="url(#arrowPri)"/>
          <path d="M 122 260 L 184 256" fill="none" stroke="${C_CYN}" stroke-width="1.8" marker-end="url(#arrowCyn)"/>
          <path d="M 122 388 C 152 388, 160 366, 184 366" fill="none" stroke="${C_ACC}" stroke-width="1.8" marker-end="url(#arrowAcc)"/>

          <!-- 区块 2：无框建筑细线多算力资源池管理 -->
          ${pools
            .map(
              (p) => `
              <g transform="translate(192, ${p.y})">
                <line x1="0" y1="0" x2="184" y2="0" stroke="${p.clr}" stroke-width="2.2"/>
                <text x="0" y="22" fill="${C_INK}" font-size="13" font-weight="700">${esc(p.name)}</text>
                <text x="0" y="41" fill="${C_MUTED}" font-size="10.4">${esc(p.sub)}</text>
                <rect x="0" y="51" width="184" height="6" rx="3" fill="#F1F5F9"/>
                <rect x="0" y="51" width="${p.w}" height="6" rx="3" fill="${p.clr}" fill-opacity="0.82"/>
                <text x="184" y="21" text-anchor="end" fill="${p.clr}" font-size="10.2" font-weight="600">${esc(p.pct)}</text>
              </g>`
            )
            .join("")}

          <!-- 资源池 ⇄ 协同调度中枢 双向闭环光路 -->
          <path d="M 384 146 C 414 146, 422 204, 442 224" fill="none" stroke="${C_PRI}" stroke-width="1.6" marker-end="url(#arrowPri)"/>
          <path d="M 384 254 L 424 254" fill="none" stroke="${C_CYN}" stroke-width="1.8" marker-end="url(#arrowCyn)"/>
          <path d="M 384 364 C 414 364, 422 304, 442 284" fill="none" stroke="${C_ACC}" stroke-width="1.6" marker-end="url(#arrowAcc)"/>

          <!-- 上下双向反馈弧线 -->
          <path d="M 284 102 C 338 72, 434 78, 480 184" fill="none" stroke="${C_CYN}" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#arrowCyn)"/>
          <text x="398" y="96" text-anchor="middle" fill="${C_SEC}" font-size="10.2" font-weight="600">余量与碎片实时上报</text>

          <path d="M 480 326 C 434 434, 338 442, 284 406" fill="none" stroke="${C_PRI}" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arrowPri)"/>
          <text x="396" y="440" text-anchor="middle" fill="${C_PRI}" font-size="10.2" font-weight="600">按需选池 · 跨池借卡 · 高优回收</text>

          <!-- 中央平面几何协同调度六角晶核 -->
          <g filter="url(#artFloat)">
            <polygon points="482,190 532,218 532,290 482,318 432,290 432,218" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.4"/>
            <polygon points="482,200 524,224 524,284 482,308 440,284 440,224" fill="url(#glassCore)"/>
            <polygon points="482,210 515,229 515,279 482,298 449,279 449,229" fill="none" stroke="${C_CYN}" stroke-opacity="0.45" stroke-width="1"/>
            <text x="482" y="250" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="700">协同调度</text>
            <text x="482" y="268" text-anchor="middle" fill="${C_CYN}" font-size="9.8" font-weight="600">多池联动</text>
            <text x="482" y="284" text-anchor="middle" fill="#CBD5E1" font-size="8.8">准入 / 借用 / 抢占</text>
          </g>

          <line x1="534" y1="254" x2="562" y2="254" stroke="${C_PRI}" stroke-width="2" marker-end="url(#arrowPri)"/>

          <!-- 区块 3：工作空间配额水位与 Flavor 余量探测 -->
          <text x="572" y="84" fill="${C_INK}" font-size="14.2" font-weight="700">保底独占 + 空闲潮汐借用精密水位</text>
          <text x="572" y="104" fill="${C_MUTED}" font-size="10.8">集群 → 租户 → 工作空间三级硬隔离准入</text>

          <line x1="572" y1="136" x2="866" y2="136" stroke="${C_LINE}" stroke-width="1"/>
          ${[0, 25, 50, 75, 100]
            .map((pct) => {
              const x = (572 + (pct / 100) * 294).toFixed(1);
              return `<line x1="${x}" y1="131" x2="${x}" y2="140" stroke="${C_MUTED}" stroke-width="1"/>
                      <text x="${x}" y="125" text-anchor="middle" fill="${C_MUTED}" font-size="9.5" font-family="JetBrains Mono, monospace">${pct}%</text>`;
            })
            .join("")}

          <defs>
            <clipPath id="tidalTrack1"><rect x="572" y="180" width="294" height="20" rx="10"/></clipPath>
            <clipPath id="tidalTrack2"><rect x="572" y="260" width="294" height="20" rx="10"/></clipPath>
          </defs>

          <text x="572" y="170" fill="${C_INK}" font-size="12" font-weight="700">高优生产推理空间（SLA 保障）</text>
          <text x="866" y="170" text-anchor="end" fill="${C_PRI}" font-size="10.6" font-weight="700">保底 65% + 弹性 20%</text>
          <rect x="572" y="180" width="294" height="20" rx="10" fill="#F1F5F9"/>
          <g clip-path="url(#tidalTrack1)">
            <rect x="572" y="180" width="191" height="20" fill="url(#glassCore)"/>
            <rect x="763" y="180" width="59" height="20" fill="${C_CYN}" fill-opacity="0.88"/>
          </g>
          <line x1="763" y1="175" x2="763" y2="205" stroke="${C_INK}" stroke-width="1.3" stroke-dasharray="2 2"/>

          <text x="572" y="250" fill="${C_INK}" font-size="12" font-weight="700">微调与批推理空间（波谷回填）</text>
          <text x="866" y="250" text-anchor="end" fill="${C_SEC}" font-size="10.6" font-weight="700">保底 30% + 借用 55%</text>
          <rect x="572" y="260" width="294" height="20" rx="10" fill="#F1F5F9"/>
          <g clip-path="url(#tidalTrack2)">
            <rect x="572" y="260" width="88" height="20" fill="${C_ACC}"/>
            <rect x="660" y="260" width="162" height="20" fill="url(#ribbonMain)" fill-opacity="0.86"/>
          </g>
          <line x1="660" y1="255" x2="660" y2="285" stroke="${C_INK}" stroke-width="1.3" stroke-dasharray="2 2"/>

          <line x1="572" y1="312" x2="866" y2="312" stroke="#E2E8F0" stroke-width="1"/>
          <text x="572" y="336" fill="${C_INK}" font-size="12.6" font-weight="700">Flavor 规格可调度余量实时探测</text>
          ${[
            ["8×Ascend 910B 整卡池", "12 组就绪", C_CYN],
            ["4×NVIDIA H800 整卡池", "6 组就绪", C_PRI],
            ["1/4 vNPU / vGPU 分片池", "64 份余量", C_ACC]
          ]
            .map(
              ([spec, st, clr], idx) => `
              <g transform="translate(572, ${352 + idx * 34})">
                <line x1="0" y1="0" x2="0" y2="22" stroke="${clr}" stroke-width="2.6"/>
                <text x="10" y="15" fill="${C_INK}" font-size="11.6" font-weight="600">${esc(spec)}</text>
                <text x="294" y="15" text-anchor="end" fill="${clr}" font-size="11" font-weight="700">● ${esc(st)}</text>
              </g>`
            )
            .join("")}
        `);
      }
    },

    /* 10. 分布式协同调度：Volcano Gang 齐步时序矩阵与空闲休眠回收图 */
    "volcano-gang-matrix": {
      name: "Volcano Gang 齐步时序装填矩阵与空闲休眠波形图",
      render() {
        return wrapArt(`
          <text x="72" y="62" fill="${C_INK}" font-size="15.5" font-weight="700">多机多卡分布式训推时序装填对比（Node 01 ~ Node 04）</text>
          <text x="72" y="83" fill="${C_MUTED}" font-size="11.8">齐步拉起消除半数节点空等互锁，碎片整理将零散卡槽压实为整机可用块</text>

          <text x="72" y="116" fill="${C_WARN}" font-size="12" font-weight="700">传统调度：部分卡挂起死等 + 跨机碎片闲置（利用率 ~32%）</text>
          <g transform="translate(72, 128)">
            ${[0, 1, 2, 3]
              .map(
                (row) => `
                <rect x="0" y="${row * 34}" width="340" height="22" rx="4" fill="#F1F5F9"/>
                <rect x="4" y="${row * 34 + 3}" width="${row % 2 === 0 ? 110 : 76}" height="16" rx="3" fill="#94A3B8" fill-opacity="0.55"/>
                <rect x="${row % 2 === 0 ? 182 : 142}" y="${row * 34 + 3}" width="84" height="16" rx="3" fill="#FFE4E6" stroke="${C_WARN}" stroke-dasharray="3 2"/>
              `
              )
              .join("")}
          </g>

          <text x="476" y="116" fill="${C_PRI}" font-size="12" font-weight="700">晓石 Volcano 编排：齐步同步启动 + 紧凑无碎片（提效 40%+）</text>
          <g transform="translate(476, 128)">
            ${[0, 1, 2, 3]
              .map(
                (row) => `
                <rect x="0" y="${row * 34}" width="356" height="22" rx="4" fill="#F1F5F9"/>
                <rect x="4" y="${row * 34 + 3}" width="204" height="16" rx="3" fill="url(#glassCore)"/>
                <rect x="214" y="${row * 34 + 3}" width="138" height="16" rx="3" fill="url(#ribbonMain)"/>
              `
              )
              .join("")}
            <line x1="4" y1="-6" x2="4" y2="130" stroke="${C_PRI}" stroke-width="2"/>
            <line x1="214" y1="-6" x2="214" y2="130" stroke="${C_CYN}" stroke-width="2"/>
          </g>

          <line x1="72" y1="306" x2="832" y2="306" stroke="#E2E8F0" stroke-width="1"/>
          <text x="72" y="338" fill="${C_INK}" font-size="15" font-weight="700">开发容器下班空闲自动休眠与夜间离线批推理错峰回填</text>

          <line x1="72" y1="462" x2="832" y2="462" stroke="${C_INK}" stroke-width="1.3"/>
          <path d="M 72 462 L 110 384 L 165 390 L 220 372 L 285 382 L 330 456 L 832 456" fill="none" stroke="${C_PRI}" stroke-width="2.5"/>
          <line x1="72" y1="432" x2="832" y2="432" stroke="${C_MUTED}" stroke-width="1" stroke-dasharray="4 4"/>
          <text x="196" y="424" text-anchor="middle" fill="${C_SLATE}" font-size="10.5" font-weight="600">空闲自动休眠判定线</text>

          <path d="M 342 462 C 384 386, 464 370, 566 372 C 668 374, 748 388, 800 462 Z" fill="url(#ribbonMain)" fill-opacity="0.18" stroke="${C_CYN}" stroke-width="2"/>
          <circle cx="330" cy="456" r="4.5" fill="${C_ACC}"/>
          <text x="188" y="486" text-anchor="middle" fill="${C_PRI}" font-size="11.2" font-weight="600">日间交互式写码调试</text>
          <text x="348" y="486" text-anchor="middle" fill="${C_SLATE}" font-size="11.2" font-weight="600">超阈值自动休眠释卡</text>
          <text x="572" y="416" text-anchor="middle" fill="${C_INK}" font-size="12.6" font-weight="700">夜间波谷算力自动回填离线批量推理</text>
        `);
      }
    },

    /* 11. 原生 PD 分离推理：NVIDIA GPU 与华为昇腾 NPU 双生态对称支撑的分光双轨光路图 */
    "pd-optical-split": {
      name: "NVIDIA GPU 与华为昇腾双生态原生 PD 分池解耦光路图",
      render() {
        const tensorCells = [];
        for (let r = 0; r < 2; r += 1) {
          const rowClr = r === 0 ? C_PRI : C_CYN;
          for (let c = 0; c < 7; c += 1) {
            tensorCells.push(
              `<rect x="${452 + c * 52}" y="${152 + r * 30}" width="42" height="20" rx="4" fill="#FFFFFF" stroke="${rowClr}" stroke-width="1.2"/>`,
              `<rect x="${458 + c * 52}" y="${159 + r * 30}" width="${16 + ((c + r) % 3) * 5}" height="6" rx="3" fill="${rowClr}"/>`
            );
          }
        }

        return wrapArt(`
          <!-- 顶部双生态同构原生支撑轨 -->
          <text x="48" y="34" fill="${C_PRI}" font-size="10.2" font-weight="600" letter-spacing="0.1em">DUAL-ECOSYSTEM NATIVE · 异构双生态同等原生支持</text>
          <line x1="48" y1="46" x2="432" y2="46" stroke="${C_PRI}" stroke-width="2.4"/>
          <text x="48" y="66" fill="${C_INK}" font-size="13.2" font-weight="700">NVIDIA GPU 全系集群</text>
          <text x="432" y="66" text-anchor="end" fill="${C_PRI}" font-size="10.8" font-weight="600">vLLM · SGLang · TensorRT-LLM</text>

          <line x1="458" y1="46" x2="842" y2="46" stroke="${C_CYN}" stroke-width="2.4"/>
          <text x="458" y="66" fill="${C_INK}" font-size="13.2" font-weight="700">华为昇腾 NPU 全系集群</text>
          <text x="842" y="66" text-anchor="end" fill="${C_SEC}" font-size="10.8" font-weight="600">MindIE · vLLM-Ascend</text>

          <!-- 请求流入与智能请求分流节点 -->
          <line x1="48" y1="292" x2="100" y2="292" stroke="${C_INK}" stroke-width="2.2" marker-end="url(#arrowSlate)"/>
          <text x="48" y="274" fill="${C_MUTED}" font-size="11" font-weight="600">请求流入</text>
          <g filter="url(#artFloat)">
            <polygon points="168,224 232,292 168,360 104,292" fill="url(#glassCore)"/>
            <polygon points="168,238 218,292 168,346 118,292" fill="none" stroke="${C_CYN}" stroke-opacity="0.5" stroke-width="1"/>
            <text x="168" y="288" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="700">智能请求分流</text>
            <text x="168" y="306" text-anchor="middle" fill="${C_CYN}" font-size="10" font-weight="600">缓存优先复用</text>
          </g>

          <path d="M 212 266 C 272 228, 304 164, 368 164" fill="none" stroke="${C_PRI}" stroke-width="2.6" marker-end="url(#arrowPri)"/>
          <text x="290" y="190" text-anchor="end" fill="${C_PRI}" font-size="11.4" font-weight="700">长文档输入块</text>
          <path d="M 212 318 C 272 356, 304 430, 368 430" fill="none" stroke="${C_ACC}" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#arrowAcc)"/>

          <!-- 上轨：Prefill 预填充池（NVIDIA + 昇腾双行并行张量） -->
          <line x1="384" y1="96" x2="842" y2="96" stroke="${C_PRI}" stroke-width="2.2"/>
          <text x="384" y="120" fill="${C_INK}" font-size="15.2" font-weight="700">Prefill 预填充池（长文档并行阅读 · 计算密集）</text>
          <text x="842" y="119" text-anchor="end" fill="${C_PRI}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">GPU / NPU POOL</text>
          <text x="384" y="139" fill="${C_MUTED}" font-size="11.4">英伟达与昇腾各自按需弹性组池，高吞吐消化海量上下文不阻塞生成</text>
          <text x="384" y="166" fill="${C_PRI}" font-size="10.4" font-weight="700">NVIDIA</text>
          <text x="384" y="196" fill="${C_SEC}" font-size="10.4" font-weight="700">昇腾 NPU</text>
          ${tensorCells.join("")}

          <!-- 中间高速 KV-Cache 传输桥 -->
          <rect x="520" y="224" width="64" height="114" fill="url(#beamVert)" fill-opacity="0.48"/>
          ${[-20, -12, -4, 4, 12, 20]
            .map(
              (dx, idx) => `
              <line x1="${552 + dx}" y1="226" x2="${552 + dx}" y2="334" stroke="${
                idx % 2 === 0 ? C_CYN : C_PRI
              }" stroke-width="1.5" stroke-dasharray="${idx % 2 === 0 ? "none" : "4 3"}" ${
                idx === 2 ? 'marker-end="url(#arrowCyn)"' : ""
              }/>`
            )
            .join("")}
          <text x="600" y="274" fill="${C_PRI}" font-size="13.2" font-weight="700">RDMA / HCCS 高速 KV-Cache 直传 ↓</text>
          <text x="600" y="294" fill="${C_MUTED}" font-size="11.2">NVLink / IB 与昇腾高速互联统一适配 · 零重复计算</text>

          <!-- 下轨：Decode 解码池 -->
          <line x1="384" y1="358" x2="842" y2="358" stroke="${C_ACC}" stroke-width="2.2"/>
          <text x="384" y="382" fill="${C_INK}" font-size="15.2" font-weight="700">Decode 解码池（逐字流式输出 · 显存带宽密集）</text>
          <text x="842" y="381" text-anchor="end" fill="${C_ACC}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">STREAMING POOL</text>
          <text x="384" y="401" fill="${C_MUTED}" font-size="11.4">英伟达与昇腾同享稳态连续批处理流式吐字，支持 LoRA 动态热挂载</text>

          <line x1="388" y1="450" x2="834" y2="450" stroke="#E2E8F0" stroke-width="1.2" marker-end="url(#arrowAcc)"/>
          <path d="M 388 450 Q 418 422 448 450 T 508 450 T 568 450 T 628 450 T 688 450 T 748 450" fill="none" stroke="url(#ribbonViolet)" stroke-width="2.6" stroke-linecap="round"/>
          ${[418, 478, 538, 598, 658, 718]
            .map(
              (tx, ti) => `
              <circle cx="${tx}" cy="${ti % 2 === 0 ? 436 : 464}" r="3.8" fill="#FFFFFF" stroke="${C_ACC}" stroke-width="2"/>
              <text x="${tx}" y="${ti % 2 === 0 ? 476 : 486}" text-anchor="middle" fill="${C_ACC}" font-size="10" font-family="JetBrains Mono, monospace" font-weight="600">t${
                ti + 1
              }</text>`
            )
            .join("")}
        `);
      }
    },

    /* 12. 节点级 P2P 数据预热：六边形星群并发互传 + 左右建筑引注（全局公约：隐藏底层分发技术栈名） */
    "p2p-constellation": {
      name: "节点级 P2P 六边形星群分片互传与完整性校验本地直挂图",
      render() {
        const pts = [
          [450, 146, "Node 01"],
          [572, 206, "Node 02"],
          [572, 322, "Node 03"],
          [450, 382, "Node 04"],
          [328, 322, "Node 05"],
          [328, 206, "Node 06"]
        ];
        const chords = [
          [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
          [0, 3], [1, 4], [2, 5], [1, 5], [2, 4], [0, 2], [3, 5]
        ];

        return wrapArt(`
          <text x="450" y="38" text-anchor="middle" fill="${C_INK}" font-size="15" font-weight="700">魔哈源端百 GB 模型权重（全链路密文分片）</text>
          <line x1="450" y1="54" x2="450" y2="104" stroke="${C_PRI}" stroke-width="2.2" marker-end="url(#arrowPri)"/>

          <circle cx="450" cy="264" r="142" fill="none" stroke="${C_LINE}" stroke-width="1" stroke-dasharray="3 5"/>
          ${chords
            .map(([a, b], idx) => {
              const p1 = pts[a];
              const p2 = pts[b];
              const mx = (p1[0] + p2[0]) / 2;
              const my = (p1[1] + p2[1]) / 2;
              return `
                <line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="${C_CYN}" stroke-width="1.35" stroke-opacity="0.48"/>
                ${idx % 2 === 0 ? `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="2.3" fill="${C_PRI}"/>` : ""}
              `;
            })
            .join("")}

          ${pts
            .map(
              ([x, y, label]) => `
              <g filter="url(#artFloat)">
                <circle cx="${x}" cy="${y}" r="34" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.4"/>
                <circle cx="${x}" cy="${y}" r="28" fill="none" stroke="${C_CYN}" stroke-width="2.6" stroke-dasharray="18 4"/>
                <text x="${x}" y="${y - 1}" text-anchor="middle" fill="${C_INK}" font-size="10.8" font-weight="700">${esc(label)}</text>
                <text x="${x}" y="${y + 13}" text-anchor="middle" fill="${C_PRI}" font-size="9" font-family="JetBrains Mono, monospace" font-weight="600">NVMe 8/8</text>
              </g>`
            )
            .join("")}

          <g filter="url(#artFloat)">
            <circle cx="450" cy="264" r="44" fill="url(#glassCore)"/>
            <text x="450" y="261" text-anchor="middle" fill="#FFFFFF" font-size="12.8" font-weight="700">P2P 星群</text>
            <text x="450" y="278" text-anchor="middle" fill="${C_CYN}" font-size="10" font-weight="600">并发预热核</text>
          </g>

          ${leaderNote(294, 206, 234, "right", C_PRI, "SINGLE SEED READ", "源端仅 1 次读取", "消除对象存储并发拥塞")}
          ${leaderNote(606, 264, 666, "left", C_CYN, "IDLE NVME MESH", "空闲本地盘高速互传", "节点越多 · 聚合带宽越高")}

          <line x1="130" y1="442" x2="770" y2="442" stroke="${C_PRI}" stroke-width="1.8"/>
          <rect x="310" y="429" width="280" height="26" rx="13" fill="url(#glassCore)"/>
          <text x="450" y="446" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="600">全节点 SHA-256 完整性强校验门控</text>
          <text x="450" y="484" text-anchor="middle" fill="${C_INK}" font-size="14.5" font-weight="700">本地 NVMe 只读直挂零网络回源  ·  百 GB 模型扩容提速 5 ~ 8 倍</text>
        `);
      }
    },

    /* 13. AIRouter 聚合网关：双凸安全透镜与多棱分光路由晶体（去圆表盘同质化 + 明确光束箭头） */
    "gateway-lenses": {
      name: "AIRouter 光学实验台双安全透镜与多棱分光容灾光路图",
      render() {
        return wrapArt(`
          <line x1="28" y1="38" x2="862" y2="38" stroke="${C_LINE}" stroke-width="1"/>
          <text x="108" y="24" text-anchor="middle" fill="${C_MUTED}" font-size="10.8" font-family="JetBrains Mono, monospace" font-weight="600">01 · CALLERS</text>
          <text x="366" y="24" text-anchor="middle" fill="${C_PRI}" font-size="10.8" font-family="JetBrains Mono, monospace" font-weight="600">02 · DUAL SECURITY LENSES</text>
          <text x="576" y="24" text-anchor="middle" fill="${C_ACC}" font-size="10.8" font-family="JetBrains Mono, monospace" font-weight="600">03 · SMART ROUTING HUB</text>
          <text x="786" y="24" text-anchor="middle" fill="${C_CYN}" font-size="10.8" font-family="JetBrains Mono, monospace" font-weight="600">04 · MODEL POOLS</text>

          <line x1="184" y1="268" x2="708" y2="268" stroke="${C_LINE}" stroke-width="1" stroke-dasharray="3 4"/>

          <g transform="translate(24, 98)">
            <circle cx="8" cy="14" r="4.5" fill="${C_PRI}"/>
            <text x="22" y="19" fill="${C_INK}" font-size="15.5" font-weight="700">企业智能体 Agents</text>
            <text x="22" y="39" fill="${C_MUTED}" font-size="12.2">高频 MCP / 工具调用</text>
          </g>
          <g transform="translate(24, 248)">
            <circle cx="8" cy="14" r="4.5" fill="${C_CYN}"/>
            <text x="22" y="19" fill="${C_INK}" font-size="15.5" font-weight="700">AI 编程 IDE 与终端</text>
            <text x="22" y="39" fill="${C_MUTED}" font-size="12.2">OpenAI / Anthropic 协议</text>
          </g>
          <g transform="translate(24, 398)">
            <circle cx="8" cy="14" r="4.5" fill="${C_ACC}"/>
            <text x="22" y="19" fill="${C_INK}" font-size="15.5" font-weight="700">行业核心业务系统</text>
            <text x="22" y="39" fill="${C_MUTED}" font-size="12.2">客服 / 物流 / 知识库</text>
          </g>

          <path d="M 196 118 C 242 118, 252 216, 282 238" fill="none" stroke="${C_PRI}" stroke-width="2.4" marker-end="url(#arrowPri)"/>
          <path d="M 196 268 L 280 268" fill="none" stroke="${C_CYN}" stroke-width="2.6" marker-end="url(#arrowCyn)"/>
          <path d="M 196 418 C 242 418, 252 320, 282 298" fill="none" stroke="${C_ACC}" stroke-width="2.4" marker-end="url(#arrowAcc)"/>

          <g filter="url(#artFloat)">
            <ellipse cx="308" cy="268" rx="26" ry="166" fill="url(#glassBlue)" stroke="${C_PRI}" stroke-width="1.6"/>
            <path d="M 300 120 Q 289 268 300 416" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-opacity="0.9"/>
          </g>
          <text x="308" y="80" text-anchor="middle" fill="${C_PRI}" font-size="13.2" font-weight="700">透镜 I · 鉴权与 RPM/TPM 限流</text>

          <rect x="334" y="222" width="68" height="92" fill="url(#ribbonMain)" fill-opacity="0.22"/>
          <line x1="336" y1="246" x2="400" y2="246" stroke="${C_CYN}" stroke-width="1.6"/>
          <line x1="336" y1="268" x2="400" y2="268" stroke="${C_PRI}" stroke-width="2.4"/>
          <line x1="336" y1="290" x2="400" y2="290" stroke="${C_ACC}" stroke-width="1.6"/>

          <g filter="url(#artFloat)">
            <ellipse cx="426" cy="268" rx="26" ry="166" fill="url(#glassViolet)" stroke="${C_ACC}" stroke-width="1.6"/>
            <path d="M 418 120 Q 407 268 418 416" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-opacity="0.9"/>
          </g>
          <path d="M 432 194 L 480 98" fill="none" stroke="${C_WARN}" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arrowWarn)"/>
          <text x="492" y="96" fill="${C_WARN}" font-size="12.5" font-weight="700">违规敏感词双向阻断留痕</text>
          <text x="426" y="466" text-anchor="middle" fill="${C_ACC}" font-size="13.2" font-weight="700">透镜 II · 双向内容合规护栏</text>

          <polygon points="452,238 500,258 500,278 452,298" fill="url(#ribbonViolet)" fill-opacity="0.34"/>

          <g filter="url(#artFloat)">
            <polygon points="576,184 656,268 576,352 496,268" fill="url(#glassCore)"/>
            <polygon points="576,198 642,268 576,338 510,268" fill="none" stroke="${C_CYN}" stroke-opacity="0.48" stroke-width="1.1"/>
            <text x="576" y="258" text-anchor="middle" fill="#FFFFFF" font-size="15.2" font-weight="700">智能路由</text>
            <text x="576" y="278" text-anchor="middle" fill="${C_CYN}" font-size="11.2" font-weight="600">毫秒级无感故障切换</text>
            <text x="576" y="296" text-anchor="middle" fill="#CBD5E1" font-size="9.8">高吞吐转发 · 实时健康探测</text>
          </g>
          <text x="576" y="382" text-anchor="middle" fill="${C_PRI}" font-size="12.5" font-weight="700">● 生产网关健康度 &gt; 97%</text>

          <path d="M 628 240 C 668 206, 682 122, 712 122" fill="none" stroke="${C_PRI}" stroke-width="2.8" marker-end="url(#arrowPri)"/>
          <path d="M 656 268 L 712 268" fill="none" stroke="${C_CYN}" stroke-width="2.6" marker-end="url(#arrowCyn)"/>
          <path d="M 628 296 C 668 330, 682 414, 712 414" fill="none" stroke="${C_MUTED}" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arrowSlate)"/>

          <text x="728" y="118" fill="${C_INK}" font-size="15" font-weight="700">本地 Rune Compute 池</text>
          <text x="728" y="138" fill="${C_MUTED}" font-size="12">昇腾 / GPU 旗舰主力承载</text>
          <text x="728" y="264" fill="${C_INK}" font-size="15" font-weight="700">国密加密行业专模</text>
          <text x="728" y="284" fill="${C_MUTED}" font-size="12">核心数据 100% 私域闭环</text>
          <text x="728" y="410" fill="${C_INK}" font-size="15" font-weight="700">受控外部商业模型</text>
          <text x="728" y="430" fill="${C_MUTED}" font-size="12">峰值溢出与容灾兜底</text>
        `);
      }
    },

    /* 16. 行业背景 (2/2)：无框建筑双断层解剖图（去除圆角卡片框，纯几何线与靶点） */
    "dual-fracture-anatomy": {
      name: "底层算力碎片与上层商业闭环断裂双断层解剖图（行业痛点）",
      render() {
        return wrapArt(`
          <text x="28" y="34" fill="${C_ACC}" font-size="11" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.1em">UPPER FRACTURE · API GOVERNANCE &amp; MONETIZATION GAP</text>
          <text x="28" y="58" fill="${C_INK}" font-size="17" font-weight="700">上层运营断层：智能体裸奔直连、缺合规护栏与月底手工拼表</text>

          <g transform="translate(28, 84)">
            <circle cx="24" cy="26" r="20" fill="#FFFFFF" stroke="${C_ACC}" stroke-width="1.6"/>
            <text x="24" y="30" text-anchor="middle" fill="${C_INK}" font-size="11" font-weight="700">Agent</text>
            <circle cx="24" cy="86" r="20" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.6"/>
            <text x="24" y="90" text-anchor="middle" fill="${C_INK}" font-size="11" font-weight="700">业务方</text>

            <path d="M 48 26 C 128 12, 180 78, 250 44" fill="none" stroke="${C_WARN}" stroke-width="2" stroke-dasharray="5 4"/>
            <path d="M 48 86 C 136 98, 184 26, 250 68" fill="none" stroke="${C_MUTED}" stroke-width="1.8" stroke-dasharray="4 4"/>

            <circle cx="292" cy="56" r="40" fill="#FFF1F2" stroke="${C_WARN}" stroke-width="1.6" stroke-dasharray="5 3"/>
            <text x="292" y="52" text-anchor="middle" fill="${C_WARN}" font-size="12.5" font-weight="700">缺安全网关</text>
            <text x="292" y="69" text-anchor="middle" fill="${C_SLATE}" font-size="10.5">无敏感词/流控</text>

            <line x1="336" y1="56" x2="418" y2="56" stroke="${C_WARN}" stroke-width="1.8" stroke-dasharray="4 4"/>

            <circle cx="462" cy="56" r="40" fill="#F8FAFC" stroke="${C_SLATE}" stroke-width="1.6" stroke-dasharray="5 3"/>
            <text x="462" y="52" text-anchor="middle" fill="${C_INK}" font-size="12.5" font-weight="700">缺自动账簿</text>
            <text x="462" y="69" text-anchor="middle" fill="${C_MUTED}" font-size="10.5">月底手工导表</text>

            <text x="524" y="48" fill="${C_INK}" font-size="15.5" font-weight="700">仅靠整机出租 · 长尾算力难消纳</text>
            <text x="524" y="71" fill="${C_MUTED}" font-size="12.5">中小企业买不起整卡，Token 零售无法落地</text>
          </g>

          <line x1="28" y1="226" x2="852" y2="226" stroke="${C_LINE}" stroke-width="1.2"/>
          <path d="M 168 226 L 198 214 L 224 238 L 254 216 L 282 236 L 312 226" fill="none" stroke="${C_WARN}" stroke-width="2"/>
          <rect x="328" y="212" width="224" height="28" rx="14" fill="${C_INK}"/>
          <text x="440" y="230" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="600">硬件投入与业务产出之间的双重断层</text>
          <path d="M 568 226 L 598 214 L 624 238 L 654 216 L 682 236 L 712 226" fill="none" stroke="${C_WARN}" stroke-width="2"/>

          <text x="28" y="278" fill="${C_PRI}" font-size="11" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.1em">LOWER FRACTURE · SILICON SILOS &amp; COLD-START BOTTLENECK</text>
          <text x="28" y="302" fill="${C_INK}" font-size="17" font-weight="700">底层工程断层：多芯孤岛空转（利用率 &lt;35%）与百 GB 拉取拥塞</text>

          <g transform="translate(28, 328)">
            <line x1="0" y1="0" x2="152" y2="0" stroke="${C_PRI}" stroke-width="2.2"/>
            <text x="0" y="22" fill="${C_INK}" font-size="13.5" font-weight="700">GPU 算力孤岛</text>
            <rect x="0" y="34" width="44" height="18" rx="3" fill="${C_PRI}"/>
            <rect x="52" y="34" width="44" height="18" rx="3" fill="${C_PRI}"/>
            <rect x="104" y="34" width="44" height="18" rx="3" fill="#FFE4E6" stroke="${C_WARN}" stroke-dasharray="3 2"/>
            <text x="0" y="72" fill="${C_MUTED}" font-size="11">排队严重 · 碎片闲置</text>

            <line x1="176" y1="4" x2="176" y2="76" stroke="${C_WARN}" stroke-width="2" stroke-dasharray="4 3"/>

            <line x1="200" y1="0" x2="352" y2="0" stroke="${C_CYN}" stroke-width="2.2"/>
            <text x="200" y="22" fill="${C_INK}" font-size="13.5" font-weight="700">国产 NPU 孤岛</text>
            <rect x="200" y="34" width="44" height="18" rx="3" fill="${C_CYN}"/>
            <rect x="252" y="34" width="44" height="18" rx="3" fill="#E2E8F0"/>
            <rect x="304" y="34" width="44" height="18" rx="3" fill="#E2E8F0"/>
            <text x="200" y="72" fill="${C_MUTED}" font-size="11">整卡空转 · 无法互借</text>

            <polygon points="376,16 446,34 446,52 376,70" fill="#FFF1F2" stroke="${C_WARN}" stroke-width="1.4"/>
            <text x="406" y="47" text-anchor="middle" fill="${C_WARN}" font-size="10.8" font-weight="700">I/O 拥塞</text>

            <text x="468" y="32" fill="${C_INK}" font-size="15.5" font-weight="700">百 GB 模型单点拉取耗时数十分钟</text>
            <text x="468" y="56" fill="${C_MUTED}" font-size="12.5">核心微调权重明文散落磁盘，极易被拷走外流</text>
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

          <text x="224" y="62" text-anchor="middle" fill="${C_PRI}" font-size="10.8" font-weight="600" letter-spacing="0.12em">ENTERPRISE PRIVATE FORTRESS</text>
          <text x="224" y="85" text-anchor="middle" fill="${C_INK}" font-size="16" font-weight="700">政企专有云 · 纯内网三级硬隔离</text>

          <circle cx="224" cy="272" r="144" fill="none" stroke="${C_PRI}" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="6 4"/>
          <text x="224" y="114" text-anchor="middle" fill="${C_SLATE}" font-size="10.6" font-weight="600">第一层：零公网离线制品包 · 集团统一 IAM</text>
          <circle cx="224" cy="282" r="104" fill="#FFFFFF" stroke="${C_ACC}" stroke-width="1.3"/>
          <text x="224" y="160" text-anchor="middle" fill="${C_ACC}" font-size="10.2" font-weight="600">第二层：子公司配额池</text>
          <text x="224" y="212" text-anchor="middle" fill="${C_PRI}" font-size="10.2" font-weight="600">第三层：项目组私域空间</text>

          <g filter="url(#artFloat)">
            <circle cx="224" cy="292" r="62" fill="url(#glassCore)"/>
            <text x="224" y="287" text-anchor="middle" fill="#FFFFFF" font-size="13.2" font-weight="700">国密 SM4 密文仓</text>
            <text x="224" y="305" text-anchor="middle" fill="${C_CYN}" font-size="10.2" font-weight="600">双向敏感词全审计</text>
          </g>
          <text x="224" y="458" text-anchor="middle" fill="${C_INK}" font-size="14" font-weight="700">核心语料与模型权重 100% 不出私域</text>
          <text x="224" y="478" text-anchor="middle" fill="${C_MUTED}" font-size="11.4">满足信创替代、等保与密评验收</text>

          <text x="676" y="62" text-anchor="middle" fill="${C_SEC}" font-size="10.8" font-weight="600" letter-spacing="0.12em">ACADEMIC AGILE CLOUD</text>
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
                  <text x="${nx}" y="${(Number(ny) + 4).toFixed(1)}" text-anchor="middle" fill="${C_INK}" font-size="10" font-weight="700">课题组 0${
                idx + 1
              }</text>
                </g>`;
            })
            .join("")}

          <g filter="url(#artFloat)">
            <rect x="618" y="232" width="116" height="80" rx="16" fill="url(#glassEmerald)" stroke="${C_CYN}" stroke-width="1.6"/>
            <text x="676" y="268" text-anchor="middle" fill="${C_INK}" font-size="13.5" font-weight="700">vGPU / vNPU</text>
            <text x="676" y="287" text-anchor="middle" fill="${C_SLATE}" font-size="10.5" font-weight="600">共享预热基座库</text>
          </g>
          <text x="676" y="458" text-anchor="middle" fill="${C_INK}" font-size="14" font-weight="700">同等显卡并发承载团队提升 3 ~ 5 倍</text>
          <text x="676" y="478" text-anchor="middle" fill="${C_MUTED}" font-size="11.4">3 分钟拉起 VSCode 环境 · Space 一键发布</text>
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
          <text x="56" y="94" fill="${C_PRI}" font-size="10.8" font-weight="600" letter-spacing="0.1em">METERING STREAM 01</text>
          <text x="56" y="115" fill="${C_INK}" font-size="16" font-weight="700">智算容器卡时与高速存储用量</text>

          <path d="M 56 374 C 190 374, 256 302, 392 276 L 392 298 C 256 326, 190 422, 56 422 Z" fill="url(#ribbonViolet)" fill-opacity="0.86"/>
          <path d="M 56 398 C 190 398, 256 314, 392 287" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.55"/>
          <text x="56" y="452" fill="${C_ACC}" font-size="10.8" font-weight="600" letter-spacing="0.1em">METERING STREAM 02</text>
          <text x="56" y="473" fill="${C_INK}" font-size="16" font-weight="700">输入/输出/缓存 Token 与周期套餐</text>

          <line x1="316" y1="92" x2="316" y2="446" stroke="${C_INK}" stroke-width="1.3" stroke-dasharray="3 3"/>
          <circle cx="316" cy="241" r="4.2" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="2"/>
          <circle cx="316" cy="309" r="4.2" fill="#FFFFFF" stroke="${C_ACC}" stroke-width="2"/>
          <text x="316" y="76" text-anchor="middle" fill="${C_INK}" font-size="11" font-weight="700">SKU 价格规则时间轴</text>

          <g filter="url(#artFloat)">
            <polygon points="476,170 554,202 586,276 554,350 476,382 398,350 366,276 398,202" fill="url(#glassCore)"/>
            <polygon points="476,188 538,214 564,276 538,338 476,364 414,338 388,276 414,214" fill="none" stroke="${C_CYN}" stroke-opacity="0.45" stroke-width="1.1"/>
            <text x="476" y="264" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="700">独立 Billing 账簿</text>
            <text x="476" y="285" text-anchor="middle" fill="${C_CYN}" font-size="11" font-weight="600">复式平衡分录 · 幂等去重</text>
            <text x="476" y="304" text-anchor="middle" fill="#94A3B8" font-size="9.8" font-family="JetBrains Mono, monospace">DECIMAL LEDGER</text>
          </g>

          ${leaderNote(572, 218, 634, "left", C_PRI, "SETTLEMENT 01", "预付费充值与优惠卡券核销", "套餐包 · 促销码 · 额度重置", 198)}
          ${leaderNote(586, 276, 634, "left", C_CYN, "SETTLEMENT 02", "政企授信账户与欠费熔断恢复", "灵活信用额度 · 充值秒级恢复", 276)}
          ${leaderNote(572, 334, 634, "left", C_ACC, "SETTLEMENT 03", "日/月多维汇总与 ERP 对账单", "一键导出财务流水 CSV", 354)}
        `);
      }
    },

    /* 17. 魔哈私域资产仓：DAG 血缘图谱与全链路密文防拷门锁（不写具体加密算法与实现细节） */
    "moha-vault-lineage": {
      name: "魔哈私域资产血缘谱系与“可用不可拷”全链路密文保护图",
      render() {
        return wrapArt(`
          <line x1="36" y1="40" x2="864" y2="40" stroke="${C_LINE}" stroke-width="1"/>
          <text x="172" y="26" text-anchor="middle" fill="${C_PRI}" font-size="10.8" font-family="JetBrains Mono, monospace" font-weight="600">01 · ASSET LINEAGE DAG</text>
          <text x="518" y="26" text-anchor="middle" fill="${C_ACC}" font-size="10.8" font-family="JetBrains Mono, monospace" font-weight="600">02 · MODEL PROTECTION GATE</text>
          <text x="772" y="26" text-anchor="middle" fill="${C_CYN}" font-size="10.8" font-family="JetBrains Mono, monospace" font-weight="600">03 · IN-MEMORY UNLOCK</text>

          <line x1="68" y1="126" x2="68" y2="412" stroke="${C_PRI}" stroke-width="2" stroke-dasharray="4 4"/>

          <rect x="52" y="100" width="32" height="32" rx="8" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.8"/>
          <circle cx="68" cy="116" r="5" fill="${C_PRI}"/>
          <text x="98" y="103" fill="${C_PRI}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">BASE · 基座与开源镜像</text>
          <text x="98" y="124" fill="${C_INK}" font-size="15" font-weight="700">开源基座模型 &amp; OCI 镜像</text>
          <text x="98" y="143" fill="${C_MUTED}" font-size="11.6">定时私域同步 · 镜像漏洞扫描</text>

          <rect x="52" y="252" width="32" height="32" rx="8" fill="#FFFFFF" stroke="${C_CYN}" stroke-width="1.8"/>
          <circle cx="68" cy="268" r="5" fill="${C_CYN}"/>
          <text x="98" y="255" fill="${C_SEC}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">FREEZE · 私域精调快照</text>
          <text x="98" y="276" fill="${C_INK}" font-size="15" font-weight="700">行业语料 + SFT / LoRA 微调</text>
          <text x="98" y="295" fill="${C_MUTED}" font-size="11.6">自动绑定训练语料与父代谱系</text>

          <rect x="52" y="404" width="32" height="32" rx="8" fill="#FFFFFF" stroke="${C_ACC}" stroke-width="1.8"/>
          <circle cx="68" cy="420" r="5" fill="${C_ACC}"/>
          <text x="98" y="407" fill="${C_ACC}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">RELEASE · 多芯量化制品</text>
          <text x="98" y="428" fill="${C_INK}" font-size="15" font-weight="700">昇腾 / GPU 量化权重 &amp; Space</text>
          <text x="98" y="447" fill="${C_MUTED}" font-size="11.6">版本不可篡改 · 一键推送生产</text>

          <path d="M 326 120 C 378 120, 392 224, 422 246" fill="none" stroke="${C_PRI}" stroke-width="2" marker-end="url(#arrowPri)"/>
          <path d="M 336 268 L 418 268" fill="none" stroke="${C_CYN}" stroke-width="2.4" marker-end="url(#arrowCyn)"/>
          <path d="M 326 420 C 378 420, 392 312, 422 290" fill="none" stroke="${C_ACC}" stroke-width="2" marker-end="url(#arrowAcc)"/>

          <!-- 中央：双层精密六角国密信封锁晶体（去圆表盘） -->
          <g filter="url(#artFloat)">
            <polygon points="518,168 604,218 604,318 518,368 432,318 432,218" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.6"/>
            <polygon points="518,182 590,225 590,311 518,354 446,311 446,225" fill="url(#glassCore)"/>
            <polygon points="518,198 574,232 574,304 518,338 462,304 462,232" fill="none" stroke="${C_CYN}" stroke-opacity="0.45" stroke-width="1"/>
            <text x="518" y="250" text-anchor="middle" fill="${C_CYN}" font-size="9.8" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.08em">MODEL GUARD</text>
            <text x="518" y="272" text-anchor="middle" fill="#FFFFFF" font-size="15.8" font-weight="700">全链路密文防拷</text>
            <text x="518" y="292" text-anchor="middle" fill="#CBD5E1" font-size="11">落盘与分发全程密文</text>
          </g>

          <path d="M 588 214 C 618 164, 636 128, 664 128" fill="none" stroke="${C_WARN}" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arrowWarn)"/>
          <circle cx="686" cy="128" r="16" fill="#FFF1F2" stroke="${C_WARN}" stroke-width="1.6"/>
          <path d="M 680 122 L 692 134 M 692 122 L 680 134" stroke="${C_WARN}" stroke-width="2" stroke-linecap="round"/>
          <text x="714" y="114" fill="${C_WARN}" font-size="10.8" font-weight="700">不可拷 · 防外包与运维泄密</text>
          <text x="714" y="134" fill="${C_INK}" font-size="14.2" font-weight="700">脱离授权拷走硬盘无法运行</text>
          <text x="714" y="152" fill="${C_MUTED}" font-size="11.4">磁盘与传输不留明文权重</text>

          <path d="M 604 268 C 646 268, 664 332, 718 332" fill="none" stroke="url(#ribbonMain)" stroke-width="3.2" stroke-linecap="round" marker-end="url(#arrowCyn)"/>
          ${precisionWaferDie(772, 332, 64, C_CYN, "授权容器内存态即时解密", "启动瞬间验权 · 明文永不落盘")}
        `);
      }
    },

    /* 18. 3D 机房数字孪生：纯粹四级等轴空间穿透 + 水平对齐遥测光谱轨（消除 3D 板贴白椭圆与 3D/2D 圆盘混拼） */
    "digital-twin-telemetry": {
      name: "四级三维数字机房穿透与卡级功耗温度毫秒级告警联动图",
      render() {
        const cardChips = [-36, -12, 12, 36]
          .map(
            (dx) =>
              `<polygon points="${240 + dx},420 ${254 + dx},426 ${240 + dx},432 ${226 + dx},426" fill="${C_CYN}" fill-opacity="0.42" stroke="${C_PRI}" stroke-width="0.9"/>`
          )
          .join("");

        return wrapArt(`
          <ellipse cx="240" cy="492" rx="170" ry="24" fill="#0F172A" fill-opacity="0.04"/>
          <rect x="237" y="56" width="6" height="418" rx="3" fill="url(#beamVert)"/>
          <line x1="240" y1="64" x2="240" y2="466" stroke="${C_CYN}" stroke-width="1.4" stroke-dasharray="3 4"/>

          <!-- L1：三维数字机房纯粹等轴板 -->
          ${isoSlab(240, 106, 178, 44, 11, "glassWhite", C_SLATE, 5)}
          <polygon points="240,90 292,106 240,122 188,106" fill="none" stroke="${C_PRI}" stroke-width="1.1"/>

          <!-- L2：机柜列空间与冷热通道层 -->
          ${isoSlab(240, 212, 178, 44, 11, "glassBlue", C_PRI, 5)}
          <line x1="186" y1="212" x2="294" y2="212" stroke="${C_PRI}" stroke-width="2" stroke-dasharray="8 5"/>

          <!-- L3：8 卡训推整机部件层 -->
          ${isoSlab(240, 318, 178, 44, 11, "glassViolet", C_ACC, 5)}
          <polygon points="240,300 296,318 240,336 184,318" fill="${C_ACC}" fill-opacity="0.16" stroke="${C_ACC}" stroke-width="1.1"/>

          <!-- L4：单张加速卡晶圆层 -->
          ${isoSlab(240, 426, 178, 44, 11, "glassEmerald", C_CYN, 5)}
          <g>${cardChips}</g>

          <!-- 右侧：与四层等轴高度 1:1 严密水平对齐的建筑遥测轨（统一视觉法则，无视角打架） -->
          ${leaderNote(418, 106, 488, "left", C_SLATE, "TIER 01 · DIGITAL ROOM", "三维数字机房全景（1 集群 = 1 机房）", "台账程序化自动映射空间布局，零人工假台账")}
          ${leaderNote(418, 212, 488, "left", C_PRI, "TIER 02 · RACK & THERMAL", "机柜列功率密度与冷热通道巡检", "整柜供电（kW）与机房散热气流三维可视")}
          ${leaderNote(418, 318, 488, "left", C_ACC, "TIER 03 · SERVER CHASSIS", "8 卡训推整机部件级工况下钻", "处理器 · 内存槽 · NVMe · 电源与风扇状态")}
          ${leaderNote(418, 426, 488, "left", C_CYN, "TIER 04 · SILICON TELEMETRY", "GPU / 昇腾 NPU 卡级指标毫秒级预警", "HBM 带宽 84% · 卡温 61°C · 掉卡/ECC 秒级定位槽位")}

          <!-- 右侧卡级实时光谱能量条 -->
          <rect x="488" y="464" width="356" height="8" rx="4" fill="#F1F5F9"/>
          <rect x="488" y="464" width="286" height="8" rx="4" fill="url(#ribbonMain)"/>
        `);
      }
    },

    /* 19. 区域与运营商智算中心方案：国产旗舰模型池 + 垂直 OEM 定价棱柱 + 双路商业变现（去圆表盘） */
    "regional-token-retail": {
      name: "区域智算中心“整卡批发 + 国产旗舰模型 Token 零售”建运一体变现图",
      render() {
        return wrapArt(`
          <text x="118" y="38" text-anchor="middle" fill="${C_PRI}" font-size="10.5" font-family="JetBrains Mono, monospace" font-weight="600">DOMESTIC MODEL SUPPLY</text>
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
            <text x="456" y="226" text-anchor="middle" fill="${C_CYN}" font-size="9.6" font-family="JetBrains Mono, monospace" font-weight="600">OEM &amp; PRICING HUB</text>
            <text x="456" y="250" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="700">专属品牌门户与定价</text>
            <line x1="404" y1="268" x2="508" y2="268" stroke="#334155" stroke-width="1"/>
            <text x="456" y="290" text-anchor="middle" fill="#E2E8F0" font-size="10.8" font-weight="600">输入 / 输出 / 缓存费率</text>
            <text x="456" y="312" text-anchor="middle" fill="#94A3B8" font-size="10.4">包月套餐 · 促销卡券</text>
            <text x="456" y="334" text-anchor="middle" fill="#94A3B8" font-size="10.4">预付费充值 · 政企授信</text>
            <text x="456" y="372" text-anchor="middle" fill="${C_CYN}" font-size="10.5" font-weight="700">● 分钟级自助开户</text>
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
                `<rect x="${ox + c * 28}" y="${oy + r * 20}" width="21" height="13" rx="2.5" fill="${clr}" fill-opacity="${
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
          ["03 · 民航与城治", "民航运输与绿色智慧城市", "专属微调模型防拷 · 数据不出域", C_ACC, 460],
          ["04 · 高教与科研", "财经 / 交通 / 师范高校", "算力分片共享 · 秒级教学实训", C_SLATE, 660]
        ];

        return wrapArt(`
          <!-- 左翼：一区 200 张昇腾 910 晶圆阵列矩阵（非圆表盘专属机柜阵列） -->
          <line x1="72" y1="68" x2="262" y2="68" stroke="${C_PRI}" stroke-width="2.2"/>
          <text x="72" y="92" fill="${C_PRI}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">ASCEND ZONE A · 一区池化</text>
          <text x="72" y="122" fill="${C_INK}" font-size="25" font-weight="700">200 NPU</text>
          <text x="192" y="120" fill="${C_MUTED}" font-size="11.4">华为昇腾 910</text>
          ${buildNpuMatrix(72, 138, C_PRI)}

          <!-- 右翼：二区 200 张昇腾 910 晶圆阵列矩阵 -->
          <line x1="638" y1="68" x2="828" y2="68" stroke="${C_ACC}" stroke-width="2.2"/>
          <text x="638" y="92" fill="${C_ACC}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">ASCEND ZONE B · 二区联动</text>
          <text x="638" y="122" fill="${C_INK}" font-size="25" font-weight="700">200 NPU</text>
          <text x="756" y="120" fill="${C_MUTED}" font-size="11.4">32 卡 PD 分离</text>
          ${buildNpuMatrix(638, 138, C_ACC)}

          <!-- 跨中心高速汇聚光束 -->
          <line x1="252" y1="154" x2="324" y2="154" stroke="${C_PRI}" stroke-width="2.2" marker-end="url(#arrowPri)"/>
          <line x1="648" y1="154" x2="576" y2="154" stroke="${C_ACC}" stroke-width="2.2" marker-end="url(#arrowAcc)"/>

          <!-- 中央：破晓标杆核心晶碑 -->
          <g filter="url(#artFloat)">
            <rect x="330" y="68" width="240" height="164" rx="18" fill="url(#glassCore)"/>
            ${dawnCapsules(450, 98, 22)}
            <text x="450" y="142" text-anchor="middle" fill="#FFFFFF" font-size="24" font-weight="700">400 卡 · 超百 P</text>
            <text x="450" y="168" text-anchor="middle" fill="${C_CYN}" font-size="12.5" font-weight="700">月均 100 亿+ 商业 Token</text>
            <text x="450" y="192" text-anchor="middle" fill="#CBD5E1" font-size="11">7×24h 稳态运行 · 网关健康度 &gt; 97%</text>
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
                <text x="0" y="24" fill="${clr}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">${esc(tag)}</text>
                <text x="0" y="50" fill="${C_INK}" font-size="14.6" font-weight="700">${esc(title)}</text>
                <text x="0" y="74" fill="${C_MUTED}" font-size="11.6">${esc(desc)}</text>
              </g>`
            )
            .join("")}
        `);
      }
    },

    /* 21. RuneBox 云原生开发机：SSH 直连、VM 级隔离舱、全盘持久化底座与环境快照时间轴（纯平面无框风格） */
    "runebox-workspace": {
      name: "RuneBox SSH 直连、虚拟机级体验、数据持久化与环境快照架构图",
      render() {
        const clients = [
          ["VSCode / Cursor", "Remote-SSH 原生插件直连", C_PRI],
          ["JetBrains / PyCharm", "远程解释器与断点联调", C_ACC],
          ["本地终端 / WebShell", "零配置密钥免密登录", C_CYN]
        ];
        const caps = [
          ["独立系统环境与 Root 权限", "自由 apt / pip / conda 装包 · 租户隔离"],
          ["虚拟机级常驻守护体验", "后台服务与多任务长跑不随会话断开"],
          ["算力规格按需热切换", "CPU 写码调试 ⇄ GPU/NPU 训推无缝升配"]
        ];
        const snaps = [
          ["v1.0 基础框架基线", "CUDA / CANN 驱动预装", C_PRI],
          ["v1.2 依赖固化快照", "调试完成一键冻结状态", C_CYN],
          ["v2.0 团队共享复刻", "新人秒级克隆一致环境", C_ACC]
        ];

        return wrapArt(`
          <!-- 顶部三段建筑基准标尺 -->
          <line x1="34" y1="54" x2="866" y2="54" stroke="${C_LINE}" stroke-width="1"/>
          <text x="114" y="42" text-anchor="middle" fill="${C_PRI}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">01 · NATIVE SSH ACCESS</text>
          <text x="425" y="42" text-anchor="middle" fill="${C_ACC}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">02 · RUNEBOX WORKSPACE &amp; PERSISTENCE</text>
          <text x="760" y="42" text-anchor="middle" fill="${C_CYN}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">03 · ENV SNAPSHOTS</text>

          <!-- 左侧：本地 IDE 与终端 SSH 直连入口 -->
          <text x="34" y="84" fill="${C_INK}" font-size="14.6" font-weight="700">主流 IDE 与终端直连</text>
          ${clients
            .map(
              ([name, sub, clr], idx) => `
              <g transform="translate(34, ${110 + idx * 80})">
                <line x1="0" y1="0" x2="156" y2="0" stroke="${clr}" stroke-width="2.2"/>
                <text x="0" y="23" fill="${C_INK}" font-size="13.2" font-weight="700">${esc(name)}</text>
                <text x="0" y="42" fill="${C_MUTED}" font-size="10.8">${esc(sub)}</text>
              </g>
              <path d="M 196 ${132 + idx * 80} C 228 ${132 + idx * 80}, 230 206, 264 206" fill="none" stroke="${clr}" stroke-width="1.8" marker-end="url(#arrowPri)"/>`
            )
            .join("")}
          <text x="228" y="166" text-anchor="middle" fill="${C_PRI}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">OpenSSH</text>
          <text x="228" y="180" text-anchor="middle" fill="${C_MUTED}" font-size="9.6">加密直通</text>

          <!-- 中央：RuneBox 平面精工隔离舱（与 sbp/gateway 同款 glassCore 晶碑） -->
          <g filter="url(#artFloat)">
            <rect x="272" y="76" width="306" height="236" rx="16" fill="url(#glassCore)"/>
            <rect x="280" y="84" width="290" height="220" rx="12" fill="none" stroke="${C_CYN}" stroke-opacity="0.32" stroke-width="1"/>
          </g>
          ${dawnCapsules(304, 108, 20)}
          <text x="324" y="108" fill="#FFFFFF" font-size="15.5" font-weight="700">RuneBox 云原生开发机</text>
          <text x="324" y="127" fill="${C_CYN}" font-size="10.6" font-weight="600">容器级秒启弹性  ·  虚拟机级完整体验</text>
          ${caps
            .map(
              ([t, s], i) => `
              <line x1="292" y1="${146 + i * 52}" x2="558" y2="${146 + i * 52}" stroke="${C_CYN}" stroke-opacity="0.22" stroke-width="1"/>
              <circle cx="298" cy="${163 + i * 52}" r="3" fill="${C_CYN}"/>
              <text x="309" y="${167 + i * 52}" fill="#FFFFFF" font-size="12.2" font-weight="700">${esc(t)}</text>
              <text x="309" y="${184 + i * 52}" fill="#CBD5E1" font-size="10.2">${esc(s)}</text>`
            )
            .join("")}

          <!-- 双向持久化光束 -->
          <rect x="380" y="314" width="90" height="58" fill="url(#beamVert)" fill-opacity="0.35"/>
          <line x1="398" y1="316" x2="398" y2="368" stroke="${C_SEC}" stroke-width="2" marker-end="url(#arrowCyn)"/>
          <line x1="452" y1="370" x2="452" y2="318" stroke="${C_PRI}" stroke-width="2" marker-end="url(#arrowPri)"/>
          <text x="486" y="341" fill="${C_SEC}" font-size="10.4" font-weight="700">全盘实时落盘</text>
          <text x="486" y="357" fill="${C_MUTED}" font-size="9.6">系统盘 + 数据卷挂载</text>

          <!-- 底部：无框建筑细线持久化底座 -->
          <line x1="272" y1="382" x2="578" y2="382" stroke="${C_SEC}" stroke-width="2.6"/>
          <text x="272" y="405" fill="${C_SEC}" font-size="10" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.08em">PERSISTENT STORAGE · 重启 0 丢失</text>
          <text x="272" y="429" fill="${C_INK}" font-size="14.5" font-weight="700">全盘数据持久化（重启 / 休眠不丢环境）</text>
          <text x="272" y="450" fill="${C_MUTED}" font-size="10.8">关机释放算力、改配重建或跨节点漂移，系统包与代码完整留存</text>

          <!-- 右侧：环境快照时间轴 -->
          <path d="M 584 164 C 612 164, 616 164, 642 164" fill="none" stroke="${C_CYN}" stroke-width="2" marker-end="url(#arrowCyn)"/>
          <path d="M 644 234 C 616 234, 612 234, 586 234" fill="none" stroke="${C_ACC}" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arrowAcc)"/>
          <text x="614" y="153" text-anchor="middle" fill="${C_SEC}" font-size="9.8" font-weight="700">固化快照</text>
          <text x="614" y="252" text-anchor="middle" fill="${C_ACC}" font-size="9.8" font-weight="700">回滚复刻</text>

          <text x="656" y="84" fill="${C_INK}" font-size="14.6" font-weight="700">环境快照与团队复刻</text>
          <line x1="666" y1="112" x2="666" y2="394" stroke="${C_LINE}" stroke-width="1.6" stroke-dasharray="4 4"/>
          ${snaps
            .map(
              ([ver, desc, clr], i) => `
              <g transform="translate(656, ${120 + i * 116})">
                <circle cx="10" cy="18" r="6" fill="#FFFFFF" stroke="${clr}" stroke-width="2.4"/>
                <line x1="22" y1="18" x2="206" y2="18" stroke="${clr}" stroke-width="1.8"/>
                <text x="24" y="42" fill="${C_INK}" font-size="13" font-weight="700">${esc(ver)}</text>
                <text x="24" y="62" fill="${C_MUTED}" font-size="10.8">${esc(desc)}</text>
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
          <text x="148" y="40" text-anchor="middle" fill="${C_PRI}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">01 · PLANS &amp; VOUCHERS</text>
          <text x="445" y="40" text-anchor="middle" fill="${C_ACC}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">02 · METERING &amp; BILLING CORE</text>
          <text x="748" y="40" text-anchor="middle" fill="${C_CYN}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">03 · RATE LIMIT &amp; LEDGER</text>

          <!-- 左侧上：周期订阅计划与流量套餐包 -->
          <text x="34" y="82" fill="${C_INK}" font-size="14.6" font-weight="700">订阅计划与阶梯套餐包</text>
          ${plans
            .map(
              ([name, sub, clr], idx) => `
              <g transform="translate(34, ${102 + idx * 58})">
                <line x1="0" y1="0" x2="226" y2="0" stroke="${clr}" stroke-width="2"/>
                <text x="0" y="21" fill="${C_INK}" font-size="12.6" font-weight="700">${esc(name)}</text>
                <text x="0" y="39" fill="${C_MUTED}" font-size="10.4">${esc(sub)}</text>
              </g>`
            )
            .join("")}

          <!-- 左侧下：充值券与兑换码中心（极简票券轮廓） -->
          <text x="34" y="306" fill="${C_SEC}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">VOUCHERS &amp; COUPONS</text>
          <g filter="url(#artFloat)">
            <path d="M 34 322 L 260 322 L 260 374 A 9 9 0 0 0 260 392 L 260 448 L 34 448 L 34 392 A 9 9 0 0 0 34 374 Z" fill="#FFFFFF" stroke="${C_SEC}" stroke-width="1.4"/>
            <line x1="50" y1="383" x2="244" y2="383" stroke="${C_SEC}" stroke-opacity="0.45" stroke-width="1.1" stroke-dasharray="4 4"/>
            <text x="50" y="348" fill="${C_INK}" font-size="13.5" font-weight="700">充值券 / 兑换码 / 体验券</text>
            <text x="50" y="368" fill="${C_MUTED}" font-size="10.4">批量签发 · 效期与模型范围管控</text>
            <text x="50" y="408" fill="${C_SEC}" font-size="11.2" font-weight="700">● 一键核销入账 · 渠道拉新促活</text>
            <text x="50" y="428" fill="${C_MUTED}" font-size="10.2">自动抵扣优先于账户现金余额</text>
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
          <text x="372" y="177" fill="${C_CYN}" font-size="10.2" font-weight="600">多维计量 · 阶梯定价 · 防透支熔断</text>
          ${[
            ["多维 Token 精细计量", "输入 / 输出 / 思维链 / 缓存命中分别计价"],
            ["智能扣费抵扣顺序", "体验券 → 套餐包 → 订阅额度 → 余额"],
            ["实时额度校验与出账", "按模型 / 租户 / 密钥独立生成对账单"]
          ]
            .map(
              ([t, s], i) => `
              <line x1="342" y1="${196 + i * 58}" x2="548" y2="${196 + i * 58}" stroke="${C_CYN}" stroke-opacity="0.22" stroke-width="1"/>
              <circle cx="348" cy="${215 + i * 58}" r="3" fill="${C_CYN}"/>
              <text x="358" y="${219 + i * 58}" fill="#FFFFFF" font-size="11.8" font-weight="700">${esc(t)}</text>
              <text x="358" y="${237 + i * 58}" fill="#CBD5E1" font-size="9.6">${esc(s)}</text>`
            )
            .join("")}

          <!-- 右侧输出箭头 -->
          <path d="M 574 222 C 598 222, 602 182, 622 182" fill="none" stroke="${C_PRI}" stroke-width="2" marker-end="url(#arrowPri)"/>
          <path d="M 574 318 C 598 318, 602 376, 622 376" fill="none" stroke="${C_ACC}" stroke-width="2" marker-end="url(#arrowAcc)"/>

          <!-- 右侧上：按订阅等级联动的分级限速阀门 -->
          <text x="630" y="82" fill="${C_INK}" font-size="14.6" font-weight="700">分级动态限速与并发配额</text>
          <text x="630" y="102" fill="${C_MUTED}" font-size="10.4">按租户 / 套餐等级自动联动 RPM、TPM 与并发阈值</text>
          ${rates
            .map(
              ([lvl, spec, w, clr], i) => `
              <g transform="translate(630, ${122 + i * 60})">
                <text x="0" y="14" fill="${C_INK}" font-size="12.2" font-weight="700">${esc(lvl)}</text>
                <text x="236" y="14" text-anchor="end" fill="${clr}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">${esc(spec)}</text>
                <rect x="0" y="24" width="236" height="14" rx="7" fill="#F1F5F9"/>
                <rect x="0" y="24" width="${w}" height="14" rx="7" fill="${clr}" fill-opacity="0.86"/>
              </g>`
            )
            .join("")}

          <!-- 右侧下：商业化运营报表闭环 -->
          <line x1="630" y1="318" x2="866" y2="318" stroke="${C_PRI}" stroke-width="2"/>
          <text x="630" y="340" fill="${C_PRI}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">REVENUE LEDGER</text>
          <text x="630" y="366" fill="${C_INK}" font-size="14.2" font-weight="700">全周期商业变现与财务对账</text>
          <text x="630" y="390" fill="${C_MUTED}" font-size="10.8">● 订阅续费 / 套餐消耗 / 券码核销率一目了然</text>
          <text x="630" y="414" fill="${C_MUTED}" font-size="10.8">● 余额不足自动预警与温和限流，零坏账风险</text>
          <text x="630" y="438" fill="${C_MUTED}" font-size="10.8">● 原始 Token 用量可追溯，支持企业级月结对账</text>
        `);
      }
    },

    /* 23. 魔哈 Moha 私域 AI 开发者社区：四维资产托管（含魔空间）、Moha SDK 工具链与社区共创（纯平面无框风格） */
    "moha-community-hub": {
      name: "魔哈 Moha 四维资产管理（含魔空间）、SDK 工具链与社区交流全景图",
      render() {
        const quads = [
          { x: 38, y: 62, clr: C_PRI, tag: "01 · MODELS", title: "模型库", sub: "大语言 / 多模态权重 · 分支与卡片文档", lx: 282, ly: 100, tx: 358, ty: 164 },
          { x: 38, y: 204, clr: C_CYN, tag: "02 · DATASETS", title: "数据集", sub: "训练与评测语料托管 · 在线抽样预览", lx: 282, ly: 242, tx: 358, ty: 222 },
          { x: 618, y: 62, clr: C_ACC, tag: "03 · IMAGES", title: "容器镜像仓", sub: "训推基础镜像统一沉淀 · 集群极速拉取", lx: 618, ly: 100, tx: 542, ty: 164 },
          { x: 618, y: 204, clr: C_SEC, tag: "04 · SPACES", title: "魔空间（在线应用）", sub: "Gradio / Streamlit 交互 Demo 一键托管", lx: 618, ly: 242, tx: 542, ty: 222 }
        ];

        return wrapArt(`
          <!-- 精密星轨刻度环 -->
          <circle cx="450" cy="192" r="126" fill="none" stroke="${C_LINE}" stroke-width="1" stroke-dasharray="3 5"/>
          ${polarTicks(450, 192, 114, 120, 48, C_MUTED, 0.48)}

          <!-- 四维资产模块（纯粹无框建筑细线）及连接光路 -->
          ${quads
            .map(
              (q) => `
              <path d="M ${q.lx} ${q.ly} C ${(q.lx + q.tx) / 2} ${q.ly}, ${(q.lx + q.tx) / 2} ${q.ty}, ${q.tx} ${q.ty}" fill="none" stroke="${q.clr}" stroke-width="1.8" marker-end="url(#arrowPri)"/>
              <g transform="translate(${q.x}, ${q.y})">
                <line x1="0" y1="0" x2="240" y2="0" stroke="${q.clr}" stroke-width="2.4"/>
                <text x="0" y="22" fill="${q.clr}" font-size="9.8" font-family="JetBrains Mono, monospace" font-weight="600">${esc(q.tag)}</text>
                <text x="0" y="48" fill="${C_INK}" font-size="14.6" font-weight="700">${esc(q.title)}</text>
                <text x="0" y="70" fill="${C_MUTED}" font-size="10.8">${esc(q.sub)}</text>
              </g>`
            )
            .join("")}

          <!-- 中央平面精工八角晶核 -->
          <g filter="url(#artFloat)">
            <polygon points="450,104 514,130 540,192 514,254 450,280 386,254 360,192 386,130" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.4"/>
            <polygon points="450,114 506,137 529,192 506,247 450,270 394,247 371,192 394,137" fill="url(#glassCore)"/>
            <polygon points="450,124 498,144 518,192 498,240 450,260 402,240 382,192 402,144" fill="none" stroke="${C_CYN}" stroke-opacity="0.45" stroke-width="1"/>
          </g>
          ${dawnCapsules(450, 152, 18)}
          <text x="450" y="190" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="700">魔哈 Moha 社区</text>
          <text x="450" y="210" text-anchor="middle" fill="${C_CYN}" font-size="10.4" font-weight="600">四维 AI 资产托管中枢</text>
          <text x="450" y="230" text-anchor="middle" fill="#CBD5E1" font-size="9.4">私域 HuggingFace · 共创共享</text>

          <!-- 下行光路分叉至底部双翼 -->
          <line x1="450" y1="282" x2="450" y2="322" stroke="${C_PRI}" stroke-width="2"/>
          <line x1="230" y1="322" x2="670" y2="322" stroke="${C_INK}" stroke-width="1.2"/>
          <line x1="230" y1="322" x2="230" y2="356" stroke="${C_PRI}" stroke-width="1.8" marker-end="url(#arrowPri)"/>
          <line x1="670" y1="322" x2="670" y2="356" stroke="${C_ACC}" stroke-width="1.8" marker-end="url(#arrowAcc)"/>

          <!-- 底部左翼：Moha SDK 与 CLI 开发者工具链（无框建筑细线） -->
          <g transform="translate(38, 366)">
            <line x1="0" y1="0" x2="386" y2="0" stroke="${C_PRI}" stroke-width="2.4"/>
            <text x="0" y="22" fill="${C_PRI}" font-size="10" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.08em">DEVELOPER TOOLCHAIN · MOHA SDK &amp; CLI</text>
            <text x="0" y="47" fill="${C_INK}" font-size="14.5" font-weight="700">Moha Python SDK / CLI 极简开发者接入</text>
            <rect x="0" y="60" width="386" height="34" rx="6" fill="#0F172A" fill-opacity="0.92"/>
            <text x="14" y="81" fill="${C_CYN}" font-size="11.2" font-family="JetBrains Mono, monospace">moha.download("org/qwen-72b", revision="v2")</text>
          </g>

          <!-- 底部右翼：私域社区交流与协同共创（无框建筑细线） -->
          <g transform="translate(476, 366)">
            <line x1="0" y1="0" x2="386" y2="0" stroke="${C_ACC}" stroke-width="2.4"/>
            <text x="0" y="22" fill="${C_ACC}" font-size="10" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.08em">COMMUNITY COLLABORATION · 社区共创交流</text>
            <text x="0" y="47" fill="${C_INK}" font-size="14.5" font-weight="700">讨论区、评审点赞与跨团队资产共享</text>
            <text x="0" y="72" fill="${C_MUTED}" font-size="11">● 模型卡片文档 · 话题讨论与变更评审 · 收藏与热度排行</text>
            <text x="0" y="92" fill="${C_MUTED}" font-size="11">● 按组织 / 部门分级可见，打通个人实验到团队标准资产</text>
          </g>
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
          <text x="206" y="40" text-anchor="middle" fill="${C_PRI}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">01 · PER-GPU TIERED LICENSING</text>
          <text x="640" y="40" text-anchor="middle" fill="${C_ACC}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">02 · CUSTOMIZATION &amp; CO-DEVELOPMENT</text>

          <!-- 左侧：按 GPU 数量阶梯授权矩阵 -->
          <text x="34" y="84" fill="${C_INK}" font-size="15.5" font-weight="700">按纳管 GPU / 加速卡数量阶梯授权</text>
          <text x="34" y="106" fill="${C_MUTED}" font-size="11.2">随算力规模平滑扩容 · 支持年度订阅或永久买断 · 按需勾选模块</text>

          ${tiers
            .map(
              ([name, cap, desc, barW, clr], idx) => `
              <g transform="translate(34, ${132 + idx * 82})">
                <text x="0" y="16" fill="${C_INK}" font-size="13.2" font-weight="700">${esc(name)}</text>
                <text x="344" y="16" text-anchor="end" fill="${clr}" font-size="12" font-family="JetBrains Mono, monospace" font-weight="700">${esc(cap)}</text>
                <rect x="0" y="26" width="344" height="14" rx="7" fill="#F1F5F9"/>
                <rect x="0" y="26" width="${barW}" height="14" rx="7" fill="${clr}" fill-opacity="0.86"/>
                <text x="0" y="57" fill="${C_MUTED}" font-size="10.8">${esc(desc)}</text>
              </g>`
            )
            .join("")}

          <line x1="34" y1="392" x2="378" y2="392" stroke="${C_PRI}" stroke-width="2"/>
          <text x="34" y="416" fill="${C_INK}" font-size="13.2" font-weight="700">灵活计价 · 零绑定起步</text>
          <text x="34" y="438" fill="${C_MUTED}" font-size="10.8">免费 POC 借测（最快 0.5 天交付）→ 按卡阶梯扩容，保障每一分投入产出</text>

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
                <text x="0" y="22" fill="${m.clr}" font-size="10" font-family="JetBrains Mono, monospace" font-weight="600">${esc(m.tag)}</text>
                <text x="0" y="48" fill="${C_INK}" font-size="15.2" font-weight="700">${esc(m.title)}</text>
                ${m.items
                  .map(
                    (it, i) => `
                    <circle cx="6" cy="${76 + i * 28}" r="3" fill="${m.clr}"/>
                    <text x="18" y="${80 + i * 28}" fill="${C_SLATE}" font-size="11.6" font-weight="500">${esc(it)}</text>`
                  )
                  .join("")}
              </g>`
            )
            .join("")}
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
    "hero-prism": "27 36 800 504",
    "chasm-ribbon": "57 16 800 454",
    "xinchuang-ecosystem-orbit": "50 5 800 453",
    "dual-cluster-pulse": "52 80 800 413",
    "three-engines-iso": "22 50 847 492",
    "five-portals-arc": "44 12 812 492",
    "four-layer-iso": "18 42 862 454",
    "architecture-tco-curve": "52 46 800 434",
    "silicon-tidal-pool": "22 24 856 442",
    "volcano-gang-matrix": "52 35 800 465",
    "pd-optical-split": "36 16 838 482",
    "p2p-constellation": "57 12 800 487",
    "gateway-lenses": "15 4 886 477",
    "dual-scenario-blueprint": "51 40 800 456",
    "billing-dual-stream": "40 54 800 434",
    "dual-fracture-anatomy": "16 14 848 400",
    "moha-vault-lineage": "24 6 873 455",
    "digital-twin-telemetry": "50 46 806 480",
    "regional-token-retail": "26 18 800 496",
    "sichuan-benchmark-topology": "48 58 804 376",
    "runebox-workspace": "24 24 854 446",
    "gateway-monetization-loop": "24 22 854 440",
    "moha-community-hub": "28 46 846 428",
    "commercial-cooperation-models": "24 24 854 446"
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
