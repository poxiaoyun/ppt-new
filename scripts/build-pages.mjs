/* ==========================================================================
   GitHub Pages 静态部署构建脚本 (scripts/build-pages.mjs)
   职责：零外部依赖，构建用于 GitHub Pages 的静态展示与管理包：
         - index.html：普通用户匿名浏览（PDF 导出受内置 20 个下载码哈希门禁保护）
         - admin.html：管理员编辑入口，构建期将 PXS_PAGES_PASS 派生为随机加盐 PBKDF2-SHA256 哈希注入，
                       产物中绝不含明文密码，登录后进入静态本地编辑模式
   ========================================================================== */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_PROJECT_ROOT = path.resolve(__dirname, "..");

export const DEFAULT_PBKDF2_ITERATIONS = 210000;
const SALT_BYTES = 16;
const KEY_BYTES = 32;
const STATIC_ASSET_DIRS = ["css", "js", "assets"];

export function deriveAdminAuthRecord(password, options = {}) {
  if (typeof password !== "string" || password.trim().length === 0) {
    throw new Error("缺少管理员密码：请通过环境变量 PXS_PAGES_PASS 注入密码后再构建");
  }
  const username = String(options.username || "admin").trim() || "admin";
  const iterations =
    Number.isInteger(options.iterations) && options.iterations >= 10000
      ? options.iterations
      : DEFAULT_PBKDF2_ITERATIONS;
  const saltBuf = options.salt
    ? Buffer.isBuffer(options.salt)
      ? options.salt
      : Buffer.from(String(options.salt), "hex")
    : crypto.randomBytes(SALT_BYTES);

  const hashBuf = crypto.pbkdf2Sync(password, saltBuf, iterations, KEY_BYTES, "sha256");

  return {
    username,
    iterations,
    salt: saltBuf.toString("hex"),
    hash: hashBuf.toString("hex")
  };
}

export function verifyAdminPassword(password, record) {
  if (!record || typeof record !== "object" || !record.salt || !record.hash) return false;
  const saltBuf = Buffer.from(String(record.salt), "hex");
  const expectedBuf = Buffer.from(String(record.hash), "hex");
  if (saltBuf.length === 0 || expectedBuf.length !== KEY_BYTES) return false;
  const actualBuf = crypto.pbkdf2Sync(
    String(password || ""),
    saltBuf,
    Number(record.iterations) || DEFAULT_PBKDF2_ITERATIONS,
    KEY_BYTES,
    "sha256"
  );
  return actualBuf.length === expectedBuf.length && crypto.timingSafeEqual(actualBuf, expectedBuf);
}

function injectHeadInlineScript(html, jsCode) {
  const tag = `  <script>${jsCode}</script>\n</head>`;
  if (!/<\/head>/i.test(html)) {
    throw new Error("HTML 缺少 </head> 闭合标签，无法注入静态宿主配置");
  }
  return html.replace(/<\/head>/i, tag);
}

export function buildStaticPages(options = {}) {
  const projectRoot = options.projectRoot || DEFAULT_PROJECT_ROOT;
  const outDir = options.outDir || path.join(projectRoot, "dist");
  const password = options.password;

  const authRecord = deriveAdminAuthRecord(password, {
    username: options.username || "admin",
    iterations: options.iterations
  });

  const indexRaw = fs.readFileSync(path.join(projectRoot, "index.html"), "utf8");
  const adminRaw = fs.readFileSync(path.join(projectRoot, "admin.html"), "utf8");

  const viewerHtml = injectHeadInlineScript(indexRaw, `window.__PXS_STATIC_HOST__ = true;`);
  const safeAuthJson = JSON.stringify(authRecord).replace(/<\/script>/gi, "<\\/script>");
  const adminHtml = injectHeadInlineScript(
    adminRaw,
    `window.__PXS_STATIC_HOST__ = true; window.__PXS_STATIC_ADMIN_AUTH__ = ${safeAuthJson};`
  );

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  for (const dir of STATIC_ASSET_DIRS) {
    const srcDir = path.join(projectRoot, dir);
    if (!fs.existsSync(srcDir)) {
      throw new Error(`缺少静态资源目录: ${dir}`);
    }
    fs.cpSync(srcDir, path.join(outDir, dir), { recursive: true });
  }

  fs.writeFileSync(path.join(outDir, "index.html"), viewerHtml, "utf8");
  fs.writeFileSync(path.join(outDir, "admin.html"), adminHtml, "utf8");
  fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");

  return {
    outDir,
    adminUsername: authRecord.username,
    adminIterations: authRecord.iterations,
    staticDirs: STATIC_ASSET_DIRS.slice()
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
  const username = process.env.PXS_ADMIN_USER || "admin";
  if (!password.trim()) {
    console.error("错误：未设置环境变量 PXS_PAGES_PASS，拒绝构建缺少管理员口令校验的 GitHub Pages 产物。");
    process.exit(1);
  }
  const result = buildStaticPages({
    projectRoot: DEFAULT_PROJECT_ROOT,
    outDir,
    password,
    username
  });
  console.log(
    `[build-pages] 构建完成 -> ${result.outDir} ` +
      `(index.html 匿名浏览 + admin.html PBKDF2-SHA256 管理员登录, user: ${result.adminUsername}, dirs: ${result.staticDirs.join("/")})`
  );
}
