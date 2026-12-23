/* ==========================================================================
   前台访客 PDF 导出下载码验证门禁 (download-gate.js)
   职责：源码不包含任何下载码明文或哈希；仅消费部署构建期注入的加盐 SHA-256 校验配置
         （消费后立即从全局对象销毁，仅留私有闭包），引导普通访客添加微信获取下载码，
         验证通过后方才授权触发受保护的 PDF 导出；管理后台导出免此门禁
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  /* 启动时立即将构建期注入的校验集收归私有闭包，并从 window 移除，避免控制台直接读取 */
  const privateConfig = (function consumeInjectedConfig() {
    const raw = global.__PXS_DOWNLOAD_GATE_CONFIG__;
    try {
      delete global.__PXS_DOWNLOAD_GATE_CONFIG__;
    } catch (_) {
      global.__PXS_DOWNLOAD_GATE_CONFIG__ = undefined;
    }
    if (!raw || typeof raw !== "object") {
      return { salt: "", hashSet: new Set() };
    }
    const salt = typeof raw.salt === "string" ? raw.salt.trim() : "";
    const hashes = Array.isArray(raw.hashes)
      ? raw.hashes
          .map((h) => String(h || "").trim().toLowerCase())
          .filter((h) => /^[0-9a-f]{64}$/.test(h))
      : [];
    return { salt, hashSet: new Set(hashes) };
  })();

  function normalizeDownloadCode(raw) {
    return String(raw || "")
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
  }

  /* 零依赖纯 JS SHA-256（兼容 file:// 与非 HTTPS 环境） */
  const SHA256_K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function utf8ToBytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(str);
    }
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) {
        bytes.push(c);
      } else if (c < 0x800) {
        bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else {
        bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return new Uint8Array(bytes);
  }

  function sha256HexSync(text) {
    const msg = utf8ToBytes(text);
    const bitLen = msg.length * 8;
    const totalLen = Math.ceil((msg.length + 9) / 64) * 64;
    const buf = new Uint8Array(totalLen);
    buf.set(msg);
    buf[msg.length] = 0x80;
    const view = new DataView(buf.buffer);
    view.setUint32(totalLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(totalLen - 4, bitLen >>> 0, false);

    let h0 = 0x6a09e667;
    let h1 = 0xbb67ae85;
    let h2 = 0x3c6ef372;
    let h3 = 0xa54ff53a;
    let h4 = 0x510e527f;
    let h5 = 0x9b05688c;
    let h6 = 0x1f83d9ab;
    let h7 = 0x5be0cd19;

    const w = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));

    for (let offset = 0; offset < totalLen; offset += 64) {
      for (let i = 0; i < 16; i++) {
        w[i] = view.getUint32(offset + i * 4, false);
      }
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }

      let a = h0;
      let b = h1;
      let c = h2;
      let d = h3;
      let e = h4;
      let f = h5;
      let g = h6;
      let h = h7;

      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;

        h = g;
        g = f;
        f = e;
        e = (d + temp1) >>> 0;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) >>> 0;
      }

      h0 = (h0 + a) >>> 0;
      h1 = (h1 + b) >>> 0;
      h2 = (h2 + c) >>> 0;
      h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0;
      h5 = (h5 + f) >>> 0;
      h6 = (h6 + g) >>> 0;
      h7 = (h7 + h) >>> 0;
    }

    return [h0, h1, h2, h3, h4, h5, h6, h7]
      .map((n) => n.toString(16).padStart(8, "0"))
      .join("");
  }

  async function hashDownloadCode(rawCode, salt) {
    const normalized = normalizeDownloadCode(rawCode);
    const activeSalt = typeof salt === "string" ? salt : privateConfig.salt;
    if (!normalized || !activeSalt) return "";
    const message = `${activeSalt}:${normalized}`;
    if (global.crypto && global.crypto.subtle && typeof global.crypto.subtle.digest === "function") {
      try {
        const digest = await global.crypto.subtle.digest("SHA-256", utf8ToBytes(message));
        return Array.from(new Uint8Array(digest))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      } catch (_) {
        // Fallback to sync implementation
      }
    }
    return sha256HexSync(message);
  }

  async function verifyDownloadCode(rawCode, allowedHashes, salt) {
    const activeSalt = typeof salt === "string" ? salt : privateConfig.salt;
    const set =
      allowedHashes instanceof Set
        ? allowedHashes
        : Array.isArray(allowedHashes)
          ? new Set(allowedHashes)
          : privateConfig.hashSet;
    if (!activeSalt || set.size === 0) {
      return { valid: false, configured: false, digest: "" };
    }
    const digest = await hashDownloadCode(rawCode, activeSalt);
    if (!digest) return { valid: false, configured: true, digest: "" };
    return { valid: set.has(digest), configured: true, digest };
  }

  function createDownloadGate(deps) {
    const { store, showToast } = deps;
    let verifiedInMemory = false;
    let pendingAction = null;

    const storageKey = privateConfig.salt ? `pxs_dl_proof_${privateConfig.salt.slice(0, 10)}` : "";

    const modal = typeof document !== "undefined" ? document.getElementById("download-code-modal") : null;
    const form = typeof document !== "undefined" ? document.getElementById("download-code-form") : null;
    const input = typeof document !== "undefined" ? document.getElementById("download-code-input") : null;
    const errorEl = typeof document !== "undefined" ? document.getElementById("download-code-error") : null;
    const submitBtn = typeof document !== "undefined" ? document.getElementById("btn-download-code-submit") : null;
    const cancelBtn = typeof document !== "undefined" ? document.getElementById("btn-download-code-cancel") : null;
    const closeBtn = typeof document !== "undefined" ? document.getElementById("btn-close-download-modal") : null;
    const titleEl = typeof document !== "undefined" ? document.getElementById("download-modal-title") : null;
    const descEl = typeof document !== "undefined" ? document.getElementById("download-modal-desc") : null;
    const qrImg = typeof document !== "undefined" ? document.getElementById("download-modal-qr") : null;
    const qrHintEl = typeof document !== "undefined" ? document.getElementById("download-modal-qr-hint") : null;
    const phoneEl = typeof document !== "undefined" ? document.getElementById("download-modal-phone") : null;
    const labelEl = typeof document !== "undefined" ? document.getElementById("download-code-label") : null;

    function hasConfiguredCodes() {
      return Boolean(privateConfig.salt && privateConfig.hashSet.size > 0);
    }

    function isAlreadyVerified() {
      if (!hasConfiguredCodes()) return false;
      if (verifiedInMemory) return true;
      try {
        const saved = storageKey && global.localStorage && global.localStorage.getItem(storageKey);
        if (saved && privateConfig.hashSet.has(saved)) {
          verifiedInMemory = true;
          return true;
        }
      } catch (_) {
        // Ignore storage errors
      }
      return false;
    }

    function markVerified(digest) {
      verifiedInMemory = true;
      try {
        if (storageKey && global.localStorage) {
          global.localStorage.setItem(storageKey, digest);
        }
      } catch (_) {
        // Ignore storage errors
      }
    }

    function getLang() {
      return store && typeof store.getLang === "function" ? store.getLang() : "zh";
    }

    function tr(key, arg) {
      return typeof NS.t === "function" ? NS.t(key, getLang(), arg) : key;
    }

    function syncModalCopy() {
      const gc = store && typeof store.getGlobalConfig === "function" ? store.getGlobalConfig() : {};
      if (titleEl) titleEl.textContent = tr("downloadModalTitle");
      if (descEl) descEl.textContent = tr("downloadModalDesc");
      if (qrImg && gc.qrCodeUrl) {
        qrImg.src = gc.qrCodeUrl;
        qrImg.alt = tr("qrAlt");
      }
      if (qrHintEl) qrHintEl.textContent = tr("downloadQrHint");
      if (phoneEl) {
        phoneEl.textContent = gc.phone ? tr("downloadPhoneLine", gc.phone) : "";
        phoneEl.hidden = !gc.phone;
      }
      if (labelEl) labelEl.textContent = tr("downloadCodeLabel");
      if (input) input.placeholder = tr("downloadCodePlaceholder");
      if (closeBtn) closeBtn.textContent = tr("downloadCloseBtn");
      if (cancelBtn) cancelBtn.textContent = tr("downloadCancelBtn");
      if (submitBtn) submitBtn.textContent = tr("downloadSubmitBtn");
    }

    function showError(msg) {
      if (!errorEl) return;
      errorEl.textContent = msg || "";
      errorEl.hidden = !msg;
    }

    function closeModal() {
      if (modal) modal.classList.remove("is-open");
      pendingAction = null;
      showError("");
    }

    function openModal(onUnlocked) {
      pendingAction = onUnlocked;
      syncModalCopy();
      showError(hasConfiguredCodes() ? "" : tr("downloadErrUnconfigured"));
      if (input) input.value = "";
      if (modal) modal.classList.add("is-open");
      if (input) {
        setTimeout(() => input.focus(), 40);
      }
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (cancelBtn) cancelBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    }
    if (typeof document !== "undefined") {
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
          closeModal();
        }
      });
    }

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!hasConfiguredCodes()) {
          showError(tr("downloadErrUnconfigured"));
          return;
        }
        const code = input ? input.value : "";
        if (!normalizeDownloadCode(code)) {
          showError(tr("downloadErrEmpty"));
          if (input) input.focus();
          return;
        }
        if (submitBtn) submitBtn.disabled = true;
        try {
          const result = await verifyDownloadCode(code);
          if (!result.valid) {
            showError(tr("downloadErrInvalid"));
            if (input) {
              input.select();
              input.focus();
            }
            return;
          }
          markVerified(result.digest);
          const next = pendingAction;
          closeModal();
          if (typeof showToast === "function") showToast(tr("downloadVerifiedToast"));
          if (typeof next === "function") next();
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }

    function requestExport(onAllowed) {
      if (isAlreadyVerified()) {
        if (typeof onAllowed === "function") onAllowed();
        return;
      }
      if (!modal) return;
      openModal(onAllowed);
    }

    return {
      requestExport,
      isAlreadyVerified,
      hasConfiguredCodes,
      closeModal
    };
  }

  NS.normalizeDownloadCode = normalizeDownloadCode;
  NS.sha256HexSync = sha256HexSync;
  NS.hashDownloadCode = hashDownloadCode;
  NS.verifyDownloadCode = verifyDownloadCode;
  NS.createDownloadGate = createDownloadGate;
});
