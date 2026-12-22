/* ==========================================================================
   双语国际化运行时词典与辅助模块 (i18n.js)
   职责：统一管理中英语言规范化、界面壳层文案、画布固定文案与 URL ?lang= 同步
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  const SUPPORTED_LANGS = ["zh", "en"];

  function normalizeLang(raw) {
    const val = String(raw || "").trim().toLowerCase();
    if (val === "en" || val.startsWith("en-")) return "en";
    return "zh";
  }

  const UI_MESSAGES = {
    zh: {
      adminSuffix: "管理后台",
      outlineBtn: "目录",
      outlineToggleTitle: "展开或收起左侧目录",
      modePpt: "PPT 演示 (16:9)",
      modeBrochure: "白皮书彩页 (A4)",
      prevPageTitle: "上一页 (←)",
      nextPageTitle: "下一页 (→)",
      presentBtn: "全屏放映",
      exitPresentBtn: "退出全屏",
      exportPdfBtn: "导出 PDF",
      chapterPrefix: "章节：",
      outlinePptCount: (n) => `PPT 共 ${n} 页`,
      outlineBrochureCount: (n) => `白皮书 共 ${n} 页`,
      coverLabel: "封面",
      coverPrefix: "封面 · ",
      hiddenSuffix: " · 已隐藏",
      partnerWallLabel: "已服务客户与生态伙伴",
      closingCtaHeader: (company) => `${company} · 预约产品演示与私有化 POC 借测`,
      contactWebsite: "官方网站",
      contactWebsiteShort: "官网",
      contactEmail: "商务邮箱",
      contactEmailShort: "邮箱",
      contactPhone: "咨询专线",
      contactPhoneShort: "电话",
      qrAlt: "联系二维码",
      versionPrefix: "版本：",
      versionLatestSuffix: "（最新）",
      missingImageHint: "当前未选择图片，请在右侧「图片与布局」上传本地图片或从内置截图库选择",
      defaultPointTag: "论点",
      defaultProductTag: (n) => `核心产品 ${String(n).padStart(2, "0")}`,
      defaultHighlightKey: "核心亮点",
      editModeBtn: "编辑模式",
      globalConfigBtn: "全局配置",
      exportMenuBtn: "保存与导出 ▾",
      publishBtn: "保存发布",
      versionsBtn: "版本管理",
      langSwitchedToast: "已切换至中文版",
      exportStandAloneFilename: (brand) => `${brand}-产品PPT与白皮书.html`
    },
    en: {
      adminSuffix: "Admin Studio",
      outlineBtn: "Outline",
      outlineToggleTitle: "Toggle slide outline",
      modePpt: "Deck (16:9)",
      modeBrochure: "Whitepaper (A4)",
      prevPageTitle: "Previous (←)",
      nextPageTitle: "Next (→)",
      presentBtn: "Present",
      exitPresentBtn: "Exit Fullscreen",
      exportPdfBtn: "Export PDF",
      chapterPrefix: "Section: ",
      outlinePptCount: (n) => `Deck · ${n} Slides`,
      outlineBrochureCount: (n) => `Whitepaper · ${n} Pages`,
      coverLabel: "Cover",
      coverPrefix: "Cover · ",
      hiddenSuffix: " · Hidden",
      partnerWallLabel: "TRUSTED BY CUSTOMERS & ECOSYSTEM PARTNERS",
      closingCtaHeader: (company) => `${company} · Book a Product Demo & On-Premises POC`,
      contactWebsite: "Website",
      contactWebsiteShort: "Web",
      contactEmail: "Email",
      contactEmailShort: "Email",
      contactPhone: "Phone",
      contactPhoneShort: "Tel",
      qrAlt: "Contact QR Code",
      versionPrefix: "Version: ",
      versionLatestSuffix: " (Latest)",
      missingImageHint: "No image selected. Upload a local screenshot or pick from the built-in gallery on the right.",
      defaultPointTag: "Point",
      defaultProductTag: (n) => `Product ${String(n).padStart(2, "0")}`,
      defaultHighlightKey: "Highlight",
      editModeBtn: "Edit Mode",
      globalConfigBtn: "Global Config",
      exportMenuBtn: "Save & Export ▾",
      publishBtn: "Publish",
      versionsBtn: "Versions",
      langSwitchedToast: "Switched to English",
      exportStandAloneFilename: (brand) => `${brand}-Deck-and-Whitepaper.html`
    }
  };

  function t(key, lang, arg) {
    const resolvedLang = normalizeLang(lang || NS._activeLang);
    const dict = UI_MESSAGES[resolvedLang] || UI_MESSAGES.zh;
    const entry = dict[key] !== undefined ? dict[key] : UI_MESSAGES.zh[key];
    if (typeof entry === "function") return entry(arg);
    return entry !== undefined ? entry : key;
  }

  function readInitialLangFromUrl() {
    if (typeof location === "undefined") return "zh";
    try {
      const params = new URLSearchParams(location.search || "");
      const q = params.get("lang");
      if (q) return normalizeLang(q);
    } catch (_) {
      // Ignore non-URL environments
    }
    return "zh";
  }

  function syncLangToUrl(lang) {
    if (typeof history === "undefined" || typeof URL === "undefined" || typeof location === "undefined") return;
    try {
      const url = new URL(location.href);
      if (normalizeLang(lang) === "en") {
        url.searchParams.set("lang", "en");
      } else {
        url.searchParams.delete("lang");
      }
      history.replaceState(null, "", url.toString());
    } catch (_) {
      // Ignore file:// or restricted history states
    }
  }

  NS.SUPPORTED_LANGS = SUPPORTED_LANGS;
  NS.normalizeLang = normalizeLang;
  NS.t = t;
  NS.readInitialLangFromUrl = readInitialLangFromUrl;
  NS.syncLangToUrl = syncLangToUrl;
  NS._activeLang = "zh";
});
