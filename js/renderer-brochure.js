/* ==========================================================================
   破晓双脉 · 瑞士出版级 A4 白皮书彩页渲染引擎 (renderer-brochure.js)
   职责：将 PageSpec 投影为 A4 独立出版封面、刊头页、标准专题页、对比矩阵页与封底页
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
    renderTable
  } = NS._renderKit;

  const MODE = "brochure";

  function renderBrochureCoverPage(page, globalConfig, titles, auroraHtml, isEditing, isSelected) {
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
              <span class="wp-cover-eyebrow" ${editAttr(isEditing, MODE, page.id, "eyebrow")}>${esc(page.eyebrow)}</span>
            </div>
            <h1 class="wp-cover-title" ${titles.titleAttr}>${escT(titles.displayTitle)}</h1>
            <div class="wp-cover-rule" aria-hidden="true"></div>
            <p class="wp-cover-subtitle" ${titles.subtitleAttr}>${escT(titles.displaySubtitle)}</p>
            ${
              page.lead || isEditing
                ? `<p class="wp-cover-desc" ${editAttr(isEditing, MODE, page.id, "lead")}>${escT(
                    page.lead || (isEditing ? PLACEHOLDERS.brochureCoverLead : "")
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

  function renderBrochureRunningHeader(page, numStr, globalConfig, titles, isEditing) {
    if (page.layout === "wp-masthead-page") {
      return `<div class="wp-masthead">
            <div class="wp-masthead-top">
              <div class="wp-masthead-brand">
                ${renderLogoImg(globalConfig)}
                <span class="wp-masthead-brand-name" ${globalEditAttr(isEditing, "brandName")}>${esc(globalConfig.brandName)}</span>
              </div>
              <span class="wp-masthead-badge" ${globalEditAttr(isEditing, "versionDate")}>${esc(globalConfig.versionDate)}</span>
            </div>
            <h1 class="wp-masthead-title" ${titles.titleAttr}>${escT(titles.displayTitle)}</h1>
            <p class="wp-masthead-subtitle" ${titles.subtitleAttr}>${escT(titles.displaySubtitle)}</p>
          </div>`;
    }
    return `<header class="wp-header">
            <div class="wp-header-brand">
              ${globalConfig.showHeaderBrand ? renderLogoImg(globalConfig) : ""}
              <span class="wp-header-brand-text">${esc(globalConfig.brandName)}</span>
              <span class="wp-header-doc">${esc(globalConfig.docTitle)}</span>
            </div>
            <span class="wp-header-chapter" ${editAttr(isEditing, MODE, page.id, "chapter")}>${numStr} / ${esc(page.chapter)}</span>
          </header>
          <div class="wp-heading">
            <div class="wp-eyebrow-row">
              <span class="dawn-pulse-mark" aria-hidden="true"></span>
              <div class="wp-eyebrow" ${editAttr(isEditing, MODE, page.id, "eyebrow")}>${esc(page.eyebrow)}</div>
            </div>
            <h2 class="wp-title" ${titles.titleAttr}>${formatHeadlineHtml(titles.displayTitle, isEditing)}</h2>
            ${titles.displaySubtitle || isEditing ? `<p class="wp-subtitle" ${titles.subtitleAttr}>${escT(titles.displaySubtitle)}</p>` : ""}
          </div>`;
  }

  function renderBrochureClosingCta(globalConfig, isEditing) {
    return `<div class="wp-closing-cta">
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
          </div>`;
  }

  function renderBrochurePage(page, pageNumber, totalPages, globalConfig, opts) {
    const isEditing = Boolean(opts && opts.isEditing);
    const isSelected = Boolean(opts && opts.isSelected);
    const titles = resolveTitleBinding(page, globalConfig, MODE, isEditing);
    const auroraHtml = `<div class="page-aurora" data-accent="${esc(page.accentTone || "auto")}"></div>`;
    const numStr = String(pageNumber).padStart(2, "0");

    if (page.layout === "wp-cover-page") {
      return renderBrochureCoverPage(page, globalConfig, titles, auroraHtml, isEditing, isSelected);
    }

    const runningHeader = renderBrochureRunningHeader(page, numStr, globalConfig, titles, isEditing);
    const leadHtml =
      page.lead || isEditing
        ? `<p class="wp-lead" ${editAttr(isEditing, MODE, page.id, "lead")}>${escT(
            page.lead || (isEditing ? PLACEHOLDERS.brochureLead : "")
          )}</p>`
        : "";

    const metricsHtml =
      page.metrics && page.metrics.length > 0
        ? `<div class="wp-metrics" style="--metric-cols:${Math.min(3, page.metrics.length)};">
            ${page.metrics
              .map(
                (m, mi) => `<div class="wp-metric-item">
                  <div class="wp-metric-val" ${editAttr(isEditing, MODE, page.id, `metrics.${mi}.value`)}>${formatMetricValueHtml(m.value, isEditing)}</div>
                  <div class="wp-metric-label" ${editAttr(isEditing, MODE, page.id, `metrics.${mi}.label`)}>${escT(m.label)}</div>
                  <div class="wp-metric-note" ${editAttr(isEditing, MODE, page.id, `metrics.${mi}.note`)}>${escT(m.note)}</div>
                </div>`
              )
              .join("")}
          </div>`
        : "";

    const tableHtml = renderTable(page.table, isEditing, MODE, page.id, "wp-table", "wp-table-wrap");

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
                        ? `<span class="wp-point-tag" ${editAttr(isEditing, MODE, page.id, `cards.${ci}.tag`)}>${esc(c.tag || "论点")}</span>`
                        : ""
                    }
                  </div>
                  <h3 class="wp-point-title" ${editAttr(isEditing, MODE, page.id, `cards.${ci}.title`)}>${escT(c.title)}</h3>
                  <p class="wp-point-body" ${editAttr(isEditing, MODE, page.id, `cards.${ci}.body`)}>${escT(c.body)}</p>
                  ${
                    Array.isArray(c.kv) && c.kv.length > 0
                      ? renderSpecLine(c.kv, isEditing, MODE, page.id, `cards.${ci}.kv`, 11)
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
          <span class="wp-callout-badge" ${editAttr(isEditing, MODE, page.id, "callout.label")}>${esc(page.callout.label)}</span>
          <span class="wp-callout-text" ${editAttr(isEditing, MODE, page.id, "callout.text")}>${escT(page.callout.text)}</span>
        </div>`
      : "";

    const closingCtaHtml = page.layout === "wp-closing-page" ? renderBrochureClosingCta(globalConfig, isEditing) : "";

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
              ? `<div class="wp-media-pane">${renderMediaSlot(page, MODE, isEditing)}</div>`
              : ""
          }
        </div>
        ${calloutHtml}
        ${closingCtaHtml}
        ${footerHtml}
      </article>
    `;
  }

  NS.renderBrochurePage = renderBrochurePage;
});
