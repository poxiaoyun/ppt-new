/* ==========================================================================
   破晓双脉 · 纯白精密建筑画廊双画幅渲染引擎 (renderer.js)
   设计准则：真去卡片化 · 1px 建筑基准细线 · 破晓双脉超级符号 · 天幕全幅舞台 · 单页 ≤2 论点
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  const INLINE_LOGO_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="181 242 103 160"><path d="M228 265.5v112.27c0 12.98-10.52 23.5-23.5 23.5S181 390.75 181 377.77V265.5c0-12.98 10.52-23.5 23.5-23.5s23.5 10.52 23.5 23.5z" fill="#46d9eb"/><path d="M283.76 265.74v31c0 12.98-10.52 23.5-23.5 23.5s-23.5-10.52-23.5-23.5v-31c0-12.98 10.52-23.5 23.5-23.5s23.5 10.52 23.5 23.5z" fill="#615dff"/></svg>'
  )}`;

  /* 七大叙事章节首屏建筑水印映射（为章节开篇页注入克制的大尺幅几何序号，建立章节切换呼吸感） */
  const CHAPTER_OPENER_WATERMARKS = {
    "ppt-02": "01",
    "ppt-04": "02",
    "ppt-06": "03",
    "ppt-11": "04",
    "ppt-20": "05",
    "ppt-22": "06",
    "ppt-23": "07"
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 核心领域复合词原子表：渲染时在词内插入不可见 WORD JOINER（U+2060），杜绝中文标题与正文将完整专业词拆成两行 */
  const ATOMIC_TERMS = [
    "企业级智算平台",
    "企业级",
    "智算平台",
    "智算中心",
    "智算底座",
    "大模型",
    "智能体",
    "安全合规",
    "合规护栏",
    "护栏",
    "一键",
    "实例",
    "块设备",
    "国密",
    "三档",
    "三阶",
    "离线许可",
    "独立结算",
    "结算中心",
    "数字孪生",
    "复式账簿",
    "冷启动",
    "双向",
    "看板",
    "工作台",
    "训推",
    "语料",
    "管理侧",
    "使用侧",
    "运营侧",
    "多中心",
    "利用率",
    "消纳率",
    "健康度",
    "异构",
    "私有化",
    "专有云",
    "工程",
    "RuneBox",
    "魔空间",
    "资源池",
    "订阅计划",
    "充值券",
    "持久化"
  ];

  /* 正文/标题防孤字与防拆词：直编回写时由 studio 统一剥离 U+2060 与 U+00A0，零污染底层数据 */
  function glueTail(str) {
    const raw = String(str ?? "");
    const chars = Array.from(raw);
    if (chars.length === 0) return "";

    const joinAfter = new Array(chars.length).fill(false);
    const nbspAt = new Array(chars.length).fill(false);

    if (chars.length >= 8) {
      let n = 4;
      if (/[0-9A-Za-z%+]/.test(chars.slice(-n).join(""))) n = 7;
      for (let i = chars.length - n; i < chars.length; i += 1) {
        if (chars[i] === " ") nbspAt[i] = true;
        if (i < chars.length - 1) joinAfter[i] = true;
      }
    }

    for (const term of ATOMIC_TERMS) {
      const tChars = Array.from(term);
      if (tChars.length < 2 || tChars.length > chars.length) continue;
      for (let i = 0; i <= chars.length - tChars.length; i += 1) {
        let match = true;
        for (let k = 0; k < tChars.length; k += 1) {
          if (chars[i + k] !== tChars[k]) {
            match = false;
            break;
          }
        }
        if (match) {
          for (let k = 0; k < tChars.length - 1; k += 1) {
            joinAfter[i + k] = true;
          }
        }
      }
    }

    for (let i = 0; i < chars.length - 2; i += 1) {
      if (/[0-9%+~]/.test(chars[i]) && chars[i + 1] === " " && /[卡倍周天秒套类端层档阶条个张所]/.test(chars[i + 2])) {
        nbspAt[i + 1] = true;
        joinAfter[i] = true;
        joinAfter[i + 1] = true;
      }
    }

    let out = "";
    for (let i = 0; i < chars.length; i += 1) {
      out += nbspAt[i] ? "\u00A0" : chars[i];
      if (i < chars.length - 1 && joinAfter[i]) {
        out += "\u2060";
      }
    }
    return out;
  }

  function escT(str) {
    return esc(glueTail(str));
  }

  /* 纪念碑大数字与单位分离排印（仅非编辑态启用：深墨黑几何数字 + 品牌电光蓝单位，解决中西混排负字距挤压） */
  function formatMetricValueHtml(val, isEditing) {
    const raw = String(val ?? "").trim();
    if (isEditing || !raw) return esc(raw);
    const m = raw.match(/^([+-]?\d[\d,.~～\s-]*\d|[+-]?\d+)(.*)$/);
    if (!m || !m[2] || !m[2].trim()) {
      return esc(raw);
    }
    return `${esc(m[1])}<span class="metric-unit-accent">${esc(m[2])}</span>`;
  }

  /* 主标题双阶焦点提亮（仅非编辑态启用：提亮短主题冒号前缀与关键量化数字，建立 3 秒第一视觉落点） */
  function formatHeadlineHtml(title, isEditing) {
    const raw = String(title ?? "");
    if (isEditing || !raw) return escT(raw);

    let prefixHtml = "";
    let rest = raw;
    const colonIdx = raw.indexOf("：");
    if (colonIdx > 0 && colonIdx <= 11) {
      prefixHtml = `<span class="title-prefix-accent">${escT(raw.slice(0, colonIdx + 1))}</span>`;
      rest = raw.slice(colonIdx + 1);
    }

    const numTokenRe = /([+-]?<\s*\d+(?:\.\d+)?%|\d+(?:\.\d+)?(?:\s*[~～-]\s*\d+(?:\.\d+)?)?\s*(?:%\+|%|倍|卡|天|周|亿\+|亿|分钟|个?月|\+))/g;
    const parts = rest.split(numTokenRe);
    if (parts.length === 1) {
      return prefixHtml + escT(rest);
    }
    const bodyHtml = parts
      .map((part, idx) => (idx % 2 === 1 ? `<span class="title-num-accent">${esc(part)}</span>` : escT(part)))
      .join("");
    return prefixHtml + bodyHtml;
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex || "").replace("#", "").trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
      return `rgba(59, 78, 255, ${alpha})`;
    }
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function resolveThemeColors(globalConfig) {
    const presets = NS.THEME_PRESETS || {};
    if (globalConfig.themePreset === "custom" && globalConfig.customColors) {
      return globalConfig.customColors;
    }
    return presets[globalConfig.themePreset] || presets["aurora-xiaoshi"] || {
      primary: "#3B4EFF",
      secondary: "#0E9F9A",
      accent: "#615DFF",
      cyan: "#14B8D4"
    };
  }

  function applyThemeVariables(globalConfig, targetEl) {
    const el = targetEl || (typeof document !== "undefined" ? document.documentElement : null);
    if (!el) return;
    const c = resolveThemeColors(globalConfig);
    el.style.setProperty("--brand-primary", c.primary);
    el.style.setProperty("--brand-secondary", c.secondary);
    el.style.setProperty("--brand-accent", c.accent);
    el.style.setProperty("--brand-cyan", c.cyan || c.primary);
    el.style.setProperty("--wash-primary", hexToRgba(c.primary, 0.052));
    el.style.setProperty("--wash-secondary", hexToRgba(c.secondary, 0.048));
    el.style.setProperty("--wash-accent", hexToRgba(c.accent, 0.055));
    el.style.setProperty("--wash-cyan", hexToRgba(c.cyan || c.primary, 0.058));
  }

  function editAttr(isEditing, mode, pageId, path) {
    if (!isEditing) return "";
    return `contenteditable="true" spellcheck="false" data-mode="${esc(mode)}" data-page-id="${esc(pageId)}" data-edit-path="${esc(path)}"`;
  }

  function globalEditAttr(isEditing, key) {
    if (!isEditing) return "";
    return `contenteditable="true" spellcheck="false" data-edit-global="${esc(key)}"`;
  }

  function resolveLogoSrc(globalConfig) {
    return globalConfig.logoUrl && globalConfig.logoUrl.trim() ? globalConfig.logoUrl : INLINE_LOGO_SVG;
  }

  function renderLogoImg(globalConfig, className) {
    const src = esc(resolveLogoSrc(globalConfig));
    const fallback = esc(INLINE_LOGO_SVG);
    return `<img src="${src}" alt="${esc(globalConfig.brandName)}" ${className ? `class="${esc(className)}"` : ""} onerror="if(this.src!=='${fallback}')this.src='${fallback}'"/>`;
  }

  function browserTitleOf(caption, fallback) {
    const src = String(caption || fallback || "");
    const noFig = src.replace(/^Fig\s*\d+\s*[—–-]\s*/i, "");
    return noFig.split(/[：:（(]/)[0].trim() || noFig;
  }

  function renderCoverBackground(page, classPrefix) {
    const m = page && page.media;
    if (!m || m.position !== "background" || m.sourceType !== "image" || !m.imageUrl) {
      return "";
    }
    const zoomScale = (Number(m.zoom) || 100) / 100;
    const fx = Number.isFinite(Number(m.focalX)) ? Number(m.focalX) : 50;
    const fy = Number.isFinite(Number(m.focalY)) ? Number(m.focalY) : 50;
    const fit = m.fit === "contain" ? "contain" : "cover";
    return `
      <div class="${classPrefix}-bg-layer" aria-hidden="true">
        <img src="${esc(m.imageUrl)}" alt="" style="object-fit:${fit};object-position:${fx}% ${fy}%;transform:scale(${zoomScale});transform-origin:${fx}% ${fy}%;"/>
        <div class="${classPrefix}-bg-scrim"></div>
      </div>
    `;
  }

  function renderMediaSlot(page, mode, isEditing) {
    const m = page.media || {};
    if (m.position === "none") return "";

    const isImage = m.sourceType === "image" && Boolean(m.imageUrl);
    const mediaKind = isImage ? "image" : "diagram";

    let innerVisual = "";
    if (isImage) {
      const zoomScale = (Number(m.zoom) || 100) / 100;
      const fx = Number.isFinite(Number(m.focalX)) ? Number(m.focalX) : 50;
      const fy = Number.isFinite(Number(m.focalY)) ? Number(m.focalY) : 50;
      innerVisual = `<img src="${esc(m.imageUrl)}" alt="${esc(m.caption || page.title)}" data-fit="${esc(
        m.fit || "contain"
      )}" style="object-fit:${esc(m.fit || "contain")};object-position:${fx}% ${fy}%;transform:scale(${zoomScale});transform-origin:${fx}% ${fy}%;"/>`;
    } else if (m.sourceType === "image" && !m.imageUrl && isEditing) {
      innerVisual = `<div style="padding:24px;text-align:center;color:#5B6B82;font-size:14px;border:1px dashed #CBD5E1;border-radius:12px;width:90%;">当前未选择图片，请在右侧「图片与布局」上传本地图片或从内置截图库选择</div>`;
    } else {
      const scale = (Number(m.zoom) || 100) / 100;
      innerVisual = `<div class="diagram-svg-host" style="transform:scale(${scale});">${NS.renderDiagram(m.diagramId)}</div>`;
    }

    const effectiveFrame = !isImage && m.frame === "browser" ? "clean" : m.frame || "clean";
    const browserHeader =
      effectiveFrame === "browser"
        ? `<div class="media-browser-bar">
            <span class="media-browser-dot"></span>
            <span class="media-browser-dot"></span>
            <span class="media-browser-dot"></span>
            <span class="media-browser-title">${esc(browserTitleOf(m.caption, page.title))}</span>
          </div>`
        : "";

    const showCaption = Boolean(m.caption) || isEditing;
    const captionHtml = showCaption
      ? `<div class="media-caption" ${editAttr(isEditing, mode, page.id, "media.caption")}>${esc(
          m.caption || (isEditing ? "点击输入图片说明（留空则放映时不显示）" : "")
        )}</div>`
      : "";

    return `
      <div class="media-slot-box" data-media-kind="${mediaKind}">
        <div class="media-frame" data-frame="${esc(effectiveFrame)}" data-media-kind="${mediaKind}">
          ${browserHeader}
          <div class="media-viewport">${innerVisual}</div>
        </div>
        ${captionHtml}
      </div>
    `;
  }

  /* 六大核心产品专属 App Store 级品牌 Logo（基于晓石官方双胶囊与 AIRouter 渐变视觉体系，支持全局主题色联动） */
  const PRODUCT_APP_LOGOS = [
    /* 01. Rune Compute 智算调度引擎：破晓双胶囊 + 精密算力芯片阵列 */
    `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="plog-compute" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:var(--brand-primary, #3B4EFF)"/>
          <stop offset="100%" style="stop-color:var(--brand-cyan, #14B8D4)"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#plog-compute)"/>
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.26" stroke-width="1.2"/>
      <rect x="14" y="14" width="36" height="36" rx="9" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1.4"/>
      <path d="M24 10v4M32 10v4M40 10v4M24 50v4M32 50v4M40 50v4M10 24h4M10 32h4M10 40h4M50 24h4M50 32h4M50 40h4" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="2" stroke-linecap="round"/>
      <rect x="23" y="21" width="7.2" height="22" rx="3.6" fill="#FFFFFF"/>
      <rect x="33.8" y="21" width="7.2" height="12.5" rx="3.6" fill="#A5F3FC"/>
    </svg>`,
    /* 02. RuneBox 云原生开发机：SSH 终端舱 + 持久快照脉冲点 */
    `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="plog-runebox" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#0F766E"/>
          <stop offset="100%" style="stop-color:var(--brand-cyan, #14B8D4)"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#plog-runebox)"/>
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.26" stroke-width="1.2"/>
      <rect x="12" y="15" width="40" height="30" rx="7" fill="#FFFFFF" fill-opacity="0.16" stroke="#FFFFFF" stroke-width="2"/>
      <path d="M20 26l6 4.5-6 4.5M30 35h11" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="20" y="49" width="24" height="3.2" rx="1.6" fill="#A5F3FC"/>
      <circle cx="44" cy="22" r="2.6" fill="#A5F3FC"/>
    </svg>`,
    /* 03. 魔哈 Moha 模型社区与资产仓：四维资产星群与中枢光核 */
    `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="plog-moha" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:var(--brand-accent, #615DFF)"/>
          <stop offset="100%" style="stop-color:#8B5CF6"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#plog-moha)"/>
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.26" stroke-width="1.2"/>
      <circle cx="32" cy="32" r="17" fill="none" stroke="#FFFFFF" stroke-opacity="0.34" stroke-width="1.6" stroke-dasharray="3 3"/>
      <path d="M32 16L47 32L32 48L17 32Z" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="32" cy="16" r="4" fill="#FFFFFF"/>
      <circle cx="47" cy="32" r="4" fill="#C4B5FD"/>
      <circle cx="32" cy="48" r="4" fill="#FFFFFF"/>
      <circle cx="17" cy="32" r="4" fill="#A5F3FC"/>
      <circle cx="32" cy="32" r="5.5" fill="#FFFFFF"/>
    </svg>`,
    /* 04. AIRouter 大模型安全网关：延续官方 AIRouter 路由三光轨标识 */
    `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="plog-airouter" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#4F46E5"/>
          <stop offset="100%" style="stop-color:#06B6D4"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#plog-airouter)"/>
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.26" stroke-width="1.2"/>
      <path d="M18 22h28M18 32h28M18 42h18" fill="none" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round"/>
      <circle cx="44" cy="42" r="4.2" fill="#A5F3FC"/>
    </svg>`,
    /* 05. Billing 独立计量结算中心：深墨蓝复式账簿与破晓结算流 */
    `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="plog-billing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#0F172A"/>
          <stop offset="100%" style="stop-color:var(--brand-primary, #3B4EFF)"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#plog-billing)"/>
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="1.2"/>
      <rect x="13" y="17" width="38" height="30" rx="7" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFFFFF" stroke-width="1.8"/>
      <path d="M13 26h38" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="1.8"/>
      <path d="M20 35h13M20 40.5h8" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="42" cy="37.5" r="4.8" fill="#46D9EB"/>
    </svg>`,
    /* 06. 3D 机房数字孪生运维：钛墨青三维立体机柜晶体与遥测光核 */
    `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="plog-twin" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#1E293B"/>
          <stop offset="100%" style="stop-color:var(--brand-secondary, #0E9F9A)"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#plog-twin)"/>
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.24" stroke-width="1.2"/>
      <path d="M32 13L49 22.5V41.5L32 51L15 41.5V22.5Z" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
      <path d="M32 32L49 22.5M32 32L15 22.5M32 32V51" fill="none" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="1.8"/>
      <circle cx="32" cy="32" r="4.5" fill="#46D9EB"/>
    </svg>`
  ];

  function renderSpecLine(kvArr, isEditing, mode, pageId, basePath, fontSizePx) {
    if (!Array.isArray(kvArr) || kvArr.length === 0) return "";
    const styleStr = fontSizePx ? `style="font-size:${fontSizePx}px;"` : "";
    return `<div class="editorial-spec-line">
      ${kvArr
        .map(
          (pair, ki) => `<span class="editorial-spec-item" ${styleStr}>
            <span class="editorial-spec-key" ${editAttr(isEditing, mode, pageId, `${basePath}.${ki}.k`)}>${esc(pair.k)}</span>
            <span class="editorial-spec-val" ${editAttr(isEditing, mode, pageId, `${basePath}.${ki}.v`)}>${esc(pair.v)}</span>
          </span>`
        )
        .join("")}
    </div>`;
  }

  function renderTable(table, isEditing, mode, pageId, tableClass, wrapClass) {
    if (!table || !Array.isArray(table.headers) || table.headers.length === 0) return "";
    const hi = Number.isInteger(table.highlightCol) ? table.highlightCol : -1;
    return `
      <div class="${wrapClass}">
        <table class="${tableClass}">
          <thead>
            <tr>
              ${table.headers
                .map(
                  (h, ci) =>
                    `<th class="${ci === hi ? "is-highlight-col" : ""}" ${editAttr(
                      isEditing,
                      mode,
                      pageId,
                      `table.headers.${ci}`
                    )}>${esc(h)}</th>`
                )
                .join("")}
            </tr>
          </thead>
          <tbody>
            ${(table.rows || [])
              .map(
                (row, ri) => `<tr>
                  ${row
                    .map(
                      (cell, ci) =>
                        `<td class="${ci === hi ? "is-highlight-col" : ""}" ${editAttr(
                          isEditing,
                          mode,
                          pageId,
                          `table.rows.${ri}.${ci}`
                        )}>${escT(cell)}</td>`
                    )
                    .join("")}
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  /* ==========================================================================
     16:9 破晓双脉建筑画廊 PPT 单页渲染
     ========================================================================== */
  function renderPPTSlide(page, pageNumber, totalPages, globalConfig, opts) {
    const isEditing = Boolean(opts && opts.isEditing);
    const mode = "ppt";
    const displayTitle = page.useGlobalTitle ? globalConfig.docTitle : page.title;
    const displaySubtitle = page.useGlobalTitle ? globalConfig.docSubtitle : page.subtitle;
    const titleAttr = page.useGlobalTitle
      ? globalEditAttr(isEditing, "docTitle")
      : editAttr(isEditing, mode, page.id, "title");
    const subtitleAttr = page.useGlobalTitle
      ? globalEditAttr(isEditing, "docSubtitle")
      : editAttr(isEditing, mode, page.id, "subtitle");

    const auroraHtml = `<div class="page-aurora" data-accent="${esc(page.accentTone || "auto")}"></div>`;
    const watermarkCode = CHAPTER_OPENER_WATERMARKS[page.id];
    const watermarkHtml = watermarkCode
      ? `<div class="slide-chapter-watermark" aria-hidden="true">${esc(watermarkCode)}</div>`
      : "";
    const numStr = String(pageNumber).padStart(2, "0");

    const topbarHtml = `
      <header class="slide-topbar">
        <div class="slide-eyebrow-group">
          <span class="dawn-pulse-mark" aria-hidden="true"></span>
          <span class="slide-index-mono">${numStr}</span>
          <span class="slide-chapter-label" ${editAttr(isEditing, mode, page.id, "chapter")}>${esc(page.chapter)}</span>
          <span class="slide-eyebrow-sep" aria-hidden="true">/</span>
          <span class="slide-eyebrow-text" ${editAttr(isEditing, mode, page.id, "eyebrow")}>${esc(page.eyebrow)}</span>
        </div>
        ${
          globalConfig.showHeaderBrand
            ? `<div class="slide-brand-lockup">
                ${renderLogoImg(globalConfig)}
                <span class="slide-brand-name" ${globalEditAttr(isEditing, "brandName")}>${esc(globalConfig.brandName)}</span>
              </div>`
            : ""
        }
      </header>
    `;

    const footbarHtml =
      globalConfig.showFooterMeta || globalConfig.showPageNumber
        ? `<footer class="slide-footbar">
            <span>${
              globalConfig.showFooterMeta
                ? [
                    [globalConfig.companyName, globalConfig.slogan].filter(Boolean).map(esc).join("  ·  "),
                    globalConfig.confidentialTag ? esc(globalConfig.confidentialTag) : ""
                  ]
                    .filter(Boolean)
                    .join("  |  ")
                : ""
            }</span>
            <span class="slide-footbar-num">${
              globalConfig.showPageNumber ? `${numStr} / ${String(totalPages).padStart(2, "0")}` : ""
            }</span>
          </footer>`
        : "";

    /* 1. 极简画廊封面 (cover-hero) */
    if (page.layout === "cover-hero") {
      const coverBgHtml = renderCoverBackground(page, "cover");
      const hasCoverMedia =
        page.media && page.media.position !== "none" && page.media.position !== "background";
      return `
        <section class="ppt-slide" data-layout="cover-hero" ${coverBgHtml ? 'data-has-bg="1"' : ""} data-page-id="${esc(page.id)}">
          ${coverBgHtml || auroraHtml}
          <div class="cover-hero-wrap" style="${page.media && page.media.position === "left" ? "flex-direction:row-reverse;" : ""}">
            <div class="cover-hero-left">
              <div class="cover-brand-bar">
                ${renderLogoImg(globalConfig)}
                <span class="cover-brand-name" ${globalEditAttr(isEditing, "brandName")}>${esc(globalConfig.brandName)}</span>
                <span class="cover-brand-slogan" ${globalEditAttr(isEditing, "slogan")}>${esc(globalConfig.slogan)}</span>
              </div>
              <div class="cover-eyebrow" ${editAttr(isEditing, mode, page.id, "eyebrow")}>${esc(page.eyebrow)}</div>
              <h1 class="cover-main-title" ${titleAttr}>${escT(displayTitle)}</h1>
              <p class="cover-main-subtitle" ${subtitleAttr}>${escT(displaySubtitle)}</p>
              ${
                page.cards.length > 0
                  ? `<div class="cover-theses-row" style="grid-template-columns:repeat(${Math.min(2, page.cards.length)}, minmax(0,1fr));">
                      ${page.cards
                        .slice(0, 2)
                        .map(
                          (c, ci) => `<div class="cover-thesis-col">
                            <div class="open-point-meta">
                              <span class="open-point-num">0${ci + 1}</span>
                              <span class="open-point-tag" ${editAttr(isEditing, mode, page.id, `cards.${ci}.tag`)}>${esc(c.tag)}</span>
                            </div>
                            <div class="cover-thesis-title" ${editAttr(isEditing, mode, page.id, `cards.${ci}.title`)}>${escT(c.title)}</div>
                            <div class="cover-thesis-desc" ${editAttr(isEditing, mode, page.id, `cards.${ci}.body`)}>${escT(c.body)}</div>
                          </div>`
                        )
                        .join("")}
                    </div>`
                  : ""
              }
            </div>
            ${
              hasCoverMedia
                ? `<div style="width:${page.media.ratio || 48}%;height:780px;display:flex;flex-direction:column;">
                    ${renderMediaSlot(page, mode, isEditing)}
                  </div>`
                : ""
            }
          </div>
          <div class="cover-meta-bar">
            <span style="font-weight:700;color:#090E1A;" ${globalEditAttr(isEditing, "companyName")}>${esc(globalConfig.companyName)}</span>
            <span><span ${globalEditAttr(isEditing, "presenter")}>${esc(globalConfig.presenter)}</span>  ·  <span ${globalEditAttr(isEditing, "versionDate")}>${esc(globalConfig.versionDate)}</span></span>
          </div>
        </section>
      `;
    }

    /* 2. 无框画廊封底 (closing-cta) */
    if (page.layout === "closing-cta") {
      return `
        <section class="ppt-slide" data-layout="closing-cta" data-page-id="${esc(page.id)}">
          ${auroraHtml}
          ${topbarHtml}
          <div class="closing-open-stage">
            <div class="closing-left">
              <div class="cover-brand-bar">
                ${renderLogoImg(globalConfig)}
                <span class="cover-brand-name" ${globalEditAttr(isEditing, "companyName")}>${esc(globalConfig.companyName)}</span>
                <span class="cover-brand-slogan" ${globalEditAttr(isEditing, "slogan")}>${esc(globalConfig.slogan)}</span>
              </div>
              <h2 class="closing-title" ${titleAttr}>${escT(displayTitle)}</h2>
              <p class="closing-subtitle" ${subtitleAttr}>${escT(displaySubtitle)}</p>
              ${
                page.cards.length > 0
                  ? `<div class="open-points-grid" style="--card-cols:${Math.min(2, page.cards.length)};margin-top:8px;">
                      ${page.cards
                        .map(
                          (c, ci) => `<div class="open-point-item">
                            <div class="open-point-meta">
                              <span class="open-point-num">0${ci + 1}</span>
                              <span class="open-point-tag" ${editAttr(isEditing, mode, page.id, `cards.${ci}.tag`)}>${esc(c.tag)}</span>
                            </div>
                            <div class="open-point-title" style="font-size:21px;" ${editAttr(isEditing, mode, page.id, `cards.${ci}.title`)}>${escT(c.title)}</div>
                            <div class="open-point-body" style="font-size:16px;" ${editAttr(isEditing, mode, page.id, `cards.${ci}.body`)}>${escT(c.body)}</div>
                          </div>`
                        )
                        .join("")}
                    </div>`
                  : ""
              }
              <div class="editorial-spec-line" style="margin-top:12px;gap:32px;">
                <span class="editorial-spec-item" style="font-size:15.5px;"><span class="editorial-spec-key">官方网站</span><span class="editorial-spec-val" ${globalEditAttr(isEditing, "website")}>${esc(globalConfig.website)}</span></span>
                <span class="editorial-spec-item" style="font-size:15.5px;"><span class="editorial-spec-key">商务邮箱</span><span class="editorial-spec-val" ${globalEditAttr(isEditing, "email")}>${esc(globalConfig.email)}</span></span>
                <span class="editorial-spec-item" style="font-size:15.5px;"><span class="editorial-spec-key">咨询专线</span><span class="editorial-spec-val" ${globalEditAttr(isEditing, "phone")}>${esc(globalConfig.phone)}</span></span>
              </div>
            </div>
            ${
              globalConfig.qrCodeUrl
                ? `<div class="closing-qr-minimal">
                    <div class="qr-architectural-frame">
                      <img src="${esc(globalConfig.qrCodeUrl)}" alt="联系二维码"/>
                    </div>
                    <div class="closing-qr-label" ${globalEditAttr(isEditing, "qrCodeLabel")}>${esc(globalConfig.qrCodeLabel)}</div>
                  </div>`
                : ""
            }
          </div>
          ${footbarHtml}
        </section>
      `;
    }

    const headingHtml = `
      <div class="slide-heading">
        <h2 class="slide-title" ${titleAttr}>${formatHeadlineHtml(displayTitle, isEditing)}</h2>
        ${displaySubtitle || isEditing ? `<p class="slide-subtitle" ${subtitleAttr}>${escT(displaySubtitle)}</p>` : ""}
      </div>
    `;

    const calloutHtml = page.callout
      ? `<div class="slide-callout">
          <span class="slide-callout-badge" ${editAttr(isEditing, mode, page.id, "callout.label")}>${esc(page.callout.label)}</span>
          <span class="slide-callout-text" ${editAttr(isEditing, mode, page.id, "callout.text")}>${escT(page.callout.text)}</span>
        </div>`
      : "";

    const isCompactPhraseMetrics =
      Array.isArray(page.metrics) &&
      page.metrics.length > 0 &&
      page.metrics.every((m) => !/^[+-]?\d/.test(String((m && m.value) || "").trim()));

    const metricsHtml =
      page.metrics && page.metrics.length > 0
        ? `<div class="open-metrics-row" style="--metric-cols:${Math.min(3, page.metrics.length)};"${
            isCompactPhraseMetrics ? ' data-metric-scale="compact"' : ""
          }>
            ${page.metrics
              .map(
                (m, mi) => `<div class="open-metric-item">
                  <div class="open-metric-value" ${editAttr(isEditing, mode, page.id, `metrics.${mi}.value`)}>${formatMetricValueHtml(m.value, isEditing)}</div>
                  <div class="open-metric-label" ${editAttr(isEditing, mode, page.id, `metrics.${mi}.label`)}>${escT(m.label)}</div>
                  <div class="open-metric-note" ${editAttr(isEditing, mode, page.id, `metrics.${mi}.note`)}>${escT(m.note)}</div>
                </div>`
              )
              .join("")}
          </div>`
        : "";

    const renderPointItemsHtml = () => {
      if (!page.cards || page.cards.length === 0) return "";
      return page.cards
        .map(
          (c, ci) => `
          <article class="open-point-item">
            <div class="open-point-meta">
              <span class="open-point-num">${String(ci + 1).padStart(2, "0")}</span>
              ${
                c.tag || isEditing
                  ? `<span class="open-point-tag" ${editAttr(isEditing, mode, page.id, `cards.${ci}.tag`)}>${esc(c.tag || "论点")}</span>`
                  : ""
              }
            </div>
            <h3 class="open-point-title" ${editAttr(isEditing, mode, page.id, `cards.${ci}.title`)}>${escT(c.title)}</h3>
            <p class="open-point-body" ${editAttr(isEditing, mode, page.id, `cards.${ci}.body`)}>${escT(c.body)}</p>
            ${
              Array.isArray(c.kv) && c.kv.length > 0
                ? renderSpecLine(c.kv, isEditing, mode, page.id, `cards.${ci}.kv`, 14.5)
                : ""
            }
          </article>
        `
        )
        .join("");
    };

    /* 3. 天幕全幅架构舞台 (panoramic-stage) —— 释放全宽视觉张力的高潮版式 */
    if (page.layout === "panoramic-stage") {
      const panoCols = Math.max(1, Math.min(2, (page.cards && page.cards.length) || 2));
      return `
        <section class="ppt-slide" data-layout="panoramic-stage" data-page-id="${esc(page.id)}">
          ${auroraHtml}
          ${watermarkHtml}
          ${topbarHtml}
          ${headingHtml}
          <div class="panoramic-stage-wrap">
            ${
              page.media && page.media.position !== "none"
                ? `<div class="panoramic-hero-canvas">${renderMediaSlot(page, mode, isEditing)}</div>`
                : ""
            }
            ${metricsHtml}
            ${
              page.cards && page.cards.length > 0
                ? `<div class="panoramic-bottom-rail" style="--pano-cols:${panoCols};">${renderPointItemsHtml()}</div>`
                : ""
            }
          </div>
          ${calloutHtml ? `<div style="margin-top:16px;">${calloutHtml}</div>` : ""}
          ${footbarHtml}
        </section>
      `;
    }

    /* 4. 产品能力卡片矩阵 (product-cards) —— App Store 精选卡样式 × 破晓双脉画廊视觉 */
    if (page.layout === "product-cards") {
      const cardCols = [2, 3, 4].includes(Number(page.columns)) ? Number(page.columns) : 3;
      const cardsHtml = (page.cards || [])
        .map((c, ci) => {
          const fallbackLogoSvg = PRODUCT_APP_LOGOS[ci % PRODUCT_APP_LOGOS.length];
          const logoFit = c.logoFit === "contain" ? "contain" : "full";
          const logoInnerHtml =
            c.logoUrl && String(c.logoUrl).trim()
              ? `<img src="${esc(c.logoUrl)}" alt="${esc(c.title || "产品 Logo")}" class="appstore-logo-img"/>`
              : fallbackLogoSvg;
          const cleanTag = String(c.tag || "").replace(/^\d+\s*[·•-]\s*/, "").trim() || `核心产品 0${ci + 1}`;
          const bullets = Array.isArray(c.bullets) ? c.bullets.filter((b) => isEditing || String(b || "").trim()) : [];
          const bulletsHtml =
            bullets.length > 0
              ? `<ul class="product-feature-list">
                  ${bullets
                    .map(
                      (b, bi) => `<li class="product-feature-item">
                        <span class="product-feature-check" aria-hidden="true"></span>
                        <span ${editAttr(isEditing, mode, page.id, `cards.${ci}.bullets.${bi}`)}>${escT(b)}</span>
                      </li>`
                    )
                    .join("")}
                </ul>`
              : "";
          const firstKv = Array.isArray(c.kv) && c.kv.length > 0 ? c.kv[0] : null;
          const footerStripHtml =
            firstKv && (firstKv.k || firstKv.v || isEditing)
              ? `<div class="appstore-footer-strip">
                  <span class="appstore-footer-key" ${editAttr(isEditing, mode, page.id, `cards.${ci}.kv.0.k`)}>${esc(
                    firstKv.k || "核心亮点"
                  )}</span>
                  <span class="appstore-footer-val" ${editAttr(isEditing, mode, page.id, `cards.${ci}.kv.0.v`)}>${esc(
                    firstKv.v || ""
                  )}</span>
                </div>`
              : "";
          return `
            <article class="product-module-card" data-tone="${esc(c.tone || "blue")}">
              <div class="appstore-card-header">
                <div class="appstore-logo" data-logo-fit="${esc(logoFit)}" aria-hidden="true">${logoInnerHtml}</div>
                <div class="appstore-title-group">
                  <div class="appstore-meta-row">
                    <span class="appstore-cat-badge" ${editAttr(isEditing, mode, page.id, `cards.${ci}.tag`)}>${esc(
                      isEditing ? c.tag || cleanTag : cleanTag
                    )}</span>
                    <span class="product-card-num">${String(ci + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 class="product-card-title" ${editAttr(isEditing, mode, page.id, `cards.${ci}.title`)}>${escT(c.title)}</h3>
                </div>
              </div>
              <p class="product-card-body" ${editAttr(isEditing, mode, page.id, `cards.${ci}.body`)}>${escT(c.body)}</p>
              ${bulletsHtml}
              ${footerStripHtml}
            </article>
          `;
        })
        .join("");

      return `
        <section class="ppt-slide" data-layout="product-cards" data-page-id="${esc(page.id)}">
          ${auroraHtml}
          ${watermarkHtml}
          ${topbarHtml}
          ${headingHtml}
          <div class="product-cards-stage">
            ${metricsHtml}
            <div class="product-cards-grid" style="--card-cols:${cardCols};">${cardsHtml}</div>
          </div>
          ${calloutHtml ? `<div style="margin-top:16px;">${calloutHtml}</div>` : ""}
          ${footbarHtml}
        </section>
      `;
    }

    const renderPointsHtml = (colsOverride) => {
      if (!page.cards || page.cards.length === 0) return "";
      const cols = colsOverride || page.columns || 1;
      return `<div class="open-points-grid" style="--card-cols:${cols};">${renderPointItemsHtml()}</div>`;
    };

    const tableHtml = renderTable(page.table, isEditing, mode, page.id, "comparison-table", "comparison-table-wrap");
    const effectiveMediaPos = (page.media && page.media.position) || "none";

    return `
      <section class="ppt-slide" data-layout="${esc(page.layout)}" data-page-id="${esc(page.id)}">
        ${auroraHtml}
        ${watermarkHtml}
        ${topbarHtml}
        ${headingHtml}
        <div class="slide-body" data-media-pos="${esc(effectiveMediaPos)}" style="--media-ratio:${(page.media && page.media.ratio) || 54}%;">
          <div class="slide-content-pane">
            ${metricsHtml}
            ${tableHtml}
            ${renderPointsHtml(page.columns)}
          </div>
          ${
            effectiveMediaPos !== "none"
              ? `<div class="slide-media-pane">${renderMediaSlot(page, mode, isEditing)}</div>`
              : ""
          }
        </div>
        ${calloutHtml ? `<div style="margin-top:20px;">${calloutHtml}</div>` : ""}
        ${footbarHtml}
      </section>
    `;
  }

  /* ==========================================================================
     无框瑞士出版级 A4 白皮书彩页单页渲染
     ========================================================================== */
  function renderBrochurePage(page, pageNumber, totalPages, globalConfig, opts) {
    const isEditing = Boolean(opts && opts.isEditing);
    const isSelected = Boolean(opts && opts.isSelected);
    const mode = "brochure";

    const displayTitle = page.useGlobalTitle ? globalConfig.docTitle : page.title;
    const displaySubtitle = page.useGlobalTitle ? globalConfig.docSubtitle : page.subtitle;
    const titleAttr = page.useGlobalTitle
      ? globalEditAttr(isEditing, "docTitle")
      : editAttr(isEditing, mode, page.id, "title");
    const subtitleAttr = page.useGlobalTitle
      ? globalEditAttr(isEditing, "docSubtitle")
      : editAttr(isEditing, mode, page.id, "subtitle");

    const auroraHtml = `<div class="page-aurora" data-accent="${esc(page.accentTone || "auto")}"></div>`;
    const numStr = String(pageNumber).padStart(2, "0");

    /* 白皮书独立出版封面 (wp-cover-page)：仅保留品牌标识、标题、副标题、简短说明与全出血背景图 */
    if (page.layout === "wp-cover-page") {
      const coverBgHtml = renderCoverBackground(page, "wp-cover");
      return `
        <article class="brochure-page ${isSelected ? "is-selected-page" : ""}" data-layout="wp-cover-page" ${
          coverBgHtml ? 'data-has-bg="1"' : ""
        } data-page-id="${esc(page.id)}">
          ${coverBgHtml || auroraHtml}
          <header class="wp-cover-topbar">
            <div class="wp-cover-brand">
              ${renderLogoImg(globalConfig)}
              <span class="wp-cover-brand-name" ${globalEditAttr(isEditing, "brandName")}>${esc(globalConfig.brandName)}</span>
              <span class="wp-cover-brand-slogan" ${globalEditAttr(isEditing, "slogan")}>${esc(globalConfig.slogan)}</span>
            </div>
            <span class="wp-cover-badge" ${globalEditAttr(isEditing, "versionDate")}>${esc(globalConfig.versionDate)}</span>
          </header>
          <div class="wp-cover-hero">
            <div class="wp-cover-eyebrow-row">
              <span class="dawn-pulse-mark" aria-hidden="true"></span>
              <span class="wp-cover-eyebrow" ${editAttr(isEditing, mode, page.id, "eyebrow")}>${esc(page.eyebrow)}</span>
            </div>
            <h1 class="wp-cover-title" ${titleAttr}>${escT(displayTitle)}</h1>
            <div class="wp-cover-rule" aria-hidden="true"></div>
            <p class="wp-cover-subtitle" ${subtitleAttr}>${escT(displaySubtitle)}</p>
            ${
              page.lead || isEditing
                ? `<p class="wp-cover-desc" ${editAttr(isEditing, mode, page.id, "lead")}>${escT(
                    page.lead || (isEditing ? "点击输入白皮书简介说明（2~3 句概括文档定位与核心价值）..." : "")
                  )}</p>`
                : ""
            }
          </div>
          <footer class="wp-cover-footer">
            <span class="wp-cover-company" ${globalEditAttr(isEditing, "companyName")}>${esc(globalConfig.companyName)}</span>
            <span><span ${globalEditAttr(isEditing, "website")}>${esc(globalConfig.website)}</span>${
              globalConfig.confidentialTag || isEditing
                ? `  ·  <span ${globalEditAttr(isEditing, "confidentialTag")}>${esc(globalConfig.confidentialTag)}</span>`
                : ""
            }</span>
          </footer>
        </article>
      `;
    }

    const runningHeader =
      page.layout === "wp-masthead-page"
        ? `<div class="wp-masthead">
            <div class="wp-masthead-top">
              <div class="wp-masthead-brand">
                ${renderLogoImg(globalConfig)}
                <span class="wp-masthead-brand-name" ${globalEditAttr(isEditing, "brandName")}>${esc(globalConfig.brandName)}</span>
              </div>
              <span class="wp-masthead-badge" ${globalEditAttr(isEditing, "versionDate")}>${esc(globalConfig.versionDate)}</span>
            </div>
            <h1 class="wp-masthead-title" ${titleAttr}>${escT(displayTitle)}</h1>
            <p class="wp-masthead-subtitle" ${subtitleAttr}>${escT(displaySubtitle)}</p>
          </div>`
        : `<header class="wp-header">
            <div class="wp-header-brand">
              ${globalConfig.showHeaderBrand ? renderLogoImg(globalConfig) : ""}
              <span class="wp-header-brand-text">${esc(globalConfig.brandName)}</span>
              <span class="wp-header-doc">${esc(globalConfig.docTitle)}</span>
            </div>
            <span class="wp-header-chapter" ${editAttr(isEditing, mode, page.id, "chapter")}>${numStr} / ${esc(page.chapter)}</span>
          </header>
          <div class="wp-heading">
            <div class="wp-eyebrow-row">
              <span class="dawn-pulse-mark" aria-hidden="true"></span>
              <div class="wp-eyebrow" ${editAttr(isEditing, mode, page.id, "eyebrow")}>${esc(page.eyebrow)}</div>
            </div>
            <h2 class="wp-title" ${titleAttr}>${formatHeadlineHtml(displayTitle, isEditing)}</h2>
            ${displaySubtitle || isEditing ? `<p class="wp-subtitle" ${subtitleAttr}>${escT(displaySubtitle)}</p>` : ""}
          </div>`;

    const leadHtml =
      page.lead || isEditing
        ? `<p class="wp-lead" ${editAttr(isEditing, mode, page.id, "lead")}>${escT(
            page.lead || (isEditing ? "点击输入围绕本页核心观点展开的白皮书深度说明段落..." : "")
          )}</p>`
        : "";

    const metricsHtml =
      page.metrics && page.metrics.length > 0
        ? `<div class="wp-metrics" style="--metric-cols:${Math.min(3, page.metrics.length)};">
            ${page.metrics
              .map(
                (m, mi) => `<div class="wp-metric-item">
                  <div class="wp-metric-val" ${editAttr(isEditing, mode, page.id, `metrics.${mi}.value`)}>${formatMetricValueHtml(m.value, isEditing)}</div>
                  <div class="wp-metric-label" ${editAttr(isEditing, mode, page.id, `metrics.${mi}.label`)}>${escT(m.label)}</div>
                  <div class="wp-metric-note" ${editAttr(isEditing, mode, page.id, `metrics.${mi}.note`)}>${escT(m.note)}</div>
                </div>`
              )
              .join("")}
          </div>`
        : "";

    const tableHtml = renderTable(page.table, isEditing, mode, page.id, "wp-table", "wp-table-wrap");

    const pointsHtml =
      page.cards && page.cards.length > 0
        ? `<div class="wp-points" style="--card-cols:${page.columns || Math.min(2, page.cards.length)};">
            ${page.cards
              .map(
                (c, ci) => `<article class="wp-point">
                  <div class="wp-point-meta">
                    <span class="wp-point-num">0${ci + 1}</span>
                    ${
                      c.tag || isEditing
                        ? `<span class="wp-point-tag" ${editAttr(isEditing, mode, page.id, `cards.${ci}.tag`)}>${esc(c.tag || "论点")}</span>`
                        : ""
                    }
                  </div>
                  <h3 class="wp-point-title" ${editAttr(isEditing, mode, page.id, `cards.${ci}.title`)}>${escT(c.title)}</h3>
                  <p class="wp-point-body" ${editAttr(isEditing, mode, page.id, `cards.${ci}.body`)}>${escT(c.body)}</p>
                  ${
                    Array.isArray(c.kv) && c.kv.length > 0
                      ? renderSpecLine(c.kv, isEditing, mode, page.id, `cards.${ci}.kv`, 11)
                      : ""
                  }
                </article>`
              )
              .join("")}
          </div>`
        : "";

    const mediaPos = (page.media && page.media.position) || "none";

    const calloutHtml = page.callout
      ? `<div class="wp-callout">
          <span class="wp-callout-badge" ${editAttr(isEditing, mode, page.id, "callout.label")}>${esc(page.callout.label)}</span>
          <span class="wp-callout-text" ${editAttr(isEditing, mode, page.id, "callout.text")}>${escT(page.callout.text)}</span>
        </div>`
      : "";

    const closingCtaHtml =
      page.layout === "wp-closing-page"
        ? `<div class="wp-closing-cta">
            <div class="wp-closing-info">
              <div class="wp-closing-title" ${globalEditAttr(isEditing, "companyName")}>${esc(globalConfig.companyName)} · 预约产品演示与私有化 POC 借测</div>
              <div class="editorial-spec-line" style="gap:16px;">
                <span class="editorial-spec-item" style="font-size:10.5px;"><span class="editorial-spec-key">官网</span><span class="editorial-spec-val" ${globalEditAttr(isEditing, "website")}>${esc(globalConfig.website)}</span></span>
                <span class="editorial-spec-item" style="font-size:10.5px;"><span class="editorial-spec-key">邮箱</span><span class="editorial-spec-val" ${globalEditAttr(isEditing, "email")}>${esc(globalConfig.email)}</span></span>
                <span class="editorial-spec-item" style="font-size:10.5px;"><span class="editorial-spec-key">电话</span><span class="editorial-spec-val" ${globalEditAttr(isEditing, "phone")}>${esc(globalConfig.phone)}</span></span>
              </div>
            </div>
            ${
              globalConfig.qrCodeUrl
                ? `<div class="wp-closing-qr">
                    <span style="font-size:10px;color:#56667E;max-width:98px;text-align:right;" ${globalEditAttr(isEditing, "qrCodeLabel")}>${esc(globalConfig.qrCodeLabel)}</span>
                    <div class="qr-architectural-frame">
                      <img src="${esc(globalConfig.qrCodeUrl)}" alt="联系二维码"/>
                    </div>
                  </div>`
                : ""
            }
          </div>`
        : "";

    const footerHtml =
      globalConfig.showFooterMeta || globalConfig.showPageNumber
        ? `<footer class="wp-footer">
            <span>${
              globalConfig.showFooterMeta
                ? [
                    globalConfig.companyName ? esc(globalConfig.companyName) : "",
                    [globalConfig.website, globalConfig.confidentialTag].filter(Boolean).map(esc).join("  ·  ")
                  ]
                    .filter(Boolean)
                    .join("  |  ")
                : ""
            }</span>
            <span style="font-family:var(--font-mono);font-weight:600;">${
              globalConfig.showPageNumber ? `${numStr} / ${String(totalPages).padStart(2, "0")}` : ""
            }</span>
          </footer>`
        : "";

    return `
      <article class="brochure-page ${isSelected ? "is-selected-page" : ""}" data-layout="${esc(page.layout)}" data-page-id="${esc(page.id)}">
        ${auroraHtml}
        ${runningHeader}
        ${leadHtml}
        <div class="wp-body" data-media-pos="${esc(mediaPos)}" style="--media-ratio:${(page.media && page.media.ratio) || 46}%;">
          <div class="wp-content-pane">
            ${metricsHtml}
            ${tableHtml}
            ${pointsHtml}
          </div>
          ${
            mediaPos !== "none"
              ? `<div class="wp-media-pane">${renderMediaSlot(page, mode, isEditing)}</div>`
              : ""
          }
        </div>
        ${calloutHtml}
        ${closingCtaHtml}
        ${footerHtml}
      </article>
    `;
  }

  NS.INLINE_LOGO_SVG = INLINE_LOGO_SVG;
  NS.applyThemeVariables = applyThemeVariables;
  NS.renderPPTSlide = renderPPTSlide;
  NS.renderBrochurePage = renderBrochurePage;
});
