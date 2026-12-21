import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function loadRuntime() {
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
    Error
  };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  vm.createContext(sandbox);

  const files = [
    "js/diagrams.js",
    "js/default-data.js",
    "js/store.js",
    "js/renderer.js"
  ];

  for (const rel of files) {
    const code = fs.readFileSync(path.join(ROOT, rel), "utf8");
    vm.runInContext(code, sandbox, { filename: rel });
  }
  return sandbox.PXSPresentation;
}

test("章节结构与本地静态素材完整性契约", () => {
  const PXS = loadRuntime();
  const state = PXS.createDefaultState();

  assert.equal(state.pptPages.length, 24);
  assert.equal(state.brochurePages.length, 12);

  /* 单页观点聚焦不变量：每页只立 1 个核心观点，支撑论点绝不超过 2 个 */
  for (const p of [...state.pptPages, ...state.brochurePages]) {
    assert.ok(p.title && p.title.trim().length > 0, `页面 ${p.id} 缺少核心观点主标题`);
    assert.ok(
      p.cards.length <= 2,
      `页面 ${p.id} (${p.title}) 违反“每页不超过 2 个支撑论点”原则，当前为 ${p.cards.length} 个`
    );
    assert.ok(
      p.metrics.length <= 2,
      `页面 ${p.id} 关键数字超过 2 组，当前为 ${p.metrics.length} 组`
    );
  }

  const requiredOrder = [
    "行业背景",
    "公司介绍",
    "产品介绍",
    "核心功能",
    "解决方案",
    "商业模式",
    "客户案例"
  ];

  for (const list of [state.pptPages, state.brochurePages]) {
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
    }
    for (const req of requiredOrder) {
      assert.ok(present.has(req), `缺少必需章节: ${req}`);
    }
  }

  assert.ok(fs.existsSync(path.join(ROOT, state.globalConfig.logoUrl)));
  assert.ok(fs.existsSync(path.join(ROOT, state.globalConfig.qrCodeUrl)));
});

test("全局品牌配置单向同步至 PPT 与白皮书彩页", () => {
  const PXS = loadRuntime();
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
  const pptCoverHtml = visible(PXS.renderPPTSlide(st.pptPages[0], 1, 18, st.globalConfig, { isEditing: false }));
  const pptInnerHtml = visible(PXS.renderPPTSlide(st.pptPages[3], 4, 18, st.globalConfig, { isEditing: false }));
  const wpFirstHtml = visible(PXS.renderBrochurePage(st.brochurePages[0], 1, 8, st.globalConfig, { isEditing: false }));
  const wpInnerHtml = visible(PXS.renderBrochurePage(st.brochurePages[2], 3, 8, st.globalConfig, { isEditing: false }));

  assert.ok(pptCoverHtml.includes("ACME 企业智算底座白皮书"));
  assert.ok(pptCoverHtml.includes("私有化异构算力与模型网关一体化平台"));
  assert.ok(pptInnerHtml.includes("定制品牌 ACME AI"));
  assert.ok(pptInnerHtml.includes("某某智算运营有限公司"));
  assert.ok(wpFirstHtml.includes("ACME 企业智算底座白皮书"));
  assert.ok(wpInnerHtml.includes("定制品牌 ACME AI"));
});

test("标题与正文末尾防孤字：末 4 字（含拉丁数字时 7 字符）以 WORD JOINER 粘连且不改变数据", () => {
  const PXS = loadRuntime();
  const store = PXS.createStore();
  store.updatePageField("ppt", "ppt-24", "subtitle", "最快 1~3 个工作日即可在贵方内网实测全栈能力。");
  store.updatePageField("ppt", "ppt-20", "metrics.0.note", "区别于全局集群利用率 40%+");
  const st = store.getState();
  const closing = PXS.renderPPTSlide(st.pptPages[23], 24, 24, st.globalConfig, { isEditing: false });
  const solution = PXS.renderPPTSlide(st.pptPages[19], 20, 24, st.globalConfig, { isEditing: false });

  const cover = PXS.renderPPTSlide(st.pptPages[0], 1, 24, st.globalConfig, { isEditing: false });
  assert.ok(cover.includes("企\u2060业\u2060级\u2060智\u2060算\u2060平\u2060台"));
  assert.ok(closing.includes("栈\u2060能\u2060力\u2060。"));
  assert.ok(solution.includes("用\u2060率\u2060\u00A0\u20604\u20600\u2060%\u2060+"));
  assert.equal(store.getPage("ppt", "ppt-24").subtitle, "最快 1~3 个工作日即可在贵方内网实测全栈能力。");
});

test("单页版式热切换与图片方位/比例/焦点调控无损保留数据", () => {
  const PXS = loadRuntime();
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
  const PXS = loadRuntime();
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
  const PXS = loadRuntime();
  const store = PXS.createStore();

  store.updatePageField("ppt", "ppt-22", "title", "全新定制双轮商业模式标题");
  const synced = store.syncChapterFromPPT("wp-11", "商业模式");
  assert.equal(synced, true);
  assert.equal(store.getPage("brochure", "wp-11").title, "全新定制双轮商业模式标题");
  assert.notEqual(store.getPage("brochure", "wp-01").title, "全新定制双轮商业模式标题");

  /* 确保所有核心模块均已注册离线源码，保证 file:// 下也能导出独立单文件 HTML */
  assert.equal(Array.isArray(PXS.__sources), true);
  assert.equal(PXS.__sources.length, 4);
});

test("全量 24 页 PPT 与 12 页白皮书彩页渲染无噪点与视觉文案契约", () => {
  const PXS = loadRuntime();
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
    "TCM"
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
  assert.equal(catalog.length, 20);
  for (const d of catalog) {
    const svg = PXS.renderDiagram(d.id);
    assert.ok(svg.startsWith("<svg") && svg.endsWith("</svg>"), `矢量图 ${d.id} 输出格式不完整`);
    assert.equal(svg.includes('viewBox="0 0 900 560"'), false, `矢量图 ${d.id} 未配置 TIGHT_VIEWBOX 紧致视口`);
    assert.ok(svg.includes("var(--brand-"), `矢量图 ${d.id} 未绑定全局 CSS 品牌主题变量`);
    const vbMatch = svg.match(/viewBox="([^"]+)"/);
    assert.ok(vbMatch, `矢量图 ${d.id} 缺少 viewBox`);
    const vw = Number(vbMatch[1].trim().split(/\s+/)[2]);
    assert.ok(vw >= 790 && vw <= 910, `矢量图 ${d.id} 光学视口宽度 ${vw} 超出统一标尺区间 [790, 910]`);
  }
});
