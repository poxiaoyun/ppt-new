/* ==========================================================================
   破晓双脉 · 16:9 演示 PPT 渲染引擎 (renderer-ppt.js)
   职责：将 PageSpec 投影为 16:9 画廊封面、天幕舞台、产品卡片矩阵、封底与标准建筑双栏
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
  } = NS._renderKit;

  const MODE = "ppt";

  /* 七大叙事章节首屏建筑水印映射（为章节开篇页注入克制的大尺幅几何序号） */
  const CHAPTER_OPENER_WATERMARKS = {
    "ppt-02": "01",
    "ppt-04": "02",
    "ppt-06": "03",
    "ppt-11": "04",
    "ppt-20": "05",
    "ppt-22": "06",
    "ppt-23": "07"
  };

  function renderSlideTopbar(page, numStr, globalConfig, isEditing) {
    return `
      <header class="slide-topbar">
        <div class="slide-eyebrow-group">
          <span class="dawn-pulse-mark" aria-hidden="true"></span>
          <span class="slide-index-mono">${numStr}</span>
          <span class="slide-chapter-label" ${editAttr(isEditing, MODE, page.id, "chapter")}>${esc(page.chapter)}</span>
          <span class="slide-eyebrow-sep" aria-hidden="true">/</span>
          <span class="slide-eyebrow-text" ${editAttr(isEditing, MODE, page.id, "eyebrow")}>${esc(page.eyebrow)}</span>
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
  }

  function renderSlideFootbar(numStr, totalPages, globalConfig) {
    if (!globalConfig.showFooterMeta && !globalConfig.showPageNumber) return "";
    return `<footer class="slide-footbar">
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
          </footer>`;
  }

  function renderSlideMetrics(page, isEditing) {
    if (!page.metrics || page.metrics.length === 0) return "";
    const isCompact = page.metrics.every((m) => !/^[+-]?\d/.test(String((m && m.value) || "").trim()));
    return `<div class="open-metrics-row" style="--metric-cols:${Math.min(3, page.metrics.length)};"${
      isCompact ? ' data-metric-scale="compact"' : ""
    }>
            ${page.metrics
              .map(
                (m, mi) => `<div class="open-metric-item">
                  <div class="open-metric-value" ${editAttr(isEditing, MODE, page.id, `metrics.${mi}.value`)}>${formatMetricValueHtml(m.value, isEditing)}</div>
                  <div class="open-metric-label" ${editAttr(isEditing, MODE, page.id, `metrics.${mi}.label`)}>${escT(m.label)}</div>
                  <div class="open-metric-note" ${editAttr(isEditing, MODE, page.id, `metrics.${mi}.note`)}>${escT(m.note)}</div>
                </div>`
              )
              .join("")}
          </div>`;
  }

  function renderSlidePointItems(page, isEditing, lang) {
    if (!page.cards || page.cards.length === 0) return "";
    const defaultPoint = NS.t ? NS.t("defaultPointTag", lang) : "论点";
    return page.cards
      .map(
        (c, ci) => `
          <article class="open-point-item">
            <div class="open-point-meta">
              <span class="open-point-num">${String(ci + 1).padStart(2, "0")}</span>
              ${
                c.tag || isEditing
                  ? `<span class="open-point-tag" ${editAttr(isEditing, MODE, page.id, `cards.${ci}.tag`)}>${esc(c.tag || defaultPoint)}</span>`
                  : ""
              }
            </div>
            <h3 class="open-point-title" ${editAttr(isEditing, MODE, page.id, `cards.${ci}.title`)}>${escT(c.title)}</h3>
            <p class="open-point-body" ${editAttr(isEditing, MODE, page.id, `cards.${ci}.body`)}>${escT(c.body)}</p>
            ${
              Array.isArray(c.kv) && c.kv.length > 0
                ? renderSpecLine(c.kv, isEditing, MODE, page.id, `cards.${ci}.kv`, 14.5)
                : ""
            }
          </article>
        `
      )
      .join("");
  }

  function renderCoverHeroSlide(page, globalConfig, titles, auroraHtml, isEditing, lang) {
    const coverBgHtml = renderCoverBackground(page, "cover");
    const hasCoverMedia =
      page.media && page.media.position !== "none" && page.media.position !== "background";
    return `
        <section class="ppt-slide" data-layout="cover-hero" data-lang="${esc(lang)}" ${coverBgHtml ? 'data-has-bg="1"' : ""} data-page-id="${esc(page.id)}">
          ${coverBgHtml || auroraHtml}
          <div class="cover-hero-wrap" style="${page.media && page.media.position === "left" ? "flex-direction:row-reverse;" : ""}">
            <div class="cover-hero-left">
              <div class="cover-brand-bar">
                ${renderLogoImg(globalConfig)}
                <span class="cover-brand-name" ${globalEditAttr(isEditing, "brandName")}>${esc(globalConfig.brandName)}</span>
                <span class="cover-brand-slogan" ${globalEditAttr(isEditing, "slogan")}>${esc(globalConfig.slogan)}</span>
              </div>
              <div class="cover-eyebrow" ${editAttr(isEditing, MODE, page.id, "eyebrow")}>${esc(page.eyebrow)}</div>
              <h1 class="cover-main-title" ${titles.titleAttr}>${escT(titles.displayTitle)}</h1>
              <p class="cover-main-subtitle" ${titles.subtitleAttr}>${escT(titles.displaySubtitle)}</p>
              ${
                page.cards.length > 0
                  ? `<div class="cover-theses-row" style="grid-template-columns:repeat(${Math.min(2, page.cards.length)}, minmax(0,1fr));">
                      ${page.cards
                        .slice(0, 4)
                        .map(
                          (c, ci) => `<div class="cover-thesis-col">
                            <div class="open-point-meta">
                              <span class="open-point-num">0${ci + 1}</span>
                              <span class="open-point-tag" ${editAttr(isEditing, MODE, page.id, `cards.${ci}.tag`)}>${esc(c.tag)}</span>
                            </div>
                            <div class="cover-thesis-title" ${editAttr(isEditing, MODE, page.id, `cards.${ci}.title`)}>${escT(c.title)}</div>
                            ${c.body || isEditing ? `<div class="cover-thesis-desc" ${editAttr(isEditing, MODE, page.id, `cards.${ci}.body`)}>${escT(c.body)}</div>` : ""}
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
                    ${renderMediaSlot(page, MODE, isEditing, lang)}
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

  function renderClosingCtaSlide(page, globalConfig, titles, chrome, isEditing, lang) {
    const lblWeb = NS.t ? NS.t("contactWebsite", lang) : "官方网站";
    const lblEmail = NS.t ? NS.t("contactEmail", lang) : "商务邮箱";
    const lblPhone = NS.t ? NS.t("contactPhone", lang) : "咨询专线";
    const qrAlt = NS.t ? NS.t("qrAlt", lang) : "联系二维码";
    return `
        <section class="ppt-slide" data-layout="closing-cta" data-lang="${esc(lang)}" data-page-id="${esc(page.id)}">
          ${chrome.auroraHtml}
          ${chrome.topbarHtml}
          <div class="closing-open-stage">
            <div class="closing-left">
              <div class="cover-brand-bar">
                ${renderLogoImg(globalConfig)}
                <span class="cover-brand-name" ${globalEditAttr(isEditing, "companyName")}>${esc(globalConfig.companyName)}</span>
                <span class="cover-brand-slogan" ${globalEditAttr(isEditing, "slogan")}>${esc(globalConfig.slogan)}</span>
              </div>
              <h2 class="closing-title" ${titles.titleAttr}>${escT(titles.displayTitle)}</h2>
              <p class="closing-subtitle" ${titles.subtitleAttr}>${escT(titles.displaySubtitle)}</p>
              ${
                page.cards.length > 0
                  ? `<div class="open-points-grid" style="--card-cols:${Math.min(2, page.cards.length)};margin-top:8px;">
                      ${page.cards
                        .map(
                          (c, ci) => `<div class="open-point-item">
                            <div class="open-point-meta">
                              <span class="open-point-num">0${ci + 1}</span>
                              <span class="open-point-tag" ${editAttr(isEditing, MODE, page.id, `cards.${ci}.tag`)}>${esc(c.tag)}</span>
                            </div>
                            <div class="open-point-title" style="font-size:21px;" ${editAttr(isEditing, MODE, page.id, `cards.${ci}.title`)}>${escT(c.title)}</div>
                            <div class="open-point-body" style="font-size:16px;" ${editAttr(isEditing, MODE, page.id, `cards.${ci}.body`)}>${escT(c.body)}</div>
                          </div>`
                        )
                        .join("")}
                    </div>`
                  : ""
              }
              <div class="editorial-spec-line" style="margin-top:12px;gap:32px;">
                <span class="editorial-spec-item" style="font-size:15.5px;"><span class="editorial-spec-key">${esc(lblWeb)}</span><span class="editorial-spec-val" ${globalEditAttr(isEditing, "website")}>${esc(globalConfig.website)}</span></span>
                <span class="editorial-spec-item" style="font-size:15.5px;"><span class="editorial-spec-key">${esc(lblEmail)}</span><span class="editorial-spec-val" ${globalEditAttr(isEditing, "email")}>${esc(globalConfig.email)}</span></span>
                <span class="editorial-spec-item" style="font-size:15.5px;"><span class="editorial-spec-key">${esc(lblPhone)}</span><span class="editorial-spec-val" ${globalEditAttr(isEditing, "phone")}>${esc(globalConfig.phone)}</span></span>
              </div>
            </div>
            ${
              globalConfig.qrCodeUrl
                ? `<div class="closing-qr-minimal">
                    <div class="qr-architectural-frame">
                      <img src="${esc(globalConfig.qrCodeUrl)}" alt="${esc(qrAlt)}"/>
                    </div>
                    <div class="closing-qr-label" ${globalEditAttr(isEditing, "qrCodeLabel")}>${esc(globalConfig.qrCodeLabel)}</div>
                  </div>`
                : ""
            }
          </div>
          ${chrome.footbarHtml}
        </section>
      `;
  }

  function renderPPTProductCardItem(page, c, ci, isEditing, lang) {
    return renderProductCardItem(page, c, ci, MODE, isEditing, lang);
  }

  function renderPPTSlide(page, pageNumber, totalPages, globalConfig, opts) {
    const isEditing = Boolean(opts && opts.isEditing);
    const lang = NS.normalizeLang ? NS.normalizeLang((opts && opts.lang) || NS._activeLang) : "zh";
    const titles = resolveTitleBinding(page, globalConfig, MODE, isEditing);
    const numStr = String(pageNumber).padStart(2, "0");

    const auroraHtml = `<div class="page-aurora" data-accent="${esc(page.accentTone || "auto")}"></div>`;
    const watermarkCode = CHAPTER_OPENER_WATERMARKS[page.id];
    const watermarkHtml = watermarkCode
      ? `<div class="slide-chapter-watermark" aria-hidden="true">${esc(watermarkCode)}</div>`
      : "";
    const topbarHtml = renderSlideTopbar(page, numStr, globalConfig, isEditing);
    const footbarHtml = renderSlideFootbar(numStr, totalPages, globalConfig);

    if (page.layout === "cover-hero") {
      return renderCoverHeroSlide(page, globalConfig, titles, auroraHtml, isEditing, lang);
    }

    if (page.layout === "closing-cta") {
      return renderClosingCtaSlide(page, globalConfig, titles, { auroraHtml, topbarHtml, footbarHtml }, isEditing, lang);
    }

    const headingHtml = `
      <div class="slide-heading">
        <h2 class="slide-title" ${titles.titleAttr}>${formatHeadlineHtml(titles.displayTitle, isEditing)}</h2>
        ${titles.displaySubtitle || isEditing ? `<p class="slide-subtitle" ${titles.subtitleAttr}>${escT(titles.displaySubtitle)}</p>` : ""}
      </div>
    `;
    const calloutHtml = page.callout
      ? `<div class="slide-callout">
          <span class="slide-callout-badge" ${editAttr(isEditing, MODE, page.id, "callout.label")}>${esc(page.callout.label)}</span>
          <span class="slide-callout-text" ${editAttr(isEditing, MODE, page.id, "callout.text")}>${escT(page.callout.text)}</span>
        </div>`
      : "";
    const metricsHtml = renderSlideMetrics(page, isEditing);

    if (page.layout === "panoramic-stage") {
      const panoCols = Math.max(1, Math.min(2, (page.cards && page.cards.length) || 2));
      return `
        <section class="ppt-slide" data-layout="panoramic-stage" data-lang="${esc(lang)}" data-page-id="${esc(page.id)}">
          ${auroraHtml}
          ${watermarkHtml}
          ${topbarHtml}
          ${headingHtml}
          <div class="panoramic-stage-wrap">
            ${
              page.media && page.media.position !== "none"
                ? `<div class="panoramic-hero-canvas">${renderMediaSlot(page, MODE, isEditing, lang)}</div>`
                : ""
            }
            ${metricsHtml}
            ${
              page.cards && page.cards.length > 0
                ? `<div class="panoramic-bottom-rail" style="--pano-cols:${panoCols};">${renderSlidePointItems(page, isEditing, lang)}</div>`
                : ""
            }
          </div>
          ${calloutHtml ? `<div style="margin-top:16px;">${calloutHtml}</div>` : ""}
          ${footbarHtml}
        </section>
      `;
    }

    if (page.layout === "product-cards") {
      const cardCols = [2, 3, 4].includes(Number(page.columns)) ? Number(page.columns) : 3;
      const cardsHtml = (page.cards || []).map((c, ci) => renderPPTProductCardItem(page, c, ci, isEditing, lang)).join("");
      return `
        <section class="ppt-slide" data-layout="product-cards" data-lang="${esc(lang)}" data-page-id="${esc(page.id)}">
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

    const pointsHtml =
      page.cards && page.cards.length > 0
        ? `<div class="open-points-grid" style="--card-cols:${page.columns || 1};">${renderSlidePointItems(page, isEditing, lang)}</div>`
        : "";
    const partnersHtml = renderPartnerWall(page, lang);
    const tableHtml = renderTable(page.table, isEditing, MODE, page.id, "comparison-table", "comparison-table-wrap");
    const effectiveMediaPos = (page.media && page.media.position) || "none";

    return `
      <section class="ppt-slide" data-layout="${esc(page.layout)}" data-lang="${esc(lang)}" data-page-id="${esc(page.id)}">
        ${auroraHtml}
        ${watermarkHtml}
        ${topbarHtml}
        ${headingHtml}
        <div class="slide-body" data-media-pos="${esc(effectiveMediaPos)}" style="--media-ratio:${(page.media && page.media.ratio) || 54}%;">
          <div class="slide-content-pane">
            ${metricsHtml}
            ${tableHtml}
            ${pointsHtml}
            ${partnersHtml}
          </div>
          ${
            effectiveMediaPos !== "none"
              ? `<div class="slide-media-pane">${renderMediaSlot(page, MODE, isEditing, lang)}</div>`
              : ""
          }
        </div>
        ${calloutHtml ? `<div style="margin-top:20px;">${calloutHtml}</div>` : ""}
        ${footbarHtml}
      </section>
    `;
  }

  NS.renderPPTSlide = renderPPTSlide;
});
