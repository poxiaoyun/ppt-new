/* ==========================================================================
   工作台主控与交互协调器 (studio.js)
   职责：按页面角色（前台 viewer / 后台 admin）驱动顶栏/目录/画布投影、自适应缩放、
         所见即所得直编与快捷键，并委托版本管理、导出、检查器与全局配置子模块
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  const { esc, getByPath, isEditPlaceholder } = NS;

  function queryElements() {
    return {
      topbarLogo: document.getElementById("topbar-logo"),
      topbarBrandName: document.getElementById("topbar-brand-name"),
      btnModePPT: document.getElementById("btn-mode-ppt"),
      btnModeBrochure: document.getElementById("btn-mode-brochure"),
      btnToggleOutline: document.getElementById("btn-toggle-outline"),
      versionSelector: document.getElementById("version-selector"),
      btnLangZh: document.getElementById("btn-lang-zh"),
      btnLangEn: document.getElementById("btn-lang-en"),
      btnPrevPage: document.getElementById("btn-prev-page"),
      btnNextPage: document.getElementById("btn-next-page"),
      pageCounter: document.getElementById("page-counter"),
      chapterJump: document.getElementById("chapter-jump"),
      btnUndo: document.getElementById("btn-undo"),
      btnRedo: document.getElementById("btn-redo"),
      btnToggleEdit: document.getElementById("btn-toggle-edit"),
      btnGlobalConfig: document.getElementById("btn-global-config"),
      btnFullscreen: document.getElementById("btn-fullscreen"),
      btnPrintPdfDirect: document.getElementById("btn-print-pdf-direct"),
      exportDropdown: document.getElementById("export-dropdown"),
      btnExportMenu: document.getElementById("btn-export-menu"),
      outlineRail: document.getElementById("outline-rail"),
      outlineBackdrop: document.getElementById("outline-backdrop"),
      btnCloseOutlineMobile: document.getElementById("btn-close-outline-mobile"),
      outlineHeaderCount: document.getElementById("outline-header-count"),
      outlineList: document.getElementById("outline-list"),
      canvasArea: document.getElementById("canvas-area"),
      mobileSwipeHint: document.getElementById("mobile-swipe-hint"),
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
  }

  function initStudio() {
    if (typeof document === "undefined") return;

    const isReadonlyExport = Boolean(global.__PXS_READONLY_EXPORT__);
    const appRole = isReadonlyExport ? "viewer" : document.body.getAttribute("data-app-role") || "viewer";
    const isAdmin = appRole === "admin" && !isReadonlyExport;

    if (isReadonlyExport || !isAdmin) {
      document.body.classList.add("is-readonly-export");
    }

    const initialLang = typeof NS.readInitialLangFromUrl === "function" ? NS.readInitialLangFromUrl() : "zh";
    const store = NS.createStore(global.__PXS_EMBEDDED_STATE__, initialLang);
    global.__pxsStore = store;

    const isMobileViewport = () =>
      typeof global.innerWidth === "number" &&
      (global.innerWidth <= 768 || (global.innerWidth <= 960 && typeof global.innerHeight === "number" && global.innerHeight <= 520));
    let lastCompactMode = isMobileViewport();

    const ui = {
      mode: "ppt",
      isEditing: false,
      inspectorTab: "content",
      outlineCollapsed: isMobileViewport(),
      activePageIds: {
        ppt: "ppt-01",
        brochure: "wp-00"
      }
    };

    const els = queryElements();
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
      return isAdmin && ui.isEditing ? all : all.filter((p) => !p.hidden);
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

    function applyImageToPage(mode, page, imgUrl, toastMessage) {
      store.updatePageField(mode, page.id, "media", {
        ...page.media,
        position: page.media.position === "none" ? "right" : page.media.position,
        sourceType: "image",
        imageUrl: imgUrl
      });
      if (toastMessage) showToast(toastMessage);
    }

    function syncBrochureSelection(pageId) {
      els.canvasArea.querySelectorAll(".brochure-page").forEach((n) => {
        n.classList.toggle("is-selected-page", n.getAttribute("data-page-id") === pageId);
      });
    }

    function scrollBrochurePageIntoView(pageId) {
      const target = els.canvasArea.querySelector(`.brochure-page[data-page-id="${CSS.escape(pageId)}"]`);
      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }

    function commitInlineElement(el) {
      if (!el || !isAdmin) return;
      const newText = el.innerText.replace(/\r/g, "").replace(/\u2060/g, "").replace(/\u00A0/g, " ").trim();
      if (el.hasAttribute("data-edit-global")) {
        const key = el.getAttribute("data-edit-global");
        const curVal = String(store.getGlobalConfig()[key] ?? "").trim();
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
        if (!page || isEditPlaceholder(path, newText)) return;
        const curVal = String(getByPath(page, path) ?? "").trim();
        if (newText !== curVal) {
          store.updatePageField(mode, pageId, path, newText);
        }
      }
    }

    function flushActiveInlineEdit() {
      if (!isAdmin) return;
      const active = document.activeElement;
      if (active && (active.hasAttribute("data-edit-path") || active.hasAttribute("data-edit-global"))) {
        commitInlineElement(active);
      }
    }

    /* 16:9 画布与窄视口 A4 彩页自适应缩放 */
    function updateCanvasScale() {
      const mobile = isMobileViewport();
      if (ui.mode === "brochure") {
        const stack = els.canvasArea.querySelector(".brochure-deck-stack");
        if (!stack) return;
        const padX = mobile ? 16 : 48;
        const availW = Math.max(240, els.canvasArea.clientWidth - padX);
        const wpScale = availW < 794 ? availW / 794 : 1;
        stack.style.zoom = wpScale < 1 ? String(wpScale) : "";
        return;
      }
      const slideEl = els.canvasArea.querySelector(".ppt-slide");
      const scalerEl = els.canvasArea.querySelector(".ppt-stage-scaler");
      if (!slideEl || !scalerEl) return;

      const isFs = document.body.classList.contains("is-fullscreen");
      const padX = isFs ? 0 : mobile ? 16 : 48;
      const padY = isFs ? 0 : mobile ? 20 : 44;
      const availW = Math.max(240, els.canvasArea.clientWidth - padX);
      const availH = Math.max(150, els.canvasArea.clientHeight - padY);
      const scale = Math.min(availW / 1920, availH / 1080);

      scalerEl.style.width = `${Math.round(1920 * scale)}px`;
      scalerEl.style.height = `${Math.round(1080 * scale)}px`;
      slideEl.style.transform = `scale(${scale})`;
    }

    function renderTopbarAndOutline() {
      const lang = store.getLang();
      const t = (k, arg) => (typeof NS.t === "function" ? NS.t(k, lang, arg) : k);
      const gc = store.getGlobalConfig();
      NS.applyThemeVariables(gc);
      document.documentElement.setAttribute("lang", lang === "en" ? "en" : "zh-CN");
      document.body.setAttribute("data-lang", lang);

      document.title = isAdmin ? `${gc.docTitle} | ${t("adminSuffix")}` : `${gc.docTitle} | ${gc.brandName}`;
      if (els.topbarLogo) els.topbarLogo.src = gc.logoUrl || NS.INLINE_LOGO_SVG;
      if (els.topbarBrandName) els.topbarBrandName.textContent = gc.brandName;

      const compact = isMobileViewport();
      els.btnModePPT.setAttribute("aria-selected", String(ui.mode === "ppt"));
      els.btnModeBrochure.setAttribute("aria-selected", String(ui.mode === "brochure"));
      els.btnModePPT.textContent = compact ? t("modePptCompact") : t("modePpt");
      els.btnModeBrochure.textContent = compact ? t("modeBrochureCompact") : t("modeBrochure");
      if (els.btnLangZh) els.btnLangZh.setAttribute("aria-selected", String(lang === "zh"));
      if (els.btnLangEn) els.btnLangEn.setAttribute("aria-selected", String(lang === "en"));
      if (els.btnToggleOutline) {
        els.btnToggleOutline.textContent = t("outlineBtn");
        els.btnToggleOutline.setAttribute("title", t("outlineToggleTitle"));
      }
      if (els.btnCloseOutlineMobile) els.btnCloseOutlineMobile.textContent = t("outlineCloseBtn");
      if (els.btnPrevPage) els.btnPrevPage.setAttribute("title", t("prevPageTitle"));
      if (els.btnNextPage) els.btnNextPage.setAttribute("title", t("nextPageTitle"));
      if (els.btnFullscreen) {
        els.btnFullscreen.textContent = document.body.classList.contains("is-fullscreen")
          ? t("exitPresentBtn")
          : t("presentBtn");
      }
      if (els.btnPrintPdfDirect) {
        els.btnPrintPdfDirect.textContent = compact ? t("exportPdfBtnCompact") : t("exportPdfBtn");
      }
      if (els.mobileSwipeHint) {
        els.mobileSwipeHint.textContent = t("mobileSwipeHint");
        els.mobileSwipeHint.classList.toggle("is-visible", compact && ui.mode === "ppt");
      }
      if (els.btnToggleEdit) {
        els.btnToggleEdit.textContent = t("editModeBtn");
        els.btnToggleEdit.setAttribute("aria-pressed", String(ui.isEditing));
      }
      if (els.btnGlobalConfig) els.btnGlobalConfig.textContent = t("globalConfigBtn");
      if (els.btnExportMenu) els.btnExportMenu.textContent = t("exportMenuBtn");
      els.btnToggleOutline.setAttribute("aria-pressed", String(!ui.outlineCollapsed));
      els.outlineRail.classList.toggle("is-collapsed", ui.outlineCollapsed);
      if (els.outlineBackdrop) {
        els.outlineBackdrop.classList.toggle("is-visible", compact && !ui.outlineCollapsed);
      }
      document.body.classList.toggle("is-editing", isAdmin && ui.isEditing);

      if (els.btnUndo) els.btnUndo.disabled = !store.canUndo();
      if (els.btnRedo) els.btnRedo.disabled = !store.canRedo();

      const pages = getVisiblePages(ui.mode);
      const activePage = ensureActivePage(ui.mode);
      const activeIdx = activePage ? pages.findIndex((p) => p.id === activePage.id) : 0;

      els.pageCounter.textContent = `${activeIdx + 1} / ${pages.length}`;
      els.btnPrevPage.disabled = activeIdx <= 0;
      els.btnNextPage.disabled = activeIdx >= pages.length - 1;
      els.outlineHeaderCount.textContent =
        ui.mode === "ppt" ? t("outlinePptCount", pages.length) : t("outlineBrochureCount", pages.length);

      const seenChapters = [];
      pages.forEach((p) => {
        if (!seenChapters.includes(p.chapter)) seenChapters.push(p.chapter);
      });
      els.chapterJump.innerHTML = seenChapters
        .map(
          (ch) =>
            `<option value="${esc(ch)}" ${activePage && activePage.chapter === ch ? "selected" : ""}>${esc(
              t("chapterPrefix") + ch
            )}</option>`
        )
        .join("");

      els.outlineList.innerHTML = pages
        .map((p, idx) => {
          const titleText = p.useGlobalTitle ? gc.docTitle : p.title;
          const chapterLabel =
            p.layout === "wp-cover-page"
              ? t("coverLabel")
              : p.layout === "wp-masthead-page"
              ? `${t("coverPrefix")}${p.chapter}`
              : p.chapter;
          return `
            <button type="button" class="outline-item ${activePage && p.id === activePage.id ? "is-active" : ""} ${
            p.hidden ? "is-hidden-page" : ""
          }" data-jump-id="${esc(p.id)}">
              <span class="outline-num">${String(idx + 1).padStart(2, "0")}</span>
              <span class="outline-meta">
                <div class="outline-chapter">${esc(chapterLabel)}${p.hidden ? t("hiddenSuffix") : ""}</div>
                <div class="outline-title">${esc(titleText)}</div>
              </span>
            </button>
          `;
        })
        .join("");
    }

    function renderCanvas() {
      const lang = store.getLang();
      const gc = store.getGlobalConfig();
      const pages = getVisiblePages(ui.mode);
      const activePage = ensureActivePage(ui.mode);
      const editable = isAdmin && ui.isEditing;
      els.canvasArea.setAttribute("data-mode", ui.mode);

      if (ui.mode === "ppt") {
        if (!activePage) {
          els.canvasArea.innerHTML = "";
          return;
        }
        const activeIdx = pages.findIndex((p) => p.id === activePage.id);
        const slideHtml = NS.renderPPTSlide(activePage, activeIdx + 1, pages.length, gc, { isEditing: editable, lang });
        els.canvasArea.innerHTML = `<div class="ppt-stage-scaler">${slideHtml}</div>`;
      } else {
        const deckHtml = pages
          .map((p, idx) =>
            NS.renderBrochurePage(p, idx + 1, pages.length, gc, {
              isEditing: editable,
              isSelected: Boolean(activePage && p.id === activePage.id),
              lang
            })
          )
          .join("");
        els.canvasArea.innerHTML = `<div class="brochure-deck-stack">${deckHtml}</div>`;
      }
      updateCanvasScale();
    }

    const exporter = NS.createExporter({
      store,
      getMode: () => ui.mode,
      flushInlineEdit: flushActiveInlineEdit,
      showToast,
      printMount: els.printMount,
      dynamicPrintStyle: els.dynamicPrintStyle
    });

    const inspector =
      isAdmin && typeof NS.createInspector === "function" && els.inspectorBody
        ? NS.createInspector({
            store,
            getMode: () => ui.mode,
            getActivePage: () => ensureActivePage(ui.mode),
            getInspectorTab: () => ui.inspectorTab,
            setInspectorTab: (tab) => {
              ui.inspectorTab = tab;
            },
            isEditing: () => ui.isEditing,
            isReadonly: false,
            inspectorBody: els.inspectorBody,
            inspectorTabs: els.inspectorTabs,
            flushInlineEdit: flushActiveInlineEdit,
            selectPage,
            onPageDeleted: (fallbackId) => {
              ui.activePageIds[ui.mode] = fallbackId;
              renderAll(false);
            },
            applyImageToPage,
            showToast
          })
        : { render: () => {}, bindEvents: () => {} };

    const globalConfigModal =
      isAdmin && typeof NS.createGlobalConfigModal === "function" && els.globalModal
        ? NS.createGlobalConfigModal({
            store,
            modalEl: els.globalModal,
            modalBodyEl: els.globalModalBody,
            btnOpen: els.btnGlobalConfig,
            btnClose: els.btnCloseGlobalModal,
            btnDone: els.btnDoneGlobalModal,
            btnResetFactory: els.btnResetAllFactory,
            flushInlineEdit: flushActiveInlineEdit,
            showToast
          })
        : { bindEvents: () => {} };

    const adminManager =
      isAdmin && typeof NS.createAdminWorkspaceManager === "function"
        ? NS.createAdminWorkspaceManager({
            store,
            flushInlineEdit: flushActiveInlineEdit,
            onAuthenticatedReady: () => {
              renderAll(false);
              setTimeout(updateCanvasScale, 60);
            },
            onDraftReplaced: () => {
              ensureActivePage("ppt");
              ensureActivePage("brochure");
              renderAll(false);
            },
            showToast
          })
        : null;

    const viewerVersionBar =
      !isAdmin && typeof NS.createViewerVersionBar === "function"
        ? NS.createViewerVersionBar({
            store,
            selectEl: els.versionSelector,
            onVersionApplied: () => {
              ensureActivePage("ppt");
              ensureActivePage("brochure");
              renderAll(false);
            },
            showToast
          })
        : null;

    const downloadGate =
      !isAdmin && typeof NS.createDownloadGate === "function"
        ? NS.createDownloadGate({ store, showToast })
        : null;

    function requestPdfExport() {
      if (downloadGate) {
        downloadGate.requestExport(() => exporter.printCurrentModePDF());
      } else {
        exporter.printCurrentModePDF();
      }
    }

    if (!isAdmin && typeof NS.createContentGuard === "function") {
      NS.createContentGuard({
        store,
        onRequestAuthorizedPrint: requestPdfExport,
        showToast
      });
    }

    function renderAll(skipInspectorRebuild) {
      renderTopbarAndOutline();
      renderCanvas();
      if (!skipInspectorRebuild) {
        inspector.render();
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
        syncBrochureSelection(pageId);
        renderTopbarAndOutline();
        inspector.render();
      } else {
        renderAll(false);
      }
      if (ui.mode === "brochure" && scrollIntoViewIfBrochure) {
        scrollBrochurePageIntoView(pageId);
      }
    }

    function bindWorkspaceEvents() {
      els.btnModePPT.addEventListener("click", () => {
        flushActiveInlineEdit();
        ui.mode = "ppt";
        renderAll(false);
      });

      els.btnModeBrochure.addEventListener("click", () => {
        flushActiveInlineEdit();
        ui.mode = "brochure";
        renderAll(false);
        const active = ensureActivePage("brochure");
        if (active) scrollBrochurePageIntoView(active.id);
      });

      const switchLang = (nextLang) => {
        flushActiveInlineEdit();
        if (store.setLang(nextLang)) {
          if (typeof NS.syncLangToUrl === "function") NS.syncLangToUrl(nextLang);
          renderAll(false);
          if (ui.mode === "brochure") {
            const active = ensureActivePage("brochure");
            if (active) scrollBrochurePageIntoView(active.id);
          }
          if (typeof NS.t === "function") showToast(NS.t("langSwitchedToast", nextLang));
        }
      };
      if (els.btnLangZh) els.btnLangZh.addEventListener("click", () => switchLang("zh"));
      if (els.btnLangEn) els.btnLangEn.addEventListener("click", () => switchLang("en"));

      els.btnToggleOutline.addEventListener("click", () => {
        ui.outlineCollapsed = !ui.outlineCollapsed;
        renderTopbarAndOutline();
        setTimeout(updateCanvasScale, 210);
      });

      const closeOutlineDrawer = () => {
        if (!ui.outlineCollapsed) {
          ui.outlineCollapsed = true;
          renderTopbarAndOutline();
        }
      };
      if (els.outlineBackdrop) els.outlineBackdrop.addEventListener("click", closeOutlineDrawer);
      if (els.btnCloseOutlineMobile) els.btnCloseOutlineMobile.addEventListener("click", closeOutlineDrawer);

      els.btnPrevPage.addEventListener("click", () => navigateStep(-1));
      els.btnNextPage.addEventListener("click", () => navigateStep(1));

      els.chapterJump.addEventListener("change", (e) => {
        const ch = e.target.value;
        const target = getVisiblePages(ui.mode).find((p) => p.chapter === ch);
        if (target) selectPage(target.id, true);
      });

      els.outlineList.addEventListener("click", (e) => {
        const item = e.target.closest("[data-jump-id]");
        if (!item) return;
        if (isMobileViewport()) ui.outlineCollapsed = true;
        selectPage(item.getAttribute("data-jump-id"), true);
      });

      /* 移动端 PPT 模式支持左右手势滑动翻页 */
      let touchStartX = 0;
      let touchStartY = 0;
      let touchTracking = false;
      els.canvasArea.addEventListener(
        "touchstart",
        (e) => {
          if (ui.mode !== "ppt" || ui.isEditing || !e.touches || e.touches.length !== 1) {
            touchTracking = false;
            return;
          }
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          touchTracking = true;
        },
        { passive: true }
      );
      els.canvasArea.addEventListener(
        "touchend",
        (e) => {
          if (!touchTracking || ui.mode !== "ppt" || !e.changedTouches || e.changedTouches.length !== 1) {
            touchTracking = false;
            return;
          }
          touchTracking = false;
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            navigateStep(dx < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );

      if (els.btnPrintPdfDirect) {
        els.btnPrintPdfDirect.addEventListener("click", requestPdfExport);
      }

      if (isAdmin && els.btnUndo) {
        els.btnUndo.addEventListener("click", () => {
          flushActiveInlineEdit();
          if (store.undo()) showToast("已撤销上一步修改");
        });
      }

      if (isAdmin && els.btnRedo) {
        els.btnRedo.addEventListener("click", () => {
          flushActiveInlineEdit();
          if (store.redo()) showToast("已重做修改");
        });
      }

      if (isAdmin && els.btnToggleEdit) {
        els.btnToggleEdit.addEventListener("click", () => {
          flushActiveInlineEdit();
          ui.isEditing = !ui.isEditing;
          renderAll(false);
          setTimeout(updateCanvasScale, 50);
        });
      }

      if (isAdmin && els.btnCloseInspector) {
        els.btnCloseInspector.addEventListener("click", () => {
          flushActiveInlineEdit();
          ui.isEditing = false;
          renderAll(false);
          setTimeout(updateCanvasScale, 50);
        });
      }

      els.canvasArea.addEventListener("click", (e) => {
        if (ui.mode !== "brochure") return;
        const pageNode = e.target.closest(".brochure-page[data-page-id]");
        if (!pageNode) return;
        const pid = pageNode.getAttribute("data-page-id");
        if (ui.activePageIds.brochure !== pid) {
          ui.activePageIds.brochure = pid;
          syncBrochureSelection(pid);
          renderTopbarAndOutline();
          inspector.render();
        }
      });

      if (isAdmin) {
        els.canvasArea.addEventListener("focusout", (e) => {
          const target = e.target;
          if (target && (target.hasAttribute("data-edit-path") || target.hasAttribute("data-edit-global"))) {
            commitInlineElement(target);
          }
        });

        document.addEventListener("paste", async (e) => {
          if (!ui.isEditing) return;
          const items = (e.clipboardData && e.clipboardData.items) || [];
          for (const item of items) {
            if (item.type && item.type.startsWith("image/")) {
              const file = item.getAsFile();
              if (!file) continue;
              e.preventDefault();
              const resolver = NS.apiClient && NS.apiClient.resolveUploadedImageUrl;
              const imgUrl = resolver
                ? await resolver(file, true)
                : await NS.readFileAsDataURL(file);
              const cur = ensureActivePage(ui.mode);
              if (cur) applyImageToPage(ui.mode, cur, imgUrl, "已将剪贴板图片应用到当前页面媒体区");
              break;
            }
          }
        });
      }

      if (els.btnExportMenu && els.exportDropdown) {
        els.btnExportMenu.addEventListener("click", (e) => {
          e.stopPropagation();
          els.exportDropdown.classList.toggle("is-open");
        });

        document.addEventListener("click", () => {
          els.exportDropdown.classList.remove("is-open");
        });

        const EXPORT_COMMANDS = {
          "save-now": async () => {
            flushActiveInlineEdit();
            if (adminManager && adminManager.isAuthenticated() && NS.apiClient.isBackendAvailable()) {
              await adminManager.saveDraftToServerNow();
              showToast("已将当前编辑进度保存至服务端草稿");
              return;
            }
            await exporter.saveProjectJSON(false);
          },
          "export-json": () => exporter.saveProjectJSON(true),
          "import-json": () => els.fileInputProject && els.fileInputProject.click(),
          "export-html": () => exporter.exportStandaloneHTML(),
          "print-pdf": () => exporter.printCurrentModePDF()
        };

        els.exportDropdown.addEventListener("click", async (e) => {
          const item = e.target.closest("[data-export-cmd]");
          if (!item) return;
          e.stopPropagation();
          els.exportDropdown.classList.remove("is-open");
          const cmd = item.getAttribute("data-export-cmd");
          try {
            if (EXPORT_COMMANDS[cmd]) await EXPORT_COMMANDS[cmd]();
          } catch (err) {
            console.error("[PXS export]", cmd, err);
            showToast("保存或导出操作失败，请重试");
          }
        });
      }

      if (isAdmin && els.fileInputProject) {
        els.fileInputProject.addEventListener("change", async (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          try {
            const parsed = JSON.parse(await file.text());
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
      }

      els.btnFullscreen.addEventListener("click", () => {
        flushActiveInlineEdit();
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      });

      document.addEventListener("fullscreenchange", () => {
        document.body.classList.toggle("is-fullscreen", Boolean(document.fullscreenElement));
        setTimeout(updateCanvasScale, 60);
      });

      const handleViewportResize = () => {
        const nowCompact = isMobileViewport();
        if (nowCompact !== lastCompactMode) {
          lastCompactMode = nowCompact;
          if (nowCompact) ui.outlineCollapsed = true;
          renderTopbarAndOutline();
        }
        global.requestAnimationFrame(updateCanvasScale);
      };
      global.addEventListener("resize", handleViewportResize);
      global.addEventListener("orientationchange", () => setTimeout(handleViewportResize, 120));
      if (typeof global.ResizeObserver === "function") {
        new global.ResizeObserver(() => global.requestAnimationFrame(updateCanvasScale)).observe(els.canvasArea);
      }

      document.addEventListener("keydown", (e) => {
        if (document.body.classList.contains("is-login-required")) return;
        const tag = (e.target && e.target.tagName) || "";
        const isTyping =
          tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable);

        if (isAdmin && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
          e.preventDefault();
          flushActiveInlineEdit();
          if (adminManager && adminManager.isAuthenticated() && NS.apiClient.isBackendAvailable()) {
            adminManager.saveDraftToServerNow().then(() => showToast("已保存服务端草稿"));
          } else {
            exporter.saveProjectJSON(false);
          }
          return;
        }

        if (isAdmin && !isTyping && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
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
    }

    bindWorkspaceEvents();
    inspector.bindEvents();
    globalConfigModal.bindEvents();

    store.subscribe((_, reason) => {
      const activeEl = document.activeElement;
      const inInspector = els.inspectorBody && activeEl && els.inspectorBody.contains(activeEl);
      const isRangeDrag = inInspector && activeEl.type === "range";
      renderTopbarAndOutline();
      renderCanvas();
      if (!isRangeDrag) {
        inspector.render();
      } else {
        const strong = activeEl.previousElementSibling && activeEl.previousElementSibling.querySelector("strong");
        if (strong) strong.textContent = `${activeEl.value}%`;
      }
      if (adminManager) {
        adminManager.onStoreMutated(reason);
      }
      if (reason === "load-draft" && (!adminManager || !NS.apiClient.isBackendAvailable())) {
        showToast("已恢复上次自动保存的编辑进度");
      }
    });

    renderAll(false);

    if (global.__PXS_EMBEDDED_STATE__) {
      store.loadSavedDraft().catch(() => {});
    } else if (isAdmin && adminManager) {
      adminManager
        .bootstrap()
        .then((hasBackend) => {
          if (!hasBackend && !NS.apiClient.isBackendAvailable() && adminManager.isAuthenticated()) {
            return store.loadSavedDraft();
          }
          return null;
        })
        .catch(() => {});
    } else if (viewerVersionBar) {
      viewerVersionBar.bootstrap().catch(() => {});
    }
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initStudio);
    } else {
      initStudio();
    }
  }
});
