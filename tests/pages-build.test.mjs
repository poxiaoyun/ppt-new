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
  verifyAdminPassword
} from "../scripts/build-pages.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");

function loadDownloadGateRuntime() {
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
    crypto: globalThis.crypto
  };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  const code = fs.readFileSync(path.join(PROJECT_ROOT, "js/download-gate.js"), "utf8");
  vm.runInContext(code, sandbox, { filename: "js/download-gate.js" });
  return sandbox.PXSPresentation;
}

test("download-gate 内置 20 个去重加盐 SHA-256 下载码哈希且纯 JS 与 Web Crypto 校验一致", async () => {
  const NS = loadDownloadGateRuntime();

  // 内置 20 个唯一有效的 64 位 SHA-256 哈希
  assert.equal(NS.DOWNLOAD_CODE_HASHES.length, 20);
  const unique = new Set(NS.DOWNLOAD_CODE_HASHES);
  assert.equal(unique.size, 20);
  for (const h of NS.DOWNLOAD_CODE_HASHES) {
    assert.match(h, /^[0-9a-f]{64}$/);
  }

  // 源码不含明文 PXS-XXXX-XXXX 下载码
  const src = fs.readFileSync(path.join(PROJECT_ROOT, "js/download-gate.js"), "utf8");
  assert.ok(!/PXS-[A-Z0-9]{4}-[A-Z0-9]{4}/.test(src), "js/download-gate.js 不得包含明文下载码");

  // 规范化与纯 JS SHA-256 / Node crypto / Web Crypto 三方一致性校验
  const dummyCode = "pxs-test-9999";
  const normalized = NS.normalizeDownloadCode("  pxs  test-9999 ");
  assert.equal(normalized, "PXSTEST9999");

  const expectedHash = crypto
    .createHash("sha256")
    .update(`${NS.DOWNLOAD_CODE_SALT}:${normalized}`)
    .digest("hex");
  assert.equal(NS.sha256HexSync(`${NS.DOWNLOAD_CODE_SALT}:${normalized}`), expectedHash);
  assert.equal(await NS.hashDownloadCode(dummyCode), expectedHash);

  // 允许大小写与空格差异，拒绝无效下载码
  const okRes = await NS.verifyDownloadCode(" pxs test 9999 ", [expectedHash]);
  assert.equal(okRes.valid, true);
  assert.equal(okRes.digest, expectedHash);

  const badRes = await NS.verifyDownloadCode("PXS-WRONG-CODE", [expectedHash]);
  assert.equal(badRes.valid, false);
});

test("buildStaticPages 拒绝空密码且不提供硬编码默认密码", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "pxs-pages-empty-"));
  try {
    assert.throws(
      () => buildStaticPages({ projectRoot: PROJECT_ROOT, outDir: tmpDir, password: "" }),
      /缺少管理员密码/
    );
    assert.throws(
      () => buildStaticPages({ projectRoot: PROJECT_ROOT, outDir: tmpDir, password: "   " }),
      /缺少管理员密码/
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

  // 模拟浏览器 admin.html 的 Web Crypto deriveBits 校验逻辑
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
  const browserHex = Buffer.from(bits).toString("hex");
  assert.equal(browserHex, record.hash);
});

test("buildStaticPages 生成匿名直看 index.html 与加盐哈希门禁 admin.html 且无明文密码泄露", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "pxs-pages-static-"));
  const testPass = "test-only-admin-pass-9876";
  try {
    const res = buildStaticPages({
      projectRoot: PROJECT_ROOT,
      outDir: tmpDir,
      password: testPass,
      iterations: 20000
    });

    assert.equal(res.adminUsername, "admin");
    const rootEntries = fs.readdirSync(tmpDir).sort();
    assert.deepEqual(rootEntries, [".nojekyll", "admin.html", "assets", "css", "index.html", "js"]);

    // 禁止输出服务端或敏感目录
    assert.equal(fs.existsSync(path.join(tmpDir, "server")), false);
    assert.equal(fs.existsSync(path.join(tmpDir, "payload.enc")), false);

    const viewerHtml = fs.readFileSync(path.join(tmpDir, "index.html"), "utf8");
    const adminHtml = fs.readFileSync(path.join(tmpDir, "admin.html"), "utf8");

    // 匿名查看页无登录门禁，包含静态宿主标记与下载码弹窗
    assert.ok(viewerHtml.includes("window.__PXS_STATIC_HOST__ = true;"));
    assert.ok(!viewerHtml.includes("__PXS_STATIC_ADMIN_AUTH__"));
    assert.ok(viewerHtml.includes('id="download-code-modal"'));
    assert.ok(viewerHtml.includes("js/download-gate.js"));

    // 管理员页注入 PBKDF2 校验记录且绝不含明文密码
    assert.ok(adminHtml.includes("window.__PXS_STATIC_HOST__ = true;"));
    assert.ok(adminHtml.includes("window.__PXS_STATIC_ADMIN_AUTH__ = "));
    assert.ok(!adminHtml.includes(testPass), "admin.html 不得包含明文密码");
    assert.ok(!viewerHtml.includes(testPass), "index.html 不得包含明文密码");
    assert.ok(adminHtml.includes('href="./"'), "admin.html 返回链接应兼容子路径部署");

    // 提取并验证 admin.html 注入的哈希记录
    const m = adminHtml.match(/window\.__PXS_STATIC_ADMIN_AUTH__ = (\{[^<]+\});/);
    assert.ok(m, "应能解析注入的 __PXS_STATIC_ADMIN_AUTH__");
    const injected = JSON.parse(m[1]);
    assert.equal(verifyAdminPassword(testPass, injected), true);
    assert.equal(verifyAdminPassword("bad-password", injected), false);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
