/* ==========================================================================
   工程文件读写、独立单文件 HTML 打包与 PDF 打印导出器 (exporter.js)
   职责：统一拥有 File System Access API 句柄、图片转 DataURL、Blob 下载与双模式矢量打印
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  const deepClone = NS.deepClone;

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  function downloadBlob(blob, filename, revokeMs) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), revokeMs || 1500);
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

  async function embedPageImages(pages) {
    for (const p of pages) {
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
      if (Array.isArray(p.partners)) {
        for (const pt of p.partners) {
          if (pt && pt.logoUrl) {
            pt.logoUrl = await imageUrlToDataUrl(pt.logoUrl);
          }
        }
      }
    }
  }

  function createExporter(deps) {
    const { store, getMode, flushInlineEdit, showToast, printMount, dynamicPrintStyle } = deps;
    const nativePrint = typeof global.print === "function" ? global.print.bind(global) : null;
    let fileHandle = null;

    async function saveProjectJSON(saveAsNew) {
      flushInlineEdit();
      const jsonText = JSON.stringify(store.getState(), null, 2);
      await store.saveDraftNow();

      if (typeof global.showSaveFilePicker === "function" && (saveAsNew || fileHandle)) {
        try {
          if (!fileHandle || saveAsNew) {
            fileHandle = await global.showSaveFilePicker({
              suggestedName: "pxs-presentation-project.json",
              types: [{ description: "PXS Presentation Project", accept: { "application/json": [".json"] } }]
            });
          }
          const writable = await fileHandle.createWritable();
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
      downloadBlob(blob, "pxs-presentation-project.json", 1500);
      showToast("已导出 .json 工程文件（后续可导入继续编辑）");
    }

    async function exportStandaloneHTML() {
      flushInlineEdit();
      showToast("正在打包内嵌图片与样式，请稍候...");

      const snapshot = deepClone(store.getState());
      const activeLang = typeof store.getLang === "function" ? store.getLang() : "zh";
      const activeGc = typeof store.getGlobalConfig === "function" ? store.getGlobalConfig() : snapshot.globalConfig;
      snapshot.globalConfig.logoUrl = await imageUrlToDataUrl(snapshot.globalConfig.logoUrl);
      snapshot.globalConfig.qrCodeUrl = await imageUrlToDataUrl(snapshot.globalConfig.qrCodeUrl);
      await embedPageImages(snapshot.pptPages);
      await embedPageImages(snapshot.brochurePages);
      if (snapshot.locales && snapshot.locales.en) {
        snapshot.locales.en.globalConfig.logoUrl = await imageUrlToDataUrl(snapshot.locales.en.globalConfig.logoUrl);
        snapshot.locales.en.globalConfig.qrCodeUrl = await imageUrlToDataUrl(snapshot.locales.en.globalConfig.qrCodeUrl);
        await embedPageImages(snapshot.locales.en.pptPages || []);
        await embedPageImages(snapshot.locales.en.brochurePages || []);
      }

      const cssBundle = collectActiveStylesheetsText();
      const jsBundle = Array.isArray(NS.__sources) ? NS.__sources.join("\n;\n") : "";

      const docClone = document.documentElement.cloneNode(true);
      docClone.querySelectorAll('link[rel="stylesheet"], script').forEach((n) => n.remove());

      const head = docClone.querySelector("head");
      const styleEl = document.createElement("style");
      styleEl.textContent = cssBundle;
      head.appendChild(styleEl);

      const body = docClone.querySelector("body");
      body.setAttribute("data-app-role", "viewer");
      body.classList.remove("is-editing", "is-fullscreen", "is-login-required");
      body.classList.add("is-readonly-export");
      body
        .querySelectorAll("#admin-login-gate, #publish-modal, #version-modal, #version-selector, .admin-only-ctrl")
        .forEach((n) => n.remove());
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
      const filename =
        typeof NS.t === "function"
          ? NS.t("exportStandAloneFilename", activeLang, activeGc.brandName.replace(/\s+/g, "-"))
          : `${activeGc.brandName.replace(/\s+/g, "-")}-产品PPT与白皮书.html`;
      downloadBlob(blob, filename, 2000);
      showToast(activeLang === "en" ? "Exported standalone HTML presentation" : "已导出独立单文件展示版 HTML");
    }

    function printCurrentModePDF() {
      flushInlineEdit();
      const lang = typeof store.getLang === "function" ? store.getLang() : "zh";
      const gc = typeof store.getGlobalConfig === "function" ? store.getGlobalConfig() : store.getState().globalConfig;
      const mode = getMode();
      const visiblePages = store.getPages(mode).filter((p) => !p.hidden);

      if (mode === "ppt") {
        dynamicPrintStyle.textContent = `@page { size: 1920px 1080px; margin: 0; }`;
        printMount.innerHTML = visiblePages
          .map((p, idx) => NS.renderPPTSlide(p, idx + 1, visiblePages.length, gc, { isEditing: false, lang }))
          .join("");
      } else {
        dynamicPrintStyle.textContent = `@page { size: A4 portrait; margin: 0; }`;
        printMount.innerHTML = visiblePages
          .map((p, idx) => NS.renderBrochurePage(p, idx + 1, visiblePages.length, gc, { isEditing: false, lang }))
          .join("");
      }

      const cleanupAfterPrint = () => {
        if (typeof document !== "undefined" && document.body) {
          document.body.classList.remove("is-export-authorized");
        }
        if (printMount) printMount.innerHTML = "";
        global.removeEventListener("afterprint", cleanupAfterPrint);
      };

      if (typeof document !== "undefined" && document.body) {
        document.body.classList.add("is-export-authorized");
      }
      global.addEventListener("afterprint", cleanupAfterPrint);

      setTimeout(() => {
        try {
          if (nativePrint) {
            nativePrint();
          } else if (typeof global.print === "function") {
            global.print();
          }
        } finally {
          setTimeout(cleanupAfterPrint, 1200);
        }
      }, 120);
    }

    return {
      saveProjectJSON,
      exportStandaloneHTML,
      printCurrentModePDF
    };
  }

  NS.readFileAsDataURL = readFileAsDataURL;
  NS.createExporter = createExporter;
});
