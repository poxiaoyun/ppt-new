/* ==========================================================================
   GitHub Pages 静态加密构建脚本 (scripts/build-pages.mjs)
   职责：零外部依赖，读取 index.html 与前端权威数据，将静态展示包（HTML/CSS/JS/状态/图片）
         使用 PBKDF2-SHA256 + AES-256-GCM 加密为 payload.enc，并生成独立访问门禁 index.html
   ========================================================================== */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadStateToolkit } from "../server/default-state-loader.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_PROJECT_ROOT = path.resolve(__dirname, "..");

export const PAYLOAD_MAGIC = Buffer.from("PXS1", "ascii");
export const DEFAULT_PBKDF2_ITERATIONS = 210000;
const SALT_BYTES = 16;
const IV_BYTES = 12;
const TAG_BYTES = 16;
const KEY_BYTES = 32;

const MIME_BY_EXT = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon"
};

function stripQuery(urlPath) {
  return String(urlPath || "").split("?")[0].split("#")[0].trim();
}

export function parseIndexHtml(html) {
  const cssFiles = [];
  const jsFiles = [];

  const linkRegex = /<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi;
  for (const match of html.matchAll(linkRegex)) {
    const hrefMatch = match[0].match(/\bhref=["']([^"']+)["']/i);
    if (hrefMatch) {
      const clean = stripQuery(hrefMatch[1]);
      if (clean && !/^https?:\/\//i.test(clean)) cssFiles.push(clean);
    }
  }

  const scriptRegex = /<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>\s*<\/script>/gi;
  for (const match of html.matchAll(scriptRegex)) {
    const clean = stripQuery(match[1]);
    if (clean && !/^https?:\/\//i.test(clean)) jsFiles.push(clean);
  }

  const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) {
    throw new Error("无法从 index.html 解析 <body> 内容");
  }
  const htmlBody = bodyMatch[1].replace(/<script\b[\s\S]*?<\/script>/gi, "").trim();

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : "RUNE AI 企业级智算平台 2.0";

  return { title, cssFiles, jsFiles, htmlBody };
}

function collectLocaleAssets(bundle, set) {
  if (!bundle || typeof bundle !== "object") return;
  const gc = bundle.globalConfig;
  if (gc) {
    if (gc.logoUrl) set.add(stripQuery(gc.logoUrl));
    if (gc.qrCodeUrl) set.add(stripQuery(gc.qrCodeUrl));
  }
  for (const listKey of ["pptPages", "brochurePages"]) {
    const pages = bundle[listKey];
    if (!Array.isArray(pages)) continue;
    for (const page of pages) {
      if (!page || typeof page !== "object") continue;
      if (page.media && page.media.imageUrl) {
        set.add(stripQuery(page.media.imageUrl));
      }
      if (Array.isArray(page.cards)) {
        for (const card of page.cards) {
          if (card && card.logoUrl) set.add(stripQuery(card.logoUrl));
        }
      }
      if (Array.isArray(page.partners)) {
        for (const partner of page.partners) {
          if (partner && partner.logoUrl) set.add(stripQuery(partner.logoUrl));
        }
      }
    }
  }
}

export function collectReferencedAssetPaths(state) {
  const set = new Set(["assets/brand/logo.svg"]);
  collectLocaleAssets(state, set);
  if (state && state.locales && state.locales.en) {
    collectLocaleAssets(state.locales.en, set);
  }
  return Array.from(set)
    .filter((rel) => rel && rel.startsWith("assets/"))
    .sort();
}

function fileToDataUrl(absPath) {
  const ext = path.extname(absPath).toLowerCase();
  const mime = MIME_BY_EXT[ext] || "application/octet-stream";
  const raw = fs.readFileSync(absPath);
  return `data:${mime};base64,${raw.toString("base64")}`;
}

export function encryptPayload(plaintext, password, options = {}) {
  if (typeof password !== "string" || password.length === 0) {
    throw new Error("加密密码不能为空（请配置环境变量 PXS_PAGES_PASS）");
  }
  const iterations = Number.isInteger(options.iterations) && options.iterations >= 10000
    ? options.iterations
    : DEFAULT_PBKDF2_ITERATIONS;
  const salt = options.salt || crypto.randomBytes(SALT_BYTES);
  const iv = options.iv || crypto.randomBytes(IV_BYTES);
  const plainBuf = Buffer.isBuffer(plaintext) ? plaintext : Buffer.from(String(plaintext), "utf8");

  const key = crypto.pbkdf2Sync(password, salt, iterations, KEY_BYTES, "sha256");
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(plainBuf), cipher.final()]);
  const authTag = cipher.getAuthTag();

  const header = Buffer.alloc(4 + 4);
  PAYLOAD_MAGIC.copy(header, 0);
  header.writeUInt32BE(iterations, 4);

  return Buffer.concat([header, salt, iv, encrypted, authTag]);
}

export function decryptPayload(packedBuffer, password) {
  if (!Buffer.isBuffer(packedBuffer) || packedBuffer.length < 4 + 4 + SALT_BYTES + IV_BYTES + TAG_BYTES) {
    throw new Error("密文格式无效或已损坏");
  }
  if (!packedBuffer.subarray(0, 4).equals(PAYLOAD_MAGIC)) {
    throw new Error("密文魔数不匹配");
  }
  const iterations = packedBuffer.readUInt32BE(4);
  if (iterations < 10000 || iterations > 5000000) {
    throw new Error("PBKDF2 迭代次数超出安全范围");
  }
  const saltOffset = 8;
  const ivOffset = saltOffset + SALT_BYTES;
  const dataOffset = ivOffset + IV_BYTES;
  const tagOffset = packedBuffer.length - TAG_BYTES;

  const salt = packedBuffer.subarray(saltOffset, ivOffset);
  const iv = packedBuffer.subarray(ivOffset, dataOffset);
  const ciphertext = packedBuffer.subarray(dataOffset, tagOffset);
  const authTag = packedBuffer.subarray(tagOffset);

  const key = crypto.pbkdf2Sync(password, salt, iterations, KEY_BYTES, "sha256");
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(authTag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]);
}

function renderGateHtml({ title, logoDataUrl, payloadHash }) {
  const safeTitle = title
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta name="robots" content="noindex, nofollow"/>
  <title>${safeTitle}</title>
  <link rel="icon" href="${logoDataUrl}" type="image/svg+xml"/>
  <style id="pxs-gate-style">
    *, *::before, *::after { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      height: 100%;
      font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", "Microsoft YaHei", sans-serif;
      color: #0F172A;
      background:
        radial-gradient(64% 58% at 88% 8%, rgba(97, 93, 255, 0.09) 0%, rgba(97, 93, 255, 0) 70%),
        radial-gradient(56% 52% at 10% 92%, rgba(70, 217, 235, 0.11) 0%, rgba(70, 217, 235, 0) 70%),
        #FFFFFF;
      -webkit-font-smoothing: antialiased;
    }
    .gate-wrap {
      min-height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .gate-card {
      width: 100%;
      max-width: 420px;
      background: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(12px);
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 36px 32px 30px;
      box-shadow: 0 20px 50px rgba(15, 23, 42, 0.06), 0 2px 6px rgba(15, 23, 42, 0.03);
    }
    .gate-pulse {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 22px;
    }
    .gate-pulse span:first-child {
      width: 22px;
      height: 4px;
      border-radius: 999px;
      background: #615DFF;
    }
    .gate-pulse span:last-child {
      width: 9px;
      height: 4px;
      border-radius: 999px;
      background: #46D9EB;
    }
    .gate-brand {
      display: flex;
      align-items: center;
      gap: 14px;
      margin-bottom: 24px;
    }
    .gate-logo {
      width: 34px;
      height: 34px;
      object-fit: contain;
      flex: 0 0 auto;
    }
    .gate-title {
      margin: 0;
      font-size: 19px;
      font-weight: 700;
      line-height: 1.3;
      color: #0F172A;
    }
    .gate-subtitle {
      margin: 4px 0 0;
      font-size: 13px;
      color: #64748B;
      line-height: 1.45;
    }
    .gate-field {
      margin-bottom: 16px;
    }
    .gate-label {
      display: block;
      font-size: 13px;
      font-weight: 600;
      color: #334155;
      margin-bottom: 8px;
    }
    .gate-input-wrap {
      position: relative;
      display: flex;
      align-items: center;
    }
    .gate-input {
      width: 100%;
      height: 42px;
      padding: 0 44px 0 14px;
      border: 1px solid #CBD5E1;
      border-radius: 10px;
      font-size: 15px;
      color: #0F172A;
      background: #FFFFFF;
      outline: none;
      transition: border-color 0.16s ease, box-shadow 0.16s ease;
    }
    .gate-input:focus {
      border-color: #615DFF;
      box-shadow: 0 0 0 3px rgba(97, 93, 255, 0.14);
    }
    .gate-toggle-vis {
      position: absolute;
      right: 6px;
      height: 30px;
      padding: 0 8px;
      border: none;
      background: transparent;
      color: #64748B;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      border-radius: 6px;
    }
    .gate-toggle-vis:hover {
      color: #0F172A;
      background: #F1F5F9;
    }
    .gate-error {
      margin: 0 0 14px;
      padding: 10px 12px;
      border-radius: 8px;
      background: #FEF2F2;
      border: 1px solid #FECACA;
      color: #B91C1C;
      font-size: 13px;
      line-height: 1.45;
    }
    .gate-btn {
      width: 100%;
      height: 42px;
      border: none;
      border-radius: 10px;
      background: linear-gradient(135deg, #615DFF 0%, #4F46E5 100%);
      color: #FFFFFF;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: opacity 0.16s ease, transform 0.12s ease;
    }
    .gate-btn:hover:not(:disabled) { opacity: 0.94; }
    .gate-btn:active:not(:disabled) { transform: translateY(0.5px); }
    .gate-btn:disabled {
      opacity: 0.62;
      cursor: wait;
    }
    .gate-footer {
      margin-top: 22px;
      padding-top: 16px;
      border-top: 1px solid #F1F5F9;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      color: #94A3B8;
    }
  </style>
</head>
<body>
  <main class="gate-wrap" id="pxs-gate-root">
    <section class="gate-card" aria-labelledby="gate-title">
      <div class="gate-pulse" aria-hidden="true"><span></span><span></span></div>
      <div class="gate-brand">
        <img class="gate-logo" src="${logoDataUrl}" alt="破晓石科技 Logo"/>
        <div>
          <h1 class="gate-title" id="gate-title">RUNE AI 企业级智算平台 2.0</h1>
          <p class="gate-subtitle" id="gate-subtitle">产品 PPT 与白皮书彩页 · 请输入访问密码</p>
        </div>
      </div>

      <form id="gate-form" novalidate>
        <div class="gate-field">
          <label class="gate-label" for="gate-password" id="gate-label">访问密码</label>
          <div class="gate-input-wrap">
            <input
              id="gate-password"
              class="gate-input"
              type="password"
              autocomplete="current-password"
              placeholder="请输入访问密码"
              required
              autofocus
            />
            <button type="button" id="gate-toggle-vis" class="gate-toggle-vis" aria-label="显示密码">显示</button>
          </div>
        </div>
        <p id="gate-error" class="gate-error" role="alert" hidden></p>
        <button type="submit" id="gate-submit" class="gate-btn">验证并进入展示</button>
      </form>

      <div class="gate-footer">
        <span id="gate-company">成都破晓石科技有限公司</span>
        <span>AES-256-GCM</span>
      </div>
    </section>
  </main>

  <script>
    (function () {
      "use strict";

      var PAYLOAD_URL = "./payload.enc?v=${payloadHash}";
      var SESSION_KEY_STORAGE = "pxs_pages_aes_key_${payloadHash}";
      var MAGIC = [80, 88, 83, 49]; // "PXS1"
      var isEn = /^en/i.test(new URLSearchParams(window.location.search).get("lang") || "");

      var copy = isEn
        ? {
            subtitle: "Product Deck & Whitepaper · Enter access password",
            label: "Access Password",
            placeholder: "Enter password",
            show: "Show",
            hide: "Hide",
            submit: "Unlock Presentation",
            unlocking: "Decrypting...",
            empty: "Please enter the access password.",
            wrong: "Incorrect password. Please try again.",
            insecure: "Web Crypto requires HTTPS to decrypt this page.",
            loadErr: "Failed to load encrypted bundle. Please refresh and try again.",
            company: "Chengdu Poxiaoshi Technology Co., Ltd."
          }
        : {
            subtitle: "产品 PPT 与白皮书彩页 · 请输入访问密码",
            label: "访问密码",
            placeholder: "请输入访问密码",
            show: "显示",
            hide: "隐藏",
            submit: "验证并进入展示",
            unlocking: "正在安全解密...",
            empty: "请输入访问密码。",
            wrong: "密码不正确，请重新输入。",
            insecure: "当前环境不支持 Web Crypto，请通过 HTTPS 访问。",
            loadErr: "加密展示包加载失败，请刷新页面重试。",
            company: "成都破晓石科技有限公司"
          };

      var form = document.getElementById("gate-form");
      var input = document.getElementById("gate-password");
      var toggleVis = document.getElementById("gate-toggle-vis");
      var errorEl = document.getElementById("gate-error");
      var submitBtn = document.getElementById("gate-submit");

      document.getElementById("gate-subtitle").textContent = copy.subtitle;
      document.getElementById("gate-label").textContent = copy.label;
      input.placeholder = copy.placeholder;
      toggleVis.textContent = copy.show;
      submitBtn.textContent = copy.submit;
      document.getElementById("gate-company").textContent = copy.company;

      toggleVis.addEventListener("click", function () {
        var showing = input.type === "text";
        input.type = showing ? "password" : "text";
        toggleVis.textContent = showing ? copy.show : copy.hide;
        input.focus();
      });

      function showError(msg) {
        errorEl.textContent = msg;
        errorEl.hidden = false;
      }

      function clearError() {
        errorEl.textContent = "";
        errorEl.hidden = true;
      }

      function setBusy(busy) {
        submitBtn.disabled = busy;
        input.disabled = busy;
        submitBtn.textContent = busy ? copy.unlocking : copy.submit;
      }

      var cachedPackedPromise = null;
      function fetchPackedPayload() {
        if (!cachedPackedPromise) {
          cachedPackedPromise = fetch(PAYLOAD_URL, { cache: "default" }).then(function (resp) {
            if (!resp.ok) throw new Error("HTTP " + resp.status);
            return resp.arrayBuffer();
          });
        }
        return cachedPackedPromise;
      }

      function parsePacked(arrayBuffer) {
        var bytes = new Uint8Array(arrayBuffer);
        if (bytes.length < 52) throw new Error("INVALID_PAYLOAD");
        for (var i = 0; i < 4; i++) {
          if (bytes[i] !== MAGIC[i]) throw new Error("INVALID_MAGIC");
        }
        var view = new DataView(arrayBuffer);
        var iterations = view.getUint32(4, false);
        var salt = bytes.slice(8, 24);
        var iv = bytes.slice(24, 36);
        var ciphertext = bytes.slice(36);
        return { iterations: iterations, salt: salt, iv: iv, ciphertext: ciphertext };
      }

      function bytesToBase64(uint8) {
        var bin = "";
        for (var i = 0; i < uint8.length; i++) bin += String.fromCharCode(uint8[i]);
        return btoa(bin);
      }

      function base64ToBytes(b64) {
        var bin = atob(b64);
        var out = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
        return out;
      }

      function deriveAesKey(password, salt, iterations) {
        var enc = new TextEncoder();
        return crypto.subtle
          .importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"])
          .then(function (baseKey) {
            return crypto.subtle.deriveKey(
              { name: "PBKDF2", salt: salt, iterations: iterations, hash: "SHA-256" },
              baseKey,
              { name: "AES-GCM", length: 256 },
              true,
              ["decrypt"]
            );
          });
      }

      function hydrateBundleAssets(bundle, assets) {
        if (!bundle || typeof bundle !== "object") return;
        function resolveUrl(u) {
          if (!u || typeof u !== "string") return u;
          var clean = u.split("?")[0].split("#")[0];
          return Object.prototype.hasOwnProperty.call(assets, clean) ? assets[clean] : u;
        }
        if (bundle.globalConfig) {
          bundle.globalConfig.logoUrl = resolveUrl(bundle.globalConfig.logoUrl);
          bundle.globalConfig.qrCodeUrl = resolveUrl(bundle.globalConfig.qrCodeUrl);
        }
        ["pptPages", "brochurePages"].forEach(function (listKey) {
          var pages = bundle[listKey];
          if (!Array.isArray(pages)) return;
          pages.forEach(function (page) {
            if (!page || typeof page !== "object") return;
            if (page.media && page.media.imageUrl) {
              page.media.imageUrl = resolveUrl(page.media.imageUrl);
            }
            if (Array.isArray(page.cards)) {
              page.cards.forEach(function (card) {
                if (card && card.logoUrl) card.logoUrl = resolveUrl(card.logoUrl);
              });
            }
            if (Array.isArray(page.partners)) {
              page.partners.forEach(function (pt) {
                if (pt && pt.logoUrl) pt.logoUrl = resolveUrl(pt.logoUrl);
              });
            }
          });
        });
      }

      function mountDecryptedApp(payload) {
        var assets = payload.assets || {};
        hydrateBundleAssets(payload.state, assets);
        if (payload.state && payload.state.locales && payload.state.locales.en) {
          hydrateBundleAssets(payload.state.locales.en, assets);
        }

        var gateStyle = document.getElementById("pxs-gate-style");
        if (gateStyle) gateStyle.remove();

        var appStyle = document.createElement("style");
        appStyle.id = "pxs-app-style";
        appStyle.textContent = payload.css || "";
        document.head.appendChild(appStyle);

        var printStyle = document.createElement("style");
        printStyle.id = "dynamic-print-style";
        document.head.appendChild(printStyle);

        document.body.className = "";
        document.body.setAttribute("data-app-role", "viewer");
        document.body.innerHTML = payload.htmlBody || "";

        var topbarLogo = document.getElementById("topbar-logo");
        if (topbarLogo && assets["assets/brand/logo.svg"]) {
          topbarLogo.src = assets["assets/brand/logo.svg"];
        }

        window.__PXS_READONLY_EXPORT__ = true;
        window.__PXS_EMBEDDED_STATE__ = payload.state;

        var script = document.createElement("script");
        script.textContent = payload.js || "";
        document.body.appendChild(script);
      }

      function decryptWithKey(packed, aesKey) {
        return crypto.subtle
          .decrypt({ name: "AES-GCM", iv: packed.iv }, aesKey, packed.ciphertext)
          .then(function (plainBuf) {
            var jsonText = new TextDecoder().decode(plainBuf);
            return JSON.parse(jsonText);
          });
      }

      function tryRestoreSession() {
        if (!window.crypto || !window.crypto.subtle) return;
        var savedB64 = null;
        try {
          savedB64 = sessionStorage.getItem(SESSION_KEY_STORAGE);
        } catch (_) {
          return;
        }
        if (!savedB64) return;
        setBusy(true);
        Promise.all([
          fetchPackedPayload().then(parsePacked),
          crypto.subtle.importKey("raw", base64ToBytes(savedB64), { name: "AES-GCM" }, false, ["decrypt"])
        ])
          .then(function (pair) {
            return decryptWithKey(pair[0], pair[1]);
          })
          .then(function (payload) {
            mountDecryptedApp(payload);
          })
          .catch(function () {
            try {
              sessionStorage.removeItem(SESSION_KEY_STORAGE);
            } catch (_) {}
            setBusy(false);
          });
      }

      form.addEventListener("submit", function (event) {
        event.preventDefault();
        clearError();
        if (!window.crypto || !window.crypto.subtle) {
          showError(copy.insecure);
          return;
        }
        var password = input.value;
        if (!password) {
          showError(copy.empty);
          input.focus();
          return;
        }
        setBusy(true);
        fetchPackedPayload()
          .then(parsePacked)
          .then(function (packed) {
            return deriveAesKey(password, packed.salt, packed.iterations).then(function (aesKey) {
              return decryptWithKey(packed, aesKey).then(function (payload) {
                return crypto.subtle
                  .exportKey("raw", aesKey)
                  .then(function (rawKey) {
                    try {
                      sessionStorage.setItem(SESSION_KEY_STORAGE, bytesToBase64(new Uint8Array(rawKey)));
                    } catch (_) {}
                  })
                  .catch(function () {})
                  .then(function () {
                    mountDecryptedApp(payload);
                  });
              });
            });
          })
          .catch(function (err) {
            setBusy(false);
            if (err && String(err.message || "").indexOf("HTTP ") === 0) {
              cachedPackedPromise = null;
              showError(copy.loadErr);
            } else {
              showError(copy.wrong);
              input.select();
              input.focus();
            }
          });
      });

      // Prefetch encrypted bundle in background so unlock is instant
      fetchPackedPayload().catch(function () {
        cachedPackedPromise = null;
      });
      tryRestoreSession();
    })();
  </script>
</body>
</html>
`;
}

export function buildEncryptedPages(options = {}) {
  const projectRoot = options.projectRoot || DEFAULT_PROJECT_ROOT;
  const outDir = options.outDir || path.join(projectRoot, "dist");
  const password = options.password;

  if (typeof password !== "string" || password.trim().length === 0) {
    throw new Error("缺少页面加密密码：请通过环境变量 PXS_PAGES_PASS 注入密码后再构建");
  }

  const indexHtmlRaw = fs.readFileSync(path.join(projectRoot, "index.html"), "utf8");
  const { title, cssFiles, jsFiles, htmlBody } = parseIndexHtml(indexHtmlRaw);

  const cssBundle = cssFiles
    .map((rel) => fs.readFileSync(path.join(projectRoot, rel), "utf8"))
    .join("\n\n");

  const jsBundle = jsFiles
    .map((rel) => fs.readFileSync(path.join(projectRoot, rel), "utf8"))
    .join("\n;\n");

  const toolkit = loadStateToolkit(projectRoot);
  const state = toolkit.createDefaultState();

  const assetPaths = collectReferencedAssetPaths(state);
  const assets = {};
  for (const rel of assetPaths) {
    const abs = path.join(projectRoot, rel);
    if (!fs.existsSync(abs)) {
      throw new Error(`引用的静态资源不存在: ${rel}`);
    }
    assets[rel] = fileToDataUrl(abs);
  }

  const logoDataUrl = assets["assets/brand/logo.svg"];
  const hydratedHtmlBody = htmlBody.replace(
    /(src=["'])assets\/brand\/logo\.svg(["'])/gi,
    `$1${logoDataUrl}$2`
  );

  const payloadObject = {
    version: 1,
    htmlBody: hydratedHtmlBody,
    css: cssBundle,
    js: jsBundle,
    state,
    assets
  };

  const plaintextBuf = Buffer.from(JSON.stringify(payloadObject), "utf8");
  const encryptedBuf = encryptPayload(plaintextBuf, password, {
    iterations: options.iterations
  });
  const payloadHash = crypto.createHash("sha256").update(encryptedBuf).digest("hex").slice(0, 12);

  const gateHtml = renderGateHtml({ title, logoDataUrl, payloadHash });

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), gateHtml, "utf8");
  fs.writeFileSync(path.join(outDir, "payload.enc"), encryptedBuf);
  fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");

  return {
    outDir,
    payloadHash,
    indexHtmlBytes: Buffer.byteLength(gateHtml, "utf8"),
    payloadEncBytes: encryptedBuf.length,
    assetCount: assetPaths.length,
    cssCount: cssFiles.length,
    jsCount: jsFiles.length
  };
}

function parseCliArgs(argv) {
  let outDir = path.join(DEFAULT_PROJECT_ROOT, "dist");
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--out" && argv[i + 1]) {
      outDir = path.resolve(argv[i + 1]);
      i += 1;
    }
  }
  return { outDir };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const { outDir } = parseCliArgs(process.argv.slice(2));
  const password = process.env.PXS_PAGES_PASS || "";
  if (!password.trim()) {
    console.error("错误：未设置环境变量 PXS_PAGES_PASS，拒绝构建未加密或无密码的 GitHub Pages 产物。");
    process.exit(1);
  }
  const result = buildEncryptedPages({
    projectRoot: DEFAULT_PROJECT_ROOT,
    outDir,
    password
  });
  console.log(
    `[build-pages] 构建完成 -> ${result.outDir} ` +
      `(index.html: ${(result.indexHtmlBytes / 1024).toFixed(1)} KB, ` +
      `payload.enc: ${(result.payloadEncBytes / 1024 / 1024).toFixed(2)} MB, ` +
      `CSS: ${result.cssCount}, JS: ${result.jsCount}, Assets: ${result.assetCount}, hash: ${result.payloadHash})`
  );
}
