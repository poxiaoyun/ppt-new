import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Readable, Writable } from "node:stream";
import { fileURLToPath } from "node:url";
import { createAppServer } from "../server/index.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

async function createTestApp() {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "pxs-studio-test-"));
  const { handleRequest } = await createAppServer({
    projectRoot: ROOT,
    dataDir,
    adminUser: "admin",
    adminPass: "test-pass-2026"
  });

  function request(urlPath, opts) {
    const options = opts || {};
    const method = options.method || "GET";
    const headers = { host: "127.0.0.1:8090" };
    for (const [k, v] of Object.entries(options.headers || {})) {
      headers[k.toLowerCase()] = v;
    }
    const rawBody = options.body !== undefined ? Buffer.from(String(options.body), "utf8") : null;
    const req = Readable.from(rawBody ? [rawBody] : []);
    req.method = method;
    req.url = urlPath;
    req.headers = headers;
    req.socket = { remoteAddress: "127.0.0.1" };

    return new Promise((resolve, reject) => {
      const chunks = [];
      let statusCode = 200;
      const resHeaders = {};
      const res = new Writable({
        write(chunk, _enc, cb) {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          cb();
        }
      });
      res.headersSent = false;
      res.writeHead = (code, hdrs) => {
        statusCode = code;
        res.headersSent = true;
        for (const [k, v] of Object.entries(hdrs || {})) {
          resHeaders[k.toLowerCase()] = v;
        }
        return res;
      };
      res.on("finish", () => {
        const buf = Buffer.concat(chunks);
        resolve({
          status: statusCode,
          headers: {
            get(name) {
              return resHeaders[String(name).toLowerCase()] ?? null;
            }
          },
          text: async () => buf.toString("utf8"),
          json: async () => JSON.parse(buf.toString("utf8")),
          buffer: () => buf
        });
      });
      res.on("error", reject);
      Promise.resolve(handleRequest(req, res)).catch(reject);
    });
  }

  return {
    request,
    dataDir,
    close() {
      fs.rmSync(dataDir, { recursive: true, force: true });
    }
  };
}

function extractCookie(resp) {
  const setCookie = resp.headers.get("set-cookie");
  if (!setCookie) return "";
  return setCookie.split(";")[0];
}

test("启动安全检查：未配置 PXS_ADMIN_PASS 拒绝启动", async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "pxs-no-pass-"));
  try {
    await assert.rejects(
      () =>
        createAppServer({
          projectRoot: ROOT,
          dataDir,
          adminUser: "admin",
          adminPass: ""
        }),
      /PXS_ADMIN_PASS/
    );
  } finally {
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
});

test("前后台路由、静态白名单防护与鉴权门控", async () => {
  const app = await createTestApp();
  try {
    const viewerHtml = await (await app.request("/")).text();
    assert.ok(viewerHtml.includes('data-app-role="viewer"'));
    assert.equal(viewerHtml.includes("admin-login-gate"), false);

    const adminHtml = await (await app.request("/admin")).text();
    assert.ok(adminHtml.includes('data-app-role="admin"'));
    assert.ok(adminHtml.includes("admin-login-gate"));

    /* 禁止静态访问源码、数据目录与路径穿越 */
    for (const forbidden of [
      "/server/index.mjs",
      "/data/versions.json",
      "/tests/store-and-render.test.mjs",
      "/uploads/../versions.json",
      "/js/../server/auth.mjs"
    ]) {
      const r = await app.request(forbidden);
      assert.equal(r.status, 404, `敏感路径未被拦截: ${forbidden}`);
    }

    /* 未登录拦截所有后台接口 */
    const me = await (await app.request("/api/auth/me")).json();
    assert.equal(me.authenticated, false);

    for (const [method, url] of [
      ["GET", "/api/admin/draft"],
      ["PUT", "/api/admin/draft"],
      ["GET", "/api/admin/versions"],
      ["POST", "/api/admin/versions"],
      ["POST", "/api/admin/uploads"]
    ]) {
      const r = await app.request(url, { method });
      assert.equal(r.status, 401, `未鉴权 ${method} ${url} 应返回 401`);
    }

    /* 伪造 Cookie 返回 401 */
    const forged = await app.request("/api/admin/draft", {
      headers: { Cookie: "pxs_admin_session=forged.signature" }
    });
    assert.equal(forged.status, 401);

    /* 错误密码登录失败 */
    const badLogin = await app.request("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "admin", password: "wrong" })
    });
    assert.equal(badLogin.status, 401);

    /* 跨站 Origin 写请求拦截 */
    const csrfResp = await app.request("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: "https://evil.example.com" },
      body: JSON.stringify({ username: "admin", password: "test-pass-2026" })
    });
    assert.equal(csrfResp.status, 403);
  } finally {
    app.close();
  }
});

test("草稿与前台隔离、发布不可变版本、上下架可见性、回滚与删除保护闭环", async () => {
  const app = await createTestApp();
  try {
    /* 1. 首次启动自动初始化基线 v2.0.0 */
    const pubInit = await (await app.request("/api/versions")).json();
    assert.equal(pubInit.versions.length, 1);
    assert.equal(pubInit.versions[0].version, "v2.0.0");
    assert.equal(pubInit.versions[0].isDefault, true);
    const v0Id = pubInit.versions[0].id;

    /* 2. 管理员登录 */
    const loginResp = await app.request("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "admin", password: "test-pass-2026" })
    });
    assert.equal(loginResp.status, 200);
    const cookie = extractCookie(loginResp);
    assert.ok(cookie.startsWith("pxs_admin_session="));

    /* 3. 修改并保存草稿，验证不影响前台线上 v2.0.0 */
    const draft0 = await (await app.request("/api/admin/draft", { headers: { Cookie: cookie } })).json();
    const modified = structuredClone(draft0.state);
    modified.globalConfig.brandName = "草稿验证品牌";
    modified.pptPages[0].eyebrow = "RELEASE 2.0.1 DRAFT";

    const saveDraftResp = await app.request("/api/admin/draft", {
      method: "PUT",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ state: modified })
    });
    assert.equal(saveDraftResp.status, 200);

    const pubSnapDuringDraft = await (await app.request("/api/versions/v2.0.0")).json();
    assert.equal(pubSnapDuringDraft.state.globalConfig.brandName, "破晓石科技");

    /* 4. 发布 v2.0.1 并设为默认版 */
    const pubResp = await app.request("/api/admin/versions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({
        version: "v2.0.1",
        summary: "测试新版品牌与眉标更新",
        setAsDefault: true,
        visible: true,
        state: modified
      })
    });
    assert.equal(pubResp.status, 201);
    const v1 = (await pubResp.json()).meta;
    assert.equal(v1.version, "v2.0.1");
    assert.equal(v1.isDefault, true);

    /* 重复版本号返回 409 */
    const dupResp = await app.request("/api/admin/versions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ version: "v2.0.1", summary: "重复", state: modified })
    });
    assert.equal(dupResp.status, 409);

    /* 前台默认已切到 v2.0.1，且 v2.0.0 快照不可变 */
    const pubAfter = await (await app.request("/api/versions")).json();
    assert.equal(pubAfter.defaultVersionId, v1.id);
    assert.equal(pubAfter.versions.length, 2);
    const snap1 = await (await app.request("/api/versions/v2.0.1")).json();
    const snap0 = await (await app.request("/api/versions/v2.0.0")).json();
    assert.equal(snap1.state.globalConfig.brandName, "草稿验证品牌");
    assert.equal(snap0.state.globalConfig.brandName, "破晓石科技");

    /* 5. 默认版保护：禁止下架或删除当前默认版 */
    const hideDefaultResp = await app.request(`/api/admin/versions/${v1.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ visible: false })
    });
    assert.equal(hideDefaultResp.status, 400);

    const delDefaultResp = await app.request(`/api/admin/versions/${v1.id}`, {
      method: "DELETE",
      headers: { Cookie: cookie }
    });
    assert.equal(delDefaultResp.status, 400);

    /* 6. 下架非默认历史版 v2.0.0 → 前台不可见且 404，后台仍可查 */
    const hideOldResp = await app.request(`/api/admin/versions/${v0Id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ visible: false })
    });
    assert.equal(hideOldResp.status, 200);

    const pubListHidden = await (await app.request("/api/versions")).json();
    assert.equal(pubListHidden.versions.length, 1);
    const hiddenGet = await app.request("/api/versions/v2.0.0");
    assert.equal(hiddenGet.status, 404);
    const adminHiddenGet = await app.request(`/api/admin/versions/${v0Id}`, {
      headers: { Cookie: cookie }
    });
    assert.equal(adminHiddenGet.status, 200);

    /* 7. 回滚 v2.0.0 到草稿（不影响前台默认 v2.0.1） */
    const restoreResp = await app.request(`/api/admin/versions/${v0Id}/restore-draft`, {
      method: "POST",
      headers: { Cookie: cookie }
    });
    assert.equal(restoreResp.status, 200);
    const restoredDraft = await restoreResp.json();
    assert.equal(restoredDraft.state.globalConfig.brandName, "破晓石科技");

    const pubStillV1 = await (await app.request(`/api/versions/${v1.id}`)).json();
    assert.equal(pubStillV1.state.globalConfig.brandName, "草稿验证品牌");

    /* 8. 删除非默认历史版 */
    const delOldResp = await app.request(`/api/admin/versions/${v0Id}`, {
      method: "DELETE",
      headers: { Cookie: cookie }
    });
    assert.equal(delOldResp.status, 200);
    const adminListAfterDel = await (
      await app.request("/api/admin/versions", { headers: { Cookie: cookie } })
    ).json();
    assert.equal(adminListAfterDel.versions.length, 1);

    /* 9. 图片上传按哈希去重 & 恶意 SVG 拦截 */
    const pngBase64 =
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
    const up1 = await (
      await app.request("/api/admin/uploads", {
        method: "POST",
        headers: { "Content-Type": "application/json", Cookie: cookie },
        body: JSON.stringify({ dataUrl: pngBase64 })
      })
    ).json();
    const up2 = await (
      await app.request("/api/admin/uploads", {
        method: "POST",
        headers: { "Content-Type": "application/json", Cookie: cookie },
        body: JSON.stringify({ dataUrl: pngBase64 })
      })
    ).json();
    assert.equal(up1.url, up2.url);
    const imgResp = await app.request(up1.url);
    assert.equal(imgResp.status, 200);
    assert.equal(imgResp.headers.get("content-type"), "image/png");

    const unsafeSvg = await app.request("/api/admin/uploads", {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({
        dataUrl: `data:image/svg+xml;utf8,${encodeURIComponent("<svg><script>alert(1)</script></svg>")}`
      })
    });
    assert.equal(unsafeSvg.status, 400);

    /* 10. 登出后 Cookie 清除 */
    const logoutResp = await app.request("/api/auth/logout", {
      method: "POST",
      headers: { Cookie: cookie }
    });
    assert.equal(logoutResp.status, 200);
    assert.ok((logoutResp.headers.get("set-cookie") || "").includes("Max-Age=0"));
  } finally {
    app.close();
  }
});
