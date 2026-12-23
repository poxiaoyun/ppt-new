import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import {
  buildStaticPages,
  deriveAdminAuthRecord,
  deriveDownloadGateConfig,
  parseDownloadCodesList,
  verifyAdminPassword
} from "../scripts/build-pages.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");

function loadScriptInSandbox(relPath, preInject) {
  const sandbox = {
    console,
    TextEncoder,
    Uint8Array,
    Uint32Array,
    DataView,
    Array,
    Object,
    Set,
    String,
    Number,
    Boolean,
    Math,
    Promise,
    encodeURIComponent,
    crypto: globalThis.crypto,
    ...(preInject || {})
  };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  const code = fs.readFileSync(path.join(PROJECT_ROOT, relPath), "utf8");
  vm.runInContext(code, sandbox, { filename: relPath });
  return sandbox;
}

test("download-gate 源码不含任何下载码或哈希，消费注入配置后销毁全局变量并准确校验", async () => {
  const src = fs.readFileSync(path.join(PROJECT_ROOT, "js/download-gate.js"), "utf8");
  assert.ok(!/PXS-[A-Z0-9]{4}-[A-Z0-9]{4}/.test(src), "源码不得包含明文下载码");
  assert.ok(!/[0-9a-f]{64}/.test(src), "源码不得硬编码任何 64 位下载码哈希");

  // 1. 未注入配置时，校验必须安全关闭（fail-closed）
  const unconfiguredBox = loadScriptInSandbox("js/download-gate.js");
  const unconfiguredRes = await unconfiguredBox.PXSPresentation.verifyDownloadCode("PXS-TEST-0001");
  assert.equal(unconfiguredRes.configured, false);
  assert.equal(unconfiguredRes.valid, false);

  // 2. 注入构建期配置后，立即从 global 删除配置对象，且私有闭包可正确校验
  const dummyCodes = ["PXS-DEMO-1111", "PXS-DEMO-2222"];
  const cfg = deriveDownloadGateConfig(dummyCodes);
  const box = loadScriptInSandbox("js/download-gate.js", {
    __PXS_DOWNLOAD_GATE_CONFIG__: cfg
  });

  assert.equal(box.__PXS_DOWNLOAD_GATE_CONFIG__, undefined, "启动消费后必须从全局销毁配置对象");
  assert.equal(box.PXSPresentation.DOWNLOAD_CODE_HASHES, undefined, "不得向全局命名空间暴露哈希集");

  const NS = box.PXSPresentation;
  const ok1 = await NS.verifyDownloadCode(" pxs demo 1111 ");
  assert.equal(ok1.configured, true);
  assert.equal(ok1.valid, true);

  const ok2 = await NS.verifyDownloadCode("PXS-DEMO-2222");
  assert.equal(ok2.valid, true);

  const bad = await NS.verifyDownloadCode("PXS-DEMO-9999");
  assert.equal(bad.configured, true);
  assert.equal(bad.valid, false);

  // 3. 验证纯 JS SHA-256 与 Node crypto 一致
  const expected = crypto.createHash("sha256").update(`${cfg.salt}:PXSDEMO1111`).digest("hex");
  assert.equal(NS.sha256HexSync(`${cfg.salt}:PXSDEMO1111`), expected);
});

test("content-guard 正确识别常见截图快捷键并生成转义安全的防泄密水印 SVG", () => {
  const box = loadScriptInSandbox("js/content-guard.js");
  const NS = box.PXSPresentation;

  assert.equal(NS.isScreenshotKeyEvent({ key: "PrintScreen" }), true);
  assert.equal(NS.isScreenshotKeyEvent({ key: "4", metaKey: true, shiftKey: true }), true);
  assert.equal(NS.isScreenshotKeyEvent({ key: "3", metaKey: true, shiftKey: true }), true);
  assert.equal(NS.isScreenshotKeyEvent({ key: "5", metaKey: true, shiftKey: true }), true);
  assert.equal(NS.isScreenshotKeyEvent({ key: "s", ctrlKey: true, shiftKey: true }), true);
  assert.equal(NS.isScreenshotKeyEvent({ key: "ArrowRight" }), false);
  assert.equal(NS.isScreenshotKeyEvent({ key: "c", metaKey: true }), false);

  const tile = NS.buildWatermarkSvgDataUrl("破晓石科技 <内部>", "2026-12-23 · S-ABCD1234");
  assert.ok(tile.startsWith('url("data:image/svg+xml;charset=utf-8,'));
  assert.ok(tile.includes("S-ABCD1234"));
  assert.ok(!tile.includes("<内部>"), "水印文案必须做 XML 转义");

  // 验证 @media print 默认锁死前台未授权打印
  const printCss = fs.readFileSync(path.join(PROJECT_ROOT, "css/print.css"), "utf8");
  assert.ok(printCss.includes('body[data-app-role="viewer"]:not(.is-export-authorized) #print-mount'));
  assert.ok(printCss.includes("#print-blocked-notice"));
});

test("buildStaticPages 缺少管理员密码或下载码 Secret 时均拒绝构建", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "pxs-pages-empty-"));
  try {
    assert.throws(
      () =>
        buildStaticPages({
          projectRoot: PROJECT_ROOT,
          outDir: tmpDir,
          password: "",
          downloadCodes: "PXS-TEST-1111"
        }),
      /缺少管理员密码/
    );
    assert.throws(
      () =>
        buildStaticPages({
          projectRoot: PROJECT_ROOT,
          outDir: tmpDir,
          password: "test-only-admin-pass",
          downloadCodes: ""
        }),
      /缺少有效下载码/
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("deriveAdminAuthRecord 与浏览器 Web Crypto PBKDF2-SHA256 100% 互通", async () => {
  const testPass = "test-only-admin-pass-2026";
  const record = deriveAdminAuthRecord(testPass, { username: "admin", iterations: 20000 });

  assert.equal(record.username, "admin");
  assert.equal(record.iterations, 20000);
  assert.match(record.salt, /^[0-9a-f]{32}$/);
  assert.match(record.hash, /^[0-9a-f]{64}$/);
  assert.equal(verifyAdminPassword(testPass, record), true);
  assert.equal(verifyAdminPassword("wrong-pass", record), false);

  const saltBytes = Uint8Array.from(Buffer.from(record.salt, "hex"));
  const baseKey = await globalThis.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(testPass),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await globalThis.crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: saltBytes, iterations: record.iterations, hash: "SHA-256" },
    baseKey,
    256
  );
  assert.equal(Buffer.from(bits).toString("hex"), record.hash);
});

test("buildStaticPages 从 Secret 注入随机盐下载码哈希与管理员 PBKDF2 哈希，且产物无任何明文泄露", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "pxs-pages-static-"));
  const testPass = "test-only-admin-pass-9876";
  const testCodes = ["PXS-MOCK-1001", "PXS-MOCK-1002", "PXS-MOCK-1003"];
  try {
    assert.deepEqual(
      parseDownloadCodesList("PXS-MOCK-1001, pxs mock 1002\nPXS-MOCK-1001\nPXS-MOCK-1003"),
      ["PXSMOCK1001", "PXSMOCK1002", "PXSMOCK1003"]
    );

    const res = buildStaticPages({
      projectRoot: PROJECT_ROOT,
      outDir: tmpDir,
      password: testPass,
      downloadCodes: testCodes.join("\n"),
      iterations: 20000
    });

    assert.equal(res.adminUsername, "admin");
    assert.equal(res.downloadCodeCount, 3);
    const rootEntries = fs.readdirSync(tmpDir).sort();
    assert.deepEqual(rootEntries, [".nojekyll", "admin.html", "assets", "css", "index.html", "js"]);

    const viewerHtml = fs.readFileSync(path.join(tmpDir, "index.html"), "utf8");
    const adminHtml = fs.readFileSync(path.join(tmpDir, "admin.html"), "utf8");

    // 产物不含明文密码与任何明文下载码
    assert.ok(!adminHtml.includes(testPass), "admin.html 不得包含明文密码");
    assert.ok(!viewerHtml.includes(testPass), "index.html 不得包含明文密码");
    for (const c of testCodes) {
      assert.ok(!viewerHtml.includes(c), `index.html 不得包含明文下载码 ${c}`);
      assert.ok(!adminHtml.includes(c), `admin.html 不得包含明文下载码 ${c}`);
    }

    // 校验 index.html 注入的下载码配置与防绕过结构
    assert.ok(viewerHtml.includes("window.__PXS_DOWNLOAD_GATE_CONFIG__ = "));
    assert.ok(viewerHtml.includes('id="print-blocked-notice"'));
    assert.ok(viewerHtml.includes("js/content-guard.js"));
    const dm = viewerHtml.match(/window\.__PXS_DOWNLOAD_GATE_CONFIG__ = (\{[^<]+\});/);
    assert.ok(dm, "应能解析注入的 __PXS_DOWNLOAD_GATE_CONFIG__");
    const injectedDl = JSON.parse(dm[1]);
    assert.equal(injectedDl.hashes.length, 3);
    assert.match(injectedDl.salt, /^[0-9a-f]{32}$/);

    // 端到端模拟浏览器运行 download-gate.js 校验构建产物中的配置
    const box = loadScriptInSandbox("js/download-gate.js", {
      __PXS_DOWNLOAD_GATE_CONFIG__: injectedDl
    });
    assert.equal((await box.PXSPresentation.verifyDownloadCode("pxs-mock-1002")).valid, true);
    assert.equal((await box.PXSPresentation.verifyDownloadCode("pxs-mock-9999")).valid, false);

    // 校验 admin.html 注入的 PBKDF2 配置
    const am = adminHtml.match(/window\.__PXS_STATIC_ADMIN_AUTH__ = (\{[^<]+\});/);
    assert.ok(am, "应能解析注入的 __PXS_STATIC_ADMIN_AUTH__");
    const injectedAdmin = JSON.parse(am[1]);
    assert.equal(verifyAdminPassword(testPass, injectedAdmin), true);
    assert.equal(verifyAdminPassword("bad-password", injectedAdmin), false);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
