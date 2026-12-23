# RUNE AI 企业级智算平台 2.0（PXS）产品 PPT 与白皮书彩页一体化 H5 框架

面向外部售前汇报、客户交流与宣传派发的 **破晓石 RUNE AI 企业级智算平台 2.0（pxs）** 双形态 HTML5 展示与编辑框架。零构建依赖，直接双击 `index.html` 或通过任意静态 Web 服务即可运行。

## 核心特性

1. **去卡片化无框画廊美学 + 柔和渐晕视觉规范**
   - 彻底摒弃传统 B 端圆角卡片框堆砌与框套框流程图，采用纯白画廊基底 + 极柔和边角丝绸渐晕 + 柔和色温舞台托底 + 顶部短渐变细线与纯粹字体张力。
   - 全屏 16:9 演示与 A4 纵向白皮书画册共用统一品牌视觉规范，同时各自采用适配阅读密度的独立页面编排。

2. **单页单核心观点编排（26 页 PPT + 13 页 A4 白皮书彩页，含独立出版封面）**
   - 严格遵循「每页只抛出 1 个核心观点并围绕阐述」的叙事原则（产品全貌页为 3×2 六大产品卡片矩阵，其余叙事页支撑论点不超过 2 个），完整覆盖七大章节：
     - **封面** → **行业背景**（88% 探索 vs `<10%` 投产剪刀差、底层碎片与上层变现双断层）
     - **公司介绍**（云原生自研基因与全信创无锁定生态、400 卡百亿 Token 生产实绩）
     - **产品介绍**（App Store 风格六大产品专属 Logo 卡片矩阵、五端独立门户、传统横向四层平面架构图、解决问题与 TCO 对比、赛道竞品差异化）
     - **核心功能**（多算力资源池与调度协同、齐步调度与空闲休眠、NVIDIA/昇腾双生态原生 PD 分离推理、节点级 P2P 预热、50+ 模板全流程训推、RuneBox 云原生开发机、AIRouter 双安全透镜网关、AIRouter 计量计费/订阅计划/套餐/分级限速/充值券、魔哈 AI 开发者社区/魔空间/SDK 与社区交流、魔哈资产血缘与全链路密文防拷、BOSS 全景运维与 3D 机房数字孪生）
     - **解决方案**（区域/运营商智算中心建运一体、政企高安全私域专有云、高校科研敏捷创新工场）
     - **商业模式**（按 GPU 数量阶梯授权、机构级 OEM 深度定制与生态联合合作开发等多元灵活模式）
     - **客户案例与封底**（四川 400 卡华为昇腾智算中心标杆实证、跨行业脱敏实践、POC 借测与联系通道）

3. **24 幅工业级精细矢量绘图 + 精选机构级 OEM 界面截图**
   - 内置 24 幅紧致视口（`TIGHT_VIEWBOX`）手绘 SVG 架构与信息设计图（含传统横向四层平台架构图、多算力资源池与调度协同图、NVIDIA/昇腾双生态 PD 分离光路、RuneBox 开发机持久化与快照图、AIRouter 计费订阅限速充值券闭环图、魔哈社区四维资产与 SDK 全景图、按 GPU 数量授权与深度定制合作开发商业模式图等），全部绑定全局 CSS 主题变量实时换肤，任意放大或打印 PDF 均清晰锐利。
   - 配套精选真实产品工作台截图（支持机构级 OEM 品牌替换），外框严格贴合截图原生比例。

4. **全局品牌配置与单页独立编辑**
   - **全局品牌配置**：统一设置 Logo（支持上传 SVG/PNG）、主/副标题、品牌简称、公司名、Slogan、演讲人/版本日期、联系方式与二维码、4 套柔和渐变色预设及自定义色板、页眉页脚开关，PPT 与白皮书彩页实时同步。
   - **单页独立管理**：支持画布内点击文字所见即所得直编；右侧抽屉支持版式切换（不丢数据）、论点与指标增删排序、图片方位（左/右/上/下/全幅/隐藏）与空间占比（28%～68%）无极调节、外框风格、缩放与焦点偏移、本地上传或 `Cmd/Ctrl + V` 直接粘贴剪贴板截图，以及从 PPT 同章节一键同步内容至白皮书。

5. **前后台分离与版本发布管理（轻量零依赖 Node.js 服务端）**
   - **前台用户侧（`/`）**：纯只读展示 PPT 与白皮书，支持顶栏版本选择器与 URL `?v=版本号` 直链切换已上架历史版本，不露出编辑与管理入口。
   - **后台管理侧（`/admin`）**：管理员账号密码登录（通过环境变量 `PXS_ADMIN_USER` / `PXS_ADMIN_PASS` 配置，`scrypt` 校验 + `HttpOnly` Cookie），编辑内容实时保存至服务端草稿（不影响前台），点击「保存发布」固化为不可变新版本；支持上下架控制、切换默认版、回滚历史版本至草稿与删除非默认版。
   - **离线导出与打印兼容**：仍支持一键导出独立单文件展示版 HTML、工程 `.json` 读写与 `16:9` / `A4` 高清矢量 PDF 打印；直接双击 `index.html` 也可离线降级展示出厂内容。

## 目录结构

```text
.
├── index.html                    # 前台用户侧只读入口（/，支持版本切换与离线双击降级）
├── admin.html                    # 后台管理侧入口（/admin，登录门禁、编辑与版本发布）
├── Dockerfile                    # 单层轻量 Node 22 容器镜像（挂载 /app/data 卷持久化）
├── server/                       # 零外部依赖原生 Node.js 轻量服务
│   ├── index.mjs                 # HTTP 托管、白名单静态资源与公开/后台 API 路由
│   ├── auth.mjs                  # scrypt 密码验证、HMAC HttpOnly Cookie 与登录限流
│   ├── repository.mjs            # 版本索引、不可变快照、草稿与图片哈希去重原子存储
│   └── default-state-loader.mjs  # 复用前端 js/data/* 生成首版 v2.0.0（单一真源）
├── css/
│   ├── tokens.css                # 全局色板、渐晕、柔和底纹舞台与媒体比例规范
│   ├── workspace.css             # 工作台外壳、顶栏统一控件、左侧大纲与画布承载区
│   ├── editor-panels.css         # 右侧单页检查器抽屉、表单控件、素材库与全局配置弹窗
│   ├── slides.css                # 16:9 演示 PPT 基础框架、标准双栏与对比矩阵样式
│   ├── slides-layouts.css        # 16:9 专题版式（封面、天幕舞台、产品卡片矩阵、封底）
│   ├── brochure.css              # A4 纵向书籍级白皮书彩页样式
│   └── print.css                 # PPT 与白皮书双模式 @media print 矢量分页规则
├── js/
│   ├── core.js                   # 共享基础工具（HTML 转义、深拷贝、路径读写与编辑占位符）
│   ├── diagrams/                 # 24 幅精密矢量架构与信息设计图（按职责分 5 模块）
│   │   ├── primitives.js         # 主题色板、公共几何原语、defs 包装器与 TIGHT_VIEWBOX 注册表
│   │   ├── overview.js           # 宏观背景、公司实力与产品全景架构图
│   │   ├── compute-platform.js   # 异构调度、PD 分离、P2P、RuneBox 与魔哈社区图
│   │   ├── gateway-business.js   # AIRouter 网关、计费结算、行业方案与商业模式图
│   │   └── digital-twin.js       # 3D 机房数字孪生与服务器三维剖切建模图
│   ├── data/                     # 全局预设与 26 页 PPT / 13 页白皮书权威数据（按章节分 5 模块）
│   │   ├── config.js             # 主题预设、章节/版式元数据、内置图库与状态装配器
│   │   ├── ppt-pages-intro.js    # PPT P01–P10（封面、行业背景、公司与产品介绍）
│   │   ├── ppt-pages-core.js     # PPT P11–P21（核心功能专题）
│   │   ├── ppt-pages-closing.js  # PPT P22–P26（解决方案、商业模式、案例与封底）
│   │   └── brochure-pages.js     # 白皮书 WP00–WP12（独立出版封面与全本 12 节）
│   ├── draft-storage.js          # IndexedDB / localStorage 浏览器草稿持久化适配器
│   ├── store.js                  # 单一状态源、Schema 归一化与 40 步撤销重做命令引擎
│   ├── renderer-common.js        # 双画幅公共防孤字排印、主题换肤、媒体槽与表格原语
│   ├── renderer-ppt.js           # 16:9 PPT 纯函数渲染引擎
│   ├── renderer-brochure.js      # A4 白皮书彩页纯函数渲染引擎
│   ├── exporter.js               # 工程文件读写、单文件 HTML 打包与 PDF 打印导出器
│   ├── api-client.js             # 前后台轻量 HTTP API 客户端与图片去重上传适配
│   ├── inspector.js              # 右侧单页检查器三标签页视图与事件委托
│   ├── global-config-modal.js    # 全局品牌与视觉规范配置弹窗
│   ├── version-manager.js        # 前台版本选择器、后台登录门禁与发布/版本管理弹窗
│   └── studio.js                 # 工作台主控与交互协调器（导航、直编、快捷键、自适应缩放）
├── docs/
│   ├── copy-and-visual-optimization-plan.md # 销售+产品双视角文案与口径优化方案
│   └── visual-system-redesign-plan.md       # 产品视觉总监系统复盘与破晓双脉视觉升级方案
├── assets/
│   ├── brand/                    # 晓石官方矢量 Logo 与联系二维码
│   └── screenshots/              # 精选官方产品界面截图
├── tests/
│   ├── store-and-render.test.mjs     # 状态契约、单页 ≤2 论点与全量渲染回归测试
│   └── server-and-versions.test.mjs  # 服务端鉴权、草稿隔离、版本发布与安全边界集成测试
├── DESIGN.md                     # 架构不变量与状态所有权设计契约
└── AGENTS.md                     # 仓库级 Agent 设计红线与开发验证规范
```

## 快速开始与验证

```bash
# 1. 启动前后台一体化轻量服务（必须通过环境变量配置管理员密码）
PXS_ADMIN_USER=admin PXS_ADMIN_PASS='请替换为强密码' PORT=8090 node server/index.mjs
# 前台只读访问：http://127.0.0.1:8090/        （支持 /?v=v2.0.0 直链指定版本）
# 后台管理登录：http://127.0.0.1:8090/admin

# 可选：Docker 运行（将 data 卷持久化到宿主机）
docker build -t pxs-studio .
docker run -d -p 8090:8090 -v $(pwd)/data:/app/data \
  -e PXS_ADMIN_USER=admin -e PXS_ADMIN_PASS='请替换为强密码' pxs-studio

# 2. 运行语法静态检查与全量契约/集成回归测试
node --check js/*.js js/diagrams/*.js js/data/*.js server/*.mjs scripts/*.mjs
node --test tests/store-and-render.test.mjs tests/server-and-versions.test.mjs tests/pages-build.test.mjs

# 3. 本地预演 GitHub Pages 静态构建（产物输出至 dist/，不提交 Git）
PXS_PAGES_PASS='请替换为管理员密码' PXS_DOWNLOAD_CODES='PXS-XXXX-XXXX,PXS-YYYY-YYYY' node scripts/build-pages.mjs --out dist
```

## GitHub Pages 自动部署（前台匿名查看 + 导出下载码 + 防绕过/防截屏保护 + 后台登录编辑）

仓库内置 `.github/workflows/deploy-pages.yml`，推送至 `main` 分支或手动触发工作流时自动构建并部署至 GitHub Pages（需在仓库 `Settings → Secrets and variables → Actions` 配置 `PXS_PAGES_PASS` 与 `PXS_DOWNLOAD_CODES`）：

- **前台匿名展示（`/`）**：普通访客无需登录即可直接浏览全部 26 页 PPT 与 11 页白皮书彩页（含中英切换与全屏放映）。
- **代码零下载码与防绕过导出**：代码仓库**不包含任何下载码明文或哈希**；构建期从 Secret `PXS_DOWNLOAD_CODES` 派生每次构建独立的随机盐 SHA-256 哈希集注入 `dist/index.html` 并在启动后收归私有闭包。`@media print` 默认锁死未授权原生打印（`Cmd/Ctrl+P` 与直接调用 `window.print()` 均导向下载码弹窗），授权打印后立即清空 `#print-mount`；同时拦截 `Cmd/Ctrl+S`、右键另存、拖拽与正文复制。
- **温和版防截屏与防删水印**：前台画布叠加带访问时间与会话溯源 ID 的斜向半透明水印（`MutationObserver` 防 F12 删改自愈），检测到常见截图快捷键（`PrintScreen`、`Cmd+Shift+3/4/5`、`Ctrl/Meta+Shift+S`）时瞬间模糊画布并弹出安全提示，不因普通切窗口影响双屏演示。
- **管理员编辑入口（`/admin.html`）**：构建期从 Secret `PXS_PAGES_PASS` 派生随机加盐 `PBKDF2-SHA256`（210,000 次迭代）校验哈希注入 `admin.html`（仓库与产物均无明文密码）；管理员登录后进入静态本地编辑模式，免受前台水印与下载码门禁限制。
