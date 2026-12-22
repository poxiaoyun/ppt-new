/* ==========================================================================
   零依赖原生 Node.js 前后台与版本管理服务 (server/index.mjs)
   职责：托管前台(/)、后台(/admin)、白名单静态资源与公开/鉴权版本管理 API
   ========================================================================== */

import fs from "node:fs";
import fsp from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createAuthService } from "./auth.mjs";
import { loadStateToolkit } from "./default-state-loader.mjs";
import { createRepository } from "./repository.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");

const MAX_JSON_BODY_BYTES = 16 * 1024 * 1024;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon"
};

const PUBLIC_STATIC_PREFIXES = ["css/", "js/", "assets/"];

function sendJson(res, status, data, extraHeaders) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...(extraHeaders || {})
  });
  res.end(body);
}

async function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > MAX_JSON_BODY_BYTES) {
        const err = new Error("请求体超出大小限制");
        err.status = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch (_) {
        const err = new Error("请求体 JSON 格式无效");
        err.status = 400;
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function isSameOriginMutation(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  const host = req.headers.host;
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch (_) {
    return false;
  }
}

async function serveFile(res, absPath, cacheControl) {
  try {
    const stat = await fsp.stat(absPath);
    if (!stat.isFile()) {
      sendJson(res, 404, { error: "Not Found" });
      return;
    }
    const ext = path.extname(absPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    res.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": stat.size,
      "Cache-Control": cacheControl || "no-cache",
      "X-Content-Type-Options": "nosniff"
    });
    fs.createReadStream(absPath).pipe(res);
  } catch (err) {
    if (err && err.code === "ENOENT") {
      sendJson(res, 404, { error: "Not Found" });
      return;
    }
    sendJson(res, 500, { error: "文件读取失败" });
  }
}

function resolvePublicStaticFile(projectRoot, pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch (_) {
    return null;
  }
  const rel = decoded.replace(/^\/+/, "");
  if (!PUBLIC_STATIC_PREFIXES.some((p) => rel.startsWith(p))) {
    return null;
  }
  const abs = path.resolve(projectRoot, rel);
  if (!abs.startsWith(projectRoot + path.sep)) {
    return null;
  }
  return abs;
}

export async function createAppServer(options) {
  const projectRoot = path.resolve(options.projectRoot || PROJECT_ROOT);
  const dataDir = path.resolve(options.dataDir || path.join(projectRoot, "data"));
  const stateToolkit = loadStateToolkit(projectRoot);
  const auth = createAuthService({
    adminUser: options.adminUser,
    adminPass: options.adminPass,
    adminPassHash: options.adminPassHash,
    sessionSecret: options.sessionSecret,
    sessionTtlMs: options.sessionTtlMs,
    secureCookie: options.secureCookie,
    dataDir
  });
  const repo = createRepository({ dataDir, stateToolkit });
  await repo.ensureInitialized();

  function requireAdminSession(req, res) {
    const session = auth.getSession(req);
    if (!session) {
      sendJson(res, 401, { error: "请先登录管理后台" });
      return null;
    }
    return session;
  }

  async function handleApi(req, res, url) {
    const method = req.method || "GET";
    const pathname = url.pathname;

    if (method !== "GET" && method !== "HEAD" && !isSameOriginMutation(req)) {
      sendJson(res, 403, { error: "禁止跨站写请求" });
      return;
    }

    /* 1. 公开只读接口（前台用户侧） */
    if (method === "GET" && pathname === "/api/versions") {
      sendJson(res, 200, await repo.listPublicVersions());
      return;
    }

    const publicVersionMatch = pathname.match(/^\/api\/versions\/([^/]+)$/);
    if (method === "GET" && publicVersionMatch) {
      const ref = decodeURIComponent(publicVersionMatch[1]);
      sendJson(res, 200, await repo.getPublicVersion(ref));
      return;
    }

    /* 2. 后台鉴权接口 */
    if (method === "GET" && pathname === "/api/auth/me") {
      const session = auth.getSession(req);
      sendJson(res, 200, session ? { authenticated: true, username: session.username } : { authenticated: false });
      return;
    }

    if (method === "POST" && pathname === "/api/auth/login") {
      const body = await readJsonBody(req);
      const clientKey = req.socket.remoteAddress || "unknown";
      const result = auth.authenticate(body.username, body.password, clientKey);
      if (!result.ok) {
        sendJson(res, result.status, { error: result.error });
        return;
      }
      sendJson(
        res,
        200,
        { authenticated: true, username: result.username },
        { "Set-Cookie": auth.buildSessionCookie(result.token) }
      );
      return;
    }

    if (method === "POST" && pathname === "/api/auth/logout") {
      sendJson(res, 200, { authenticated: false }, { "Set-Cookie": auth.buildClearCookie() });
      return;
    }

    /* 3. 后台受保护管理接口 */
    if (pathname.startsWith("/api/admin/")) {
      const session = requireAdminSession(req, res);
      if (!session) return;

      if (pathname === "/api/admin/draft" && method === "GET") {
        sendJson(res, 200, await repo.getDraft());
        return;
      }

      if (pathname === "/api/admin/draft" && method === "PUT") {
        const body = await readJsonBody(req);
        if (!body || !body.state || typeof body.state !== "object") {
          sendJson(res, 400, { error: "缺少有效的草稿状态数据" });
          return;
        }
        sendJson(res, 200, await repo.saveDraft(body.state));
        return;
      }

      if (pathname === "/api/admin/versions" && method === "GET") {
        sendJson(res, 200, await repo.listAdminVersions());
        return;
      }

      if (pathname === "/api/admin/versions" && method === "POST") {
        const body = await readJsonBody(req);
        const created = await repo.publishVersion({
          version: body.version,
          summary: body.summary,
          setAsDefault: body.setAsDefault,
          visible: body.visible,
          state: body.state,
          publishedBy: session.username
        });
        sendJson(res, 201, created);
        return;
      }

      if (pathname === "/api/admin/uploads" && method === "POST") {
        const body = await readJsonBody(req);
        sendJson(res, 201, await repo.saveUploadedImage(body.dataUrl));
        return;
      }

      const restoreMatch = pathname.match(/^\/api\/admin\/versions\/([^/]+)\/restore-draft$/);
      if (restoreMatch && method === "POST") {
        const ref = decodeURIComponent(restoreMatch[1]);
        sendJson(res, 200, await repo.restoreVersionToDraft(ref));
        return;
      }

      const adminVersionMatch = pathname.match(/^\/api\/admin\/versions\/([^/]+)$/);
      if (adminVersionMatch) {
        const ref = decodeURIComponent(adminVersionMatch[1]);
        if (method === "GET") {
          sendJson(res, 200, await repo.getAdminVersion(ref));
          return;
        }
        if (method === "PATCH") {
          const body = await readJsonBody(req);
          sendJson(res, 200, await repo.updateVersion(ref, body || {}));
          return;
        }
        if (method === "DELETE") {
          sendJson(res, 200, await repo.deleteVersion(ref));
          return;
        }
      }
    }

    sendJson(res, 404, { error: "接口不存在" });
  }

  async function handleRequest(req, res) {
    try {
      const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
      const pathname = url.pathname;

      if (pathname.startsWith("/api/")) {
        await handleApi(req, res, url);
        return;
      }

      if (req.method !== "GET" && req.method !== "HEAD") {
        sendJson(res, 405, { error: "Method Not Allowed" });
        return;
      }

      if (pathname === "/" || pathname === "/index.html") {
        await serveFile(res, path.join(projectRoot, "index.html"), "no-cache");
        return;
      }

      if (pathname === "/admin" || pathname === "/admin/" || pathname === "/admin.html") {
        await serveFile(res, path.join(projectRoot, "admin.html"), "no-cache");
        return;
      }

      const uploadMatch = pathname.match(/^\/uploads\/([^/]+)$/);
      if (uploadMatch) {
        const absUpload = repo.resolveUploadPath(decodeURIComponent(uploadMatch[1]));
        if (!absUpload) {
          sendJson(res, 404, { error: "Not Found" });
          return;
        }
        await serveFile(res, absUpload, "public, max-age=31536000, immutable");
        return;
      }

      const staticFile = resolvePublicStaticFile(projectRoot, pathname);
      if (staticFile) {
        await serveFile(res, staticFile, "no-cache");
        return;
      }

      sendJson(res, 404, { error: "Not Found" });
    } catch (err) {
      const status = Number.isInteger(err && err.status) ? err.status : 500;
      const msg = status >= 500 ? "服务器内部错误" : err.message;
      if (status >= 500) console.error("[PXS server]", err);
      if (!res.headersSent) {
        sendJson(res, status, { error: msg });
      }
    }
  }

  const server = http.createServer(handleRequest);

  return { server, handleRequest, repo, auth };
}

async function startFromCli() {
  const port = Number(process.env.PORT || 8090);
  const host = process.env.HOST || "0.0.0.0";
  const { server } = await createAppServer({
    projectRoot: PROJECT_ROOT,
    dataDir: process.env.PXS_DATA_DIR || path.join(PROJECT_ROOT, "data"),
    adminUser: process.env.PXS_ADMIN_USER || "admin",
    adminPass: process.env.PXS_ADMIN_PASS,
    adminPassHash: process.env.PXS_ADMIN_PASS_HASH,
    sessionSecret: process.env.PXS_SESSION_SECRET,
    secureCookie: process.env.PXS_COOKIE_SECURE === "true"
  });

  server.listen(port, host, () => {
    console.log(`[PXS] Presentation Studio running at http://${host === "0.0.0.0" ? "127.0.0.1" : host}:${port}/`);
    console.log(`[PXS] Viewer: /    Admin: /admin`);
  });

  const shutdown = () => {
    server.close(() => process.exit(0));
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  startFromCli().catch((err) => {
    console.error(`[PXS] ${err.message}`);
    process.exit(1);
  });
}
