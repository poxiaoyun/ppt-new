/* ==========================================================================
   无框建筑感双画幅渲染引擎 (renderer.js)
   设计准则：去卡片框 · 每页聚焦 1 个核心观点并围绕其深度阐释 · 最多 2 个无框支撑论点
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

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 正文/标题末尾防孤字：把最后几个字符用不可见的 WORD JOINER（U+2060）粘连、空格换为不换行空格，
     使末行至少保留 4 个字（含拉丁数字时 7 个字符）。直编回写时由 studio 剥离这两种字符，不污染数据。 */
  function glueTail(str) {
    const chars = Array.from(String(str ?? ""));
    if (chars.length < 8) return chars.join("");
    let n = 4;
    if (/[0-9A-Za-z%+]/.test(chars.slice(-n).join(""))) n = 7;
    const head = chars.slice(0, -n).join("");
    const tail = chars
      .slice(-n)
      .map((ch) => (ch === " " ? "\u00A0" : ch))
      .join("\u2060");
    return head + tail;
  }

  function escT(str) {
    return esc(glueTail(str));
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex || "").replace("#", "").trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
      return `rgba(30, 94, 255, ${alpha})`;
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
      primary: "#1E5EFF",
      secondary: "#0D9488",
      accent: "#6344F5",
      cyan: "#06B6D4"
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
    el.style.setProperty("--wash-primary", hexToRgba(c.primary, 0.075));
    el.style.setProperty("--wash-secondary", hexToRgba(c.secondary, 0.065));
    el.style.setProperty("--wash-accent", hexToRgba(c.accent, 0.07));
    el.style.setProperty("--wash-cyan", hexToRgba(c.cyan || c.primary, 0.08));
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

  /* 浏览器壳标题只取图注主语（去掉「Fig xx —」前缀与冒号后的说明），避免与下方图注整句重复 */
  function browserTitleOf(caption, fallback) {
    const src = String(caption || fallback || "");
    const noFig = src.replace(/^Fig\s*\d+\s*[—–-]\s*/i, "");
    return noFig.split(/[：:]/)[0].trim() || noFig;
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
     16:9 无框建筑感 PPT 单页渲染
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
    const numStr = String(pageNumber).padStart(2, "0");

    const topbarHtml = `
      <header class="slide-topbar">
        <div class="slide-eyebrow-group">
          <span class="slide-index-mono">${numStr}</span>
          <span class="slide-eyebrow-rule"></span>
          <span class="slide-chapter-label" ${editAttr(isEditing, mode, page.id, "chapter")}>${esc(page.chapter)}</span>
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
                ? `${esc(globalConfig.companyName)}  ·  ${esc(globalConfig.slogan)}  |  ${esc(globalConfig.confidentialTag)}`
                : ""
            }</span>
            <span class="slide-footbar-num">${
              globalConfig.showPageNumber ? `${numStr} / ${String(totalPages).padStart(2, "0")}` : ""
            }</span>
          </footer>`
        : "";

    /* 1. 极简画廊封面 (cover-hero) */
    if (page.layout === "cover-hero") {
      const hasCoverMedia = page.media && page.media.position !== "none";
      return `
        <section class="ppt-slide" data-layout="cover-hero" data-page-id="${esc(page.id)}">
          ${auroraHtml}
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
                <span class="editorial-spec-item" style="font-size:16px;"><span class="editorial-spec-key">官方网站</span><span class="editorial-spec-val" ${globalEditAttr(isEditing, "website")}>${esc(globalConfig.website)}</span></span>
                <span class="editorial-spec-item" style="font-size:16px;"><span class="editorial-spec-key">商务邮箱</span><span class="editorial-spec-val" ${globalEditAttr(isEditing, "email")}>${esc(globalConfig.email)}</span></span>
                <span class="editorial-spec-item" style="font-size:16px;"><span class="editorial-spec-key">咨询专线</span><span class="editorial-spec-val" ${globalEditAttr(isEditing, "phone")}>${esc(globalConfig.phone)}</span></span>
              </div>
            </div>
            ${
              globalConfig.qrCodeUrl
                ? `<div class="closing-qr-minimal">
                    <img src="${esc(globalConfig.qrCodeUrl)}" alt="联系二维码"/>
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
        <h2 class="slide-title" ${titleAttr}>${escT(displayTitle)}</h2>
        ${displaySubtitle || isEditing ? `<p class="slide-subtitle" ${subtitleAttr}>${escT(displaySubtitle)}</p>` : ""}
      </div>
    `;

    const calloutHtml = page.callout
      ? `<div class="slide-callout">
          <span class="slide-callout-badge" ${editAttr(isEditing, mode, page.id, "callout.label")}>${esc(page.callout.label)}</span>
          <span class="slide-callout-text" ${editAttr(isEditing, mode, page.id, "callout.text")}>${escT(page.callout.text)}</span>
        </div>`
      : "";

    const metricsHtml =
      page.metrics && page.metrics.length > 0
        ? `<div class="open-metrics-row" style="--metric-cols:${Math.min(3, page.metrics.length)};">
            ${page.metrics
              .map(
                (m, mi) => `<div class="open-metric-item">
                  <div class="open-metric-value" ${editAttr(isEditing, mode, page.id, `metrics.${mi}.value`)}>${esc(m.value)}</div>
                  <div class="open-metric-label" ${editAttr(isEditing, mode, page.id, `metrics.${mi}.label`)}>${escT(m.label)}</div>
                  <div class="open-metric-note" ${editAttr(isEditing, mode, page.id, `metrics.${mi}.note`)}>${escT(m.note)}</div>
                </div>`
              )
              .join("")}
          </div>`
        : "";

    const renderPointsHtml = (colsOverride) => {
      if (!page.cards || page.cards.length === 0) return "";
      const cols = colsOverride || page.columns || 1;
      return `
        <div class="open-points-grid" style="--card-cols:${cols};">
          ${page.cards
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
            .join("")}
        </div>
      `;
    };

    const tableHtml = renderTable(page.table, isEditing, mode, page.id, "comparison-table", "comparison-table-wrap");
    const effectiveMediaPos = (page.media && page.media.position) || "none";

    return `
      <section class="ppt-slide" data-layout="${esc(page.layout)}" data-page-id="${esc(page.id)}">
        ${auroraHtml}
        ${topbarHtml}
        ${headingHtml}
        <div class="slide-body" data-media-pos="${esc(effectiveMediaPos)}" style="--media-ratio:${(page.media && page.media.ratio) || 52}%;">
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
        ${calloutHtml ? `<div style="margin-top:24px;">${calloutHtml}</div>` : ""}
        ${footbarHtml}
      </section>
    `;
  }

  /* ==========================================================================
     无框瑞士书籍级 A4 白皮书彩页单页渲染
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
            <div class="wp-eyebrow" ${editAttr(isEditing, mode, page.id, "eyebrow")}>${esc(page.eyebrow)}</div>
            <h2 class="wp-title" ${titleAttr}>${escT(displayTitle)}</h2>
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
                  <div class="wp-metric-val" ${editAttr(isEditing, mode, page.id, `metrics.${mi}.value`)}>${esc(m.value)}</div>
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
                    <span style="font-size:10px;color:#5B6B82;max-width:96px;text-align:right;" ${globalEditAttr(isEditing, "qrCodeLabel")}>${esc(globalConfig.qrCodeLabel)}</span>
                    <img src="${esc(globalConfig.qrCodeUrl)}" alt="联系二维码"/>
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
                ? `${esc(globalConfig.companyName)}  |  ${esc(globalConfig.website)}  ·  ${esc(globalConfig.confidentialTag)}`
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
