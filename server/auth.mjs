/* ==========================================================================
   后台身份认证与会话签发模块 (server/auth.mjs)
   职责：scrypt 密码校验、HMAC-SHA256 HttpOnly Cookie 签发/验签与登录失败速率限制
   ========================================================================== */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const COOKIE_NAME = "pxs_admin_session";
const DEFAULT_SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 10;

function sha256Buffer(text) {
  return crypto.createHash("sha256").update(String(text || ""), "utf8").digest();
}

function safeEqualText(a, b) {
  return crypto.timingSafeEqual(sha256Buffer(a), sha256Buffer(b));
}

function parseCookies(cookieHeader) {
  const map = {};
  if (!cookieHeader) return map;
  for (const part of String(cookieHeader).split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) map[key] = decodeURIComponent(val);
  }
  return map;
}

function loadOrCreateSessionSecret(dataDir, envSecret) {
  if (envSecret && envSecret.trim().length >= 16) {
    return envSecret.trim();
  }
  fs.mkdirSync(dataDir, { recursive: true });
  const secretPath = path.join(dataDir, ".session-secret");
  if (fs.existsSync(secretPath)) {
    const existing = fs.readFileSync(secretPath, "utf8").trim();
    if (existing.length >= 32) return existing;
  }
  const generated = crypto.randomBytes(32).toString("hex");
  fs.writeFileSync(secretPath, generated, { mode: 0o600 });
  return generated;
}

function createPasswordVerifier(adminPass, adminPassHash) {
  if (adminPassHash && adminPassHash.startsWith("scrypt$")) {
    const parts = adminPassHash.split("$");
    if (parts.length !== 3) {
      throw new Error("PXS_ADMIN_PASS_HASH 格式无效，应为 scrypt$<saltHex>$<hashHex>");
    }
    const salt = Buffer.from(parts[1], "hex");
    const expected = Buffer.from(parts[2], "hex");
    return (candidate) => {
      const derived = crypto.scryptSync(String(candidate || ""), salt, expected.length);
      return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
    };
  }

  if (!adminPass || String(adminPass).trim().length === 0) {
    throw new Error("启动失败：必须通过环境变量 PXS_ADMIN_PASS（或 PXS_ADMIN_PASS_HASH）配置管理员密码");
  }

  const salt = crypto.randomBytes(16);
  const expected = crypto.scryptSync(String(adminPass), salt, 32);
  return (candidate) => {
    const derived = crypto.scryptSync(String(candidate || ""), salt, 32);
    return crypto.timingSafeEqual(derived, expected);
  };
}

export function createAuthService(opts) {
  const adminUser = String(opts.adminUser || "admin").trim() || "admin";
  const verifyPassword = createPasswordVerifier(opts.adminPass, opts.adminPassHash);
  const secret = loadOrCreateSessionSecret(opts.dataDir, opts.sessionSecret);
  const ttlMs = Number(opts.sessionTtlMs) > 0 ? Number(opts.sessionTtlMs) : DEFAULT_SESSION_TTL_MS;
  const secureCookie = Boolean(opts.secureCookie);
  const failureMap = new Map();

  function signPayload(payloadBase64) {
    return crypto.createHmac("sha256", secret).update(payloadBase64).digest("base64url");
  }

  function createSessionToken(username) {
    const payload = {
      u: username,
      exp: Date.now() + ttlMs,
      jti: crypto.randomBytes(8).toString("hex")
    };
    const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
    return `${encoded}.${signPayload(encoded)}`;
  }

  function verifySessionToken(token) {
    if (!token || typeof token !== "string") return null;
    const dotIdx = token.indexOf(".");
    if (dotIdx <= 0) return null;
    const encoded = token.slice(0, dotIdx);
    const sig = token.slice(dotIdx + 1);
    const expectedSig = signPayload(encoded);
    if (sig.length !== expectedSig.length) return null;
    if (!crypto.timingSafeEqual(Buffer.from(sig, "utf8"), Buffer.from(expectedSig, "utf8"))) {
      return null;
    }
    try {
      const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
      if (!payload || typeof payload.u !== "string" || typeof payload.exp !== "number") return null;
      if (Date.now() > payload.exp) return null;
      return { username: payload.u, expiresAt: payload.exp };
    } catch (_) {
      return null;
    }
  }

  function isRateLimited(clientKey) {
    const now = Date.now();
    const list = (failureMap.get(clientKey) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (list.length === 0) {
      failureMap.delete(clientKey);
      return false;
    }
    failureMap.set(clientKey, list);
    return list.length >= RATE_LIMIT_MAX_ATTEMPTS;
  }

  function recordFailure(clientKey) {
    const now = Date.now();
    const list = (failureMap.get(clientKey) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    list.push(now);
    failureMap.set(clientKey, list);
  }

  function clearFailures(clientKey) {
    failureMap.delete(clientKey);
  }

  function authenticate(username, password, clientKey) {
    if (isRateLimited(clientKey)) {
      return { ok: false, status: 429, error: "登录尝试过于频繁，请 1 分钟后再试" };
    }
    const userOk = safeEqualText(String(username || "").trim(), adminUser);
    const passOk = verifyPassword(password);
    if (!userOk || !passOk) {
      recordFailure(clientKey);
      return { ok: false, status: 401, error: "用户名或密码错误" };
    }
    clearFailures(clientKey);
    const token = createSessionToken(adminUser);
    return { ok: true, username: adminUser, token };
  }

  function getSession(req) {
    const cookies = parseCookies(req.headers.cookie);
    return verifySessionToken(cookies[COOKIE_NAME]);
  }

  function buildSessionCookie(token) {
    const maxAgeSec = Math.floor(ttlMs / 1000);
    const parts = [
      `${COOKIE_NAME}=${encodeURIComponent(token)}`,
      "Path=/",
      "HttpOnly",
      "SameSite=Lax",
      `Max-Age=${maxAgeSec}`
    ];
    if (secureCookie) parts.push("Secure");
    return parts.join("; ");
  }

  function buildClearCookie() {
    const parts = [
      `${COOKIE_NAME}=`,
      "Path=/",
      "HttpOnly",
      "SameSite=Lax",
      "Max-Age=0"
    ];
    if (secureCookie) parts.push("Secure");
    return parts.join("; ");
  }

  return {
    authenticate,
    getSession,
    buildSessionCookie,
    buildClearCookie
  };
}
