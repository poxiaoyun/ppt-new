/* ==========================================================================
   English Brand Global Configuration (data/en-config.js)
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  NS._dataKit.registerLocaleGlobalConfig("en", {
    logoUrl: "assets/brand/logo.svg",
    brandName: "Poxiaoshi",
    docTitle: "RUNE AI Enterprise Computing Platform 2.0",
    docSubtitle:
      "Heterogeneous GPU/NPU scheduling, private AI Hub, enterprise model gateway, and double-entry billing in one stack—deployed air-gapped in as fast as 0.5 days.",
    companyName: "Chengdu Poxiaoshi Technology Co., Ltd.",
    slogan: "Cloud-Native Boundless · Dawn Pulse",
    presenter: "Product & Solutions Architecture Team",
    versionDate: "2026.12 · V2.0",
    website: "https://poxiaoshi.cn",
    email: "support@xiaoshiai.cn",
    phone: "+86 181-8052-3455",
    qrCodeUrl: "assets/brand/qrcode.jpg",
    qrCodeLabel: "Scan to Book a Demo & On-Premises POC",
    confidentialTag: "Product & Solutions Whitepaper",
    themePreset: "aurora-xiaoshi",
    customColors: {
      primary: "#3B4EFF",
      secondary: "#0E9F9A",
      accent: "#615DFF",
      cyan: "#14B8D4"
    },
    showHeaderBrand: true,
    showFooterMeta: true,
    showPageNumber: true
  });
});
