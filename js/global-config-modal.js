/* ==========================================================================
   全局品牌与视觉规范配置弹窗 (global-config-modal.js)
   职责：渲染全局品牌标识、配色预设、自定义色板、联系方式与页眉页脚策略，并同步到 store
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

  const CUSTOM_COLOR_FIELDS = [
    { key: "primary", label: "主品牌色" },
    { key: "secondary", label: "辅助翠绿色" },
    { key: "accent", label: "强调雅紫色" },
    { key: "cyan", label: "弥散光晕青" }
  ];

  function renderGlobalConfigHtml(gc, presets) {
    return `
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
          ${CUSTOM_COLOR_FIELDS.map(
            (item) => `
            <div class="field-row">
              <label class="field-label">${item.label}</label>
              <input type="color" class="field-input" style="padding:2px 4px;" data-custom-color="${item.key}" value="${esc(gc.customColors[item.key])}"/>
            </div>`
          ).join("")}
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

  function createGlobalConfigModal(deps) {
    const {
      store,
      modalEl,
      modalBodyEl,
      btnOpen,
      btnClose,
      btnDone,
      btnResetFactory,
      flushInlineEdit,
      showToast
    } = deps;

    function render() {
      modalBodyEl.innerHTML = renderGlobalConfigHtml(store.getState().globalConfig, NS.THEME_PRESETS || {});
    }

    function open() {
      flushInlineEdit();
      render();
      modalEl.classList.add("is-open");
    }

    function close() {
      modalEl.classList.remove("is-open");
    }

    function bindEvents() {
      btnOpen.addEventListener("click", open);
      btnClose.addEventListener("click", close);
      btnDone.addEventListener("click", () => {
        close();
        showToast("全局品牌配置已同步至 PPT 与白皮书彩页");
      });
      modalEl.addEventListener("click", (e) => {
        if (e.target === modalEl) close();
      });

      modalBodyEl.addEventListener("change", async (e) => {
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
          render();
          return;
        }
        if (t.id === "upload-global-logo" && t.files && t.files[0]) {
          const resolver = NS.apiClient && NS.apiClient.resolveUploadedImageUrl;
          const imgUrl = resolver
            ? await resolver(t.files[0], true)
            : await NS.readFileAsDataURL(t.files[0]);
          store.updateGlobal({ logoUrl: imgUrl });
          render();
          showToast("全局品牌 Logo 已更新");
          return;
        }
        if (t.id === "upload-global-qr" && t.files && t.files[0]) {
          const resolver = NS.apiClient && NS.apiClient.resolveUploadedImageUrl;
          const imgUrl = resolver
            ? await resolver(t.files[0], true)
            : await NS.readFileAsDataURL(t.files[0]);
          store.updateGlobal({ qrCodeUrl: imgUrl });
          render();
          showToast("封底二维码已更新");
        }
      });

      modalBodyEl.addEventListener("click", (e) => {
        const presetBtn = e.target.closest("[data-theme-preset]");
        if (presetBtn) {
          const key = presetBtn.getAttribute("data-theme-preset");
          const p = NS.THEME_PRESETS[key];
          store.updateGlobal({
            themePreset: key,
            customColors: p ? { primary: p.primary, secondary: p.secondary, accent: p.accent, cyan: p.cyan } : undefined
          });
          render();
          return;
        }
        if (e.target.id === "btn-restore-default-logo") {
          store.updateGlobal({ logoUrl: "assets/brand/logo.svg" });
          render();
        }
      });

      btnResetFactory.addEventListener("click", async () => {
        if (!global.confirm("确认将全部全局品牌与所有页面恢复为出厂初始内容吗？此操作可按撤销键回退。")) return;
        await store.resetAllToDefault();
        render();
        showToast("已恢复全套出厂初始内容");
      });
    }

    return { open, close, render, bindEvents };
  }

  NS.createGlobalConfigModal = createGlobalConfigModal;
});
