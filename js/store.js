/* ==========================================================================
   单一状态源、Schema 归一化与命令变更引擎 (store.js)
   职责：作为 globalConfig / pptPages / brochurePages 的唯一权威所有者，管理撤销重做与命令写入
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  const { deepClone, uid, setByPath } = NS;

  const MAX_HISTORY = 40;
  const VALID_MEDIA_POSITIONS = ["right", "left", "bottom", "top", "full", "background", "none"];
  const VALID_MEDIA_FRAMES = ["browser", "card", "soft", "clean"];
  const VALID_ACCENT_TONES = ["auto", "blue", "emerald", "violet", "amber", "clean"];
  const VALID_CARD_TONES = ["blue", "emerald", "violet", "amber", "rose", "slate"];
  const CYCLE_CARD_TONES = ["blue", "emerald", "violet", "amber"];

  function clampNumber(raw, min, max, fallback) {
    const n = Number(raw);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  }

  function reorderItem(list, index, delta) {
    const targetIdx = index + delta;
    if (index < 0 || targetIdx < 0 || targetIdx >= list.length) return false;
    const [moved] = list.splice(index, 1);
    list.splice(targetIdx, 0, moved);
    return true;
  }

  function normalizeMedia(rawMedia) {
    const m = rawMedia && typeof rawMedia === "object" ? rawMedia : {};
    return {
      position: VALID_MEDIA_POSITIONS.includes(m.position) ? m.position : "right",
      ratio: clampNumber(m.ratio, 28, 70, 48),
      sourceType: m.sourceType === "image" ? "image" : "diagram",
      diagramId: typeof m.diagramId === "string" && m.diagramId ? m.diagramId : "three-engines-iso",
      imageUrl: typeof m.imageUrl === "string" ? m.imageUrl : "",
      fit: m.fit === "cover" ? "cover" : "contain",
      zoom: clampNumber(m.zoom, 70, 180, 100),
      focalX: clampNumber(m.focalX, 0, 100, 50),
      focalY: clampNumber(m.focalY, 0, 100, 50),
      frame: VALID_MEDIA_FRAMES.includes(m.frame) ? m.frame : "clean",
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
      accentTone: VALID_ACCENT_TONES.includes(p.accentTone) ? p.accentTone : "auto",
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
            tone: VALID_CARD_TONES.includes(c && c.tone) ? c.tone : "blue",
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
      partners: Array.isArray(p.partners)
        ? p.partners
            .filter((x) => x && typeof x === "object")
            .map((x, xi) => ({
              id: (x && x.id) || uid(`pt${xi}`),
              name: String((x && x.name) ?? ""),
              logoUrl: String((x && x.logoUrl) ?? "")
            }))
        : [],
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

  const SHARED_GLOBAL_KEYS = [
    "logoUrl",
    "qrCodeUrl",
    "themePreset",
    "customColors",
    "showHeaderBrand",
    "showFooterMeta",
    "showPageNumber",
    "website",
    "email",
    "phone"
  ];

  function normalizeLocaleBundle(rawBundle, baseBundle) {
    const src = rawBundle && typeof rawBundle === "object" ? rawBundle : {};
    const gc = src.globalConfig && typeof src.globalConfig === "object" ? src.globalConfig : {};
    const cc = gc.customColors && typeof gc.customColors === "object" ? gc.customColors : {};

    const mergedGlobal = {
      ...baseBundle.globalConfig,
      ...gc,
      customColors: {
        ...baseBundle.globalConfig.customColors,
        ...cc
      }
    };

    const pptPages =
      Array.isArray(src.pptPages) && src.pptPages.length > 0
        ? src.pptPages.map((p, idx) => normalizePage(p, idx, "ppt"))
        : baseBundle.pptPages;

    const brochurePages =
      Array.isArray(src.brochurePages) && src.brochurePages.length > 0
        ? src.brochurePages.map((p, idx) => normalizePage(p, idx, "brochure"))
        : baseBundle.brochurePages;

    return {
      globalConfig: mergedGlobal,
      pptPages,
      brochurePages
    };
  }

  function normalizeState(rawState) {
    const base = NS.createDefaultState();
    if (!rawState || typeof rawState !== "object") {
      return base;
    }

    const zhBundle = normalizeLocaleBundle(rawState, base);
    const rawEn = rawState.locales && typeof rawState.locales === "object" ? rawState.locales.en : null;
    const baseEn = (base.locales && base.locales.en) || base;
    const enBundle = normalizeLocaleBundle(rawEn, baseEn);

    /* 历史单语快照补齐英文时，同步已有的品牌视觉与主题配置 */
    if (!rawEn) {
      for (const k of SHARED_GLOBAL_KEYS) {
        if (zhBundle.globalConfig[k] !== undefined) {
          enBundle.globalConfig[k] = deepClone(zhBundle.globalConfig[k]);
        }
      }
    }

    return {
      schemaVersion: 2,
      globalConfig: zhBundle.globalConfig,
      pptPages: zhBundle.pptPages,
      brochurePages: zhBundle.brochurePages,
      locales: {
        en: enBundle
      }
    };
  }

  function createBlankPage(mode, index, id, lang) {
    const isBrochure = mode === "brochure";
    const isEn = lang === "en";
    return normalizePage(
      {
        id,
        chapter: isEn ? "Core Capabilities" : "核心功能",
        eyebrow: isEn
          ? isBrochure
            ? "NEW SECTION · WHITEPAPER TOPIC"
            : "CORE TOPIC · NEW SLIDE"
          : isBrochure
          ? "NEW SECTION · 新增白皮书章节"
          : "CORE TOPIC · 新增专题页",
        title: isEn ? "Enter Headline Conclusion Here" : "在此输入结论式主标题（点击可直接编辑）",
        subtitle: isEn
          ? "Add 1–2 concise sentences explaining key business value."
          : "补充 1~2 句支撑观点或核心业务收益描述。",
        lead: isBrochure
          ? isEn
            ? "Enter whitepaper lead summary so readers grasp the architecture and value independently."
            : "在此填写白皮书精读导语段落，脱离现场演讲亦可清晰传达架构设计与业务价值。"
          : "",
        layout: isBrochure ? "wp-standard-page" : "split-feature",
        columns: 2,
        cards: [
          {
            id: uid("card"),
            tag: isEn ? "Highlight 01" : "核心亮点 01",
            tone: "blue",
            title: isEn ? "Capability Heading One" : "模块能力标题一",
            body: isEn
              ? "Describe the platform capability and measurable business impact."
              : "围绕客户痛点阐述晓石平台对应的工程能力与量化成效。",
            kv: [{ k: isEn ? "Metric" : "关键指标", v: isEn ? "Configurable" : "按需配置" }],
            bullets: []
          },
          {
            id: uid("card"),
            tag: isEn ? "Highlight 02" : "核心亮点 02",
            tone: "emerald",
            title: isEn ? "Capability Heading Two" : "模块能力标题二",
            body: isEn
              ? "Adjust media layout, ratio, or upload screenshots in the right panel."
              : "支持随时在右侧面板切换图文位置、宽度比例或上传本地产品截图。",
            kv: [{ k: isEn ? "Deployment" : "部署特性", v: isEn ? "100% On-Premises" : "100% 私有化闭环" }],
            bullets: []
          }
        ],
        media: {
          position: isBrochure ? "bottom" : "right",
          ratio: 46,
          sourceType: "diagram",
          diagramId: "five-portals",
          frame: "card",
          caption: isEn ? "Architecture visual (switchable in inspector)" : "架构与产品界面示意（可在右侧切换或上传图片）"
        }
      },
      index,
      mode
    );
  }

  function createStore(initialState, initialLang) {
    let state = normalizeState(initialState);
    let activeLang = NS.normalizeLang ? NS.normalizeLang(initialLang || "zh") : "zh";
    NS._activeLang = activeLang;
    const past = [];
    const future = [];
    const listeners = new Set();
    let saveTimer = null;

    function getPagesKey(mode) {
      return mode === "brochure" ? "brochurePages" : "pptPages";
    }

    function getLocaleRoot(target, lang) {
      const resolved = NS.normalizeLang ? NS.normalizeLang(lang || activeLang) : lang || activeLang;
      if (resolved === "en" && target.locales && target.locales.en) {
        return target.locales.en;
      }
      return target;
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
        NS.draftStorage.write(state).catch(() => {});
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

    function commitPage(mode, pageId, mutator, reason) {
      const listKey = getPagesKey(mode);
      return commit((draft) => {
        const root = getLocaleRoot(draft, activeLang);
        const page = root[listKey].find((p) => p.id === pageId);
        if (!page) return false;
        return mutator(page, root, draft);
      }, reason);
    }

    return {
      getLang() {
        return activeLang;
      },

      setLang(nextLang) {
        const normalized = NS.normalizeLang ? NS.normalizeLang(nextLang) : nextLang === "en" ? "en" : "zh";
        if (normalized === activeLang) return false;
        activeLang = normalized;
        NS._activeLang = activeLang;
        notify("lang-change");
        return true;
      },

      getState() {
        return state;
      },

      getGlobalConfig(lang) {
        return getLocaleRoot(state, lang).globalConfig;
      },

      getPages(mode, lang) {
        return getLocaleRoot(state, lang)[getPagesKey(mode)];
      },

      getPage(mode, pageId, lang) {
        return getLocaleRoot(state, lang)[getPagesKey(mode)].find((p) => p.id === pageId) || null;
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
            draft.locales = normalized.locales;
          },
          reason || "replace",
          skipHistory
        );
      },

      updateGlobal(patch) {
        return commit((draft) => {
          const root = getLocaleRoot(draft, activeLang);
          const nextCustomColors = patch.customColors
            ? { ...root.globalConfig.customColors, ...patch.customColors }
            : root.globalConfig.customColors;
          root.globalConfig = {
            ...root.globalConfig,
            ...patch,
            customColors: nextCustomColors
          };
          /* 同步共享视觉/主题字段到另一语言，保证切换语言主题与 Logo 一致 */
          const otherRoot = getLocaleRoot(draft, activeLang === "en" ? "zh" : "en");
          if (otherRoot && otherRoot !== root) {
            for (const key of SHARED_GLOBAL_KEYS) {
              if (Object.prototype.hasOwnProperty.call(patch, key)) {
                otherRoot.globalConfig[key] =
                  key === "customColors" ? deepClone(nextCustomColors) : deepClone(patch[key]);
              }
            }
          }
        }, "update-global");
      },

      updatePageField(mode, pageId, dotPath, value) {
        return commitPage(
          mode,
          pageId,
          (page) => {
            setByPath(page, dotPath, value);
            return true;
          },
          "update-page-field"
        );
      },

      addPage(mode, afterPageId) {
        const listKey = getPagesKey(mode);
        let createdId = null;
        commit((draft) => {
          const list = getLocaleRoot(draft, activeLang)[listKey];
          const idx = list.findIndex((p) => p.id === afterPageId);
          createdId = uid(mode);
          const newPage = createBlankPage(mode, list.length, createdId, activeLang);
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
          const list = getLocaleRoot(draft, activeLang)[listKey];
          const idx = list.findIndex((p) => p.id === pageId);
          if (idx < 0) return false;
          const copy = deepClone(list[idx]);
          clonedId = uid(mode);
          copy.id = clonedId;
          copy.useGlobalTitle = false;
          copy.title = activeLang === "en" ? `${copy.title} (Copy)` : `${copy.title}（副本）`;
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
          const list = getLocaleRoot(draft, activeLang)[listKey];
          const idx = list.findIndex((p) => p.id === pageId);
          return reorderItem(list, idx, delta);
        }, "move-page");
      },

      deletePage(mode, pageId) {
        const listKey = getPagesKey(mode);
        return commit((draft) => {
          const list = getLocaleRoot(draft, activeLang)[listKey];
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
        const factoryPage = getLocaleRoot(factory, activeLang)[listKey].find((p) => p.id === pageId);
        if (!factoryPage) return false;
        return commit((draft) => {
          const list = getLocaleRoot(draft, activeLang)[listKey];
          const idx = list.findIndex((p) => p.id === pageId);
          if (idx < 0) return false;
          list[idx] = deepClone(factoryPage);
          return true;
        }, "reset-page");
      },

      async resetAllToDefault() {
        await NS.draftStorage.clear();
        return this.replaceState(NS.createDefaultState(), "reset-all");
      },

      addCard(mode, pageId) {
        return commitPage(
          mode,
          pageId,
          (page) => {
            page.cards.push({
              id: uid("card"),
              tag: `模块 ${String(page.cards.length + 1).padStart(2, "0")}`,
              tone: CYCLE_CARD_TONES[page.cards.length % CYCLE_CARD_TONES.length],
              title: "新增内容卡片标题",
              body: "在此输入卡片正文描述，所有同行卡片会自动保持容器级等高对齐。",
              kv: [],
              bullets: []
            });
            return true;
          },
          "add-card"
        );
      },

      removeCard(mode, pageId, cardIndex) {
        return commitPage(
          mode,
          pageId,
          (page) => {
            if (cardIndex < 0 || cardIndex >= page.cards.length) return false;
            page.cards.splice(cardIndex, 1);
            return true;
          },
          "remove-card"
        );
      },

      moveCard(mode, pageId, cardIndex, delta) {
        return commitPage(
          mode,
          pageId,
          (page) => reorderItem(page.cards, cardIndex, delta),
          "move-card"
        );
      },

      addMetric(mode, pageId) {
        return commitPage(
          mode,
          pageId,
          (page) => {
            page.metrics.push({
              id: uid("metric"),
              value: "99.9%",
              label: "新增关键指标",
              note: "指标口径或业务收益说明"
            });
            return true;
          },
          "add-metric"
        );
      },

      removeMetric(mode, pageId, metricIndex) {
        return commitPage(
          mode,
          pageId,
          (page) => {
            if (metricIndex < 0 || metricIndex >= page.metrics.length) return false;
            page.metrics.splice(metricIndex, 1);
            return true;
          },
          "remove-metric"
        );
      },

      toggleCallout(mode, pageId, enabled) {
        return commitPage(
          mode,
          pageId,
          (page) => {
            page.callout = enabled
              ? page.callout || {
                  label: "核心洞察",
                  text: "在此输入本页底部价值总结或差异化结论。"
                }
              : null;
            return true;
          },
          "toggle-callout"
        );
      },

      syncChapterFromPPT(brochurePageId, chapterName) {
        return commitPage(
          "brochure",
          brochurePageId,
          (wpPage, draft) => {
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
          },
          "sync-chapter-from-ppt"
        );
      },

      async loadSavedDraft() {
        if (global.__PXS_EMBEDDED_STATE__) {
          this.replaceState(global.__PXS_EMBEDDED_STATE__, "load-embedded", true);
          return "embedded";
        }
        const saved = await NS.draftStorage.read();
        if (saved) {
          this.replaceState(saved, "load-draft", true);
          return "draft";
        }
        return "default";
      },

      async saveDraftNow() {
        return NS.draftStorage.write(state);
      }
    };
  }

  NS.normalizeState = normalizeState;
  NS.createStore = createStore;
});
