/* ==========================================================================
   工作台交互控制器、单页布局编辑器、文件持久化与单文件 HTML/PDF 导出器 (studio.js)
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
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  async function imageUrlToDataUrl(url) {
    if (!url || url.startsWith("data:")) return url;
    try {
      const resp = await fetch(url);
      if (resp.ok) {
        const blob = await resp.blob();
        return await readFileAsDataURL(blob);
      }
    } catch (_) {
      // Fallback to Image + Canvas for file:// protocol
    }
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = img.naturalWidth || 800;
          canvas.height = img.naturalHeight || 600;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL("image/png"));
        } catch (_) {
          resolve(url);
        }
      };
      img.onerror = () => resolve(url);
      img.src = url;
    });
  }

  function collectActiveStylesheetsText() {
    const chunks = [];
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        const rules = Array.from(sheet.cssRules || []);
        chunks.push(rules.map((r) => r.cssText).join("\n"));
      } catch (_) {
        // Ignore cross-origin font stylesheet
      }
    }
    return chunks.join("\n\n");
  }

  function initStudio() {
    if (typeof document === "undefined") return;

    const isReadonlyExport = Boolean(global.__PXS_READONLY_EXPORT__);
    if (isReadonlyExport) {
      document.body.classList.add("is-readonly-export");
    }

    const store = NS.createStore();
    global.__pxsStore = store;

    const ui = {
      mode: "ppt", // "ppt" | "brochure"
      isEditing: false,
      inspectorTab: "content", // "content" | "media" | "page"
      outlineCollapsed: false,
      activePageIds: {
        ppt: "ppt-01",
        brochure: "wp-00"
      },
      fileHandle: null
    };

    const els = {
      topbarLogo: document.getElementById("topbar-logo"),
      topbarBrandName: document.getElementById("topbar-brand-name"),
      btnModePPT: document.getElementById("btn-mode-ppt"),
      btnModeBrochure: document.getElementById("btn-mode-brochure"),
      btnToggleOutline: document.getElementById("btn-toggle-outline"),
      btnPrevPage: document.getElementById("btn-prev-page"),
      btnNextPage: document.getElementById("btn-next-page"),
      pageCounter: document.getElementById("page-counter"),
      chapterJump: document.getElementById("chapter-jump"),
      btnUndo: document.getElementById("btn-undo"),
      btnRedo: document.getElementById("btn-redo"),
      btnToggleEdit: document.getElementById("btn-toggle-edit"),
      btnGlobalConfig: document.getElementById("btn-global-config"),
      btnFullscreen: document.getElementById("btn-fullscreen"),
      exportDropdown: document.getElementById("export-dropdown"),
      btnExportMenu: document.getElementById("btn-export-menu"),
      outlineRail: document.getElementById("outline-rail"),
      outlineHeaderCount: document.getElementById("outline-header-count"),
      outlineList: document.getElementById("outline-list"),
      canvasArea: document.getElementById("canvas-area"),
      inspectorBody: document.getElementById("inspector-body"),
      inspectorTabs: document.querySelectorAll(".inspector-tab"),
      btnCloseInspector: document.getElementById("btn-close-inspector"),
      globalModal: document.getElementById("global-config-modal"),
      globalModalBody: document.getElementById("global-modal-body"),
      btnCloseGlobalModal: document.getElementById("btn-close-global-modal"),
      btnResetAllFactory: document.getElementById("btn-reset-all-factory"),
      btnDoneGlobalModal: document.getElementById("btn-done-global-modal"),
      fileInputProject: document.getElementById("file-input-project"),
      printMount: document.getElementById("print-mount"),
      dynamicPrintStyle: document.getElementById("dynamic-print-style"),
      toast: document.getElementById("ws-toast")
    };

    let toastTimer = null;
    function showToast(msg) {
      if (!els.toast) return;
      els.toast.textContent = msg;
      els.toast.classList.add("is-visible");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        els.toast.classList.remove("is-visible");
      }, 2400);
    }

    function getVisiblePages(mode) {
      const all = store.getPages(mode);
      return ui.isEditing ? all : all.filter((p) => !p.hidden);
    }

    function ensureActivePage(mode) {
      const list = getVisiblePages(mode);
      if (list.length === 0) return null;
      const curId = ui.activePageIds[mode];
      const found = list.find((p) => p.id === curId);
      if (found) return found;
      ui.activePageIds[mode] = list[0].id;
      return list[0];
    }

    function flushActiveInlineEdit() {
      const active = document.activeElement;
      if (active && (active.hasAttribute("data-edit-path") || active.hasAttribute("data-edit-global"))) {
        commitInlineElement(active);
      }
    }

    function getByPath(obj, dotPath) {
      return String(dotPath)
        .split(".")
        .reduce((acc, part) => (acc == null ? undefined : acc[part]), obj);
    }

    function commitInlineElement(el) {
      if (!el) return;
      const newText = el.innerText.replace(/\r/g, "").replace(/\u2060/g, "").replace(/\u00A0/g, " ").trim();
      if (el.hasAttribute("data-edit-global")) {
        const key = el.getAttribute("data-edit-global");
        const curVal = String(store.getState().globalConfig[key] ?? "").trim();
        if (newText !== curVal) {
          store.updateGlobal({ [key]: newText });
        }
        return;
      }
      if (el.hasAttribute("data-edit-path")) {
        const mode = el.getAttribute("data-mode") || ui.mode;
        const pageId = el.getAttribute("data-page-id");
        const path = el.getAttribute("data-edit-path");
        const page = store.getPage(mode, pageId);
        if (!page) return;
        if (path === "media.caption" && newText === "点击输入图片说明（留空则放映时不显示）") {
          return;
        }
        if (path === "lead" && newText === "点击输入本章节白皮书精读导语摘要...") {
          return;
        }
        const curVal = String(getByPath(page, path) ?? "").trim();
        if (newText !== curVal) {
          store.updatePageField(mode, pageId, path, newText);
        }
      }
    }

    /* 16:9 画布与窄视口 A4 彩页自适应缩放 */
    function updatePPTScale() {
      if (ui.mode === "brochure") {
        const stack = els.canvasArea.querySelector(".brochure-deck-stack");
        if (!stack) return;
        const availW = Math.max(320, els.canvasArea.clientWidth - 48);
        const wpScale = availW < 794 ? availW / 794 : 1;
        stack.style.zoom = wpScale < 1 ? String(wpScale) : "";
        return;
      }
      const slideEl = els.canvasArea.querySelector(".ppt-slide");
      const scalerEl = els.canvasArea.querySelector(".ppt-stage-scaler");
      if (!slideEl || !scalerEl) return;

      const isFs = document.body.classList.contains("is-fullscreen");
      const padX = isFs ? 0 : 48;
      const padY = isFs ? 0 : 44;
      const availW = Math.max(320, els.canvasArea.clientWidth - padX);
      const availH = Math.max(200, els.canvasArea.clientHeight - padY);
      const scale = Math.min(availW / 1920, availH / 1080);

      scalerEl.style.width = `${Math.round(1920 * scale)}px`;
      scalerEl.style.height = `${Math.round(1080 * scale)}px`;
      slideEl.style.transform = `scale(${scale})`;
    }

    function renderTopbarAndOutline() {
      const state = store.getState();
      const gc = state.globalConfig;
      NS.applyThemeVariables(gc);

      document.title = `${gc.docTitle} | ${gc.brandName}`;
      if (els.topbarLogo) {
        els.topbarLogo.src = gc.logoUrl || NS.INLINE_LOGO_SVG;
      }
      if (els.topbarBrandName) {
        els.topbarBrandName.textContent = gc.brandName;
      }

      els.btnModePPT.setAttribute("aria-selected", String(ui.mode === "ppt"));
      els.btnModeBrochure.setAttribute("aria-selected", String(ui.mode === "brochure"));
      els.btnToggleEdit.setAttribute("aria-pressed", String(ui.isEditing));
      els.btnToggleOutline.setAttribute("aria-pressed", String(!ui.outlineCollapsed));
      els.outlineRail.classList.toggle("is-collapsed", ui.outlineCollapsed);
      document.body.classList.toggle("is-editing", ui.isEditing && !isReadonlyExport);

      els.btnUndo.disabled = !store.canUndo();
      els.btnRedo.disabled = !store.canRedo();

      const pages = getVisiblePages(ui.mode);
      const activePage = ensureActivePage(ui.mode);
      const activeIdx = activePage ? pages.findIndex((p) => p.id === activePage.id) : 0;

      els.pageCounter.textContent = `${activeIdx + 1} / ${pages.length}`;
      els.btnPrevPage.disabled = activeIdx <= 0;
      els.btnNextPage.disabled = activeIdx >= pages.length - 1;
      els.outlineHeaderCount.textContent =
        ui.mode === "ppt" ? `PPT 共 ${pages.length} 页` : `白皮书 共 ${pages.length} 页`;

      /* 章节快速跳转下拉框 */
      const seenChapters = [];
      pages.forEach((p) => {
        if (!seenChapters.includes(p.chapter)) seenChapters.push(p.chapter);
      });
      els.chapterJump.innerHTML = seenChapters
        .map(
          (ch) =>
            `<option value="${esc(ch)}" ${activePage && activePage.chapter === ch ? "selected" : ""}>章节：${esc(ch)}</option>`
        )
        .join("");

      /* 左侧页面导航列表 */
      els.outlineList.innerHTML = pages
        .map((p, idx) => {
          const titleText = p.useGlobalTitle ? gc.docTitle : p.title;
          const chapterLabel =
            p.layout === "wp-cover-page"
              ? "封面"
              : p.layout === "wp-masthead-page"
              ? `封面 · ${p.chapter}`
              : p.chapter;
          return `
            <button type="button" class="outline-item ${activePage && p.id === activePage.id ? "is-active" : ""} ${
            p.hidden ? "is-hidden-page" : ""
          }" data-jump-id="${esc(p.id)}">
              <span class="outline-num">${String(idx + 1).padStart(2, "0")}</span>
              <span class="outline-meta">
                <div class="outline-chapter">${esc(chapterLabel)}${p.hidden ? " · 已隐藏" : ""}</div>
                <div class="outline-title">${esc(titleText)}</div>
              </span>
            </button>
          `;
        })
        .join("");
    }

    function renderCanvas() {
      const state = store.getState();
      const gc = state.globalConfig;
      const pages = getVisiblePages(ui.mode);
      const activePage = ensureActivePage(ui.mode);
      els.canvasArea.setAttribute("data-mode", ui.mode);

      if (ui.mode === "ppt") {
        if (!activePage) {
          els.canvasArea.innerHTML = "";
          return;
        }
        const activeIdx = pages.findIndex((p) => p.id === activePage.id);
        const slideHtml = NS.renderPPTSlide(activePage, activeIdx + 1, pages.length, gc, {
          isEditing: ui.isEditing && !isReadonlyExport
        });
        els.canvasArea.innerHTML = `<div class="ppt-stage-scaler">${slideHtml}</div>`;
        updatePPTScale();
      } else {
        const deckHtml = pages
          .map((p, idx) =>
            NS.renderBrochurePage(p, idx + 1, pages.length, gc, {
              isEditing: ui.isEditing && !isReadonlyExport,
              isSelected: Boolean(activePage && p.id === activePage.id)
            })
          )
          .join("");
        els.canvasArea.innerHTML = `<div class="brochure-deck-stack">${deckHtml}</div>`;
        updatePPTScale();
      }
    }

    /* 右侧单页元素与布局编辑器 */
    function renderInspector() {
      if (!ui.isEditing || isReadonlyExport) return;
      const page = ensureActivePage(ui.mode);
      if (!page) return;

      els.inspectorTabs.forEach((btn) => {
        btn.setAttribute("aria-selected", String(btn.dataset.tab === ui.inspectorTab));
      });

      if (ui.inspectorTab === "content") {
        const layouts = NS.LAYOUT_OPTIONS[ui.mode] || [];
        const chapters = NS.CHAPTER_OPTIONS || [];
        els.inspectorBody.innerHTML = `
          <div class="form-section">
            <div class="form-section-title">
              <span>版式与标题区</span>
              ${
                ui.mode === "brochure"
                  ? `<button type="button" class="mini-btn" data-action="sync-from-ppt">从 PPT 同章节同步</button>`
                  : ""
              }
            </div>
            <div class="field-grid-2">
              <div class="field-row">
                <label class="field-label">所属章节</label>
                <select class="field-select" data-page-field="chapter">
                  ${chapters
                    .map((ch) => `<option value="${esc(ch)}" ${page.chapter === ch ? "selected" : ""}>${esc(ch)}</option>`)
                    .join("")}
                </select>
              </div>
              <div class="field-row">
                <label class="field-label">柔和光晕色调</label>
                <select class="field-select" data-page-field="accentTone">
                  <option value="auto" ${page.accentTone === "auto" ? "selected" : ""}>跟随品牌主混光</option>
                  <option value="blue" ${page.accentTone === "blue" ? "selected" : ""}>智算冰蓝光晕</option>
                  <option value="emerald" ${page.accentTone === "emerald" ? "selected" : ""}>魔哈青绿光晕</option>
                  <option value="violet" ${page.accentTone === "violet" ? "selected" : ""}>网关雅紫光晕</option>
                  <option value="amber" ${page.accentTone === "amber" ? "selected" : ""}>暖珀微光</option>
                  <option value="clean" ${page.accentTone === "clean" ? "selected" : ""}>纯白无光晕</option>
                </select>
              </div>
            </div>

            <div class="field-row">
              <label class="field-label">页面版式模板（切换不丢失内容）</label>
              <select class="field-select" data-page-field="layout">
                ${layouts
                  .map((l) => `<option value="${esc(l.id)}" ${page.layout === l.id ? "selected" : ""}>${esc(l.name)}</option>`)
                  .join("")}
              </select>
            </div>

            <div class="field-row">
              <label class="field-label">顶部英文/序号眉标</label>
              <input type="text" class="field-input" data-page-field="eyebrow" value="${esc(page.eyebrow)}"/>
            </div>

            <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:#334155;cursor:pointer;">
              <input type="checkbox" data-page-bool="useGlobalTitle" ${page.useGlobalTitle ? "checked" : ""}/>
              主副标题绑定全局品牌配置
            </label>

            ${
              !page.useGlobalTitle
                ? `<div class="field-row">
                    <label class="field-label">页面主标题</label>
                    <textarea class="field-textarea" style="min-height:50px;" data-page-field="title">${esc(page.title)}</textarea>
                  </div>
                  <div class="field-row">
                    <label class="field-label">页面副标题</label>
                    <textarea class="field-textarea" style="min-height:50px;" data-page-field="subtitle">${esc(page.subtitle)}</textarea>
                  </div>`
                : ""
            }

            ${
              ui.mode === "brochure"
                ? `<div class="field-row">
                    <label class="field-label">白皮书精读导语摘要</label>
                    <textarea class="field-textarea" data-page-field="lead">${esc(page.lead)}</textarea>
                  </div>`
                : ""
            }
          </div>

          <div class="form-section">
            <div class="form-section-title">
              <span>关键数据指标 (${page.metrics.length})</span>
              <button type="button" class="mini-btn" data-action="add-metric">+ 创建指标</button>
            </div>
            ${page.metrics
              .map(
                (m, mi) => `
                <div class="editor-card-item">
                  <div class="editor-card-head">
                    <span>指标 #${mi + 1}</span>
                    <button type="button" class="mini-btn mini-btn-danger" data-action="remove-metric" data-index="${mi}">删除</button>
                  </div>
                  <div class="field-grid-2">
                    <input type="text" class="field-input" aria-label="指标数值" data-page-field="metrics.${mi}.value" value="${esc(m.value)}"/>
                    <input type="text" class="field-input" aria-label="指标名称" data-page-field="metrics.${mi}.label" value="${esc(m.label)}"/>
                  </div>
                  <input type="text" class="field-input" aria-label="指标补充说明" data-page-field="metrics.${mi}.note" value="${esc(m.note)}"/>
                </div>`
              )
              .join("")}
          </div>

          <div class="form-section">
            <div class="form-section-title">
              <span>${page.layout === "product-cards" ? `产品能力卡片 (${page.cards.length})` : `支撑论点 (${page.cards.length} · 建议每页 ≤ 2 个)`}</span>
              <button type="button" class="mini-btn" data-action="add-card">+ 创建${page.layout === "product-cards" ? "卡片" : "论点"}</button>
            </div>
            <div class="field-row">
              <label class="field-label">${page.layout === "product-cards" ? "卡片矩阵列数" : "论点排布列数（无框细线排版）"}</label>
              <div class="mini-btn-group">
                ${(page.layout === "product-cards" ? [2, 3] : [1, 2])
                  .map(
                    (col) =>
                      `<button type="button" class="mini-btn ${page.columns === col ? "is-selected" : ""}" data-set-cols="${col}">${col} 列</button>`
                  )
                  .join("")}
              </div>
            </div>
            ${page.cards
              .map(
                (c, ci) => `
                <div class="editor-card-item">
                  <div class="editor-card-head">
                    <span>${page.layout === "product-cards" ? "卡片" : "论点"} 0${ci + 1}</span>
                    <div class="mini-btn-group">
                      <button type="button" class="mini-btn" data-action="move-card" data-index="${ci}" data-delta="-1" ${ci === 0 ? "disabled" : ""}>↑</button>
                      <button type="button" class="mini-btn" data-action="move-card" data-index="${ci}" data-delta="1" ${ci === page.cards.length - 1 ? "disabled" : ""}>↓</button>
                      <button type="button" class="mini-btn mini-btn-danger" data-action="remove-card" data-index="${ci}">删除</button>
                    </div>
                  </div>
                  <input type="text" class="field-input" aria-label="论点维度名" data-page-field="cards.${ci}.tag" value="${esc(c.tag)}"/>
                  <input type="text" class="field-input" aria-label="论点标题" data-page-field="cards.${ci}.title" value="${esc(c.title)}"/>
                  <textarea class="field-textarea" aria-label="论点阐述正文" data-page-field="cards.${ci}.body">${esc(c.body)}</textarea>
                  ${
                    page.layout === "product-cards" || (Array.isArray(c.bullets) && c.bullets.length > 0)
                      ? `<textarea class="field-textarea" style="min-height:54px;" aria-label="核心特色要点（每行一条）" data-card-bullets="${ci}">${esc(
                          (c.bullets || []).join("\n")
                        )}</textarea>`
                      : ""
                  }
                  <div class="field-grid-2">
                    <input type="text" class="field-input" aria-label="补充指标名" data-card-kv-k="${ci}" value="${esc((c.kv && c.kv[0] && c.kv[0].k) || "")}" placeholder="指标名"/>
                    <input type="text" class="field-input" aria-label="补充指标值" data-card-kv-v="${ci}" value="${esc((c.kv && c.kv[0] && c.kv[0].v) || "")}" placeholder="指标说明"/>
                  </div>
                </div>`
              )
              .join("")}
          </div>

          <div class="form-section">
            <div class="form-section-title">
              <span>底部核心洞察条</span>
              <label style="display:flex;align-items:center;gap:5px;font-weight:500;cursor:pointer;">
                <input type="checkbox" data-toggle-callout="1" ${page.callout ? "checked" : ""}/>
                启用
              </label>
            </div>
            ${
              page.callout
                ? `<input type="text" class="field-input" data-page-field="callout.label" value="${esc(page.callout.label)}"/>
                   <textarea class="field-textarea" style="min-height:48px;" data-page-field="callout.text">${esc(page.callout.text)}</textarea>`
                : ""
            }
          </div>
        `;
        return;
      }

      if (ui.inspectorTab === "media") {
        const m = page.media || {};
        const diagrams = NS.getDiagramCatalog();
        const builtinImgs = NS.BUILTIN_IMAGES || [];
        els.inspectorBody.innerHTML = `
          <div class="form-section">
            <div class="form-section-title"><span>图片 / 架构图停靠位置与比例</span></div>
            <div class="field-row">
              <label class="field-label">在页面中的方位</label>
              <div class="mini-btn-group">
                ${[
                  { id: "right", label: "居右 (左文右图)" },
                  { id: "left", label: "居左 (左图右文)" },
                  { id: "bottom", label: "居下 (上文下图)" },
                  { id: "top", label: "居上 (上图下文)" },
                  { id: "full", label: "全幅铺满" },
                  { id: "background", label: "背景铺满 (封面)" },
                  { id: "none", label: "隐藏媒体区" }
                ]
                  .map(
                    (pos) =>
                      `<button type="button" class="mini-btn ${m.position === pos.id ? "is-selected" : ""}" data-media-pos="${pos.id}">${pos.label}</button>`
                  )
                  .join("")}
              </div>
            </div>

            ${
              m.position !== "none" && m.position !== "full" && m.position !== "background"
                ? `<div class="field-row">
                    <label class="field-label"><span>媒体区空间占比</span><strong>${m.ratio}%</strong></label>
                    <input type="range" min="28" max="68" step="1" value="${m.ratio}" data-media-range="ratio"/>
                    <div class="mini-btn-group">
                      ${[36, 44, 50, 56]
                        .map(
                          (r) =>
                            `<button type="button" class="mini-btn ${m.ratio === r ? "is-selected" : ""}" data-media-ratio-preset="${r}">${r}%</button>`
                        )
                        .join("")}
                    </div>
                  </div>`
                : ""
            }

            <div class="field-row">
              <label class="field-label">外框容器样式</label>
              <div class="mini-btn-group">
                ${[
                  { id: "browser", label: "现代浏览器壳" },
                  { id: "card", label: "纯净微边卡片" },
                  { id: "soft", label: "柔和渐变画框" },
                  { id: "clean", label: "透明无框" }
                ]
                  .map(
                    (fr) =>
                      `<button type="button" class="mini-btn ${m.frame === fr.id ? "is-selected" : ""}" data-media-frame="${fr.id}">${fr.label}</button>`
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <div class="form-section">
            <div class="form-section-title"><span>媒体内容来源</span></div>
            <div class="mini-btn-group">
              <button type="button" class="mini-btn ${m.sourceType === "diagram" ? "is-selected" : ""}" data-media-source="diagram">原生矢量架构图</button>
              <button type="button" class="mini-btn ${m.sourceType === "image" ? "is-selected" : ""}" data-media-source="image">产品截图 / 本地图片</button>
            </div>

            ${
              m.sourceType === "diagram"
                ? `<div class="field-row">
                    <label class="field-label">选择内置高清矢量架构图</label>
                    <div class="asset-picker-grid">
                      ${diagrams
                        .map(
                          (d) => `
                          <button type="button" class="asset-thumb-btn ${m.diagramId === d.id ? "is-selected" : ""}" data-pick-diagram="${esc(d.id)}">
                            <div class="asset-thumb-preview">${NS.renderDiagram(d.id)}</div>
                            <div class="asset-thumb-label" title="${esc(d.name)}">${esc(d.name)}</div>
                          </button>`
                        )
                        .join("")}
                    </div>
                  </div>`
                : `<div class="field-row">
                    <label class="ws-btn" style="width:100%;cursor:pointer;">
                      <span>上传本地图片（或直接在页面粘贴截图）</span>
                      <input type="file" accept="image/*" data-upload-page-image="1" style="display:none;"/>
                    </label>
                  </div>
                  <div class="field-row">
                    <label class="field-label">或选择内置晓石产品真实截图</label>
                    <div class="asset-picker-grid">
                      ${builtinImgs
                        .map(
                          (img) => `
                          <button type="button" class="asset-thumb-btn ${m.imageUrl === img.url ? "is-selected" : ""}" data-pick-image="${esc(img.url)}" data-pick-caption="${esc(img.name)}">
                            <div class="asset-thumb-preview"><img src="${esc(img.url)}" alt="${esc(img.name)}"/></div>
                            <div class="asset-thumb-label" title="${esc(img.name)}">${esc(img.name)}</div>
                          </button>`
                        )
                        .join("")}
                    </div>
                  </div>
                  <div class="field-row">
                    <label class="field-label">图片填充方式</label>
                    <div class="mini-btn-group">
                      <button type="button" class="mini-btn ${m.fit === "contain" ? "is-selected" : ""}" data-media-fit="contain">完整适应 (contain)</button>
                      <button type="button" class="mini-btn ${m.fit === "cover" ? "is-selected" : ""}" data-media-fit="cover">铺满裁切 (cover)</button>
                    </div>
                  </div>
                  <div class="field-grid-2">
                    <div class="field-row">
                      <label class="field-label"><span>水平焦点 X</span><strong>${m.focalX}%</strong></label>
                      <input type="range" min="0" max="100" value="${m.focalX}" data-media-range="focalX"/>
                    </div>
                    <div class="field-row">
                      <label class="field-label"><span>垂直焦点 Y</span><strong>${m.focalY}%</strong></label>
                      <input type="range" min="0" max="100" value="${m.focalY}" data-media-range="focalY"/>
                    </div>
                  </div>`
            }

            <div class="field-row">
              <label class="field-label"><span>画面缩放倍率</span><strong>${m.zoom}%</strong></label>
              <input type="range" min="75" max="160" value="${m.zoom}" data-media-range="zoom"/>
            </div>

            <div class="field-row">
              <label class="field-label">图注说明（留空则不展示）</label>
              <input type="text" class="field-input" data-page-field="media.caption" value="${esc(m.caption)}"/>
            </div>
          </div>
        `;
        return;
      }

      /* Tab 3: 页面顺序、增删与重置 */
      const allPages = store.getPages(ui.mode);
      const curIdx = allPages.findIndex((p) => p.id === page.id);
      els.inspectorBody.innerHTML = `
        <div class="form-section">
          <div class="form-section-title"><span>单页生命周期管理</span></div>
          <div class="field-grid-2">
            <button type="button" class="ws-btn" data-action="add-page">+ 在后方创建新页</button>
            <button type="button" class="ws-btn" data-action="duplicate-page">复制当前页</button>
          </div>
          <div class="field-grid-2">
            <button type="button" class="ws-btn" data-action="move-page-up" ${curIdx <= 0 ? "disabled" : ""}>↑ 上移一页</button>
            <button type="button" class="ws-btn" data-action="move-page-down" ${curIdx >= allPages.length - 1 ? "disabled" : ""}>↓ 下移一页</button>
          </div>
          <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;padding:6px 0;cursor:pointer;">
            <input type="checkbox" data-page-bool="hidden" ${page.hidden ? "checked" : ""}/>
            在预览放映与 PDF 打印中跳过本页
          </label>
          <div class="field-grid-2" style="padding-top:6px;border-top:1px solid #E2E8F0;">
            <button type="button" class="mini-btn" data-action="reset-page">恢复本页出厂内容</button>
            <button type="button" class="mini-btn mini-btn-danger" data-action="delete-page" ${allPages.length <= 1 ? "disabled" : ""}>删除当前页</button>
          </div>
        </div>
      `;
    }

    /* 全局品牌配置弹窗渲染 */
    function renderGlobalConfigModal() {
      const gc = store.getState().globalConfig;
      const presets = NS.THEME_PRESETS || {};
      els.globalModalBody.innerHTML = `
        <div class="form-section">
          <div class="form-section-title"><span>品牌标识（Logo）与核心标题（PPT 与白皮书彩页实时同步）</span></div>
          <div style="display:flex;align-items:center;gap:14px;">
            <div style="width:68px;height:52px;border:1px solid #E2E8F0;border-radius:8px;display:flex;align-items:center;justify-content:center;background:#F8FAFC;padding:6px;">
              <img src="${esc(gc.logoUrl || NS.INLINE_LOGO_SVG)}" alt="Logo" style="max-width:100%;max-height:100%;object-fit:contain;"/>
            </div>
            <label class="ws-btn" style="cursor:pointer;">
              <span>上传替换品牌 Logo (SVG / PNG)</span>
              <input type="file" accept="image/*" id="upload-global-logo" style="display:none;"/>
            </label>
            <button type="button" class="mini-btn" id="btn-restore-default-logo">恢复晓石默认 Logo</button>
          </div>

          <div class="field-grid-2">
            <div class="field-row">
              <label class="field-label">品牌简称</label>
              <input type="text" class="field-input" data-global-field="brandName" value="${esc(gc.brandName)}"/>
            </div>
            <div class="field-row">
              <label class="field-label">品牌理念 / Slogan</label>
              <input type="text" class="field-input" data-global-field="slogan" value="${esc(gc.slogan)}"/>
            </div>
          </div>

          <div class="field-row">
            <label class="field-label">全局主标题</label>
            <input type="text" class="field-input" data-global-field="docTitle" value="${esc(gc.docTitle)}"/>
          </div>
          <div class="field-row">
            <label class="field-label">全局副标题</label>
            <input type="text" class="field-input" data-global-field="docSubtitle" value="${esc(gc.docSubtitle)}"/>
          </div>

          <div class="field-grid-2">
            <div class="field-row">
              <label class="field-label">出品公司名称</label>
              <input type="text" class="field-input" data-global-field="companyName" value="${esc(gc.companyName)}"/>
            </div>
            <div class="field-row">
              <label class="field-label">汇报团队 / 演讲人</label>
              <input type="text" class="field-input" data-global-field="presenter" value="${esc(gc.presenter)}"/>
            </div>
          </div>

          <div class="field-grid-2">
            <div class="field-row">
              <label class="field-label">版本号与日期</label>
              <input type="text" class="field-input" data-global-field="versionDate" value="${esc(gc.versionDate)}"/>
            </div>
            <div class="field-row">
              <label class="field-label">页脚版本属性说明</label>
              <input type="text" class="field-input" data-global-field="confidentialTag" value="${esc(gc.confidentialTag)}"/>
            </div>
          </div>
        </div>

        <div class="form-section">
          <div class="form-section-title"><span>统一柔和渐变配色规范（白色主调 + 低饱和弥散光晕）</span></div>
          <div class="theme-preset-grid">
            ${Object.keys(presets)
              .map((key) => {
                const p = presets[key];
                return `
                  <button type="button" class="theme-preset-card ${gc.themePreset === key ? "is-selected" : ""}" data-theme-preset="${esc(key)}">
                    <span style="font-size:12.5px;font-weight:600;color:#0F172A;">${esc(p.name)}</span>
                    <span class="theme-swatches">
                      <span class="theme-swatch-dot" style="background:${esc(p.primary)};"></span>
                      <span class="theme-swatch-dot" style="background:${esc(p.secondary)};"></span>
                      <span class="theme-swatch-dot" style="background:${esc(p.accent)};"></span>
                      <span class="theme-swatch-dot" style="background:${esc(p.cyan)};"></span>
                    </span>
                  </button>`;
              })
              .join("")}
          </div>
          <div class="field-grid-2" style="grid-template-columns:repeat(4,1fr);">
            <div class="field-row">
              <label class="field-label">主品牌色</label>
              <input type="color" class="field-input" style="padding:2px 4px;" data-custom-color="primary" value="${esc(gc.customColors.primary)}"/>
            </div>
            <div class="field-row">
              <label class="field-label">辅助翠绿色</label>
              <input type="color" class="field-input" style="padding:2px 4px;" data-custom-color="secondary" value="${esc(gc.customColors.secondary)}"/>
            </div>
            <div class="field-row">
              <label class="field-label">强调雅紫色</label>
              <input type="color" class="field-input" style="padding:2px 4px;" data-custom-color="accent" value="${esc(gc.customColors.accent)}"/>
            </div>
            <div class="field-row">
              <label class="field-label">弥散光晕青</label>
              <input type="color" class="field-input" style="padding:2px 4px;" data-custom-color="cyan" value="${esc(gc.customColors.cyan)}"/>
            </div>
          </div>
        </div>

        <div class="form-section">
          <div class="form-section-title"><span>封底联系方式、二维码与全局眉脚策略</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">
            <div class="field-row">
              <label class="field-label">官方网站</label>
              <input type="text" class="field-input" data-global-field="website" value="${esc(gc.website)}"/>
            </div>
            <div class="field-row">
              <label class="field-label">联系邮箱</label>
              <input type="text" class="field-input" data-global-field="email" value="${esc(gc.email)}"/>
            </div>
            <div class="field-row">
              <label class="field-label">联系电话</label>
              <input type="text" class="field-input" data-global-field="phone" value="${esc(gc.phone)}"/>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <input type="text" class="field-input" style="flex:1;" data-global-field="qrCodeLabel" value="${esc(gc.qrCodeLabel)}"/>
            <label class="ws-btn" style="cursor:pointer;">
              <span>上传替换二维码</span>
              <input type="file" accept="image/*" id="upload-global-qr" style="display:none;"/>
            </label>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:18px;padding-top:4px;font-size:12.5px;">
            <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
              <input type="checkbox" data-global-bool="showHeaderBrand" ${gc.showHeaderBrand ? "checked" : ""}/>
              内页右上角展示品牌标识
            </label>
            <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
              <input type="checkbox" data-global-bool="showFooterMeta" ${gc.showFooterMeta ? "checked" : ""}/>
              展示页脚公司与版本说明
            </label>
            <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
              <input type="checkbox" data-global-bool="showPageNumber" ${gc.showPageNumber ? "checked" : ""}/>
              展示页码编号
            </label>
          </div>
        </div>
      `;
    }

    function renderAll(skipInspectorRebuild) {
      renderTopbarAndOutline();
      renderCanvas();
      if (!skipInspectorRebuild) {
        renderInspector();
      }
    }

    function navigateStep(delta) {
      flushActiveInlineEdit();
      const pages = getVisiblePages(ui.mode);
      const cur = ensureActivePage(ui.mode);
      if (!cur) return;
      const idx = pages.findIndex((p) => p.id === cur.id);
      const nextIdx = Math.min(pages.length - 1, Math.max(0, idx + delta));
      if (nextIdx === idx) return;
      selectPage(pages[nextIdx].id, true);
    }

    function selectPage(pageId, scrollIntoViewIfBrochure) {
      flushActiveInlineEdit();
      ui.activePageIds[ui.mode] = pageId;
      if (ui.mode === "brochure" && els.canvasArea.querySelector(".brochure-deck-stack")) {
        els.canvasArea.querySelectorAll(".brochure-page").forEach((n) => {
          n.classList.toggle("is-selected-page", n.getAttribute("data-page-id") === pageId);
        });
        renderTopbarAndOutline();
        renderInspector();
      } else {
        renderAll(false);
      }
      if (ui.mode === "brochure" && scrollIntoViewIfBrochure) {
        const target = els.canvasArea.querySelector(`.brochure-page[data-page-id="${CSS.escape(pageId)}"]`);
        if (target) {
          target.scrollIntoView({ behavior: "auto", block: "start" });
        }
      }
    }

    /* 工程文件保存（支持 File System Access API 原地覆写 + 下载回退） */
    async function saveProjectJSON(saveAsNew) {
      flushActiveInlineEdit();
      const jsonText = JSON.stringify(store.getState(), null, 2);
      await store.saveDraftNow();

      if (typeof global.showSaveFilePicker === "function" && (saveAsNew || ui.fileHandle)) {
        try {
          if (!ui.fileHandle || saveAsNew) {
            ui.fileHandle = await global.showSaveFilePicker({
              suggestedName: "pxs-presentation-project.json",
              types: [{ description: "PXS Presentation Project", accept: { "application/json": [".json"] } }]
            });
          }
          const writable = await ui.fileHandle.createWritable();
          await writable.write(jsonText);
          await writable.close();
          showToast("已保存至本地工程文件并更新浏览器草稿");
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }

      if (!saveAsNew) {
        showToast("当前编辑内容已实时保存至浏览器本地存储");
        return;
      }

      const blob = new Blob([jsonText], { type: "application/json;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "pxs-presentation-project.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      showToast("已导出 .json 工程文件（后续可导入继续编辑）");
    }

    /* 导出固化了最新数据与内嵌图片的独立纯净单文件展示版 HTML */
    async function exportStandaloneHTML() {
      flushActiveInlineEdit();
      showToast("正在打包内嵌图片与样式，请稍候...");

      const snapshot = JSON.parse(JSON.stringify(store.getState()));
      snapshot.globalConfig.logoUrl = await imageUrlToDataUrl(snapshot.globalConfig.logoUrl);
      snapshot.globalConfig.qrCodeUrl = await imageUrlToDataUrl(snapshot.globalConfig.qrCodeUrl);

      const embedPages = async (list) => {
        for (const p of list) {
          if (p.media && p.media.imageUrl) {
            p.media.imageUrl = await imageUrlToDataUrl(p.media.imageUrl);
          }
          if (Array.isArray(p.cards)) {
            for (const c of p.cards) {
              if (c && c.logoUrl) {
                c.logoUrl = await imageUrlToDataUrl(c.logoUrl);
              }
            }
          }
        }
      };
      await embedPages(snapshot.pptPages);
      await embedPages(snapshot.brochurePages);

      const cssBundle = collectActiveStylesheetsText();
      const jsBundle = Array.isArray(NS.__sources) ? NS.__sources.join("\n;\n") : "";

      const docClone = document.documentElement.cloneNode(true);
      docClone.querySelectorAll('link[rel="stylesheet"], script').forEach((n) => n.remove());

      const head = docClone.querySelector("head");
      const styleEl = document.createElement("style");
      styleEl.textContent = cssBundle;
      head.appendChild(styleEl);

      const body = docClone.querySelector("body");
      body.classList.remove("is-editing", "is-fullscreen");
      body.classList.add("is-readonly-export");
      const printNode = body.querySelector("#print-mount");
      if (printNode) printNode.innerHTML = "";

      const safeJson = JSON.stringify(snapshot).replace(/<\/script>/gi, "<\\/script>");
      const bootScript = document.createElement("script");
      bootScript.textContent = [
        `window.__PXS_READONLY_EXPORT__ = true;`,
        `window.__PXS_EMBEDDED_STATE__ = ${safeJson};`,
        jsBundle
      ].join("\n;\n");
      body.appendChild(bootScript);

      const htmlOut = "<!DOCTYPE html>\n" + docClone.outerHTML;
      const blob = new Blob([htmlOut], { type: "text/html;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${snapshot.globalConfig.brandName.replace(/\s+/g, "-")}-产品PPT与白皮书.html`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      showToast("已导出独立单文件展示版 HTML");
    }

    /* 双模式高清矢量 PDF 打印（PPT 16:9 横幅 / 白皮书 A4 纵向） */
    function printCurrentModePDF() {
      flushActiveInlineEdit();
      const state = store.getState();
      const gc = state.globalConfig;
      const visiblePages = state[ui.mode === "brochure" ? "brochurePages" : "pptPages"].filter((p) => !p.hidden);

      if (ui.mode === "ppt") {
        els.dynamicPrintStyle.textContent = `@page { size: 1920px 1080px; margin: 0; }`;
        els.printMount.innerHTML = visiblePages
          .map((p, idx) => NS.renderPPTSlide(p, idx + 1, visiblePages.length, gc, { isEditing: false }))
          .join("");
      } else {
        els.dynamicPrintStyle.textContent = `@page { size: A4 portrait; margin: 0; }`;
        els.printMount.innerHTML = visiblePages
          .map((p, idx) => NS.renderBrochurePage(p, idx + 1, visiblePages.length, gc, { isEditing: false }))
          .join("");
      }

      setTimeout(() => {
        global.print();
      }, 120);
    }

    /* ======================================================================
       事件绑定（单一委托入口）
       ====================================================================== */
    els.btnModePPT.addEventListener("click", () => {
      flushActiveInlineEdit();
      ui.mode = "ppt";
      renderAll(false);
    });

    els.btnModeBrochure.addEventListener("click", () => {
      flushActiveInlineEdit();
      ui.mode = "brochure";
      renderAll(false);
      /* 整本彩页重建后滚动位置会归零：定位到当前激活页，保持画面与页码/大纲高亮一致 */
      const active = ensureActivePage("brochure");
      const target = active
        ? els.canvasArea.querySelector(`.brochure-page[data-page-id="${CSS.escape(active.id)}"]`)
        : null;
      if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
    });

    els.btnToggleOutline.addEventListener("click", () => {
      ui.outlineCollapsed = !ui.outlineCollapsed;
      renderTopbarAndOutline();
      setTimeout(updatePPTScale, 210);
    });

    els.btnPrevPage.addEventListener("click", () => navigateStep(-1));
    els.btnNextPage.addEventListener("click", () => navigateStep(1));

    els.chapterJump.addEventListener("change", (e) => {
      const ch = e.target.value;
      const pages = getVisiblePages(ui.mode);
      const target = pages.find((p) => p.chapter === ch);
      if (target) selectPage(target.id, true);
    });

    els.outlineList.addEventListener("click", (e) => {
      const item = e.target.closest("[data-jump-id]");
      if (!item) return;
      selectPage(item.getAttribute("data-jump-id"), true);
    });

    els.btnUndo.addEventListener("click", () => {
      flushActiveInlineEdit();
      if (store.undo()) showToast("已撤销上一步修改");
    });

    els.btnRedo.addEventListener("click", () => {
      flushActiveInlineEdit();
      if (store.redo()) showToast("已重做修改");
    });

    els.btnToggleEdit.addEventListener("click", () => {
      if (isReadonlyExport) return;
      flushActiveInlineEdit();
      ui.isEditing = !ui.isEditing;
      renderAll(false);
      setTimeout(updatePPTScale, 50);
    });

    els.btnCloseInspector.addEventListener("click", () => {
      flushActiveInlineEdit();
      ui.isEditing = false;
      renderAll(false);
      setTimeout(updatePPTScale, 50);
    });

    els.inspectorTabs.forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        flushActiveInlineEdit();
        ui.inspectorTab = tabBtn.dataset.tab;
        renderInspector();
      });
    });

    /* 画布点击选中白皮书彩页 & 所见即所得直编失焦提交 */
    els.canvasArea.addEventListener("click", (e) => {
      if (ui.mode === "brochure") {
        const pageNode = e.target.closest(".brochure-page[data-page-id]");
        if (pageNode) {
          const pid = pageNode.getAttribute("data-page-id");
          if (ui.activePageIds.brochure !== pid) {
            ui.activePageIds.brochure = pid;
            els.canvasArea.querySelectorAll(".brochure-page").forEach((n) => {
              n.classList.toggle("is-selected-page", n.getAttribute("data-page-id") === pid);
            });
            renderTopbarAndOutline();
            renderInspector();
          }
        }
      }
    });

    els.canvasArea.addEventListener("focusout", (e) => {
      const target = e.target;
      if (target && (target.hasAttribute("data-edit-path") || target.hasAttribute("data-edit-global"))) {
        commitInlineElement(target);
      }
    });

    /* 支持在编辑态直接 Ctrl/Cmd + V 粘贴剪贴板截图替换当前页图片 */
    document.addEventListener("paste", async (e) => {
      if (!ui.isEditing || isReadonlyExport) return;
      const items = (e.clipboardData && e.clipboardData.items) || [];
      for (const item of items) {
        if (item.type && item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (!file) continue;
          e.preventDefault();
          const dataUrl = await readFileAsDataURL(file);
          const cur = ensureActivePage(ui.mode);
          if (cur) {
            store.updatePageField(ui.mode, cur.id, "media", {
              ...cur.media,
              position: cur.media.position === "none" ? "right" : cur.media.position,
              sourceType: "image",
              imageUrl: dataUrl
            });
            showToast("已将剪贴板图片应用到当前页面媒体区");
          }
          break;
        }
      }
    });

    /* 右侧检查器表单与按钮委托 */
    els.inspectorBody.addEventListener("change", async (e) => {
      const t = e.target;
      const page = ensureActivePage(ui.mode);
      if (!page) return;

      if (t.hasAttribute("data-page-field")) {
        store.updatePageField(ui.mode, page.id, t.getAttribute("data-page-field"), t.value);
        return;
      }
      if (t.hasAttribute("data-page-bool")) {
        store.updatePageField(ui.mode, page.id, t.getAttribute("data-page-bool"), Boolean(t.checked));
        return;
      }
      if (t.hasAttribute("data-toggle-callout")) {
        store.toggleCallout(ui.mode, page.id, Boolean(t.checked));
        return;
      }
      if (t.hasAttribute("data-card-bullets")) {
        const ci = Number(t.getAttribute("data-card-bullets"));
        const nextBullets = t.value
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter(Boolean);
        store.updatePageField(ui.mode, page.id, `cards.${ci}.bullets`, nextBullets);
        return;
      }
      if (t.hasAttribute("data-card-kv-k") || t.hasAttribute("data-card-kv-v")) {
        const ci = Number(t.getAttribute("data-card-kv-k") ?? t.getAttribute("data-card-kv-v"));
        const kInput = els.inspectorBody.querySelector(`[data-card-kv-k="${ci}"]`);
        const vInput = els.inspectorBody.querySelector(`[data-card-kv-v="${ci}"]`);
        const kVal = kInput ? kInput.value.trim() : "";
        const vVal = vInput ? vInput.value.trim() : "";
        const nextKv = kVal || vVal ? [{ k: kVal || "属性", v: vVal }] : [];
        store.updatePageField(ui.mode, page.id, `cards.${ci}.kv`, nextKv);
        return;
      }
      if (t.hasAttribute("data-upload-page-image") && t.files && t.files[0]) {
        const dataUrl = await readFileAsDataURL(t.files[0]);
        store.updatePageField(ui.mode, page.id, "media", {
          ...page.media,
          position: page.media.position === "none" ? "right" : page.media.position,
          sourceType: "image",
          imageUrl: dataUrl
        });
        showToast("本地图片已载入并自动保存");
      }
    });

    els.inspectorBody.addEventListener("input", (e) => {
      const t = e.target;
      const page = ensureActivePage(ui.mode);
      if (!page) return;
      if (t.hasAttribute("data-media-range")) {
        const key = t.getAttribute("data-media-range");
        store.updatePageField(ui.mode, page.id, `media.${key}`, Number(t.value));
      }
    });

    els.inspectorBody.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      const page = ensureActivePage(ui.mode);
      if (!page) return;

      if (btn.hasAttribute("data-set-cols")) {
        store.updatePageField(ui.mode, page.id, "columns", Number(btn.getAttribute("data-set-cols")));
        return;
      }
      if (btn.hasAttribute("data-media-pos")) {
        store.updatePageField(ui.mode, page.id, "media.position", btn.getAttribute("data-media-pos"));
        return;
      }
      if (btn.hasAttribute("data-media-ratio-preset")) {
        store.updatePageField(ui.mode, page.id, "media.ratio", Number(btn.getAttribute("data-media-ratio-preset")));
        return;
      }
      if (btn.hasAttribute("data-media-frame")) {
        store.updatePageField(ui.mode, page.id, "media.frame", btn.getAttribute("data-media-frame"));
        return;
      }
      if (btn.hasAttribute("data-media-source")) {
        store.updatePageField(ui.mode, page.id, "media.sourceType", btn.getAttribute("data-media-source"));
        return;
      }
      if (btn.hasAttribute("data-media-fit")) {
        store.updatePageField(ui.mode, page.id, "media.fit", btn.getAttribute("data-media-fit"));
        return;
      }
      if (btn.hasAttribute("data-pick-diagram")) {
        store.updatePageField(ui.mode, page.id, "media", {
          ...page.media,
          sourceType: "diagram",
          diagramId: btn.getAttribute("data-pick-diagram")
        });
        return;
      }
      if (btn.hasAttribute("data-pick-image")) {
        store.updatePageField(ui.mode, page.id, "media", {
          ...page.media,
          sourceType: "image",
          imageUrl: btn.getAttribute("data-pick-image"),
          caption: page.media.caption || btn.getAttribute("data-pick-caption") || ""
        });
        return;
      }

      const action = btn.getAttribute("data-action");
      if (!action) return;
      if (action === "add-card") store.addCard(ui.mode, page.id);
      if (action === "remove-card") store.removeCard(ui.mode, page.id, Number(btn.getAttribute("data-index")));
      if (action === "move-card") {
        store.moveCard(ui.mode, page.id, Number(btn.getAttribute("data-index")), Number(btn.getAttribute("data-delta")));
      }
      if (action === "add-metric") store.addMetric(ui.mode, page.id);
      if (action === "remove-metric") store.removeMetric(ui.mode, page.id, Number(btn.getAttribute("data-index")));
      if (action === "sync-from-ppt") {
        if (store.syncChapterFromPPT(page.id, page.chapter)) {
          showToast(`已从 PPT「${page.chapter}」章节同步核心内容`);
        } else {
          showToast(`PPT 中未找到匹配的「${page.chapter}」可见页`);
        }
      }
      if (action === "add-page") {
        const newId = store.addPage(ui.mode, page.id);
        if (newId) selectPage(newId, true);
      }
      if (action === "duplicate-page") {
        const clonedId = store.duplicatePage(ui.mode, page.id);
        if (clonedId) selectPage(clonedId, true);
      }
      if (action === "move-page-up") store.movePage(ui.mode, page.id, -1);
      if (action === "move-page-down") store.movePage(ui.mode, page.id, 1);
      if (action === "reset-page") {
        if (store.resetPageToDefault(ui.mode, page.id)) {
          showToast("已恢复本页出厂默认内容");
        } else {
          showToast("自定义新增页无出厂模板可恢复");
        }
      }
      if (action === "delete-page") {
        const list = store.getPages(ui.mode);
        const idx = list.findIndex((p) => p.id === page.id);
        if (store.deletePage(ui.mode, page.id)) {
          const remain = store.getPages(ui.mode);
          ui.activePageIds[ui.mode] = remain[Math.max(0, idx - 1)].id;
          renderAll(false);
          showToast("已删除该页");
        }
      }
    });

    /* 全局品牌配置弹窗交互 */
    els.btnGlobalConfig.addEventListener("click", () => {
      flushActiveInlineEdit();
      renderGlobalConfigModal();
      els.globalModal.classList.add("is-open");
    });

    const closeGlobalModal = () => els.globalModal.classList.remove("is-open");
    els.btnCloseGlobalModal.addEventListener("click", closeGlobalModal);
    els.btnDoneGlobalModal.addEventListener("click", () => {
      closeGlobalModal();
      showToast("全局品牌配置已同步至 PPT 与白皮书彩页");
    });
    els.globalModal.addEventListener("click", (e) => {
      if (e.target === els.globalModal) closeGlobalModal();
    });

    els.globalModalBody.addEventListener("change", async (e) => {
      const t = e.target;
      if (t.hasAttribute("data-global-field")) {
        store.updateGlobal({ [t.getAttribute("data-global-field")]: t.value });
        return;
      }
      if (t.hasAttribute("data-global-bool")) {
        store.updateGlobal({ [t.getAttribute("data-global-bool")]: Boolean(t.checked) });
        return;
      }
      if (t.hasAttribute("data-custom-color")) {
        const key = t.getAttribute("data-custom-color");
        store.updateGlobal({
          themePreset: "custom",
          customColors: { [key]: t.value }
        });
        renderGlobalConfigModal();
        return;
      }
      if (t.id === "upload-global-logo" && t.files && t.files[0]) {
        const dataUrl = await readFileAsDataURL(t.files[0]);
        store.updateGlobal({ logoUrl: dataUrl });
        renderGlobalConfigModal();
        showToast("全局品牌 Logo 已更新");
        return;
      }
      if (t.id === "upload-global-qr" && t.files && t.files[0]) {
        const dataUrl = await readFileAsDataURL(t.files[0]);
        store.updateGlobal({ qrCodeUrl: dataUrl });
        renderGlobalConfigModal();
        showToast("封底二维码已更新");
      }
    });

    els.globalModalBody.addEventListener("click", (e) => {
      const presetBtn = e.target.closest("[data-theme-preset]");
      if (presetBtn) {
        const key = presetBtn.getAttribute("data-theme-preset");
        const p = NS.THEME_PRESETS[key];
        store.updateGlobal({
          themePreset: key,
          customColors: p ? { primary: p.primary, secondary: p.secondary, accent: p.accent, cyan: p.cyan } : undefined
        });
        renderGlobalConfigModal();
        return;
      }
      if (e.target.id === "btn-restore-default-logo") {
        store.updateGlobal({ logoUrl: "assets/brand/logo.svg" });
        renderGlobalConfigModal();
      }
    });

    els.btnResetAllFactory.addEventListener("click", async () => {
      if (!global.confirm("确认将全部全局品牌与所有页面恢复为出厂初始内容吗？此操作可按撤销键回退。")) return;
      await store.resetAllToDefault();
      renderGlobalConfigModal();
      showToast("已恢复全套出厂初始内容");
    });

    /* 保存与导出下拉菜单 */
    els.btnExportMenu.addEventListener("click", (e) => {
      e.stopPropagation();
      els.exportDropdown.classList.toggle("is-open");
    });

    document.addEventListener("click", () => {
      els.exportDropdown.classList.remove("is-open");
    });

    els.exportDropdown.addEventListener("click", async (e) => {
      const item = e.target.closest("[data-export-cmd]");
      if (!item) return;
      els.exportDropdown.classList.remove("is-open");
      const cmd = item.getAttribute("data-export-cmd");
      if (cmd === "save-now") await saveProjectJSON(false);
      if (cmd === "export-json") await saveProjectJSON(true);
      if (cmd === "import-json") els.fileInputProject.click();
      if (cmd === "export-html") await exportStandaloneHTML();
      if (cmd === "print-pdf") printCurrentModePDF();
    });

    els.fileInputProject.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        store.replaceState(parsed, "import-project");
        ui.activePageIds.ppt = store.getPages("ppt")[0].id;
        ui.activePageIds.brochure = store.getPages("brochure")[0].id;
        renderAll(false);
        showToast(`已成功载入工程文件：${file.name}`);
      } catch (_) {
        showToast("工程文件格式无效，请选择导出的 .json 文件");
      } finally {
        e.target.value = "";
      }
    });

    /* 全屏演示与键盘快捷键 */
    els.btnFullscreen.addEventListener("click", () => {
      flushActiveInlineEdit();
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });

    document.addEventListener("fullscreenchange", () => {
      const isFs = Boolean(document.fullscreenElement);
      document.body.classList.toggle("is-fullscreen", isFs);
      setTimeout(updatePPTScale, 60);
    });

    global.addEventListener("resize", () => {
      global.requestAnimationFrame(updatePPTScale);
    });

    /* 画布容器自身尺寸变化（侧栏折叠、编辑抽屉开合、视口仿真）不一定触发 window resize，直接观察容器 */
    if (typeof global.ResizeObserver === "function") {
      new global.ResizeObserver(() => global.requestAnimationFrame(updatePPTScale)).observe(els.canvasArea);
    }

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      const isTyping =
        tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        saveProjectJSON(false);
        return;
      }

      if (!isTyping && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) store.redo();
        else store.undo();
        return;
      }

      if (isTyping) return;

      if (e.key === "ArrowRight" || e.key === "PageDown" || (ui.mode === "ppt" && e.key === " ")) {
        e.preventDefault();
        navigateStep(1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        navigateStep(-1);
      }
    });

    /* 订阅单一状态源更新 */
    store.subscribe((_, reason) => {
      const activeEl = document.activeElement;
      const inInspector = activeEl && els.inspectorBody.contains(activeEl);
      const isRangeDrag = inInspector && activeEl.type === "range";
      renderTopbarAndOutline();
      renderCanvas();
      if (!isRangeDrag) {
        renderInspector();
      } else {
        const strong = activeEl.previousElementSibling && activeEl.previousElementSibling.querySelector("strong");
        if (strong) strong.textContent = `${activeEl.value}%`;
      }
      if (reason === "load-draft") {
        showToast("已恢复上次自动保存的编辑进度");
      }
    });

    /* 启动初始化并加载历史保存草稿 */
    renderAll(false);
    store.loadSavedDraft().catch(() => {});
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initStudio);
    } else {
      initStudio();
    }
  }
});
