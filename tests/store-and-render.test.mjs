import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function getHtmlAssetList(htmlFile, attrRegex) {
  const html = fs.readFileSync(path.join(ROOT, htmlFile), "utf8");
  const out = [];
  for (const m of html.matchAll(attrRegex)) {
    out.push(m[1].split("?")[0]);
  }
  return out;
}

function getIndexAssetList(attrRegex) {
  return getHtmlAssetList("index.html", attrRegex);
}

function createSandbox(extraGlobals) {
  const sandbox = {
    console,
    encodeURIComponent,
    JSON,
    Math,
    Number,
    String,
    Boolean,
    Array,
    Object,
    Date,
    Set,
    Error,
    Promise,
    ...extraGlobals
  };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  return sandbox;
}

function loadRuntime(extraGlobals) {
  const sandbox = createSandbox(extraGlobals);
  const files = getIndexAssetList(/<script\s+defer\s+src="([^"]+)"/g);
  assert.ok(files.length > 0, "index.html 未声明任何运行时脚本");

  for (const rel of files) {
    const abs = path.join(ROOT, rel);
    assert.ok(fs.existsSync(abs), `index.html 引用的脚本不存在: ${rel}`);
    const code = fs.readFileSync(abs, "utf8");
    vm.runInContext(code, sandbox, { filename: rel });
  }
  return { PXS: sandbox.PXSPresentation, scriptFiles: files };
}

test("章节结构与本地静态素材完整性契约", () => {
  const { PXS } = loadRuntime();
  const state = PXS.createDefaultState();

  const cssFiles = getIndexAssetList(/<link\s+rel="stylesheet"\s+href="([^"]+)"/g);
  assert.ok(cssFiles.length > 0, "index.html 未声明任何样式表");
  for (const rel of cssFiles) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `index.html 引用的样式表不存在: ${rel}`);
  }
  for (const rel of getHtmlAssetList("admin.html", /<link\s+rel="stylesheet"\s+href="([^"]+)"/g)) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `admin.html 引用的样式表不存在: ${rel}`);
  }
  for (const rel of getHtmlAssetList("admin.html", /<script\s+defer\s+src="([^"]+)"/g)) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `admin.html 引用的脚本不存在: ${rel}`);
  }

  assert.equal(state.pptPages.length, 26);
  assert.equal(state.brochurePages.length, 11);

  /* 单页观点聚焦不变量：product-cards / wp-product-cards 产品能力矩阵允许 ≤6 张卡片，其余叙事页严格 ≤2 个论点 */
  for (const p of [...state.pptPages, ...state.brochurePages]) {
    const maxCards =
      p.layout === "product-cards" || p.layout === "wp-product-cards" ? 6 : p.layout === "cover-hero" ? 4 : 2;
    assert.ok(p.title && p.title.trim().length > 0, `页面 ${p.id} 缺少核心观点主标题`);
    assert.ok(
      p.title.trim().length <= 28,
      `页面 ${p.id} 主标题过长（上限 28 字，当前 ${p.title.trim().length} 字）: ${p.title}`
    );
    assert.ok(
      p.cards.length <= maxCards,
      `页面 ${p.id} (${p.title}) 超出论点/卡片数量上限（上限 ${maxCards}），当前为 ${p.cards.length} 个`
    );
    assert.ok(
      p.metrics.length <= 2,
      `页面 ${p.id} 关键数字超过 2 组，当前为 ${p.metrics.length} 组`
    );
  }

  const deckSpecs = [
    {
      list: state.pptPages,
      requiredOrder: ["行业背景", "公司介绍", "产品介绍", "核心功能", "解决方案", "商业模式", "客户案例"]
    },
    {
      list: state.brochurePages,
      requiredOrder: ["行业背景", "公司介绍", "产品介绍", "核心功能", "商业模式", "客户案例"]
    }
  ];

  for (const { list, requiredOrder } of deckSpecs) {
    let lastPos = -1;
    const present = new Set();
    for (const p of list) {
      const idx = requiredOrder.indexOf(p.chapter);
      if (idx !== -1) {
        assert.ok(
          idx >= lastPos,
          `章节顺序违反约定：${p.id} (${p.chapter}) 出现在索引 ${lastPos} 之后`
        );
        lastPos = idx;
        present.add(p.chapter);
      }
      if (p.media && p.media.sourceType === "image" && p.media.imageUrl) {
        const assetPath = path.join(ROOT, p.media.imageUrl);
        assert.ok(fs.existsSync(assetPath), `页面 ${p.id} 引用的图片不存在: ${p.media.imageUrl}`);
      }
      for (const c of p.cards || []) {
        if (c && c.logoUrl) {
          const logoPath = path.join(ROOT, c.logoUrl);
          assert.ok(fs.existsSync(logoPath), `页面 ${p.id} 卡片 ${c.id} 引用的产品 Logo 不存在: ${c.logoUrl}`);
        }
      }
      for (const pt of p.partners || []) {
        if (pt && pt.logoUrl) {
          const ptPath = path.join(ROOT, pt.logoUrl);
          assert.ok(fs.existsSync(ptPath), `页面 ${p.id} 伙伴 ${pt.id} 引用的客户 Logo 不存在: ${pt.logoUrl}`);
        }
      }
    }
    for (const req of requiredOrder) {
      assert.ok(present.has(req), `缺少必需章节: ${req}`);
    }
  }

  assert.ok(fs.existsSync(path.join(ROOT, state.globalConfig.logoUrl)));
  assert.ok(fs.existsSync(path.join(ROOT, state.globalConfig.qrCodeUrl)));

  /* 顶部工具栏不得使用会隐式触发 overflow-y:auto 的 overflow-x:auto，避免裁切「保存与导出」下拉菜单 */
  const workspaceCss = fs.readFileSync(path.join(ROOT, "css/workspace.css"), "utf8");
  const topbarRuleMatch = workspaceCss.match(/\.workspace-topbar\s*\{[^}]*\}/);
  assert.ok(topbarRuleMatch, "workspace.css 缺少 .workspace-topbar 样式规则");
  assert.equal(/overflow-x\s*:\s*auto|overflow\s*:\s*hidden/i.test(topbarRuleMatch[0]), false, ".workspace-topbar 不得裁切保存与导出下拉菜单");
});

test("全局品牌配置单向同步至 PPT 与白皮书彩页", () => {
  const { PXS } = loadRuntime();
  const store = PXS.createStore();

  store.updateGlobal({
    brandName: "定制品牌 ACME AI",
    docTitle: "ACME 企业智算底座白皮书",
    docSubtitle: "私有化异构算力与模型网关一体化平台",
    companyName: "某某智算运营有限公司"
  });

  const st = store.getState();
  /* 渲染层对文末插入 U+2060 / U+00A0 防孤字，比较可见文本时先还原 */
  const visible = (html) => html.replace(/\u2060/g, "").replace(/\u00A0/g, " ");
  const pptCoverHtml = visible(PXS.renderPPTSlide(st.pptPages[0], 1, 26, st.globalConfig, { isEditing: false }));
  const pptInnerHtml = visible(PXS.renderPPTSlide(st.pptPages[3], 4, 26, st.globalConfig, { isEditing: false }));
  const wpFirstHtml = visible(PXS.renderBrochurePage(st.brochurePages[0], 1, 13, st.globalConfig, { isEditing: false }));
  const wpInnerHtml = visible(PXS.renderBrochurePage(st.brochurePages[2], 3, 13, st.globalConfig, { isEditing: false }));

  assert.ok(pptCoverHtml.includes("ACME 企业智算底座白皮书"));
  assert.ok(pptCoverHtml.includes("私有化异构算力与模型网关一体化平台"));
  assert.ok(pptCoverHtml.includes('data-has-bg="1"'));
  assert.ok(pptCoverHtml.includes("cover-bg-layer"));
  assert.ok(pptInnerHtml.includes("定制品牌 ACME AI"));
  assert.ok(pptInnerHtml.includes("某某智算运营有限公司"));
  assert.ok(wpFirstHtml.includes("ACME 企业智算底座白皮书"));
  assert.ok(wpFirstHtml.includes("私有化异构算力与模型网关一体化平台"));
  assert.ok(wpFirstHtml.includes('data-layout="wp-cover-page"'));
  assert.ok(wpFirstHtml.includes('data-has-bg="1"'));
  assert.ok(wpFirstHtml.includes("wp-cover-bg-layer"));
  assert.equal(st.brochurePages[0].cards.length, 0);
  assert.equal(st.brochurePages[0].metrics.length, 0);
  assert.ok(wpInnerHtml.includes("定制品牌 ACME AI"));
});

test("标题与正文末尾防孤字：末 4 字（含拉丁数字时 7 字符）以 WORD JOINER 粘连且不改变数据", () => {
  const { PXS } = loadRuntime();
  const store = PXS.createStore();
  store.updatePageField("ppt", "ppt-24", "subtitle", "最快 1~3 个工作日即可在贵方内网实测全栈能力。");
  store.updatePageField("ppt", "ppt-20", "metrics.0.note", "区别于全局集群利用率 40%+");
  const st = store.getState();
  const closing = PXS.renderPPTSlide(store.getPage("ppt", "ppt-24"), 26, 26, st.globalConfig, { isEditing: false });
  const solution = PXS.renderPPTSlide(store.getPage("ppt", "ppt-20"), 22, 26, st.globalConfig, { isEditing: false });

  const cover = PXS.renderPPTSlide(st.pptPages[0], 1, 26, st.globalConfig, { isEditing: false });
  assert.ok(cover.includes("企\u2060业\u2060级\u2060智\u2060算\u2060平\u2060台"));
  assert.ok(closing.includes("栈\u2060能\u2060力\u2060。"));
  assert.ok(solution.includes("用\u2060率\u2060\u00A0\u20604\u20600\u2060%\u2060+"));
  assert.equal(store.getPage("ppt", "ppt-24").subtitle, "最快 1~3 个工作日即可在贵方内网实测全栈能力。");
});

test("单页版式热切换与图片方位/比例/焦点调控无损保留数据", () => {
  const { PXS } = loadRuntime();
  const store = PXS.createStore();
  const pageId = "ppt-07";

  const beforeCardsCount = store.getPage("ppt", pageId).cards.length;
  assert.ok(beforeCardsCount > 0);

  store.updatePageField("ppt", pageId, "layout", "feature-grid");
  store.updatePageField("ppt", pageId, "layout", "split-feature");
  store.updatePageField("ppt", pageId, "media.position", "left");
  store.updatePageField("ppt", pageId, "media.ratio", 56);
  store.updatePageField("ppt", pageId, "media.sourceType", "image");
  store.updatePageField("ppt", pageId, "media.imageUrl", "assets/screenshots/digital-twin.png");
  store.updatePageField("ppt", pageId, "media.fit", "cover");
  store.updatePageField("ppt", pageId, "media.zoom", 125);
  store.updatePageField("ppt", pageId, "media.focalX", 30);
  store.updatePageField("ppt", pageId, "media.focalY", 70);
  store.updatePageField("ppt", pageId, "media.frame", "browser");

  const updated = store.getPage("ppt", pageId);
  assert.equal(updated.cards.length, beforeCardsCount);
  assert.equal(updated.media.position, "left");
  assert.equal(updated.media.ratio, 56);

  const html = PXS.renderPPTSlide(updated, 7, 18, store.getState().globalConfig, { isEditing: true });
  assert.ok(html.includes('data-media-pos="left"'));
  assert.ok(html.includes("--media-ratio:56%"));
  assert.ok(html.includes('data-frame="browser"'));
  assert.ok(html.includes("object-fit:cover"));
  assert.ok(html.includes("object-position:30% 70%"));
  assert.ok(html.includes("transform:scale(1.25)"));
});

test("撤销重做栈、单页元素增删排序与最少保留一页不变量", () => {
  const { PXS } = loadRuntime();
  const store = PXS.createStore();

  const origTitle = store.getPage("ppt", "ppt-02").title;
  store.updatePageField("ppt", "ppt-02", "title", "修改后的行业背景结论标题");
  assert.equal(store.getPage("ppt", "ppt-02").title, "修改后的行业背景结论标题");

  assert.equal(store.undo(), true);
  assert.equal(store.getPage("ppt", "ppt-02").title, origTitle);
  assert.equal(store.redo(), true);
  assert.equal(store.getPage("ppt", "ppt-02").title, "修改后的行业背景结论标题");

  const cLen = store.getPage("ppt", "ppt-02").cards.length;
  store.addCard("ppt", "ppt-02");
  assert.equal(store.getPage("ppt", "ppt-02").cards.length, cLen + 1);
  const lastTitle = store.getPage("ppt", "ppt-02").cards[cLen].title;
  store.moveCard("ppt", "ppt-02", cLen, -1);
  assert.equal(store.getPage("ppt", "ppt-02").cards[cLen - 1].title, lastTitle);

  /* 验证列表删至最后 1 页时拒绝继续删除 */
  const wpIds = store.getPages("brochure").map((p) => p.id);
  for (let i = 0; i < wpIds.length - 1; i += 1) {
    assert.equal(store.deletePage("brochure", wpIds[i]), true);
  }
  assert.equal(store.getPages("brochure").length, 1);
  assert.equal(store.deletePage("brochure", wpIds[wpIds.length - 1]), false);
  assert.equal(store.getPages("brochure").length, 1);
});

test("PPT 到白皮书彩页的显式章节同步与离线源码自注册契约", () => {
  const { PXS, scriptFiles } = loadRuntime();
  const store = PXS.createStore();

  store.updatePageField("ppt", "ppt-22", "title", "全新定制双轮商业模式标题");
  const synced = store.syncChapterFromPPT("wp-11", "商业模式");
  assert.equal(synced, true);
  assert.equal(store.getPage("brochure", "wp-11").title, "全新定制双轮商业模式标题");
  assert.notEqual(store.getPage("brochure", "wp-01").title, "全新定制双轮商业模式标题");

  /* 确保 index.html 声明的全部运行时模块均已注册离线源码，并可在独立沙箱中自举渲染 */
  assert.equal(Array.isArray(PXS.__sources), true);
  assert.equal(PXS.__sources.length, scriptFiles.length);

  const exportSandbox = createSandbox();
  vm.runInContext(PXS.__sources.join("\n;\n"), exportSandbox, { filename: "standalone-export-bundle.js" });
  const exportedPXS = exportSandbox.PXSPresentation;
  const exportedState = exportedPXS.createDefaultState();
  assert.equal(exportedState.pptPages.length, 26);
  assert.equal(exportedState.brochurePages.length, 11);
  assert.equal(exportedPXS.getDiagramCatalog().length, 24);
});

test("直编占位符识别与草稿存储 localStorage 降级闭环", async () => {
  const mem = new Map();
  const fakeLS = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, String(v)),
    removeItem: (k) => mem.delete(k)
  };
  const { PXS } = loadRuntime({ localStorage: fakeLS });

  assert.equal(PXS.isEditPlaceholder("media.caption", PXS.EDIT_PLACEHOLDERS.mediaCaption), true);
  assert.equal(PXS.isEditPlaceholder("lead", PXS.EDIT_PLACEHOLDERS.brochureLead), true);
  assert.equal(PXS.isEditPlaceholder("lead", PXS.EDIT_PLACEHOLDERS.brochureCoverLead), true);
  assert.equal(PXS.isEditPlaceholder("lead", "正式白皮书导语内容"), false);

  const store = PXS.createStore();
  store.updateGlobal({ brandName: "降级持久化测试品牌" });
  const backend = await store.saveDraftNow();
  assert.equal(backend, "localstorage");

  const reloaded = PXS.createStore();
  const loadedFrom = await reloaded.loadSavedDraft();
  assert.equal(loadedFrom, "draft");
  assert.equal(reloaded.getState().globalConfig.brandName, "降级持久化测试品牌");
});

test("产品卡片矩阵版式渲染与整体架构防透方案契约", () => {
  const { PXS } = loadRuntime();
  const store = PXS.createStore();
  const st = store.getState();

  const overview = store.getPage("ppt", "ppt-06");
  assert.equal(overview.layout, "product-cards");
  assert.equal(overview.cards.length, 6);
  const overviewHtml = PXS.renderPPTSlide(overview, 6, st.pptPages.length, st.globalConfig, { isEditing: true });
  assert.equal((overviewHtml.match(/class="product-module-card"/g) || []).length, 6);
  assert.equal((overviewHtml.match(/class="appstore-logo"/g) || []).length, 6);
  assert.equal((overviewHtml.match(/class="appstore-logo-img"/g) || []).length, 6);
  assert.equal((overviewHtml.match(/class="appstore-footer-strip"/g) || []).length, 6);
  assert.ok(overviewHtml.includes('data-edit-path="cards.0.bullets.0"'));
  assert.equal(overviewHtml.includes("content-card"), false);
  assert.equal(overviewHtml.includes("kv-pill"), false);

  /* 白皮书第 4 页产品全貌卡片矩阵版式契约（2×3 六大产品卡片） */
  const wpOverview = st.brochurePages[3];
  assert.equal(wpOverview.id, "wp-03");
  assert.equal(wpOverview.layout, "wp-product-cards");
  assert.equal(wpOverview.cards.length, 6);
  const wpOverviewHtml = PXS.renderBrochurePage(wpOverview, 4, st.brochurePages.length, st.globalConfig, {
    isEditing: true
  });
  assert.ok(wpOverviewHtml.includes('data-layout="wp-product-cards"'));
  assert.equal((wpOverviewHtml.match(/class="product-module-card"/g) || []).length, 6);
  assert.equal((wpOverviewHtml.match(/class="appstore-logo-img"/g) || []).length, 6);
  assert.equal((wpOverviewHtml.match(/class="appstore-footer-strip"/g) || []).length, 6);
  assert.ok(wpOverviewHtml.includes('data-edit-path="cards.0.bullets.0"'));
  assert.equal(wpOverviewHtml.includes("content-card"), false);
  assert.equal(wpOverviewHtml.includes("kv-pill"), false);

  /* 白皮书第 3 页公司介绍页包含 9 家客户与生态伙伴 Logo 墙 */
  const wpCompany = st.brochurePages[2];
  assert.equal(wpCompany.id, "wp-02");
  assert.equal(wpCompany.partners.length, 9);
  const wpCompanyHtml = PXS.renderBrochurePage(wpCompany, 3, st.brochurePages.length, st.globalConfig, {
    isEditing: false
  });
  assert.ok(wpCompanyHtml.includes("已服务客户与生态伙伴"));
  assert.equal((wpCompanyHtml.match(/class="partner-wall-item"/g) || []).length, 9);

  /* 整体架构页与 3D/平面分层架构图面向外部汇报，不泄露底层技术栈与实现细节词 */
  const archPage = store.getPage("ppt", "ppt-08");
  const archHtml = PXS.renderPPTSlide(archPage, 8, st.pptPages.length, st.globalConfig, { isEditing: false });
  for (const leak of ["Volcano", "Dragonfly", "Operator", "RoCEv2", "OIDC", "零数据库内存快照"]) {
    assert.equal(archHtml.includes(leak), false, `整体架构页 P08 不应泄露底层实现细节词: ${leak}`);
  }

  /* 魔哈防拷页不写具体信封加密或加密算法类型 */
  const mohaVaultPage = store.getPage("ppt", "ppt-18");
  const mohaVaultHtml = PXS.renderPPTSlide(mohaVaultPage, 20, st.pptPages.length, st.globalConfig, { isEditing: false });
  for (const leak of ["信封加密", "SM4", "AES-256", "KMS"]) {
    assert.equal(mohaVaultHtml.includes(leak), false, `魔哈防拷页 P20 不应写具体加密实现或类型: ${leak}`);
  }
});

test("全量 26 页 PPT 与 11 页白皮书彩页渲染无噪点与视觉文案契约", () => {
  const { PXS } = loadRuntime();
  const state = PXS.createDefaultState();

  const forbiddenTokens = [
    "新建",
    "/api/",
    "idle-disks",
    "accelerator_pod_info",
    "undefined",
    "NaN",
    "content-card",
    "kv-pill",
    "钢铁绿城",
    "区别于全局集群利用率",
    "Warmup-CSI",
    "Batch 公平租约",
    "TCM",
    "Dragonfly",
    "Volcano",
    "SM4",
    "AES-256",
    "KMS",
    "信封加密"
  ];
  const stripJoiners = (s) => s.replace(/\u2060/g, "").replace(/\u00A0/g, " ");

  state.pptPages.forEach((p, idx) => {
    const html = PXS.renderPPTSlide(p, idx + 1, state.pptPages.length, state.globalConfig, { isEditing: false });
    const plain = stripJoiners(html);
    assert.ok(html.includes('class="ppt-slide"'));
    for (const token of forbiddenTokens) {
      assert.equal(plain.includes(token), false, `PPT 页 ${p.id} 出现了禁止的内部/噪点词: ${token}`);
    }
  });

  state.brochurePages.forEach((p, idx) => {
    const html = PXS.renderBrochurePage(p, idx + 1, state.brochurePages.length, state.globalConfig, { isEditing: false });
    const plain = stripJoiners(html);
    assert.ok(html.includes('class="brochure-page'));
    for (const token of forbiddenTokens) {
      assert.equal(plain.includes(token), false, `白皮书页 ${p.id} 出现了禁止的内部/噪点词: ${token}`);
    }
  });

  const catalog = PXS.getDiagramCatalog();
  assert.equal(catalog.length, 24);
  for (const d of catalog) {
    const svg = PXS.renderDiagram(d.id);
    assert.ok(svg.startsWith("<svg") && svg.endsWith("</svg>"), `矢量图 ${d.id} 输出格式不完整`);
    assert.equal(svg.includes('viewBox="0 0 900 560"'), false, `矢量图 ${d.id} 未配置 TIGHT_VIEWBOX 紧致视口`);
    assert.ok(svg.includes("var(--brand-"), `矢量图 ${d.id} 未绑定全局 CSS 品牌主题变量`);
    const vbMatch = svg.match(/viewBox="([^"]+)"/);
    assert.ok(vbMatch, `矢量图 ${d.id} 缺少 viewBox`);
    const vw = Number(vbMatch[1].trim().split(/\s+/)[2]);
    assert.ok(vw >= 790 && vw <= 1120, `矢量图 ${d.id} 光学视口宽度 ${vw} 超出统一标尺区间 [790, 1120]`);
  }
});

test("双语切换契约：英文 26 页 PPT、11 页白皮书及 24 幅 SVG 完整无残留中文", () => {
  const { PXS } = loadRuntime();
  const store = PXS.createStore(undefined, "en");
  assert.equal(store.getLang(), "en");

  const enGc = store.getGlobalConfig("en");
  const enPpt = store.getPages("ppt", "en");
  const enWp = store.getPages("brochure", "en");
  assert.equal(enPpt.length, 26);
  assert.equal(enWp.length, 11);
  assert.equal(enGc.brandName, "Poxiaoshi");

  const stripComments = (s) => s.replace(/<!--[\s\S]*?-->/g, "");
  enPpt.forEach((p, idx) => {
    const html = stripComments(PXS.renderPPTSlide(p, idx + 1, enPpt.length, enGc, { isEditing: false, lang: "en" }));
    assert.ok(html.includes('data-lang="en"'), `英文 PPT ${p.id} 缺少 data-lang="en"`);
    assert.equal(/[\u4e00-\u9fff]/.test(html), false, `英文 PPT ${p.id} 残留中文可见文本`);
  });

  enWp.forEach((p, idx) => {
    const html = stripComments(PXS.renderBrochurePage(p, idx + 1, enWp.length, enGc, { isEditing: false, lang: "en" }));
    assert.ok(html.includes('data-lang="en"'), `英文白皮书 ${p.id} 缺少 data-lang="en"`);
    assert.equal(/[\u4e00-\u9fff]/.test(html), false, `英文白皮书 ${p.id} 残留中文可见文本`);
  });

  for (const d of PXS.getDiagramCatalog("en")) {
    const svg = stripComments(PXS.renderDiagram(d.id, "en"));
    assert.equal(/[\u4e00-\u9fff]/.test(svg), false, `英文 SVG ${d.id} 残留中文可见文本`);
  }

  /* 切换语言后共享主题字段联动，独立文案互不污染 */
  store.updateGlobal({ brandName: "Poxiaoshi Global" });
  assert.equal(store.getGlobalConfig("en").brandName, "Poxiaoshi Global");
  assert.equal(store.getGlobalConfig("zh").brandName, "破晓石科技");
  store.setLang("zh");
  assert.equal(store.getGlobalConfig().brandName, "破晓石科技");
});

test("硬伤修复与尽调口径契约：无黑盒贬损措辞、白皮书图号连续、SVG 字号达标", () => {
  const { PXS } = loadRuntime();
  const state = PXS.createDefaultState();
  const zhGc = state.globalConfig;

  const pptHtmlAll = state.pptPages
    .map((p, idx) => PXS.renderPPTSlide(p, idx + 1, state.pptPages.length, zhGc, { isEditing: false, lang: "zh" }))
    .join("\n");
  const wpHtmlAll = state.brochurePages
    .map((p, idx) => PXS.renderBrochurePage(p, idx + 1, state.brochurePages.length, zhGc, { isEditing: false, lang: "zh" }))
    .join("\n");

  /* 1. 消除竞品贬损措辞 */
  assert.equal(/公有云黑盒|黑盒锁定|黑盒收费/.test(pptHtmlAll), false, "中文 PPT 不应包含黑盒贬损措辞");
  assert.equal(/公有云黑盒|黑盒锁定|黑盒收费/.test(wpHtmlAll), false, "中文白皮书不应包含黑盒贬损措辞");

  /* 2. 白皮书图编号连续递增无断号 */
  const figNums = [...wpHtmlAll.matchAll(/图\s*(\d{2})｜/g)].map((m) => Number(m[1]));
  assert.equal(figNums.length, 9, "白皮书应包含 9 幅编号插图");
  assert.deepEqual(
    figNums,
    Array.from({ length: 9 }, (_, i) => i + 1),
    "白皮书图编号必须从 01 连续递增至 09"
  );

  /* 3. PPT 与白皮书竞品对比表行数一致（5 行） */
  const ppt10 = state.pptPages.find((p) => p.id === "ppt-10");
  const wp04 = state.brochurePages.find((p) => p.id === "wp-04");
  assert.equal(ppt10.table.rows.length, 5);
  assert.equal(wp04.table.rows.length, 5);

  /* 4. 确认已清理所有口径说明角标，不残留 footnote DOM */
  assert.equal(/口径说明/.test(pptHtmlAll), false, "PPT 不应包含口径说明");
  assert.equal(/口径说明/.test(wpHtmlAll), false, "白皮书不应包含口径说明");
  assert.equal(pptHtmlAll.includes('class="slide-footnote"'), false, "PPT 不应渲染 slide-footnote");
  assert.equal(wpHtmlAll.includes('class="wp-footnote"'), false, "白皮书不应渲染 wp-footnote");

  /* 5. 全量 SVG 矢量图字号下限 >= 10px */
  for (const d of PXS.getDiagramCatalog("zh")) {
    const svg = PXS.renderDiagram(d.id, "zh");
    const sizes = [...svg.matchAll(/font-size="([0-9.]+)"/g)].map((m) => Number(m[1]));
    const minSize = Math.min(...sizes);
    assert.ok(minSize >= 10, `SVG ${d.id} 存在过小字号: ${minSize}px`);
  }

  /* 6. SVG defs ID 按实例全局唯一，杜绝多页同屏/PDF 打印引用到隐藏 defs 导致图形丢失 */
  const s1 = PXS.renderDiagram("four-layer-iso", "zh");
  const s2 = PXS.renderDiagram("four-layer-iso", "zh");
  const ids1 = new Set([...s1.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const ids2 = new Set([...s2.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  assert.ok(ids1.size > 0 && ids2.size > 0, "SVG 应包含 scoped defs id");
  for (const id of ids1) {
    assert.equal(ids2.has(id), false, `连续渲染的 SVG 出现重复 defs id: ${id}`);
  }
  assert.equal(/url\(#(artFloat|glassCore|ribbonMain|ribbonLoss)\)/.test(s1), false, "SVG 内部不应残留未加前缀的全局 url(#id) 引用");
});
