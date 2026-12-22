/* ==========================================================================
   全局品牌预设、版式目录、素材清单与默认状态装配器 (data/config.js)
   职责：集中维护主题色板、章节/版式元数据、内置图库、默认页面构建器与 createDefaultState()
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

  NS.THEME_PRESETS = {
    "aurora-xiaoshi": {
      name: "破晓青蓝·电光紫（官方双脉旗舰色）",
      primary: "#3B4EFF",
      secondary: "#0E9F9A",
      accent: "#615DFF",
      cyan: "#14B8D4"
    },
    "sky-teal": {
      name: "冰川晴空·翡翠青",
      primary: "#0284C7",
      secondary: "#059669",
      accent: "#2563EB",
      cyan: "#22D3EE"
    },
    "royal-amber": {
      name: "深海信创蓝·暖金",
      primary: "#1D4ED8",
      secondary: "#0F766E",
      accent: "#D97706",
      cyan: "#60A5FA"
    },
    "slate-minimal": {
      name: "极简钛墨·冷青",
      primary: "#0F172A",
      secondary: "#059669",
      accent: "#4F46E5",
      cyan: "#64748B"
    }
  };

  NS.CHAPTER_OPTIONS = [
    "封面",
    "行业背景",
    "公司介绍",
    "产品介绍",
    "核心功能",
    "解决方案",
    "商业模式",
    "客户案例",
    "封底"
  ];

  NS.CHAPTER_OPTIONS_BY_LANG = {
    zh: NS.CHAPTER_OPTIONS,
    en: [
      "Cover",
      "Industry Context",
      "Company Profile",
      "Product Overview",
      "Core Capabilities",
      "Solutions",
      "Business Model",
      "Customer Cases",
      "Closing"
    ]
  };

  NS.LAYOUT_OPTIONS = {
    ppt: [
      { id: "cover-hero", name: "画廊封面（核心主张 + 双支撑主线 + 右侧无框光棱雕塑）" },
      { id: "product-cards", name: "产品卡片矩阵（核心主张 + 3×2 产品能力与特色卡片）" },
      { id: "split-feature", name: "建筑双栏（1 个核心观点 + 纪念碑数字 + ≤2 细线论点 + 无框雕塑）" },
      { id: "panoramic-stage", name: "天幕全幅舞台（顶部结论 + 巨幅通栏架构图 + 底部双栏精要）" },
      { id: "comparison-matrix", name: "无框极简三线对比表（核心判断 + 赛道差异矩阵）" },
      { id: "closing-cta", name: "画廊封底（合作主张 + 两步落地路径 + 建筑角标二维码）" }
    ],
    brochure: [
      { id: "wp-cover-page", name: "白皮书独立出版封面（全出血背景图 + 标题 + 副标题 + 简短说明）" },
      { id: "wp-product-cards", name: "白皮书产品卡片矩阵（核心主张 + 2×3 六大产品能力卡片）" },
      { id: "wp-masthead-page", name: "白皮书首屏刊头页（双线书刊头 + 深度导语 + ≤2 论点 + 插画）" },
      { id: "wp-standard-page", name: "白皮书深度专题页（1 个核心观点 + 叙事长文 + ≤2 论点 + 插画）" },
      { id: "wp-matrix-page", name: "白皮书架构对比页（立体架构图 + 无框三线对比表）" },
      { id: "wp-closing-page", name: "白皮书实证封底页（标杆案例叙事 + ≤2 实证点 + 极简联系栏）" }
    ]
  };

  NS.BUILTIN_IMAGES = [
    { id: "img-cover-ppt-bg", name: "PPT 封面背景图（破晓亮白 16:9）", url: "assets/brand/cover-ppt-bg.jpg" },
    { id: "img-cover-brochure-bg", name: "白皮书封面背景图（破晓亮白 A4）", url: "assets/brand/cover-brochure-bg.jpg" },
    { id: "img-boss-dashboard", name: "BOSS 全局运营大盘", url: "assets/screenshots/boss-dashboard.png" },
    { id: "img-digital-twin", name: "RUNE 3D 机房数字孪生系统", url: "assets/screenshots/digital-twin.png" },
    { id: "img-app-market", name: "智算应用市场 (50+ 官方模板)", url: "assets/screenshots/rune-app-market-2.png" },
    { id: "img-moha-genealogy", name: "魔哈 Moha 模型详情与谱系追踪", url: "assets/screenshots/moha-model-genealogy.png" },
    { id: "img-airouter-compare", name: "ChatApp 双模型深度思考同屏对比", url: "assets/screenshots/airouter-compare.png" },
    { id: "img-airouter-market", name: "AIRouter 企业级模型广场", url: "assets/screenshots/airouter-marketplace.png" },
    { id: "img-airouter-pricing", name: "AIRouter 多维 Token 费率表", url: "assets/screenshots/airouter-pricing.png" }
  ];

  const DEFAULT_GLOBAL_CONFIG = {
    logoUrl: "assets/brand/logo.svg",
    brandName: "破晓石科技",
    docTitle: "RUNE AI 企业级智算平台 2.0",
    docSubtitle: "异构算力调度、私域模型社区、大模型安全网关与独立结算一体交付，标准场景最快 0.5 天完成内网部署并跑通首个推理服务。",
    companyName: "成都破晓石科技有限公司",
    slogan: "原生无界 · 破晓时刻",
    presenter: "产品与解决方案架构团队",
    versionDate: "2026.12 · V2.0",
    website: "https://poxiaoshi.cn",
    email: "support@xiaoshiai.cn",
    phone: "181-8052-3455",
    qrCodeUrl: "assets/brand/qrcode.jpg",
    qrCodeLabel: "扫码预约 POC 借测与产品演示",
    confidentialTag: "产品与解决方案白皮书",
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
  };

  const DEFAULT_MEDIA = {
    position: "right",
    ratio: 48,
    sourceType: "diagram",
    diagramId: "hero-prism",
    imageUrl: "",
    fit: "contain",
    zoom: 100,
    focalX: 50,
    focalY: 50,
    frame: "clean",
    caption: ""
  };

  function defineCard(spec) {
    const card = {
      id: spec.id,
      tag: spec.tag,
      tone: spec.tone
    };
    if (spec.logoUrl !== undefined) card.logoUrl = spec.logoUrl;
    if (spec.logoFit !== undefined) card.logoFit = spec.logoFit;
    card.title = spec.title;
    card.body = spec.body;
    card.kv = spec.kv || [];
    card.bullets = spec.bullets || [];
    return card;
  }

  function definePage(spec) {
    return {
      id: spec.id,
      chapter: spec.chapter,
      eyebrow: spec.eyebrow,
      useGlobalTitle: Boolean(spec.useGlobalTitle),
      title: spec.title,
      subtitle: spec.subtitle,
      lead: spec.lead ?? "",
      layout: spec.layout,
      columns: spec.columns,
      accentTone: spec.accentTone ?? "auto",
      hidden: Boolean(spec.hidden),
      metrics: spec.metrics || [],
      cards: (spec.cards || []).map(defineCard),
      partners: (spec.partners || []).map((x) => ({ id: x.id, name: x.name, logoUrl: x.logoUrl })),
      table: spec.table ?? null,
      callout: spec.callout ?? null,
      media: {
        ...DEFAULT_MEDIA,
        ...(spec.media || {})
      }
    };
  }

  const pptSections = {};
  const PPT_SECTION_ORDER = ["intro", "core", "closing"];
  let brochurePageDefs = [];

  const localeGlobalConfigs = {};
  const localePptSections = {};
  const localeBrochureDefs = {};

  function registerPptSection(key, pages) {
    pptSections[key] = pages.map(definePage);
  }

  function registerBrochurePages(pages) {
    brochurePageDefs = pages.map(definePage);
  }

  function registerLocaleGlobalConfig(lang, config) {
    localeGlobalConfigs[lang] = deepClone(config);
  }

  function registerLocalePptSection(lang, key, pages) {
    localePptSections[lang] = localePptSections[lang] || {};
    localePptSections[lang][key] = pages.map(definePage);
  }

  function registerLocaleBrochurePages(lang, pages) {
    localeBrochureDefs[lang] = pages.map(definePage);
  }

  function buildLocaleBundle(lang, fallback) {
    const sections = localePptSections[lang] || {};
    const pptList = PPT_SECTION_ORDER.flatMap((key) => sections[key] || []);
    const brochureList = localeBrochureDefs[lang] || [];
    const gc = localeGlobalConfigs[lang] || {};
    return {
      globalConfig: deepClone({
        ...DEFAULT_GLOBAL_CONFIG,
        ...gc,
        customColors: {
          ...DEFAULT_GLOBAL_CONFIG.customColors,
          ...(gc.customColors || {})
        }
      }),
      pptPages: deepClone(pptList.length > 0 ? pptList : fallback.pptPages),
      brochurePages: deepClone(brochureList.length > 0 ? brochureList : fallback.brochurePages)
    };
  }

  function createDefaultState() {
    const pptPages = deepClone(PPT_SECTION_ORDER.flatMap((key) => pptSections[key] || []));
    const brochurePages = deepClone(brochurePageDefs);
    const baseBundle = {
      globalConfig: deepClone(DEFAULT_GLOBAL_CONFIG),
      pptPages,
      brochurePages
    };
    return {
      schemaVersion: 2,
      globalConfig: baseBundle.globalConfig,
      pptPages: baseBundle.pptPages,
      brochurePages: baseBundle.brochurePages,
      locales: {
        en: buildLocaleBundle("en", baseBundle)
      }
    };
  }

  NS._dataKit = {
    definePage,
    defineCard,
    registerPptSection,
    registerBrochurePages,
    registerLocaleGlobalConfig,
    registerLocalePptSection,
    registerLocaleBrochurePages
  };
  NS.createDefaultState = createDefaultState;
});
