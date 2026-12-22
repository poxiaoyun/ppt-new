/* ==========================================================================
   破晓双脉 · 双画幅公共排印、主题换肤与媒体原语 (renderer-common.js)
   职责：提供防孤字排印、标题/指标高亮、主题 CSS 变量同步、品牌/产品 Logo、媒体槽与表格公共渲染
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
  const PLACEHOLDERS = NS.EDIT_PLACEHOLDERS;

  const INLINE_LOGO_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="181 242 103 160"><path d="M228 265.5v112.27c0 12.98-10.52 23.5-23.5 23.5S181 390.75 181 377.77V265.5c0-12.98 10.52-23.5 23.5-23.5s23.5 10.52 23.5 23.5z" fill="#46d9eb"/><path d="M283.76 265.74v31c0 12.98-10.52 23.5-23.5 23.5s-23.5-10.52-23.5-23.5v-31c0-12.98 10.52-23.5 23.5-23.5s23.5 10.52 23.5 23.5z" fill="#615dff"/></svg>'
  )}`;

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
    if (!/[\u4e00-\u9fff]/.test(raw)) {
      return raw;
    }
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

  /* 纪念碑大数字与单位分离排印（仅非编辑态启用） */
  function formatMetricValueHtml(val, isEditing) {
    const raw = String(val ?? "").trim();
    if (isEditing || !raw) return esc(raw);
    const m = raw.match(/^([+-]?\d[\d,.~～\s-]*\d|[+-]?\d+)(.*)$/);
    if (!m || !m[2] || !m[2].trim()) {
      return esc(raw);
    }
    return `${esc(m[1])}<span class="metric-unit-accent">${esc(m[2])}</span>`;
  }

  /* 主标题双阶焦点提亮（仅非编辑态启用：中英双语均支持冒号主题前缀与关键量化数字提亮） */
  function formatHeadlineHtml(title, isEditing) {
    const raw = String(title ?? "");
    if (isEditing || !raw) return escT(raw);

    let prefixHtml = "";
    let rest = raw;
    const isEn = !/[\u4e00-\u9fff]/.test(raw);
    const colonIdx = isEn ? raw.indexOf(": ") : raw.indexOf("：");
    const maxColonPos = isEn ? 26 : 11;
    if (colonIdx > 0 && colonIdx <= maxColonPos) {
      const cut = isEn ? colonIdx + 1 : colonIdx + 1;
      prefixHtml = `<span class="title-prefix-accent">${escT(raw.slice(0, cut))}</span>`;
      rest = raw.slice(cut);
    }

    const numTokenRe = isEn
      ? /([+-]?<\s*\d+(?:\.\d+)?%|\d+(?:\.\d+)?(?:\s*[~–-]\s*\d+(?:\.\d+)?)?\s*(?:%\+|%|x|×|\+|B\+|M\+|ms|s|min|days?|GPUs?|NPUs?|PFLOPS|EFLOPS))/g
      : /([+-]?<\s*\d+(?:\.\d+)?%|\d+(?:\.\d+)?(?:\s*[~～-]\s*\d+(?:\.\d+)?)?\s*(?:%\+|%|倍|卡|天|周|亿\+|亿|分钟|个?月|\+))/g;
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
    return (
      presets[globalConfig.themePreset] ||
      presets["aurora-xiaoshi"] || {
        primary: "#3B4EFF",
        secondary: "#0E9F9A",
        accent: "#615DFF",
        cyan: "#14B8D4"
      }
    );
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

  function resolveTitleBinding(page, globalConfig, mode, isEditing) {
    return {
      displayTitle: page.useGlobalTitle ? globalConfig.docTitle : page.title,
      displaySubtitle: page.useGlobalTitle ? globalConfig.docSubtitle : page.subtitle,
      titleAttr: page.useGlobalTitle
        ? globalEditAttr(isEditing, "docTitle")
        : editAttr(isEditing, mode, page.id, "title"),
      subtitleAttr: page.useGlobalTitle
        ? globalEditAttr(isEditing, "docSubtitle")
        : editAttr(isEditing, mode, page.id, "subtitle")
    };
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

  function renderMediaSlot(page, mode, isEditing, lang) {
    const m = page.media || {};
    if (m.position === "none") return "";

    const effectiveLang = NS.normalizeLang ? NS.normalizeLang(lang || NS._activeLang) : lang || "zh";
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
      const hintText = NS.t ? NS.t("missingImageHint", effectiveLang) : "当前未选择图片，请在右侧「图片与布局」上传本地图片或从内置截图库选择";
      innerVisual = `<div style="padding:24px;text-align:center;color:#5B6B82;font-size:14px;border:1px dashed #CBD5E1;border-radius:12px;width:90%;">${esc(hintText)}</div>`;
    } else {
      const scale = (Number(m.zoom) || 100) / 100;
      innerVisual = `<div class="diagram-svg-host" style="transform:scale(${scale});">${NS.renderDiagram(m.diagramId, effectiveLang)}</div>`;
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
          m.caption || (isEditing ? PLACEHOLDERS.mediaCaption : "")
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

  /* 六大核心产品专属 App Store 级品牌 Logo（兜底 SVG，当卡片未配 logoUrl 时启用） */
  const PRODUCT_APP_LOGOS = [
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

  function renderPartnerWall(page, lang) {
    if (!Array.isArray(page.partners) || page.partners.length === 0) return "";
    const effectiveLang = NS.normalizeLang ? NS.normalizeLang(lang || NS._activeLang) : lang || "zh";
    const wallLabel = NS.t ? NS.t("partnerWallLabel", effectiveLang) : "已服务客户与生态伙伴";
    return `
      <div class="partner-wall">
        <div class="partner-wall-label">${esc(wallLabel)}</div>
        <div class="partner-wall-grid">
          ${page.partners
            .slice(0, 12)
            .map(
              (pt) => `<div class="partner-wall-item" title="${esc(pt.name)}">
                <img src="${esc(pt.logoUrl)}" alt="${esc(pt.name)}"/>
              </div>`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderProductCardItem(page, c, ci, mode, isEditing, lang) {
    const effectiveLang = NS.normalizeLang ? NS.normalizeLang(lang || NS._activeLang) : lang || "zh";
    const fallbackLogoSvg = PRODUCT_APP_LOGOS[ci % PRODUCT_APP_LOGOS.length];
    const logoFit = c.logoFit === "contain" ? "contain" : "full";
    const logoInnerHtml =
      c.logoUrl && String(c.logoUrl).trim()
        ? `<img src="${esc(c.logoUrl)}" alt="${esc(c.title || "Product Logo")}" class="appstore-logo-img"/>`
        : fallbackLogoSvg;
    const defaultTag = NS.t ? NS.t("defaultProductTag", effectiveLang, ci + 1) : `核心产品 0${ci + 1}`;
    const cleanTag = String(c.tag || "").replace(/^\d+\s*[·•-]\s*/, "").trim() || defaultTag;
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
    const defaultHighlight = NS.t ? NS.t("defaultHighlightKey", effectiveLang) : "核心亮点";
    const footerStripHtml =
      firstKv && (firstKv.k || firstKv.v || isEditing)
        ? `<div class="appstore-footer-strip">
                  <span class="appstore-footer-key" ${editAttr(isEditing, mode, page.id, `cards.${ci}.kv.0.k`)}>${esc(
                    firstKv.k || defaultHighlight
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
  }

  NS.INLINE_LOGO_SVG = INLINE_LOGO_SVG;
  NS.applyThemeVariables = applyThemeVariables;
  NS._renderKit = {
    PRODUCT_APP_LOGOS,
    escT,
    formatMetricValueHtml,
    formatHeadlineHtml,
    editAttr,
    globalEditAttr,
    resolveTitleBinding,
    renderLogoImg,
    renderCoverBackground,
    renderMediaSlot,
    renderSpecLine,
    renderTable,
    renderPartnerWall,
    renderProductCardItem
  };
});
