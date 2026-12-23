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
      outlineCloseBtn: "收起",
      outlineToggleTitle: "展开或收起左侧目录",
      modePpt: "PPT 演示 (16:9)",
      modeBrochure: "白皮书彩页 (A4)",
      modePptCompact: "PPT",
      modeBrochureCompact: "白皮书",
      prevPageTitle: "上一页 (←)",
      nextPageTitle: "下一页 (→)",
      presentBtn: "全屏放映",
      exitPresentBtn: "退出全屏",
      exportPdfBtn: "导出 PDF",
      exportPdfBtnCompact: "导出PDF",
      mobileSwipeHint: "左右滑动翻页 · 横屏观看更清晰",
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
      exportStandAloneFilename: (brand) => `${brand}-产品PPT与白皮书.html`,
      downloadModalTitle: "添加微信获取下载码",
      downloadModalDesc: "请扫描下方官方微信二维码添加破晓石顾问获取专属下载码，验证通过后即可导出高清矢量 PDF（本浏览器验证一次后免重复输入）。",
      downloadQrHint: "微信扫码添加破晓石官方顾问",
      downloadPhoneLine: (phone) => `商务咨询专线：${phone}`,
      downloadCodeLabel: "请输入下载码",
      downloadCodePlaceholder: "例如：PXS-XXXX-XXXX（不区分大小写）",
      downloadCancelBtn: "取消",
      downloadCloseBtn: "关闭",
      downloadSubmitBtn: "验证并导出 PDF",
      downloadErrEmpty: "请输入下载码后再继续导出。",
      downloadErrInvalid: "下载码无效，请核对后重试或扫码添加微信获取。",
      downloadErrUnconfigured: "当前环境未配置下载码校验集，请联系破晓石顾问获取授权版本。",
      downloadVerifiedToast: "下载码验证通过，正在打开 PDF 导出...",
      guardPrintBlockedTitle: "未授权打印导出",
      guardPrintBlockedDesc: "请返回页面并点击右上角「导出 PDF」按钮，输入官方下载码验证通过后再导出完整高清矢量 PDF。",
      guardPrintBlockedToast: "请点击右上角「导出 PDF」并输入下载码后导出",
      guardSaveBlockedToast: "受保护内容不支持直接保存网页，请通过「导出 PDF」验证下载码获取",
      guardCopyBlockedToast: "当前展示内容受版权保护，禁止直接复制",
      guardInspectBlockedToast: "当前页面已开启内容保护模式",
      guardWatermarkRestoredToast: "检测到防泄密水印被篡改，已自动恢复",
      guardScreenshotTitle: "内容受版权与保密保护",
      guardScreenshotDesc: "检测到截屏或录屏快捷操作。本资料仅供授权交流查看，请勿截屏外传；如需离线留存，请点击右上角「导出 PDF」并添加微信获取下载码。",
      guardDismissBtn: "我知道了，继续浏览",
      guardClipboardNotice: "破晓石科技 RUNE AI 2.0 受保护资料，请勿截屏外传。"
    },
    en: {
      adminSuffix: "Admin Studio",
      outlineBtn: "Outline",
      outlineCloseBtn: "Close",
      outlineToggleTitle: "Toggle slide outline",
      modePpt: "Deck (16:9)",
      modeBrochure: "Whitepaper (A4)",
      modePptCompact: "Deck",
      modeBrochureCompact: "Paper",
      prevPageTitle: "Previous (←)",
      nextPageTitle: "Next (→)",
      presentBtn: "Present",
      exitPresentBtn: "Exit Fullscreen",
      exportPdfBtn: "Export PDF",
      exportPdfBtnCompact: "PDF",
      mobileSwipeHint: "Swipe left/right to navigate · Rotate for widescreen",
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
      exportStandAloneFilename: (brand) => `${brand}-Deck-and-Whitepaper.html`,
      downloadModalTitle: "Add WeChat to Get Download Code",
      downloadModalDesc: "Scan the official WeChat QR code below to request a download code. Once verified, you can export the vector PDF directly without re-entering in this browser.",
      downloadQrHint: "Scan with WeChat to contact our advisor",
      downloadPhoneLine: (phone) => `Inquiry Hotline: ${phone}`,
      downloadCodeLabel: "Download Code",
      downloadCodePlaceholder: "e.g. PXS-XXXX-XXXX (case-insensitive)",
      downloadCancelBtn: "Cancel",
      downloadCloseBtn: "Close",
      downloadSubmitBtn: "Verify & Export PDF",
      downloadErrEmpty: "Please enter a download code.",
      downloadErrInvalid: "Invalid download code. Please check again or scan WeChat to request one.",
      downloadErrUnconfigured: "Download verification is not configured in this environment. Please contact Poxiaoshi.",
      downloadVerifiedToast: "Download code verified. Opening PDF export...",
      guardPrintBlockedTitle: "Unauthorized Print Blocked",
      guardPrintBlockedDesc: "Please return to the page, click 'Export PDF' in the top-right bar, and enter a valid download code to export.",
      guardPrintBlockedToast: "Please click 'Export PDF' and enter a download code first",
      guardSaveBlockedToast: "Direct page saving is disabled. Use 'Export PDF' with a download code.",
      guardCopyBlockedToast: "This presentation is protected; copying is disabled.",
      guardInspectBlockedToast: "Content protection mode is active.",
      guardWatermarkRestoredToast: "Security watermark tampering detected and restored.",
      guardScreenshotTitle: "Protected Content Notice",
      guardScreenshotDesc: "Screenshot shortcut detected. This deck is for authorized viewing only. To obtain an offline PDF, click 'Export PDF' and request a download code via WeChat.",
      guardDismissBtn: "Understood, Continue",
      guardClipboardNotice: "Protected Poxiaoshi RUNE AI 2.0 material. Do not redistribute."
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
