/* ==========================================================================
   前后台轻量 HTTP API 客户端 (api-client.js)
   职责：封装公开版本只读接口与后台登录/草稿/发布/版本治理/图片上传接口，兼容离线只读降级
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  let unauthorizedHandler = null;

  function isBackendAvailable() {
    if (global.__PXS_READONLY_EXPORT__ || global.__PXS_STATIC_HOST__) return false;
    if (typeof location === "undefined") return false;
    return location.protocol === "http:" || location.protocol === "https:";
  }

  async function requestJson(url, options) {
    const opts = options || {};
    const headers = { ...(opts.headers || {}) };
    let body = opts.body;
    if (body !== undefined && typeof body !== "string") {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(body);
    }

    const resp = await fetch(url, {
      method: opts.method || "GET",
      credentials: "same-origin",
      headers,
      body
    });

    const contentType = resp.headers.get("content-type") || "";
    const data = contentType.includes("application/json") ? await resp.json().catch(() => ({})) : {};

    if (!resp.ok) {
      if (resp.status === 401 && !opts.skipAuthCallback && typeof unauthorizedHandler === "function") {
        unauthorizedHandler();
      }
      const err = new Error((data && data.error) || `请求失败 (${resp.status})`);
      err.status = resp.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  async function resolveUploadedImageUrl(file, useBackendUpload) {
    const dataUrl = await NS.readFileAsDataURL(file);
    if (!useBackendUpload || !isBackendAvailable()) {
      return dataUrl;
    }
    try {
      const uploaded = await requestJson("/api/admin/uploads", {
        method: "POST",
        body: { dataUrl }
      });
      return uploaded.url || dataUrl;
    } catch (_) {
      return dataUrl;
    }
  }

  NS.apiClient = {
    isBackendAvailable,
    setUnauthorizedHandler(fn) {
      unauthorizedHandler = typeof fn === "function" ? fn : null;
    },
    listPublicVersions() {
      return requestJson("/api/versions", { skipAuthCallback: true });
    },
    getPublicVersion(ref) {
      return requestJson(`/api/versions/${encodeURIComponent(ref)}`, { skipAuthCallback: true });
    },
    getAuthMe() {
      return requestJson("/api/auth/me", { skipAuthCallback: true });
    },
    login(username, password) {
      return requestJson("/api/auth/login", {
        method: "POST",
        body: { username, password },
        skipAuthCallback: true
      });
    },
    logout() {
      return requestJson("/api/auth/logout", { method: "POST", skipAuthCallback: true });
    },
    getDraft() {
      return requestJson("/api/admin/draft");
    },
    saveDraft(state) {
      return requestJson("/api/admin/draft", { method: "PUT", body: { state } });
    },
    listAdminVersions() {
      return requestJson("/api/admin/versions");
    },
    getAdminVersion(ref) {
      return requestJson(`/api/admin/versions/${encodeURIComponent(ref)}`);
    },
    publishVersion(payload) {
      return requestJson("/api/admin/versions", { method: "POST", body: payload });
    },
    updateVersion(id, patch) {
      return requestJson(`/api/admin/versions/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: patch
      });
    },
    restoreVersionToDraft(id) {
      return requestJson(`/api/admin/versions/${encodeURIComponent(id)}/restore-draft`, {
        method: "POST"
      });
    },
    deleteVersion(id) {
      return requestJson(`/api/admin/versions/${encodeURIComponent(id)}`, {
        method: "DELETE"
      });
    },
    uploadImage(dataUrl) {
      return requestJson("/api/admin/uploads", {
        method: "POST",
        body: { dataUrl }
      });
    },
    resolveUploadedImageUrl
  };
});
