/* ==========================================================================
   晓石 PXS 精密工业级无框矢量绘图基础原语与注册表 (diagrams/primitives.js)
   职责：提供主题联动色板、通用几何/标注原语、公共 <defs> 包装器及紧致视口注册调度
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

  const PALETTE = {
    C_PRI: "var(--brand-primary, #3B4EFF)",
    C_ACC: "var(--brand-accent, #615DFF)",
    C_CYN: "var(--brand-cyan, #14B8D4)",
    C_SEC: "var(--brand-secondary, #0E9F9A)",
    C_INK: "#090E1A",
    C_SLATE: "#334155",
    C_MUTED: "#64748B",
    C_LINE: "#CBD5E1",
    C_WARN: "#E11D48"
  };

  const { C_PRI, C_ACC, C_CYN, C_SEC, C_INK, C_SLATE, C_MUTED, C_WARN } = PALETTE;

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
  function leaderNote(dotX, dotY, textX, align, accentColor, monoTag, title, desc, elbowY, opts) {
    const anchor = align === "right" ? "end" : "start";
    const lineEndX = align === "right" ? textX + 8 : textX - 8;
    const targetY = elbowY !== undefined ? elbowY : dotY;
    const kneeX = align === "right" ? lineEndX + 22 : lineEndX - 22;
    const pathD =
      elbowY !== undefined && elbowY !== dotY
        ? `M ${dotX} ${dotY} L ${kneeX} ${targetY} L ${lineEndX} ${targetY}`
        : `M ${dotX} ${dotY} L ${lineEndX} ${targetY}`;
    const tagSize = (opts && opts.tagSize) || 12;
    const titleSize = (opts && opts.titleSize) || 15.5;
    const descSize = (opts && opts.descSize) || 13;
    const tagDy = opts && opts.tagDy !== undefined ? opts.tagDy : -16;
    const titleDy = opts && opts.titleDy !== undefined ? opts.titleDy : 5;
    const descDy = opts && opts.descDy !== undefined ? opts.descDy : 24;

    return `
      <g>
        <path d="${pathD}" fill="none" stroke="${accentColor}" stroke-width="1.15" stroke-opacity="0.62"/>
        <circle cx="${dotX}" cy="${dotY}" r="5.5" fill="${accentColor}" fill-opacity="0.14"/>
        <circle cx="${dotX}" cy="${dotY}" r="2.8" fill="#FFFFFF" stroke="${accentColor}" stroke-width="1.7"/>
        <circle cx="${lineEndX}" cy="${targetY}" r="1.8" fill="${accentColor}"/>
        ${
          monoTag
            ? `<text x="${textX}" y="${targetY + tagDy}" text-anchor="${anchor}" fill="${accentColor}" font-size="${tagSize}" font-weight="600" letter-spacing="0.10em">${esc(
                monoTag
              )}</text>`
            : ""
        }
        <text x="${textX}" y="${targetY + titleDy}" text-anchor="${anchor}" fill="${C_INK}" font-size="${titleSize}" font-weight="700">${esc(
          title
        )}</text>
        ${
          desc
            ? `<text x="${textX}" y="${targetY + descDy}" text-anchor="${anchor}" fill="${C_MUTED}" font-size="${descSize}" font-weight="400">${esc(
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
            ? `<text x="${cx}" y="${cy + half + 24}" text-anchor="middle" fill="${C_INK}" font-size="14.4" font-weight="700">${esc(
                label
              )}</text>`
            : ""
        }
        ${
          subLabel
            ? `<text x="${cx}" y="${cy + half + 42}" text-anchor="middle" fill="${C_SLATE}" font-size="12.8">${esc(
                subLabel
              )}</text>`
            : ""
        }
      </g>
    `;
  }

  function wrapArt(inner, viewBox) {
    const vb = viewBox || "0 0 900 560";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="破晓石精密架构设计图" style="font-family: Inter, 'SF Pro Display', -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif; overflow: visible;">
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

        <!-- 主题联动光学玻璃与丝带渐变（100% 绑定全局 CSS 主题变量，切换主题时 24 幅矢量图同步换肤） -->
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

  const DIAGRAMS = {};

  const DIAGRAM_ORDER = [
    "hero-prism",
    "chasm-ribbon",
    "xinchuang-ecosystem-orbit",
    "dual-cluster-pulse",
    "three-engines-iso",
    "five-portals-arc",
    "four-layer-iso",
    "architecture-tco-curve",
    "silicon-tidal-pool",
    "volcano-gang-matrix",
    "pd-optical-split",
    "p2p-constellation",
    "gateway-lenses",
    "dual-fracture-anatomy",
    "dual-scenario-blueprint",
    "billing-dual-stream",
    "moha-vault-lineage",
    "digital-twin-telemetry",
    "regional-token-retail",
    "sichuan-benchmark-topology",
    "runebox-workspace",
    "gateway-monetization-loop",
    "moha-community-hub",
    "commercial-cooperation-models"
  ];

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
    "chasm-ribbon": "57 16 868 454",
    "xinchuang-ecosystem-orbit": "50 5 800 453",
    "dual-cluster-pulse": "52 80 800 413",
    "three-engines-iso": "22 50 847 492",
    "five-portals-arc": "44 12 812 492",
    "four-layer-iso": "18 42 1096 454",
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
    "digital-twin-telemetry": "0 38 908 418",
    "regional-token-retail": "26 18 800 496",
    "sichuan-benchmark-topology": "48 58 804 376",
    "runebox-workspace": "24 24 854 446",
    "gateway-monetization-loop": "24 22 854 440",
    "moha-community-hub": "28 46 846 428",
    "commercial-cooperation-models": "24 24 854 446"
  };

  function registerDiagrams(entries) {
    Object.assign(DIAGRAMS, entries);
  }

  NS.DIAGRAMS = DIAGRAMS;
  NS._diagramKit = {
    PALETTE,
    dawnCapsules,
    polarTicks,
    isoGridLines,
    isoSlab,
    leaderNote,
    precisionWaferDie,
    wrapArt,
    registerDiagrams
  };

  let diagramRenderSeq = 0;

  function scopeSvgDefsIds(svg, prefix) {
    const idSet = new Set();
    const idRe = /\bid="([^"]+)"/g;
    let m;
    while ((m = idRe.exec(svg)) !== null) {
      idSet.add(m[1]);
    }
    if (idSet.size === 0) return svg;
    return svg
      .replace(/\bid="([^"]+)"/g, (full, id) => (idSet.has(id) ? `id="${prefix}${id}"` : full))
      .replace(/url\(#([^)]+)\)/g, (full, id) => (idSet.has(id) ? `url(#${prefix}${id})` : full))
      .replace(/\b(href|xlink:href)="#([^"]+)"/g, (full, attr, id) =>
        idSet.has(id) ? `${attr}="#${prefix}${id}"` : full
      );
  }

  NS.renderDiagram = function renderDiagram(diagramId, lang) {
    const resolvedId = DIAGRAMS[diagramId] ? diagramId : ALIASES[diagramId] || "hero-prism";
    const rawSvg = DIAGRAMS[resolvedId].render();
    const tightVb = TIGHT_VIEWBOX[resolvedId];
    let outSvg = tightVb ? rawSvg.replace('viewBox="0 0 900 560"', `viewBox="${tightVb}"`) : rawSvg;
    const effectiveLang = NS.normalizeLang ? NS.normalizeLang(lang || NS._activeLang) : lang || "zh";
    if (effectiveLang === "en" && typeof NS.localizeDiagramSvg === "function") {
      outSvg = NS.localizeDiagramSvg(resolvedId, outSvg);
    }
    diagramRenderSeq += 1;
    outSvg = scopeSvgDefsIds(outSvg, `pxs-${diagramRenderSeq}-`);
    return outSvg;
  };

  NS.getDiagramCatalog = function getDiagramCatalog(lang) {
    const effectiveLang = NS.normalizeLang ? NS.normalizeLang(lang || NS._activeLang) : lang || "zh";
    const orderedIds = [
      ...DIAGRAM_ORDER.filter((id) => Boolean(DIAGRAMS[id])),
      ...Object.keys(DIAGRAMS).filter((id) => !DIAGRAM_ORDER.includes(id))
    ];
    return orderedIds.map((id) => ({
      id,
      name:
        effectiveLang === "en" && typeof NS.getDiagramEnglishName === "function"
          ? NS.getDiagramEnglishName(id, DIAGRAMS[id].name)
          : DIAGRAMS[id].name
    }));
  };
});
