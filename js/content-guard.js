/* ==========================================================================
   前台只读内容防绕过与温和版防截图守卫 (content-guard.js)
   职责：仅在前台 viewer 生效（不影响 admin.html 后台编辑）：
         1. 全画布动态平铺防删自愈水印（含访问时间与会话溯源 ID，MutationObserver 防 F12 删改）
         2. 拦截 Cmd/Ctrl+P 原生打印与 window.print 直接调用，强制经下载码验证后放行
         3. 拦截 Cmd/Ctrl+S、右键另存、图片拖拽、正文复制与常见源码查看快捷键
         4. 温和版截图快捷键检测（PrintScreen / Cmd+Shift+3/4/5 / Ctrl|Meta+Shift+S），
            触发瞬间启用高斯模糊遮罩与安全提示（不因普通切窗口打扰双屏演示）
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  function createSessionTraceId() {
    try {
      const saved = global.sessionStorage && global.sessionStorage.getItem("pxs_viewer_trace_id");
      if (saved && /^[A-Z0-9-]{6,16}$/.test(saved)) return saved;
    } catch (_) {
      // Ignore storage access errors
    }
    let hex = "";
    if (global.crypto && typeof global.crypto.getRandomValues === "function") {
      const buf = new Uint8Array(4);
      global.crypto.getRandomValues(buf);
      hex = Array.from(buf)
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase();
    } else {
      hex = Math.random().toString(16).slice(2, 10).toUpperCase().padEnd(8, "0");
    }
    const id = `S-${hex}`;
    try {
      if (global.sessionStorage) global.sessionStorage.setItem("pxs_viewer_trace_id", id);
    } catch (_) {
      // Ignore
    }
    return id;
  }

  function formatTimestamp(date) {
    const d = date || new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function escapeSvgText(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildWatermarkSvgDataUrl(line1, line2) {
    const svg = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="220" viewBox="0 0 380 220">`,
      `<g transform="translate(190 110) rotate(-24)" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif">`,
      `<text x="0" y="-6" font-size="13" font-weight="600" fill="#334155" fill-opacity="0.068" letter-spacing="1.2">${escapeSvgText(line1)}</text>`,
      `<text x="0" y="14" font-size="11" font-weight="500" fill="#475569" fill-opacity="0.056" letter-spacing="0.8">${escapeSvgText(line2)}</text>`,
      `</g>`,
      `</svg>`
    ].join("");
    return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
  }

  function isScreenshotKeyEvent(e) {
    if (!e) return false;
    const key = String(e.key || "");
    const code = String(e.code || "");
    if (key === "PrintScreen" || code === "PrintScreen") return true;
    const hasShift = Boolean(e.shiftKey);
    if (e.metaKey && hasShift && (key === "3" || key === "4" || key === "5" || key.toLowerCase() === "s")) {
      return true;
    }
    if (e.ctrlKey && hasShift && key.toLowerCase() === "s") {
      return true;
    }
    return false;
  }

  function isEditableTarget(target) {
    if (!target) return false;
    const tag = String(target.tagName || "").toUpperCase();
    return tag === "INPUT" || tag === "TEXTAREA" || Boolean(target.isContentEditable);
  }

  function createContentGuard(deps) {
    const { store, onRequestAuthorizedPrint, showToast } = deps;
    if (typeof document === "undefined") {
      return { destroy: () => {}, refreshWatermark: () => {} };
    }

    const traceId = createSessionTraceId();
    let watermarkEl = null;
    let shieldEl = null;
    let shieldTimer = null;
    let observer = null;
    let isRestoringWatermark = false;

    function getLang() {
      return store && typeof store.getLang === "function" ? store.getLang() : "zh";
    }

    function tr(key, arg) {
      return typeof NS.t === "function" ? NS.t(key, getLang(), arg) : key;
    }

    function applyWatermarkStyles(el) {
      const lang = getLang();
      const line1 =
        lang === "en"
          ? "Poxiaoshi · RUNE AI 2.0 Confidential · Do Not Distribute"
          : "破晓石科技 · RUNE AI 2.0 内部交流资料 · 严禁外传";
      const line2 = `${formatTimestamp()} · ${traceId}`;
      const bg = buildWatermarkSvgDataUrl(line1, line2);

      isRestoringWatermark = true;
      try {
        el.id = "pxs-watermark-layer";
        el.setAttribute("aria-hidden", "true");
        el.style.setProperty("position", "fixed", "important");
        el.style.setProperty("inset", "0", "important");
        el.style.setProperty("width", "100vw", "important");
        el.style.setProperty("height", "100vh", "important");
        el.style.setProperty("pointer-events", "none", "important");
        el.style.setProperty("z-index", "85", "important");
        el.style.setProperty("display", "block", "important");
        el.style.setProperty("visibility", "visible", "important");
        el.style.setProperty("opacity", "1", "important");
        el.style.setProperty("background-repeat", "repeat", "important");
        el.style.setProperty("background-position", "0 0", "important");
        el.style.setProperty("background-image", bg, "important");
      } finally {
        isRestoringWatermark = false;
      }
    }

    function ensureWatermark() {
      if (!watermarkEl || !document.body.contains(watermarkEl)) {
        watermarkEl = document.createElement("div");
        applyWatermarkStyles(watermarkEl);
        document.body.appendChild(watermarkEl);
        return;
      }
      applyWatermarkStyles(watermarkEl);
    }

    function ensurePrivacyShield() {
      if (shieldEl && document.body.contains(shieldEl)) return shieldEl;
      shieldEl = document.createElement("div");
      shieldEl.id = "pxs-privacy-shield";
      shieldEl.className = "pxs-privacy-shield";
      shieldEl.setAttribute("role", "alertdialog");
      shieldEl.setAttribute("aria-modal", "true");
      shieldEl.innerHTML = [
        `<div class="pxs-privacy-card">`,
        `  <div class="pxs-privacy-pulse" aria-hidden="true"><span></span><span></span></div>`,
        `  <h3 id="pxs-privacy-title" class="pxs-privacy-title"></h3>`,
        `  <p id="pxs-privacy-desc" class="pxs-privacy-desc"></p>`,
        `  <div class="pxs-privacy-meta" id="pxs-privacy-meta"></div>`,
        `  <button type="button" id="pxs-privacy-dismiss" class="ws-btn ws-btn-primary"></button>`,
        `</div>`
      ].join("");
      document.body.appendChild(shieldEl);
      const btn = shieldEl.querySelector("#pxs-privacy-dismiss");
      if (btn) {
        btn.addEventListener("click", hidePrivacyShield);
      }
      return shieldEl;
    }

    function showPrivacyShield() {
      const el = ensurePrivacyShield();
      const titleEl = el.querySelector("#pxs-privacy-title");
      const descEl = el.querySelector("#pxs-privacy-desc");
      const metaEl = el.querySelector("#pxs-privacy-meta");
      const btnEl = el.querySelector("#pxs-privacy-dismiss");
      if (titleEl) titleEl.textContent = tr("guardScreenshotTitle");
      if (descEl) descEl.textContent = tr("guardScreenshotDesc");
      if (metaEl) metaEl.textContent = `${formatTimestamp()} · ${traceId}`;
      if (btnEl) btnEl.textContent = tr("guardDismissBtn");

      document.body.classList.add("is-privacy-shielded");
      el.classList.add("is-visible");

      if (shieldTimer) clearTimeout(shieldTimer);
      shieldTimer = setTimeout(hidePrivacyShield, 3600);
    }

    function hidePrivacyShield() {
      if (shieldTimer) {
        clearTimeout(shieldTimer);
        shieldTimer = null;
      }
      document.body.classList.remove("is-privacy-shielded");
      if (shieldEl) shieldEl.classList.remove("is-visible");
    }

    function syncPrintBlockedNotice() {
      const notice = document.getElementById("print-blocked-notice");
      if (!notice) return;
      const h = notice.querySelector("#print-blocked-title");
      const p = notice.querySelector("#print-blocked-desc");
      if (h) h.textContent = tr("guardPrintBlockedTitle");
      if (p) p.textContent = tr("guardPrintBlockedDesc");
    }

    /* 启动防删自愈水印与只读防复制标记 */
    document.body.classList.add("is-content-protected");
    ensureWatermark();
    syncPrintBlockedNotice();

    if (typeof MutationObserver === "function") {
      observer = new MutationObserver((mutations) => {
        if (isRestoringWatermark) return;
        let tampered = false;
        for (const m of mutations) {
          if (m.type === "childList") {
            for (const removed of m.removedNodes) {
              if (removed === watermarkEl) tampered = true;
            }
          } else if (m.type === "attributes" && m.target === watermarkEl) {
            tampered = true;
          }
        }
        if (tampered) {
          ensureWatermark();
          if (typeof showToast === "function") showToast(tr("guardWatermarkRestoredToast"));
        }
      });
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["style", "class", "hidden"]
      });
    }

    /* 拦截直接调用 window.print() 绕过下载码门禁 */
    if (typeof global.print === "function") {
      try {
        global.print = function guardedWindowPrint() {
          if (document.body.classList.contains("is-export-authorized")) {
            return;
          }
          if (typeof onRequestAuthorizedPrint === "function") {
            onRequestAuthorizedPrint();
          } else if (typeof showToast === "function") {
            showToast(tr("guardPrintBlockedToast"));
          }
        };
      } catch (_) {
        // Ignore non-writable print property
      }
    }

    const onContextMenu = (e) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    };

    const onDragStart = (e) => {
      e.preventDefault();
    };

    const onCopyOrCut = (e) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
      if (typeof showToast === "function") showToast(tr("guardCopyBlockedToast"));
    };

    const onKeyDown = (e) => {
      const keyLower = String(e.key || "").toLowerCase();
      const hasPrimaryMod = Boolean(e.metaKey || e.ctrlKey);

      /* 1. 拦截 Cmd/Ctrl + P 原生打印，导向下载码弹窗 */
      if (hasPrimaryMod && keyLower === "p") {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (typeof onRequestAuthorizedPrint === "function") {
          onRequestAuthorizedPrint();
        }
        return;
      }

      /* 2. 拦截 Cmd/Ctrl + S 保存网页 */
      if (hasPrimaryMod && keyLower === "s" && !e.shiftKey) {
        e.preventDefault();
        if (typeof showToast === "function") showToast(tr("guardSaveBlockedToast"));
        return;
      }

      /* 3. 拦截源码查看与常用调试快捷键（基础劝阻） */
      if (
        e.key === "F12" ||
        (hasPrimaryMod && keyLower === "u") ||
        (e.ctrlKey && e.shiftKey && (keyLower === "i" || keyLower === "j" || keyLower === "c")) ||
        (e.metaKey && e.altKey && (keyLower === "i" || keyLower === "j" || keyLower === "c"))
      ) {
        e.preventDefault();
        if (typeof showToast === "function") showToast(tr("guardInspectBlockedToast"));
        return;
      }

      /* 4. 温和版截图快捷键检测：触发瞬间模糊遮罩与安全提示 */
      if (isScreenshotKeyEvent(e)) {
        e.preventDefault();
        showPrivacyShield();
      }
    };

    const onKeyUp = (e) => {
      if (isScreenshotKeyEvent(e)) {
        showPrivacyShield();
        if (
          (e.key === "PrintScreen" || e.code === "PrintScreen") &&
          global.navigator &&
          global.navigator.clipboard &&
          typeof global.navigator.clipboard.writeText === "function"
        ) {
          global.navigator.clipboard.writeText(tr("guardClipboardNotice")).catch(() => {});
        }
      }
    };

    const onBeforePrint = () => {
      if (!document.body.classList.contains("is-export-authorized")) {
        syncPrintBlockedNotice();
      }
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    document.addEventListener("copy", onCopyOrCut);
    document.addEventListener("cut", onCopyOrCut);
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("keyup", onKeyUp, true);
    global.addEventListener("beforeprint", onBeforePrint);

    if (store && typeof store.subscribe === "function") {
      store.subscribe((_state, reason) => {
        if (reason === "lang-change") {
          ensureWatermark();
          syncPrintBlockedNotice();
        }
      });
    }

    return {
      traceId,
      refreshWatermark: ensureWatermark,
      triggerPrivacyShield: showPrivacyShield,
      destroy() {
        if (observer) observer.disconnect();
        document.removeEventListener("contextmenu", onContextMenu);
        document.removeEventListener("dragstart", onDragStart);
        document.removeEventListener("copy", onCopyOrCut);
        document.removeEventListener("cut", onCopyOrCut);
        document.removeEventListener("keydown", onKeyDown, true);
        document.removeEventListener("keyup", onKeyUp, true);
        global.removeEventListener("beforeprint", onBeforePrint);
        hidePrivacyShield();
        if (watermarkEl && watermarkEl.parentNode) watermarkEl.parentNode.removeChild(watermarkEl);
        if (shieldEl && shieldEl.parentNode) shieldEl.parentNode.removeChild(shieldEl);
      }
    };
  }

  NS.isScreenshotKeyEvent = isScreenshotKeyEvent;
  NS.buildWatermarkSvgDataUrl = buildWatermarkSvgDataUrl;
  NS.createContentGuard = createContentGuard;
});
