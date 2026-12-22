/* ==========================================================================
   右侧单页元素与布局检查器抽屉 (inspector.js)
   职责：渲染「版式与内容 / 图片与布局 / 页面管理」三标签页表单，并将交互意图派发至 store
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

  const ACCENT_TONE_OPTIONS = [
    { id: "auto", label: "跟随品牌主混光" },
    { id: "blue", label: "智算冰蓝光晕" },
    { id: "emerald", label: "魔哈青绿光晕" },
    { id: "violet", label: "网关雅紫光晕" },
    { id: "amber", label: "暖珀微光" },
    { id: "clean", label: "纯白无光晕" }
  ];

  const MEDIA_POS_OPTIONS = [
    { id: "right", label: "居右 (左文右图)" },
    { id: "left", label: "居左 (左图右文)" },
    { id: "bottom", label: "居下 (上文下图)" },
    { id: "top", label: "居上 (上图下文)" },
    { id: "full", label: "全幅铺满" },
    { id: "background", label: "背景铺满 (封面)" },
    { id: "none", label: "隐藏媒体区" }
  ];

  const MEDIA_FRAME_OPTIONS = [
    { id: "browser", label: "现代浏览器壳" },
    { id: "card", label: "纯净微边卡片" },
    { id: "soft", label: "柔和渐变画框" },
    { id: "clean", label: "透明无框" }
  ];

  const MEDIA_RATIO_PRESETS = [36, 44, 50, 56];

  function renderContentTab(page, mode) {
    const layouts = NS.LAYOUT_OPTIONS[mode] || [];
    const activeLang = typeof NS._activeLang === "string" ? NS._activeLang : "zh";
    const chapters = (NS.CHAPTER_OPTIONS_BY_LANG && NS.CHAPTER_OPTIONS_BY_LANG[activeLang]) || NS.CHAPTER_OPTIONS || [];
    const isProductCards = page.layout === "product-cards" || page.layout === "wp-product-cards";

    return `
      <div class="form-section">
        <div class="form-section-title">
          <span>版式与标题区</span>
          ${
            mode === "brochure"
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
              ${ACCENT_TONE_OPTIONS.map(
                (opt) => `<option value="${opt.id}" ${page.accentTone === opt.id ? "selected" : ""}>${opt.label}</option>`
              ).join("")}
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
          mode === "brochure"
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
          <span>${isProductCards ? `产品能力卡片 (${page.cards.length})` : `支撑论点 (${page.cards.length} · 建议每页 ≤ 2 个)`}</span>
          <button type="button" class="mini-btn" data-action="add-card">+ 创建${isProductCards ? "卡片" : "论点"}</button>
        </div>
        <div class="field-row">
          <label class="field-label">${isProductCards ? "卡片矩阵列数" : "论点排布列数（无框细线排版）"}</label>
          <div class="mini-btn-group">
            ${(isProductCards ? [2, 3] : [1, 2])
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
                <span>${isProductCards ? "卡片" : "论点"} 0${ci + 1}</span>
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
                isProductCards || (Array.isArray(c.bullets) && c.bullets.length > 0)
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
  }

  function renderMediaTab(page) {
    const m = page.media || {};
    const diagrams = NS.getDiagramCatalog();
    const builtinImgs = NS.BUILTIN_IMAGES || [];
    const showRatio = m.position !== "none" && m.position !== "full" && m.position !== "background";

    return `
      <div class="form-section">
        <div class="form-section-title"><span>图片 / 架构图停靠位置与比例</span></div>
        <div class="field-row">
          <label class="field-label">在页面中的方位</label>
          <div class="mini-btn-group">
            ${MEDIA_POS_OPTIONS.map(
              (pos) =>
                `<button type="button" class="mini-btn ${m.position === pos.id ? "is-selected" : ""}" data-media-pos="${pos.id}">${pos.label}</button>`
            ).join("")}
          </div>
        </div>

        ${
          showRatio
            ? `<div class="field-row">
                <label class="field-label"><span>媒体区空间占比</span><strong>${m.ratio}%</strong></label>
                <input type="range" min="28" max="68" step="1" value="${m.ratio}" data-media-range="ratio"/>
                <div class="mini-btn-group">
                  ${MEDIA_RATIO_PRESETS.map(
                    (r) =>
                      `<button type="button" class="mini-btn ${m.ratio === r ? "is-selected" : ""}" data-media-ratio-preset="${r}">${r}%</button>`
                  ).join("")}
                </div>
              </div>`
            : ""
        }

        <div class="field-row">
          <label class="field-label">外框容器样式</label>
          <div class="mini-btn-group">
            ${MEDIA_FRAME_OPTIONS.map(
              (fr) =>
                `<button type="button" class="mini-btn ${m.frame === fr.id ? "is-selected" : ""}" data-media-frame="${fr.id}">${fr.label}</button>`
            ).join("")}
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
  }

  function renderPageTab(page, allPages) {
    const curIdx = allPages.findIndex((p) => p.id === page.id);
    return `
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

  function createInspector(deps) {
    const {
      store,
      getMode,
      getActivePage,
      getInspectorTab,
      setInspectorTab,
      isEditing,
      isReadonly,
      inspectorBody,
      inspectorTabs,
      flushInlineEdit,
      selectPage,
      onPageDeleted,
      applyImageToPage,
      showToast
    } = deps;

    function render() {
      if (!isEditing() || isReadonly) return;
      const page = getActivePage();
      if (!page) return;
      const mode = getMode();
      const tab = getInspectorTab();

      inspectorTabs.forEach((btn) => {
        btn.setAttribute("aria-selected", String(btn.dataset.tab === tab));
      });

      if (tab === "content") {
        inspectorBody.innerHTML = renderContentTab(page, mode);
      } else if (tab === "media") {
        inspectorBody.innerHTML = renderMediaTab(page);
      } else {
        inspectorBody.innerHTML = renderPageTab(page, store.getPages(mode));
      }
    }

    const ACTION_HANDLERS = {
      "add-card": (mode, page) => store.addCard(mode, page.id),
      "remove-card": (mode, page, btn) => store.removeCard(mode, page.id, Number(btn.getAttribute("data-index"))),
      "move-card": (mode, page, btn) =>
        store.moveCard(mode, page.id, Number(btn.getAttribute("data-index")), Number(btn.getAttribute("data-delta"))),
      "add-metric": (mode, page) => store.addMetric(mode, page.id),
      "remove-metric": (mode, page, btn) => store.removeMetric(mode, page.id, Number(btn.getAttribute("data-index"))),
      "sync-from-ppt": (_, page) => {
        if (store.syncChapterFromPPT(page.id, page.chapter)) {
          showToast(`已从 PPT「${page.chapter}」章节同步核心内容`);
        } else {
          showToast(`PPT 中未找到匹配的「${page.chapter}」可见页`);
        }
      },
      "add-page": (mode, page) => {
        const newId = store.addPage(mode, page.id);
        if (newId) selectPage(newId, true);
      },
      "duplicate-page": (mode, page) => {
        const clonedId = store.duplicatePage(mode, page.id);
        if (clonedId) selectPage(clonedId, true);
      },
      "move-page-up": (mode, page) => store.movePage(mode, page.id, -1),
      "move-page-down": (mode, page) => store.movePage(mode, page.id, 1),
      "reset-page": (mode, page) => {
        if (store.resetPageToDefault(mode, page.id)) {
          showToast("已恢复本页出厂默认内容");
        } else {
          showToast("自定义新增页无出厂模板可恢复");
        }
      },
      "delete-page": (mode, page) => {
        const list = store.getPages(mode);
        const idx = list.findIndex((p) => p.id === page.id);
        if (store.deletePage(mode, page.id)) {
          const remain = store.getPages(mode);
          onPageDeleted(remain[Math.max(0, idx - 1)].id);
          showToast("已删除该页");
        }
      }
    };

    function bindEvents() {
      inspectorTabs.forEach((tabBtn) => {
        tabBtn.addEventListener("click", () => {
          flushInlineEdit();
          setInspectorTab(tabBtn.dataset.tab);
          render();
        });
      });

      inspectorBody.addEventListener("change", async (e) => {
        const t = e.target;
        const page = getActivePage();
        if (!page) return;
        const mode = getMode();

        if (t.hasAttribute("data-page-field")) {
          store.updatePageField(mode, page.id, t.getAttribute("data-page-field"), t.value);
          return;
        }
        if (t.hasAttribute("data-page-bool")) {
          store.updatePageField(mode, page.id, t.getAttribute("data-page-bool"), Boolean(t.checked));
          return;
        }
        if (t.hasAttribute("data-toggle-callout")) {
          store.toggleCallout(mode, page.id, Boolean(t.checked));
          return;
        }
        if (t.hasAttribute("data-card-bullets")) {
          const ci = Number(t.getAttribute("data-card-bullets"));
          const nextBullets = t.value
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter(Boolean);
          store.updatePageField(mode, page.id, `cards.${ci}.bullets`, nextBullets);
          return;
        }
        if (t.hasAttribute("data-card-kv-k") || t.hasAttribute("data-card-kv-v")) {
          const ci = Number(t.getAttribute("data-card-kv-k") ?? t.getAttribute("data-card-kv-v"));
          const kInput = inspectorBody.querySelector(`[data-card-kv-k="${ci}"]`);
          const vInput = inspectorBody.querySelector(`[data-card-kv-v="${ci}"]`);
          const kVal = kInput ? kInput.value.trim() : "";
          const vVal = vInput ? vInput.value.trim() : "";
          const nextKv = kVal || vVal ? [{ k: kVal || "属性", v: vVal }] : [];
          store.updatePageField(mode, page.id, `cards.${ci}.kv`, nextKv);
          return;
        }
        if (t.hasAttribute("data-upload-page-image") && t.files && t.files[0]) {
          const resolver = NS.apiClient && NS.apiClient.resolveUploadedImageUrl;
          const imgUrl = resolver
            ? await resolver(t.files[0], true)
            : await NS.readFileAsDataURL(t.files[0]);
          applyImageToPage(mode, page, imgUrl, "本地图片已载入并自动保存");
        }
      });

      inspectorBody.addEventListener("input", (e) => {
        const t = e.target;
        const page = getActivePage();
        if (!page) return;
        if (t.hasAttribute("data-media-range")) {
          const key = t.getAttribute("data-media-range");
          store.updatePageField(getMode(), page.id, `media.${key}`, Number(t.value));
        }
      });

      inspectorBody.addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;
        const page = getActivePage();
        if (!page) return;
        const mode = getMode();

        if (btn.hasAttribute("data-set-cols")) {
          store.updatePageField(mode, page.id, "columns", Number(btn.getAttribute("data-set-cols")));
          return;
        }
        if (btn.hasAttribute("data-media-pos")) {
          store.updatePageField(mode, page.id, "media.position", btn.getAttribute("data-media-pos"));
          return;
        }
        if (btn.hasAttribute("data-media-ratio-preset")) {
          store.updatePageField(mode, page.id, "media.ratio", Number(btn.getAttribute("data-media-ratio-preset")));
          return;
        }
        if (btn.hasAttribute("data-media-frame")) {
          store.updatePageField(mode, page.id, "media.frame", btn.getAttribute("data-media-frame"));
          return;
        }
        if (btn.hasAttribute("data-media-source")) {
          store.updatePageField(mode, page.id, "media.sourceType", btn.getAttribute("data-media-source"));
          return;
        }
        if (btn.hasAttribute("data-media-fit")) {
          store.updatePageField(mode, page.id, "media.fit", btn.getAttribute("data-media-fit"));
          return;
        }
        if (btn.hasAttribute("data-pick-diagram")) {
          store.updatePageField(mode, page.id, "media", {
            ...page.media,
            sourceType: "diagram",
            diagramId: btn.getAttribute("data-pick-diagram")
          });
          return;
        }
        if (btn.hasAttribute("data-pick-image")) {
          store.updatePageField(mode, page.id, "media", {
            ...page.media,
            sourceType: "image",
            imageUrl: btn.getAttribute("data-pick-image"),
            caption: page.media.caption || btn.getAttribute("data-pick-caption") || ""
          });
          return;
        }

        const action = btn.getAttribute("data-action");
        const handler = action && ACTION_HANDLERS[action];
        if (handler) handler(mode, page, btn);
      });
    }

    return { render, bindEvents };
  }

  NS.createInspector = createInspector;
});
