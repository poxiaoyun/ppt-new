# 晓石 PXS 产品 PPT 与白皮书彩页框架设计契约（DESIGN）

## 目标与范围

本仓库提供面向外部展示的 **晓石 Rune AI 智算平台 2.0（pxs）** 产品演示 PPT（16:9 横版，26 页）与产品白皮书彩页（A4 纵向，13 页，含独立出版封面）一体化 H5 框架，采用零构建原生 HTML5 / CSS3 / JavaScript 实现，支持直接双击打开或任意静态服务器托管。

## 核心不变量与所有权

1. **单一状态源（`WorkspaceStore`，`js/store.js`）**
   - `WorkspaceStore` 是全部可变状态的唯一权威所有者：
     - `globalConfig`：品牌 Logo、产品正副标题、品牌简称、公司名称、Slogan、演讲人/版本日期、联系方式、二维码、4 套柔和渐变配色预设及自定义主题色、页眉/页脚/页码策略。
     - `pptPages[]`：16:9（`1920 × 1080`）演示文稿页面有序集合。
     - `brochurePages[]`：A4（`210mm × 297mm`）白皮书彩页有序集合。
   - **单向数据流**：画布内所见即所得直编（`data-edit-path` / `data-edit-global`）与右侧检查器表单（`js/inspector.js`、`js/global-config-modal.js`）只向 `WorkspaceStore` 发送命令；视图层（`js/renderer-common.js`、`js/renderer-ppt.js`、`js/renderer-brochure.js`）是 `WorkspaceStore.getState()` 的纯投影，不持有独立业务状态副本。

2. **双画幅同源分治（Dual-Canvas Projection）**
   - PPT 与白皮书彩页共享 `globalConfig`、主题 CSS 变量（`css/tokens.css`）、媒体素材目录与正交页面结构契约 `PageSpec`，但维护各自适配画幅阅读密度的页面序列与版式预设。
   - 跨形态同步只经显式单向命令 `syncChapterFromPPT(brochurePageId, chapter)` 执行（且上限截断为 2 论点 / 2 指标），不做隐式双向覆盖，保护两侧独立精修成果。

3. **正交页面结构与无损版式切换**
   - 每个 `PageSpec` 由正交数据槽位组成：`eyebrow`、`title`（可选 `useGlobalTitle` 绑定全局标题）、`subtitle`、`lead`、`metrics[]`、`cards[]`（在无框模式下投影为最多 2 个细线底纹论点柱）、`table`、`callout` 以及 `media`（方位 `position`、比例 `ratio`、来源 `sourceType`、矢量图 `diagramId` / 图片 `imageUrl`、裁切 `fit`、缩放 `zoom`、焦点 `focalX/focalY`、外框 `frame`、图注 `caption`）。
   - 切换 `layout`、`columns` 或 `media.position` 只改变布局容器投影，不清空未在当前版式显示的槽位数据。

4. **媒体比例、主题换肤联动与统一光学视口契约**
   - **矢量架构图（`js/diagrams/`）**：全部 24 幅工业级矢量图全面绑定 CSS 主题变量（`var(--brand-primary / --brand-accent / --brand-cyan / --brand-secondary)`），切换全局主题预设时与全站版式 100% 实时联动换肤；`js/diagrams/primitives.js` 中的 `TIGHT_VIEWBOX` 统一规范在 `800 ~ 890` 光学视口宽度带，确保跨页图内字号标尺严格一致。
   - **真去卡片化舞台**：矢量图容器 `media-slot-box[data-media-kind="diagram"]` 与论点栏、数字轨全面采用纯透明基底 + `1px` 建筑基准细线 + 官方 Logo 衍生的「破晓双脉」不对称双胶囊超级符号，无灰蓝圆角色块堆叠。
   - **产品界面截图**：`media-frame[data-media-kind="image"]` 按图片原生宽高比自适应高度（`height: auto; max-height: 100%`），浏览器视窗外壳紧贴截图边缘。

5. **前后台分离、不可变版本与持久化边界**
   - **角色与路由边界**：前台 `/`（`index.html`，`data-app-role="viewer"`）为纯只读展示，仅消费公开只读版本接口，支持顶栏版本下拉与 `?v=版本号` 直链；后台 `/admin`（`admin.html`，`data-app-role="admin"`）经 `server/auth.mjs`（环境变量凭据 + `scrypt` 校验 + `HttpOnly` Cookie）鉴权门控后开放编辑、草稿保存与版本发布。
   - **草稿与版本快照隔离**：`server/repository.mjs` 是版本索引（`data/versions.json`）、不可变版本快照（`data/snapshots/<id>.json`）、编辑草稿（`data/draft.json`）与哈希去重图片（`data/uploads/<hash>.<ext>`）的唯一权威所有者；所有落盘走进程内串行队列 + 临时文件原子替换。未点击「保存发布」前草稿不影响前台；已发布快照不可篡改，历史回滚仅恢复至草稿；禁止下架或删除当前前台默认版及唯一上架版。
   - **离线降级与单文件导出**：离线 `file://` 打开时保留 `js/draft-storage.js`（当前版本 `pxs_presentation_studio_v30`）与出厂内容降级；本地工程文件保存、单文件 HTML 打包与 PDF 打印由 `js/exporter.js` 统一承载，导出单文件 HTML 时自动剔除后台登录层与管理弹窗，输出只读展示版（`__PXS_READONLY_EXPORT__ = true`）。
   - 打印导出通过动态注入 `@page` 规格（PPT 模式 `1920px × 1080px` 无边距；白皮书彩页模式 `A4 portrait` 无边距）输出原生矢量 PDF。

6. **视觉与观点密度不变量**
   - **去卡片化开放画布**：摒弃圆角边框卡片堆砌、图标小方块与控制台胶囊标签；以纯白画廊基底（`#FFFFFF`）、柔和边角丝绸渐晕、柔和底纹视觉舞台（`--stage-tonal-bg` / `--column-tonal-bg`）与顶部短渐变细线建立秩序。
   - **单页单核心观点**：每一页 PPT（26 页）与每一页白皮书彩页（13 页，含独立出版封面）只抛出 **1 个核心观点**并围绕其阐释；除 `product-cards` 产品能力矩阵页允许 6 张卡片外，其余叙事页支撑论点严格 `<= 2`，关键数字组严格 `<= 2`（由 `tests/store-and-render.test.mjs` 强制守护）。
