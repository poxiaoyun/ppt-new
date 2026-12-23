import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  buildEncryptedPages,
  collectReferencedAssetPaths,
  decryptPayload,
  encryptPayload,
  parseIndexHtml
} from "../scripts/build-pages.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");

test("buildEncryptedPages 拒绝空密码且不提供硬编码默认密码", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "pxs-pages-empty-"));
  try {
    assert.throws(
      () => buildEncryptedPages({ projectRoot: PROJECT_ROOT, outDir: tmpDir, password: "" }),
      /缺少页面加密密码/
    );
    assert.throws(
      () => buildEncryptedPages({ projectRoot: PROJECT_ROOT, outDir: tmpDir, password: "   " }),
      /缺少页面加密密码/
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("encryptPayload / decryptPayload 与浏览器 Web Crypto PBKDF2+AES-GCM 100% 互通", async () => {
  const testPass = "test-only-dummy-pass-2026";
  const secretText = JSON.stringify({ hello: "破晓石 RUNE AI 2.0", count: 42 });
  const packed = encryptPayload(secretText, testPass, { iterations: 20000 });

  // Node 原生解密应成功
  const decrypted = decryptPayload(packed, testPass).toString("utf8");
  assert.equal(decrypted, secretText);

  // 错误密码必须触发 AES-GCM 认证失败
  assert.throws(() => decryptPayload(packed, "wrong-dummy-pass"));

  // 篡改密文必须触发 AES-GCM 认证失败
  const tampered = Buffer.from(packed);
  tampered[tampered.length - 1] ^= 0xff;
  assert.throws(() => decryptPayload(tampered, testPass));

  // 使用 Web Crypto SubtleCrypto（与 dist/index.html 浏览器端完全一致的算法）验证互通性
  const iterations = packed.readUInt32BE(4);
  const salt = packed.subarray(8, 24);
  const iv = packed.subarray(24, 36);
  const ciphertextWithTag = packed.subarray(36);

  const subtle = globalThis.crypto.subtle;
  const baseKey = await subtle.importKey(
    "raw",
    new TextEncoder().encode(testPass),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  const aesKey = await subtle.deriveKey(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );
  const plainBuf = await subtle.decrypt({ name: "AES-GCM", iv }, aesKey, ciphertextWithTag);
  assert.equal(new TextDecoder().decode(plainBuf), secretText);
});

test("buildEncryptedPages 生成密文产物、无明文泄露且解密后内容与资源完整", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "pxs-pages-build-"));
  const testPass = "test-only-dummy-pass-9876";
  try {
    const indexRaw = fs.readFileSync(path.join(PROJECT_ROOT, "index.html"), "utf8");
    const parsed = parseIndexHtml(indexRaw);
    assert.ok(parsed.cssFiles.length >= 6, "应解析出全部样式表");
    assert.ok(parsed.jsFiles.length >= 20, "应解析出全部脚本模块");

    const summary = buildEncryptedPages({
      projectRoot: PROJECT_ROOT,
      outDir: tmpDir,
      password: testPass,
      iterations: 20000
    });

    const files = fs.readdirSync(tmpDir).sort();
    assert.deepEqual(files, [".nojekyll", "index.html", "payload.enc"]);

    const gateHtml = fs.readFileSync(path.join(tmpDir, "index.html"), "utf8");
    const encBuf = fs.readFileSync(path.join(tmpDir, "payload.enc"));

    // 验证门禁页不含明文密码、不含管理员入口、不含正文数据
    assert.ok(!gateHtml.includes(testPass), "index.html 不得包含明文密码");
    assert.ok(!encBuf.includes(Buffer.from(testPass, "utf8")), "payload.enc 不得包含明文密码");
    assert.ok(!gateHtml.includes("四川某大型"), "index.html 不得泄露未加密的正文案例文案");
    assert.ok(gateHtml.includes(`./payload.enc?v=${summary.payloadHash}`), "应注入带哈希的 payload.enc 路径");

    // 验证解密后的完整结构
    const payload = JSON.parse(decryptPayload(encBuf, testPass).toString("utf8"));
    assert.equal(payload.version, 1);
    assert.equal(payload.state.pptPages.length, 26);
    assert.equal(payload.state.brochurePages.length, 11);
    assert.equal(payload.state.locales.en.pptPages.length, 26);
    assert.equal(payload.state.locales.en.brochurePages.length, 11);

    // 验证全部引用图片均已内联为 DataURL
    const expectedAssets = collectReferencedAssetPaths(payload.state);
    assert.ok(expectedAssets.length >= 15);
    for (const rel of expectedAssets) {
      assert.ok(
        typeof payload.assets[rel] === "string" && payload.assets[rel].startsWith("data:"),
        `缺少内联资源: ${rel}`
      );
    }

    // 验证 DOM 壳与打印/脚本结构完整
    assert.ok(payload.htmlBody.includes('id="canvas-area"'));
    assert.ok(payload.htmlBody.includes('id="print-mount"'));
    assert.ok(payload.htmlBody.includes('id="ws-toast"'));
    assert.ok(!/<script\b/i.test(payload.htmlBody), "htmlBody 不应残留 script 标签");
    assert.ok(!payload.htmlBody.includes('src="assets/brand/logo.svg"'), "topbar logo 应已内联为 DataURL");
    assert.ok(payload.css.includes("@media print"), "CSS 打包应包含打印规则");
    assert.ok(payload.js.includes("initStudio"), "JS 打包应包含 studio 启动逻辑");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
