/* ==========================================================================
   单一状态源、命令变更、撤销栈与持久化/导出适配器 (store.js)
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  const DB_NAME = "pxs_presentation_studio_v27";
  const DB_STORE = "workspace";
  const DRAFT_KEY = "active_workspace_v27";
  const LS_FALLBACK_KEY = "pxs_presentation_draft_v27";
  const MAX_HISTORY = 40;

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function normalizeMedia(rawMedia) {
    const m = rawMedia && typeof rawMedia === "object" ? rawMedia : {};
    const validPositions = ["right", "left", "bottom", "top", "full", "background", "none"];
    const validFrames = ["browser", "card", "soft", "clean"];
    const ratioNum = Number(m.ratio);
    const zoomNum = Number(m.zoom);
    const fx = Number(m.focalX);
    const fy = Number(m.focalY);

    return {
      position: validPositions.includes(m.position) ? m.position : "right",
      ratio: Number.isFinite(ratioNum) ? Math.min(70, Math.max(28, ratioNum)) : 48,
      sourceType: m.sourceType === "image" ? "image" : "diagram",
      diagramId: typeof m.diagramId === "string" && m.diagramId ? m.diagramId : "three-engines-iso",
      imageUrl: typeof m.imageUrl === "string" ? m.imageUrl : "",
      fit: m.fit === "cover" ? "cover" : "contain",
      zoom: Number.isFinite(zoomNum) ? Math.min(180, Math.max(70, zoomNum)) : 100,
      focalX: Number.isFinite(fx) ? Math.min(100, Math.max(0, fx)) : 50,
      focalY: Number.isFinite(fy) ? Math.min(100, Math.max(0, fy)) : 50,
      frame: validFrames.includes(m.frame) ? m.frame : "clean",
      caption: typeof m.caption === "string" ? m.caption : ""
    };
  }

  function normalizePage(rawPage, index, mode) {
    const p = rawPage && typeof rawPage === "object" ? rawPage : {};
    const defaultLayout = mode === "brochure" ? "wp-standard-page" : "split-feature";
    const cols = Number(p.columns);

    return {
      id: typeof p.id === "string" && p.id ? p.id : uid(mode),
      chapter: typeof p.chapter === "string" && p.chapter ? p.chapter : "核心功能",
      eyebrow: typeof p.eyebrow === "string" ? p.eyebrow : `SECTION ${String(index + 1).padStart(2, "0")}`,
      useGlobalTitle: Boolean(p.useGlobalTitle),
      title: typeof p.title === "string" ? p.title : "未命名页面标题",
      subtitle: typeof p.subtitle === "string" ? p.subtitle : "",
      lead: typeof p.lead === "string" ? p.lead : "",
      layout: typeof p.layout === "string" && p.layout ? p.layout : defaultLayout,
      columns: [1, 2, 3, 4].includes(cols) ? cols : 2,
      accentTone: ["auto", "blue", "emerald", "violet", "amber", "clean"].includes(p.accentTone)
        ? p.accentTone
        : "auto",
      hidden: Boolean(p.hidden),
      metrics: Array.isArray(p.metrics)
        ? p.metrics.map((m, mi) => ({
            id: (m && m.id) || uid(`m${mi}`),
            value: String((m && m.value) ?? ""),
            label: String((m && m.label) ?? ""),
            note: String((m && m.note) ?? "")
          }))
        : [],
      cards: Array.isArray(p.cards)
        ? p.cards.map((c, ci) => ({
            id: (c && c.id) || uid(`c${ci}`),
            tag: String((c && c.tag) ?? ""),
            tone: ["blue", "emerald", "violet", "amber", "rose", "slate"].includes(c && c.tone)
              ? c.tone
              : "blue",
            logoUrl: String((c && c.logoUrl) ?? ""),
            logoFit: (c && c.logoFit) === "contain" ? "contain" : "full",
            title: String((c && c.title) ?? ""),
            body: String((c && c.body) ?? ""),
            kv: Array.isArray(c && c.kv)
              ? c.kv.map((pair) => ({
                  k: String((pair && pair.k) ?? ""),
                  v: String((pair && pair.v) ?? "")
                }))
              : [],
            bullets: Array.isArray(c && c.bullets) ? c.bullets.map((b) => String(b ?? "")) : []
          }))
        : [],
      table:
        p.table && Array.isArray(p.table.headers) && Array.isArray(p.table.rows)
          ? {
              headers: p.table.headers.map((h) => String(h ?? "")),
              highlightCol: Number.isInteger(p.table.highlightCol) ? p.table.highlightCol : -1,
              rows: p.table.rows.map((r) => (Array.isArray(r) ? r.map((cell) => String(cell ?? "")) : []))
            }
          : null,
      callout:
        p.callout && typeof p.callout === "object"
          ? {
              label: String(p.callout.label ?? "核心洞察"),
              text: String(p.callout.text ?? "")
            }
          : null,
      media: normalizeMedia(p.media)
    };
  }

  function normalizeState(rawState) {
    const base = NS.createDefaultState();
    if (!rawState || typeof rawState !== "object") {
      return base;
    }

    const gc = rawState.globalConfig && typeof rawState.globalConfig === "object" ? rawState.globalConfig : {};
    const cc = gc.customColors && typeof gc.customColors === "object" ? gc.customColors : {};

    const mergedGlobal = {
      ...base.globalConfig,
      ...gc,
      customColors: {
        ...base.globalConfig.customColors,
        ...cc
      }
    };

    const pptPages =
      Array.isArray(rawState.pptPages) && rawState.pptPages.length > 0
        ? rawState.pptPages.map((p, idx) => normalizePage(p, idx, "ppt"))
        : base.pptPages;

    const brochurePages =
      Array.isArray(rawState.brochurePages) && rawState.brochurePages.length > 0
        ? rawState.brochurePages.map((p, idx) => normalizePage(p, idx, "brochure"))
        : base.brochurePages;

    return {
      schemaVersion: 1,
      globalConfig: mergedGlobal,
      pptPages,
      brochurePages
    };
  }

  function setByPath(target, dotPath, value) {
    const parts = String(dotPath).split(".");
    let cur = target;
    for (let i = 0; i < parts.length - 1; i += 1) {
      const key = parts[i];
      const nextKey = parts[i + 1];
      const idx = Number(key);
      const prop = Number.isInteger(idx) && Array.isArray(cur) ? idx : key;
      if (cur[prop] == null || typeof cur[prop] !== "object") {
        cur[prop] = Number.isInteger(Number(nextKey)) ? [] : {};
      }
      cur = cur[prop];
    }
    const last = parts[parts.length - 1];
    const lastIdx = Number(last);
    if (Number.isInteger(lastIdx) && Array.isArray(cur)) {
      cur[lastIdx] = value;
    } else {
      cur[last] = value;
    }
  }

  /* IndexedDB 持久化适配器（支持多张高分辨率上传截图，规避 localStorage 5MB 上限） */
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

  async function writeDraftStorage(state) {
    const payload = deepClone(state);
    try {
      const db = await openDraftDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, "readwrite");
        tx.objectStore(DB_STORE).put(payload, DRAFT_KEY);
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = () => {
          db.close();
          reject(tx.error);
        };
      });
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
      const db = await openDraftDB();
      const result = await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, "readonly");
        const req = tx.objectStore(DB_STORE).get(DRAFT_KEY);
        req.onsuccess = () => {
          db.close();
          resolve(req.result || null);
        };
        req.onerror = () => {
          db.close();
          reject(req.error);
        };
      });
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
      const db = await openDraftDB();
      await new Promise((resolve) => {
        const tx = db.transaction(DB_STORE, "readwrite");
        tx.objectStore(DB_STORE).delete(DRAFT_KEY);
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = () => {
          db.close();
          resolve();
        };
      });
    } catch (_) {
      // Ignore
    }
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(LS_FALLBACK_KEY);
    }
  }

  function createStore(initialState) {
    let state = normalizeState(initialState);
    const past = [];
    const future = [];
    const listeners = new Set();
    let saveTimer = null;

    function getPagesKey(mode) {
      return mode === "brochure" ? "brochurePages" : "pptPages";
    }

    function notify(reason) {
      for (const fn of listeners) {
        fn(state, reason);
      }
    }

    function scheduleAutoSave() {
      if (global.__PXS_READONLY_EXPORT__) return;
      if (typeof setTimeout === "undefined") return;
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        writeDraftStorage(state).catch(() => {});
      }, 280);
    }

    function commit(mutator, reason, skipHistory) {
      const next = deepClone(state);
      const changed = mutator(next);
      if (changed === false) return false;

      if (!skipHistory) {
        past.push(deepClone(state));
        if (past.length > MAX_HISTORY) past.shift();
        future.length = 0;
      }
      state = normalizeState(next);
      scheduleAutoSave();
      notify(reason || "mutation");
      return true;
    }

    return {
      getState() {
        return state;
      },

      getPages(mode) {
        return state[getPagesKey(mode)];
      },

      getPage(mode, pageId) {
        return state[getPagesKey(mode)].find((p) => p.id === pageId) || null;
      },

      canUndo() {
        return past.length > 0;
      },

      canRedo() {
        return future.length > 0;
      },

      subscribe(listener) {
        listeners.add(listener);
        return () => listeners.delete(listener);
      },

      undo() {
        if (past.length === 0) return false;
        future.push(deepClone(state));
        state = past.pop();
        scheduleAutoSave();
        notify("undo");
        return true;
      },

      redo() {
        if (future.length === 0) return false;
        past.push(deepClone(state));
        state = future.pop();
        scheduleAutoSave();
        notify("redo");
        return true;
      },

      replaceState(rawNextState, reason, skipHistory) {
        return commit(
          (draft) => {
            const normalized = normalizeState(rawNextState);
            draft.globalConfig = normalized.globalConfig;
            draft.pptPages = normalized.pptPages;
            draft.brochurePages = normalized.brochurePages;
          },
          reason || "replace",
          skipHistory
        );
      },

      updateGlobal(patch) {
        return commit((draft) => {
          const nextCustomColors = patch.customColors
            ? { ...draft.globalConfig.customColors, ...patch.customColors }
            : draft.globalConfig.customColors;
          draft.globalConfig = {
            ...draft.globalConfig,
            ...patch,
            customColors: nextCustomColors
          };
        }, "update-global");
      },

      updatePageField(mode, pageId, dotPath, value) {
        const listKey = getPagesKey(mode);
        return commit((draft) => {
          const page = draft[listKey].find((p) => p.id === pageId);
          if (!page) return false;
          setByPath(page, dotPath, value);
          return true;
        }, "update-page-field");
      },

      addPage(mode, afterPageId) {
        const listKey = getPagesKey(mode);
        let createdId = null;
        commit((draft) => {
          const list = draft[listKey];
          const idx = list.findIndex((p) => p.id === afterPageId);
          createdId = uid(mode);
          const newPage = normalizePage(
            {
              id: createdId,
              chapter: "核心功能",
              eyebrow: mode === "brochure" ? "NEW SECTION · 新增白皮书章节" : "CORE TOPIC · 新增专题页",
              title: "在此输入结论式主标题（点击可直接编辑）",
              subtitle: "补充 1~2 句支撑观点或核心业务收益描述。",
              lead:
                mode === "brochure"
                  ? "在此填写白皮书精读导语段落，脱离现场演讲亦可清晰传达架构设计与业务价值。"
                  : "",
              layout: mode === "brochure" ? "wp-standard-page" : "split-feature",
              columns: 2,
              cards: [
                {
                  id: uid("card"),
                  tag: "核心亮点 01",
                  tone: "blue",
                  title: "模块能力标题一",
                  body: "围绕客户痛点阐述晓石平台对应的工程能力与量化成效。",
                  kv: [{ k: "关键指标", v: "按需配置" }],
                  bullets: []
                },
                {
                  id: uid("card"),
                  tag: "核心亮点 02",
                  tone: "emerald",
                  title: "模块能力标题二",
                  body: "支持随时在右侧面板切换图文位置、宽度比例或上传本地产品截图。",
                  kv: [{ k: "部署特性", v: "100% 私有化闭环" }],
                  bullets: []
                }
              ],
              media: {
                position: mode === "brochure" ? "bottom" : "right",
                ratio: 46,
                sourceType: "diagram",
                diagramId: "five-portals",
                frame: "card",
                caption: "架构与产品界面示意（可在右侧切换或上传图片）"
              }
            },
            list.length,
            mode
          );
          if (idx >= 0) {
            list.splice(idx + 1, 0, newPage);
          } else {
            list.push(newPage);
          }
        }, "add-page");
        return createdId;
      },

      duplicatePage(mode, pageId) {
        const listKey = getPagesKey(mode);
        let clonedId = null;
        commit((draft) => {
          const list = draft[listKey];
          const idx = list.findIndex((p) => p.id === pageId);
          if (idx < 0) return false;
          const copy = deepClone(list[idx]);
          clonedId = uid(mode);
          copy.id = clonedId;
          copy.useGlobalTitle = false;
          copy.title = `${copy.title}（副本）`;
          copy.cards = copy.cards.map((c) => ({ ...c, id: uid("card") }));
          copy.metrics = copy.metrics.map((m) => ({ ...m, id: uid("metric") }));
          list.splice(idx + 1, 0, copy);
          return true;
        }, "duplicate-page");
        return clonedId;
      },

      movePage(mode, pageId, delta) {
        const listKey = getPagesKey(mode);
        return commit((draft) => {
          const list = draft[listKey];
          const idx = list.findIndex((p) => p.id === pageId);
          const targetIdx = idx + delta;
          if (idx < 0 || targetIdx < 0 || targetIdx >= list.length) return false;
          const [moved] = list.splice(idx, 1);
          list.splice(targetIdx, 0, moved);
          return true;
        }, "move-page");
      },

      deletePage(mode, pageId) {
        const listKey = getPagesKey(mode);
        return commit((draft) => {
          const list = draft[listKey];
          if (list.length <= 1) return false;
          const idx = list.findIndex((p) => p.id === pageId);
          if (idx < 0) return false;
          list.splice(idx, 1);
          return true;
        }, "delete-page");
      },

      resetPageToDefault(mode, pageId) {
        const listKey = getPagesKey(mode);
        const factory = NS.createDefaultState();
        const factoryPage = factory[listKey].find((p) => p.id === pageId);
        if (!factoryPage) return false;
        return commit((draft) => {
          const list = draft[listKey];
          const idx = list.findIndex((p) => p.id === pageId);
          if (idx < 0) return false;
          list[idx] = deepClone(factoryPage);
          return true;
        }, "reset-page");
      },

      async resetAllToDefault() {
        await clearDraftStorage();
        return this.replaceState(NS.createDefaultState(), "reset-all");
      },

      addCard(mode, pageId) {
        const listKey = getPagesKey(mode);
        return commit((draft) => {
          const page = draft[listKey].find((p) => p.id === pageId);
          if (!page) return false;
          page.cards.push({
            id: uid("card"),
            tag: `模块 ${String(page.cards.length + 1).padStart(2, "0")}`,
            tone: ["blue", "emerald", "violet", "amber"][page.cards.length % 4],
            title: "新增内容卡片标题",
            body: "在此输入卡片正文描述，所有同行卡片会自动保持容器级等高对齐。",
            kv: [],
            bullets: []
          });
          return true;
        }, "add-card");
      },

      removeCard(mode, pageId, cardIndex) {
        const listKey = getPagesKey(mode);
        return commit((draft) => {
          const page = draft[listKey].find((p) => p.id === pageId);
          if (!page || cardIndex < 0 || cardIndex >= page.cards.length) return false;
          page.cards.splice(cardIndex, 1);
          return true;
        }, "remove-card");
      },

      moveCard(mode, pageId, cardIndex, delta) {
        const listKey = getPagesKey(mode);
        return commit((draft) => {
          const page = draft[listKey].find((p) => p.id === pageId);
          if (!page) return false;
          const targetIdx = cardIndex + delta;
          if (cardIndex < 0 || targetIdx < 0 || targetIdx >= page.cards.length) return false;
          const [item] = page.cards.splice(cardIndex, 1);
          page.cards.splice(targetIdx, 0, item);
          return true;
        }, "move-card");
      },

      addMetric(mode, pageId) {
        const listKey = getPagesKey(mode);
        return commit((draft) => {
          const page = draft[listKey].find((p) => p.id === pageId);
          if (!page) return false;
          page.metrics.push({
            id: uid("metric"),
            value: "99.9%",
            label: "新增关键指标",
            note: "指标口径或业务收益说明"
          });
          return true;
        }, "add-metric");
      },

      removeMetric(mode, pageId, metricIndex) {
        const listKey = getPagesKey(mode);
        return commit((draft) => {
          const page = draft[listKey].find((p) => p.id === pageId);
          if (!page || metricIndex < 0 || metricIndex >= page.metrics.length) return false;
          page.metrics.splice(metricIndex, 1);
          return true;
        }, "remove-metric");
      },

      toggleCallout(mode, pageId, enabled) {
        const listKey = getPagesKey(mode);
        return commit((draft) => {
          const page = draft[listKey].find((p) => p.id === pageId);
          if (!page) return false;
          if (enabled) {
            page.callout = page.callout || {
              label: "核心洞察",
              text: "在此输入本页底部价值总结或差异化结论。"
            };
          } else {
            page.callout = null;
          }
          return true;
        }, "toggle-callout");
      },

      syncChapterFromPPT(brochurePageId, chapterName) {
        return commit((draft) => {
          const wpPage = draft.brochurePages.find((p) => p.id === brochurePageId);
          if (!wpPage) return false;
          const targetChapter = chapterName || wpPage.chapter;
          const matchedSlides = draft.pptPages.filter((s) => s.chapter === targetChapter && !s.hidden);
          if (matchedSlides.length === 0) return false;

          const primarySlide = matchedSlides[0];
          wpPage.title = primarySlide.title;
          wpPage.subtitle = primarySlide.subtitle;

          const mergedMetrics = [];
          const mergedCards = [];
          matchedSlides.forEach((slide) => {
            slide.metrics.forEach((m) => {
              if (mergedMetrics.length < 2) {
                mergedMetrics.push({ ...deepClone(m), id: uid("wpm") });
              }
            });
            slide.cards.forEach((c) => {
              if (mergedCards.length < 2) {
                mergedCards.push({ ...deepClone(c), id: uid("wpc") });
              }
            });
          });

          if (mergedMetrics.length > 0) wpPage.metrics = mergedMetrics;
          if (mergedCards.length > 0) wpPage.cards = mergedCards;
          if (primarySlide.table) wpPage.table = deepClone(primarySlide.table);
          if (primarySlide.callout) wpPage.callout = deepClone(primarySlide.callout);
          return true;
        }, "sync-chapter-from-ppt");
      },

      async loadSavedDraft() {
        if (global.__PXS_EMBEDDED_STATE__) {
          this.replaceState(global.__PXS_EMBEDDED_STATE__, "load-embedded", true);
          return "embedded";
        }
        const saved = await readDraftStorage();
        if (saved) {
          this.replaceState(saved, "load-draft", true);
          return "draft";
        }
        return "default";
      },

      async saveDraftNow() {
        return writeDraftStorage(state);
      }
    };
  }

  NS.normalizeState = normalizeState;
  NS.createStore = createStore;
});
