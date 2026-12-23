/* ==========================================================================
   前后台版本切换、后台登录门禁与发布管理控制器 (version-manager.js)
   职责：前台版本下拉与 ?v= 直链同步；后台登录校验、服务端草稿同步、发布与版本治理弹窗
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  const esc = NS.esc;

  function formatDateTime(isoStr) {
    if (!isoStr) return "-";
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return String(isoStr);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function suggestNextVersion(versions) {
    let best = null;
    for (const v of versions || []) {
      const m = String(v.version || "").match(/^v?(\d+)\.(\d+)\.(\d+)$/i);
      if (!m) continue;
      const tuple = [Number(m[1]), Number(m[2]), Number(m[3])];
      if (
        !best ||
        tuple[0] > best[0] ||
        (tuple[0] === best[0] && tuple[1] > best[1]) ||
        (tuple[0] === best[0] && tuple[1] === best[1] && tuple[2] > best[2])
      ) {
        best = tuple;
      }
    }
    if (!best) return "v2.0.1";
    return `v${best[0]}.${best[1]}.${best[2] + 1}`;
  }

  /* ========================================================================
     前台用户侧：公开版本选择器与 URL ?v= 参数同步
     ======================================================================== */
  function createViewerVersionBar(deps) {
    const { store, selectEl, onVersionApplied, showToast } = deps;
    let versions = [];
    let currentVersionId = "";

    function updateUrlQuery(versionLabel, isDefault) {
      if (typeof history === "undefined" || typeof URL === "undefined") return;
      try {
        const url = new URL(global.location.href);
        if (isDefault) {
          url.searchParams.delete("v");
        } else {
          url.searchParams.set("v", versionLabel);
        }
        history.replaceState(null, "", url.toString());
      } catch (_) {
        // Ignore non-HTTP URL schemes
      }
    }

    function renderSelect() {
      if (!selectEl) return;
      if (versions.length === 0) {
        selectEl.hidden = true;
        return;
      }
      const lang = typeof store.getLang === "function" ? store.getLang() : "zh";
      const prefix = typeof NS.t === "function" ? NS.t("versionPrefix", lang) : "版本：";
      const latestSuffix = typeof NS.t === "function" ? NS.t("versionLatestSuffix", lang) : "（最新）";
      selectEl.hidden = false;
      selectEl.innerHTML = versions
        .map(
          (v) =>
            `<option value="${esc(v.id)}" ${v.id === currentVersionId ? "selected" : ""}>${esc(prefix)}${esc(v.version)}${
              v.isDefault ? esc(latestSuffix) : ""
            }</option>`
        )
        .join("");
    }

    async function loadVersionByRef(ref, silent) {
      const payload = await NS.apiClient.getPublicVersion(ref);
      currentVersionId = payload.meta.id;
      store.replaceState(payload.state, "load-version", true);
      renderSelect();
      updateUrlQuery(payload.meta.version, payload.meta.isDefault);
      if (typeof onVersionApplied === "function") onVersionApplied(payload.meta);
      if (!silent) {
        showToast(`已切换至版本 ${payload.meta.version}`);
      }
    }

    async function bootstrap() {
      if (!NS.apiClient.isBackendAvailable()) {
        if (selectEl) selectEl.hidden = true;
        return false;
      }
      try {
        const data = await NS.apiClient.listPublicVersions();
        versions = Array.isArray(data.versions) ? data.versions : [];
        if (versions.length === 0) {
          if (selectEl) selectEl.hidden = true;
          return false;
        }
        const params = new URLSearchParams(global.location.search || "");
        const requested = params.get("v");
        let target = data.defaultVersionId || versions[0].id;

        if (requested) {
          const matched = versions.find(
            (v) => v.id === requested || v.version.toLowerCase() === requested.toLowerCase()
          );
          if (matched) {
            target = matched.id;
          } else {
            showToast(`版本「${requested}」不存在或已下架，已为您展示当前默认版本`);
          }
        }

        await loadVersionByRef(target, true);
        if (typeof store.subscribe === "function") {
          store.subscribe((_state, reason) => {
            if (reason === "lang-change") renderSelect();
          });
        }
        if (selectEl) {
          selectEl.addEventListener("change", async (e) => {
            try {
              await loadVersionByRef(e.target.value, false);
            } catch (err) {
              showToast((err && err.message) || "切换版本失败");
            }
          });
        }
        return true;
      } catch (_) {
        if (selectEl) selectEl.hidden = true;
        return false;
      }
    }

    return { bootstrap };
  }

  /* ========================================================================
     后台管理侧：登录门禁、服务端草稿同步、发布弹窗与版本管理弹窗
     ======================================================================== */
  function createAdminWorkspaceManager(deps) {
    const {
      store,
      flushInlineEdit,
      onAuthenticatedReady,
      onDraftReplaced,
      showToast
    } = deps;

    const els = {
      loginGate: document.getElementById("admin-login-gate"),
      loginForm: document.getElementById("admin-login-form"),
      loginUser: document.getElementById("login-username"),
      loginPass: document.getElementById("login-password"),
      loginError: document.getElementById("login-error"),
      loginSubmit: document.getElementById("btn-login-submit"),
      draftBadge: document.getElementById("admin-draft-status"),
      btnPublish: document.getElementById("btn-open-publish"),
      btnVersions: document.getElementById("btn-open-versions"),
      btnLogout: document.getElementById("btn-admin-logout"),
      publishModal: document.getElementById("publish-modal"),
      publishForm: document.getElementById("publish-form"),
      publishVersionInput: document.getElementById("publish-version-input"),
      publishSummaryInput: document.getElementById("publish-summary-input"),
      publishDefaultCheck: document.getElementById("publish-set-default"),
      publishVisibleCheck: document.getElementById("publish-set-visible"),
      publishError: document.getElementById("publish-error"),
      btnClosePublish: document.getElementById("btn-close-publish-modal"),
      btnCancelPublish: document.getElementById("btn-cancel-publish"),
      versionModal: document.getElementById("version-modal"),
      versionListBody: document.getElementById("version-modal-body"),
      btnCloseVersions: document.getElementById("btn-close-version-modal"),
      btnDoneVersions: document.getElementById("btn-done-version-modal")
    };

    let authenticated = false;
    let draftSaveTimer = null;
    let cachedVersions = [];
    let isBootstrappingDraft = false;

    function getStaticAuthConfig() {
      const cfg = global.__PXS_STATIC_ADMIN_AUTH__;
      if (cfg && typeof cfg === "object" && cfg.salt && cfg.hash) return cfg;
      return null;
    }

    function isStaticAdminMode() {
      return Boolean(getStaticAuthConfig() && !NS.apiClient.isBackendAvailable());
    }

    function getStaticSessionKey() {
      const cfg = getStaticAuthConfig();
      const suffix = cfg && cfg.hash ? String(cfg.hash).slice(0, 12) : "default";
      return `pxs_static_admin_session_${suffix}`;
    }

    function hexToBytes(hex) {
      const clean = String(hex || "").trim();
      const out = new Uint8Array(clean.length / 2);
      for (let i = 0; i < out.length; i++) {
        out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
      }
      return out;
    }

    function bytesToHex(bytes) {
      return Array.from(bytes)
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }

    function timingSafeEqualHex(a, b) {
      const sa = String(a || "").toLowerCase();
      const sb = String(b || "").toLowerCase();
      if (!sa || sa.length !== sb.length) return false;
      let diff = 0;
      for (let i = 0; i < sa.length; i++) {
        diff |= sa.charCodeAt(i) ^ sb.charCodeAt(i);
      }
      return diff === 0;
    }

    async function verifyStaticCredentials(username, password) {
      const cfg = getStaticAuthConfig();
      if (!cfg) return false;
      const expectedUser = String(cfg.username || "admin").trim();
      if (String(username || "").trim() !== expectedUser) return false;
      if (!global.crypto || !global.crypto.subtle) {
        throw new Error("当前浏览器环境不支持 Web Crypto，请通过 HTTPS 访问管理后台");
      }
      const enc = new TextEncoder();
      const baseKey = await global.crypto.subtle.importKey(
        "raw",
        enc.encode(String(password || "")),
        "PBKDF2",
        false,
        ["deriveBits"]
      );
      const bits = await global.crypto.subtle.deriveBits(
        {
          name: "PBKDF2",
          salt: hexToBytes(cfg.salt),
          iterations: Number(cfg.iterations) || 210000,
          hash: "SHA-256"
        },
        baseKey,
        256
      );
      return timingSafeEqualHex(bytesToHex(new Uint8Array(bits)), cfg.hash);
    }

    function setDraftStatus(text, isDirty) {
      if (!els.draftBadge) return;
      els.draftBadge.textContent = text;
      els.draftBadge.classList.toggle("is-dirty", Boolean(isDirty));
    }

    function showLoginGate(message) {
      authenticated = false;
      document.body.classList.add("is-login-required");
      if (els.loginGate) els.loginGate.classList.add("is-visible");
      if (els.loginError) {
        els.loginError.textContent = message || "";
        els.loginError.hidden = !message;
      }
      if (els.loginPass) els.loginPass.value = "";
      if (els.loginUser) els.loginUser.focus();
    }

    function hideLoginGate() {
      authenticated = true;
      document.body.classList.remove("is-login-required");
      if (els.loginGate) els.loginGate.classList.remove("is-visible");
      if (els.loginError) {
        els.loginError.textContent = "";
        els.loginError.hidden = true;
      }
    }

    async function saveDraftToServerNow() {
      if (!authenticated || !NS.apiClient.isBackendAvailable()) return;
      if (draftSaveTimer) {
        clearTimeout(draftSaveTimer);
        draftSaveTimer = null;
      }
      setDraftStatus("草稿保存中...", true);
      try {
        const res = await NS.apiClient.saveDraft(store.getState());
        const d = new Date(res.updatedAt);
        const hh = String(d.getHours()).padStart(2, "0");
        const mm = String(d.getMinutes()).padStart(2, "0");
        setDraftStatus(`草稿已保存 ${hh}:${mm}（未发布）`, true);
      } catch (err) {
        setDraftStatus("草稿保存失败", true);
        showToast((err && err.message) || "草稿保存失败");
      }
    }

    function onStoreMutated(reason) {
      if (!authenticated || isBootstrappingDraft || !NS.apiClient.isBackendAvailable()) return;
      if (reason === "load-draft" || reason === "load-embedded" || reason === "load-version") return;
      setDraftStatus("有未保存变更...", true);
      if (draftSaveTimer) clearTimeout(draftSaveTimer);
      draftSaveTimer = setTimeout(() => {
        saveDraftToServerNow().catch(() => {});
      }, 600);
    }

    async function loadServerDraftAndVersions() {
      isBootstrappingDraft = true;
      try {
        const [draft, verData] = await Promise.all([
          NS.apiClient.getDraft(),
          NS.apiClient.listAdminVersions()
        ]);
        cachedVersions = verData.versions || [];
        store.replaceState(draft.state, "load-draft", true);
        if (typeof onDraftReplaced === "function") onDraftReplaced();
        if (draft.hasUnpublishedChanges) {
          setDraftStatus(`存在未发布草稿（基于 ${draft.baseVersionLabel || "历史版"}）`, true);
        } else {
          setDraftStatus(`已同步 ${draft.baseVersionLabel || "最新版本"}`, false);
        }
      } finally {
        isBootstrappingDraft = false;
      }
    }

    function syncPublishCheckboxes() {
      if (!els.publishDefaultCheck || !els.publishVisibleCheck) return;
      if (els.publishDefaultCheck.checked) {
        els.publishVisibleCheck.checked = true;
        els.publishVisibleCheck.disabled = true;
      } else {
        els.publishVisibleCheck.disabled = false;
      }
    }

    async function openPublishModal() {
      flushInlineEdit();
      try {
        const verData = await NS.apiClient.listAdminVersions();
        cachedVersions = verData.versions || [];
      } catch (_) {
        // Use cached list
      }
      if (els.publishVersionInput) els.publishVersionInput.value = suggestNextVersion(cachedVersions);
      if (els.publishSummaryInput) els.publishSummaryInput.value = "";
      if (els.publishDefaultCheck) els.publishDefaultCheck.checked = true;
      if (els.publishVisibleCheck) els.publishVisibleCheck.checked = true;
      syncPublishCheckboxes();
      if (els.publishError) {
        els.publishError.textContent = "";
        els.publishError.hidden = true;
      }
      if (els.publishModal) els.publishModal.classList.add("is-open");
      if (els.publishVersionInput) els.publishVersionInput.focus();
    }

    function closePublishModal() {
      if (els.publishModal) els.publishModal.classList.remove("is-open");
    }

    function renderVersionList() {
      if (!els.versionListBody) return;
      if (cachedVersions.length === 0) {
        els.versionListBody.innerHTML = `<div class="version-empty">暂无已发布版本</div>`;
        return;
      }
      els.versionListBody.innerHTML = cachedVersions
        .map((v) => {
          const shareUrl = `${global.location.origin}/?v=${encodeURIComponent(v.version)}`;
          return `
            <div class="version-row ${v.isDefault ? "is-default" : ""}" data-version-id="${esc(v.id)}">
              <div class="version-row-main">
                <div class="version-row-head">
                  <span class="version-code">${esc(v.version)}</span>
                  ${v.isDefault ? `<span class="version-tag is-default-tag">当前前台默认</span>` : ""}
                  <span class="version-tag ${v.visible ? "is-visible-tag" : "is-hidden-tag"}">${
                    v.visible ? "前台可见" : "已下架"
                  }</span>
                  <span class="version-time">${esc(formatDateTime(v.publishedAt))} · ${esc(v.publishedBy || "admin")}</span>
                </div>
                <div class="version-summary">${esc(v.summary || "无更新说明")}</div>
              </div>
              <div class="version-row-actions">
                ${
                  v.visible
                    ? `<button type="button" class="mini-btn" data-ver-action="copy-link" data-share-url="${esc(shareUrl)}">复制链接</button>`
                    : ""
                }
                ${
                  !v.isDefault
                    ? `<button type="button" class="mini-btn" data-ver-action="set-default" data-ver-id="${esc(v.id)}">设为默认</button>`
                    : ""
                }
                <button type="button" class="mini-btn" data-ver-action="toggle-visible" data-ver-id="${esc(v.id)}" data-next-visible="${
                  v.visible ? "0" : "1"
                }" ${v.isDefault ? "disabled" : ""}>${v.visible ? "下架" : "上架"}</button>
                <button type="button" class="mini-btn" data-ver-action="restore-draft" data-ver-id="${esc(v.id)}" data-ver-label="${esc(
                  v.version
                )}">恢复到草稿</button>
                <button type="button" class="mini-btn mini-btn-danger" data-ver-action="delete" data-ver-id="${esc(
                  v.id
                )}" data-ver-label="${esc(v.version)}" ${v.isDefault ? "disabled" : ""}>删除</button>
              </div>
            </div>
          `;
        })
        .join("");
    }

    async function refreshVersionModal() {
      const verData = await NS.apiClient.listAdminVersions();
      cachedVersions = verData.versions || [];
      renderVersionList();
    }

    async function openVersionModal() {
      flushInlineEdit();
      if (els.versionModal) els.versionModal.classList.add("is-open");
      if (els.versionListBody) els.versionListBody.innerHTML = `<div class="version-empty">加载版本列表中...</div>`;
      try {
        await refreshVersionModal();
      } catch (err) {
        showToast((err && err.message) || "获取版本列表失败");
      }
    }

    function closeVersionModal() {
      if (els.versionModal) els.versionModal.classList.remove("is-open");
    }

    function bindEvents() {
      if (els.loginForm) {
        els.loginForm.addEventListener("submit", async (e) => {
          e.preventDefault();
          const username = els.loginUser ? els.loginUser.value.trim() : "";
          const password = els.loginPass ? els.loginPass.value : "";
          if (els.loginSubmit) els.loginSubmit.disabled = true;
          try {
            if (isStaticAdminMode()) {
              const ok = await verifyStaticCredentials(username, password);
              if (!ok) {
                throw new Error("管理员账号或密码错误");
              }
              try {
                global.sessionStorage && global.sessionStorage.setItem(getStaticSessionKey(), "1");
              } catch (_) {
                // Ignore restricted sessionStorage
              }
              document.body.classList.add("is-static-admin");
              hideLoginGate();
              await store.loadSavedDraft().catch(() => {});
              setDraftStatus("静态本地模式（自动存本地）", false);
              if (typeof onAuthenticatedReady === "function") onAuthenticatedReady();
              showToast("登录成功（静态本地编辑模式，变更保存在当前浏览器）");
              return;
            }
            await NS.apiClient.login(username, password);
            hideLoginGate();
            await loadServerDraftAndVersions();
            if (typeof onAuthenticatedReady === "function") onAuthenticatedReady();
            showToast("登录成功，已载入最新服务端草稿");
          } catch (err) {
            if (els.loginError) {
              els.loginError.textContent = (err && err.message) || "登录失败";
              els.loginError.hidden = false;
            }
          } finally {
            if (els.loginSubmit) els.loginSubmit.disabled = false;
          }
        });
      }

      if (els.btnPublish) els.btnPublish.addEventListener("click", openPublishModal);
      if (els.btnClosePublish) els.btnClosePublish.addEventListener("click", closePublishModal);
      if (els.btnCancelPublish) els.btnCancelPublish.addEventListener("click", closePublishModal);
      if (els.publishModal) {
        els.publishModal.addEventListener("click", (e) => {
          if (e.target === els.publishModal) closePublishModal();
        });
      }
      if (els.publishDefaultCheck) {
        els.publishDefaultCheck.addEventListener("change", syncPublishCheckboxes);
      }

      if (els.publishForm) {
        els.publishForm.addEventListener("submit", async (e) => {
          e.preventDefault();
          flushInlineEdit();
          const version = els.publishVersionInput ? els.publishVersionInput.value.trim() : "";
          const summary = els.publishSummaryInput ? els.publishSummaryInput.value.trim() : "";
          const setAsDefault = els.publishDefaultCheck ? Boolean(els.publishDefaultCheck.checked) : true;
          const visible = els.publishVisibleCheck ? Boolean(els.publishVisibleCheck.checked) : true;

          try {
            const res = await NS.apiClient.publishVersion({
              version,
              summary,
              setAsDefault,
              visible,
              state: store.getState()
            });
            closePublishModal();
            setDraftStatus(`已发布 ${res.meta.version}`, false);
            showToast(`版本 ${res.meta.version} 已保存并发布`);
          } catch (err) {
            if (els.publishError) {
              els.publishError.textContent = (err && err.message) || "发布失败";
              els.publishError.hidden = false;
            }
          }
        });
      }

      if (els.btnVersions) els.btnVersions.addEventListener("click", openVersionModal);
      if (els.btnCloseVersions) els.btnCloseVersions.addEventListener("click", closeVersionModal);
      if (els.btnDoneVersions) els.btnDoneVersions.addEventListener("click", closeVersionModal);
      if (els.versionModal) {
        els.versionModal.addEventListener("click", (e) => {
          if (e.target === els.versionModal) closeVersionModal();
        });
      }

      if (els.versionListBody) {
        els.versionListBody.addEventListener("click", async (e) => {
          const btn = e.target.closest("[data-ver-action]");
          if (!btn) return;
          const action = btn.getAttribute("data-ver-action");
          const verId = btn.getAttribute("data-ver-id");
          const verLabel = btn.getAttribute("data-ver-label");

          try {
            if (action === "copy-link") {
              const url = btn.getAttribute("data-share-url");
              if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(url);
                showToast("已复制前台该版本直链");
              } else {
                global.prompt("请复制前台版本链接：", url);
              }
              return;
            }
            if (action === "set-default") {
              await NS.apiClient.updateVersion(verId, { setAsDefault: true });
              await refreshVersionModal();
              showToast("已切换前台默认展示版本");
              return;
            }
            if (action === "toggle-visible") {
              const nextVisible = btn.getAttribute("data-next-visible") === "1";
              await NS.apiClient.updateVersion(verId, { visible: nextVisible });
              await refreshVersionModal();
              showToast(nextVisible ? "版本已上架至前台" : "版本已从前台下架");
              return;
            }
            if (action === "restore-draft") {
              if (!global.confirm(`确认将历史版本「${verLabel}」恢复到当前编辑器草稿吗？当前未发布草稿将被覆盖（不影响前台线上版本）。`)) {
                return;
              }
              const restored = await NS.apiClient.restoreVersionToDraft(verId);
              isBootstrappingDraft = true;
              try {
                store.replaceState(restored.state, "load-draft", false);
                if (typeof onDraftReplaced === "function") onDraftReplaced();
              } finally {
                isBootstrappingDraft = false;
              }
              setDraftStatus(`已恢复 ${verLabel} 至草稿`, true);
              closeVersionModal();
              showToast(`已将 ${verLabel} 恢复到编辑器草稿`);
              return;
            }
            if (action === "delete") {
              if (!global.confirm(`确认永久删除历史版本「${verLabel}」及其快照吗？`)) return;
              await NS.apiClient.deleteVersion(verId);
              await refreshVersionModal();
              showToast(`已删除版本 ${verLabel}`);
            }
          } catch (err) {
            showToast((err && err.message) || "版本操作失败");
          }
        });
      }

      if (els.btnLogout) {
        els.btnLogout.addEventListener("click", async () => {
          flushInlineEdit();
          if (isStaticAdminMode()) {
            await store.saveDraftNow().catch(() => {});
            try {
              global.sessionStorage && global.sessionStorage.removeItem(getStaticSessionKey());
            } catch (_) {
              // Ignore
            }
            showLoginGate("您已安全退出管理后台");
            return;
          }
          await saveDraftToServerNow().catch(() => {});
          await NS.apiClient.logout().catch(() => {});
          showLoginGate("您已安全退出管理后台");
        });
      }
    }

    async function bootstrap() {
      bindEvents();
      NS.apiClient.setUnauthorizedHandler(() => {
        showLoginGate("登录状态已过期，请重新登录");
      });

      if (isStaticAdminMode()) {
        document.body.classList.add("is-static-admin");
        let restored = false;
        try {
          restored = Boolean(global.sessionStorage && global.sessionStorage.getItem(getStaticSessionKey()) === "1");
        } catch (_) {
          restored = false;
        }
        if (restored) {
          hideLoginGate();
          await store.loadSavedDraft().catch(() => {});
          setDraftStatus("静态本地模式（自动存本地）", false);
          if (typeof onAuthenticatedReady === "function") onAuthenticatedReady();
          return true;
        }
        showLoginGate("");
        return false;
      }

      if (!NS.apiClient.isBackendAvailable()) {
        hideLoginGate();
        setDraftStatus("离线本地模式", false);
        return false;
      }

      try {
        const me = await NS.apiClient.getAuthMe();
        if (me && me.authenticated) {
          hideLoginGate();
          await loadServerDraftAndVersions();
          if (typeof onAuthenticatedReady === "function") onAuthenticatedReady();
          return true;
        }
        showLoginGate("");
        return false;
      } catch (_) {
        showLoginGate("无法连接后台服务，请检查服务是否启动");
        return false;
      }
    }

    return {
      bootstrap,
      onStoreMutated,
      saveDraftToServerNow,
      isAuthenticated: () => authenticated
    };
  }

  NS.createViewerVersionBar = createViewerVersionBar;
  NS.createAdminWorkspaceManager = createAdminWorkspaceManager;
});
