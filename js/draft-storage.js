/* ==========================================================================
   浏览器草稿持久化适配器 (draft-storage.js)
   职责：优先使用 IndexedDB 存储含高清截图的工作区草稿，不可用时自动降级 localStorage
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  const deepClone = NS.deepClone;

  const DB_NAME = "pxs_presentation_studio_v41";
  const DB_STORE = "workspace";
  const DRAFT_KEY = "active_workspace_v41";
  const LS_FALLBACK_KEY = "pxs_presentation_draft_v41";

  function openDraftDB() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          db.createObjectStore(DB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function withDraftStore(txMode, runOp) {
    const db = await openDraftDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, txMode);
      const store = tx.objectStore(DB_STORE);
      let reqResult;
      const req = runOp(store);
      if (txMode === "readonly" && req) {
        req.onsuccess = () => {
          reqResult = req.result || null;
        };
      }
      tx.oncomplete = () => {
        db.close();
        resolve(reqResult);
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error || new Error("IndexedDB transaction aborted"));
      };
    });
  }

  async function writeDraftStorage(state) {
    const payload = deepClone(state);
    try {
      await withDraftStore("readwrite", (store) => store.put(payload, DRAFT_KEY));
      return "indexeddb";
    } catch (_) {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(payload));
        return "localstorage";
      }
      return "memory";
    }
  }

  async function readDraftStorage() {
    try {
      const result = await withDraftStore("readonly", (store) => store.get(DRAFT_KEY));
      if (result) return result;
    } catch (_) {
      // Fall through to localStorage
    }
    if (typeof localStorage !== "undefined") {
      const raw = localStorage.getItem(LS_FALLBACK_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    }
    return null;
  }

  async function clearDraftStorage() {
    try {
      await withDraftStore("readwrite", (store) => store.delete(DRAFT_KEY));
    } catch (_) {
      // Ignore cleanup errors when IndexedDB is unavailable
    }
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(LS_FALLBACK_KEY);
    }
  }

  NS.draftStorage = {
    DB_NAME,
    DRAFT_KEY,
    LS_FALLBACK_KEY,
    write: writeDraftStorage,
    read: readDraftStorage,
    clear: clearDraftStorage
  };
});
