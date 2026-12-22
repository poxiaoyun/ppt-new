/* ==========================================================================
   异构算力调度、推理加速、开发机与魔哈社区图 (diagrams/compute-platform.js)
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  const esc = NS.esc;
  const {
    PALETTE: { C_PRI, C_ACC, C_CYN, C_SEC, C_INK, C_SLATE, C_MUTED, C_LINE, C_WARN },
    dawnCapsules,
    polarTicks,
    isoGridLines,
    isoSlab,
    leaderNote,
    precisionWaferDie,
    wrapArt,
    registerDiagrams
  } = NS._diagramKit;

  registerDiagrams({
    /* 9. 异构算力池化：异构晶圆 → 多算力资源池管理 ⇄ 协同调度棱镜 → 工作空间配额水位（纯平面无框风格） */
    "silicon-tidal-pool": {
      name: "多元异构芯片、多算力资源池管理与调度双向协同图",
      render() {
        const pools = [
          { y: 112, clr: C_PRI, name: "整卡独占训推池", sub: "大参数训练 · 物理拓扑亲和", pct: "78% 在用", w: 138 },
          { y: 222, clr: C_CYN, name: "vGPU / vNPU 分片池", sub: "1/2 ~ 1/8 算力显存硬隔离", pct: "64 份就绪", w: 108 },
          { y: 332, clr: C_ACC, name: "跨池潮汐共享池", sub: "波谷空闲回填 · 高优秒级抢占", pct: "弹性借用", w: 124 }
        ];

        return wrapArt(`
          <!-- 顶部三段建筑基准标尺 -->
          <line x1="32" y1="54" x2="866" y2="54" stroke="${C_LINE}" stroke-width="1"/>
          <text x="32" y="42" text-anchor="start" fill="${C_PRI}" font-size="10.8" font-family="JetBrains Mono, monospace" font-weight="600">01 · HETEROGENEOUS SILICON</text>
          <text x="404" y="42" text-anchor="middle" fill="${C_CYN}" font-size="10.8" font-family="JetBrains Mono, monospace" font-weight="600">02 · MULTI-POOL &amp; SCHEDULER SYNERGY</text>
          <text x="734" y="42" text-anchor="middle" fill="${C_ACC}" font-size="10.8" font-family="JetBrains Mono, monospace" font-weight="600">03 · WORKSPACE QUOTA &amp; FLAVOR</text>

          <!-- 区块 1：异构芯片晶圆封装 -->
          ${precisionWaferDie(86, 132, 48, C_PRI, "NVIDIA GPU", "整卡 / vGPU")}
          ${precisionWaferDie(86, 260, 48, C_CYN, "华为昇腾 NPU", "910 / 310 vNPU")}
          ${precisionWaferDie(86, 388, 48, C_ACC, "海光 / 沐曦", "标准插件纳管")}

          <path d="M 122 132 C 152 132, 160 144, 184 144" fill="none" stroke="${C_PRI}" stroke-width="1.8" marker-end="url(#arrowPri)"/>
          <path d="M 122 260 L 184 256" fill="none" stroke="${C_CYN}" stroke-width="1.8" marker-end="url(#arrowCyn)"/>
          <path d="M 122 388 C 152 388, 160 366, 184 366" fill="none" stroke="${C_ACC}" stroke-width="1.8" marker-end="url(#arrowAcc)"/>

          <!-- 区块 2：无框建筑细线多算力资源池管理 -->
          ${pools
            .map(
              (p) => `
              <g transform="translate(184, ${p.y})">
                <line x1="0" y1="0" x2="196" y2="0" stroke="${p.clr}" stroke-width="2.2"/>
                <text x="0" y="22" fill="${C_INK}" font-size="12.6" font-weight="700">${esc(p.name)}</text>
                <text x="0" y="41" fill="${C_MUTED}" font-size="11.2">${esc(p.sub)}</text>
                <rect x="0" y="51" width="196" height="6" rx="3" fill="#F1F5F9"/>
                <rect x="0" y="51" width="${p.w}" height="6" rx="3" fill="${p.clr}" fill-opacity="0.82"/>
                <text x="196" y="21" text-anchor="end" fill="${p.clr}" font-size="10.8" font-weight="600">${esc(p.pct)}</text>
              </g>`
            )
            .join("")}

          <!-- 资源池 ⇄ 协同调度中枢 双向闭环光路 -->
          <path d="M 384 146 C 414 146, 422 204, 442 224" fill="none" stroke="${C_PRI}" stroke-width="1.6" marker-end="url(#arrowPri)"/>
          <path d="M 384 254 L 424 254" fill="none" stroke="${C_CYN}" stroke-width="1.8" marker-end="url(#arrowCyn)"/>
          <path d="M 384 364 C 414 364, 422 304, 442 284" fill="none" stroke="${C_ACC}" stroke-width="1.6" marker-end="url(#arrowAcc)"/>

          <!-- 上下双向反馈弧线 -->
          <path d="M 284 102 C 338 72, 434 78, 480 184" fill="none" stroke="${C_CYN}" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#arrowCyn)"/>
          <text x="398" y="80" text-anchor="middle" fill="${C_SEC}" font-size="11.2" font-weight="600">余量与碎片实时上报</text>

          <path d="M 480 326 C 434 434, 338 442, 284 406" fill="none" stroke="${C_PRI}" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arrowPri)"/>
          <text x="396" y="440" text-anchor="middle" fill="${C_PRI}" font-size="11.2" font-weight="600">按需选池 · 跨池借卡 · 高优回收</text>

          <!-- 中央平面几何协同调度六角晶核 -->
          <g filter="url(#artFloat)">
            <polygon points="482,184 542,216 542,292 482,324 422,292 422,216" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.4"/>
            <polygon points="482,194 534,222 534,286 482,314 430,286 430,222" fill="url(#glassCore)"/>
            <polygon points="482,204 524,227 524,281 482,304 440,281 440,227" fill="none" stroke="${C_CYN}" stroke-opacity="0.45" stroke-width="1"/>
            <text x="482" y="248" text-anchor="middle" fill="#FFFFFF" font-size="13.6" font-weight="700">协同调度</text>
            <text x="482" y="266" text-anchor="middle" fill="${C_CYN}" font-size="11.4" font-weight="600">多池联动</text>
            <text x="482" y="284" text-anchor="middle" fill="#F1F5F9" font-size="10.2">准入 / 借用 / 抢占</text>
          </g>

          <line x1="544" y1="254" x2="564" y2="254" stroke="${C_PRI}" stroke-width="2" marker-end="url(#arrowPri)"/>

          <!-- 区块 3：工作空间配额水位与 Flavor 余量探测 -->
          <text x="572" y="84" fill="${C_INK}" font-size="14.6" font-weight="700">保底独占 + 空闲潮汐借用精密水位</text>
          <text x="572" y="104" fill="${C_MUTED}" font-size="12.2">集群 → 租户 → 工作空间三级硬隔离准入</text>

          <line x1="572" y1="136" x2="866" y2="136" stroke="${C_LINE}" stroke-width="1"/>
          ${[0, 25, 50, 75, 100]
            .map((pct) => {
              const x = (572 + (pct / 100) * 294).toFixed(1);
              return `<line x1="${x}" y1="131" x2="${x}" y2="140" stroke="${C_MUTED}" stroke-width="1"/>
                      <text x="${x}" y="125" text-anchor="middle" fill="${C_MUTED}" font-size="11.8" font-family="JetBrains Mono, monospace">${pct}%</text>`;
            })
            .join("")}

          <defs>
            <clipPath id="tidalTrack1"><rect x="572" y="180" width="294" height="20" rx="10"/></clipPath>
            <clipPath id="tidalTrack2"><rect x="572" y="260" width="294" height="20" rx="10"/></clipPath>
          </defs>

          <text x="572" y="170" fill="${C_INK}" font-size="11.6" font-weight="700">高优生产推理空间（SLA 保障）</text>
          <text x="866" y="170" text-anchor="end" fill="${C_PRI}" font-size="10.8" font-weight="700">保底 65% + 弹性 20%</text>
          <rect x="572" y="180" width="294" height="20" rx="10" fill="#F1F5F9"/>
          <g clip-path="url(#tidalTrack1)">
            <rect x="572" y="180" width="191" height="20" fill="url(#glassCore)"/>
            <rect x="763" y="180" width="59" height="20" fill="${C_CYN}" fill-opacity="0.88"/>
          </g>
          <line x1="763" y1="175" x2="763" y2="205" stroke="${C_INK}" stroke-width="1.3" stroke-dasharray="2 2"/>

          <text x="572" y="250" fill="${C_INK}" font-size="11.6" font-weight="700">微调与批推理空间（波谷回填）</text>
          <text x="866" y="250" text-anchor="end" fill="${C_SEC}" font-size="10.8" font-weight="700">保底 30% + 借用 55%</text>
          <rect x="572" y="260" width="294" height="20" rx="10" fill="#F1F5F9"/>
          <g clip-path="url(#tidalTrack2)">
            <rect x="572" y="260" width="88" height="20" fill="${C_ACC}"/>
            <rect x="660" y="260" width="162" height="20" fill="url(#ribbonMain)" fill-opacity="0.86"/>
          </g>
          <line x1="660" y1="255" x2="660" y2="285" stroke="${C_INK}" stroke-width="1.3" stroke-dasharray="2 2"/>

          <line x1="572" y1="312" x2="866" y2="312" stroke="#E2E8F0" stroke-width="1"/>
          <text x="572" y="336" fill="${C_INK}" font-size="13.6" font-weight="700">Flavor 规格可调度余量实时探测</text>
          ${[
            ["8×Ascend 910B 整卡池", "12 组就绪", C_CYN],
            ["4×NVIDIA H800 整卡池", "6 组就绪", C_PRI],
            ["1/4 vNPU / vGPU 分片池", "64 份余量", C_ACC]
          ]
            .map(
              ([spec, st, clr], idx) => `
              <g transform="translate(572, ${352 + idx * 34})">
                <line x1="0" y1="0" x2="0" y2="22" stroke="${clr}" stroke-width="2.6"/>
                <text x="10" y="15" fill="${C_INK}" font-size="12.8" font-weight="600">${esc(spec)}</text>
                <text x="294" y="15" text-anchor="end" fill="${clr}" font-size="12.2" font-weight="700">● ${esc(st)}</text>
              </g>`
            )
            .join("")}
        `);
      }
    },

    /* 10. 分布式协同调度：多卡同步时序矩阵与空闲休眠回收图 */
    "volcano-gang-matrix": {
      name: "多卡同步批调度时序装填矩阵与空闲休眠波形图",
      render() {
        return wrapArt(`
          <text x="72" y="62" fill="${C_INK}" font-size="15.5" font-weight="700">多机多卡分布式训推时序装填对比（Node 01 ~ Node 04）</text>
          <text x="72" y="83" fill="${C_MUTED}" font-size="12.8">同步拉起消除半数节点空等互锁，碎片整理将零散卡槽压实为整机可用块</text>

          <text x="72" y="116" fill="${C_WARN}" font-size="12.8" font-weight="700">传统调度：部分卡挂起死等 + 跨机碎片闲置（利用率 ~32%）</text>
          <g transform="translate(72, 128)">
            ${[0, 1, 2, 3]
              .map(
                (row) => `
                <rect x="0" y="${row * 34}" width="340" height="22" rx="4" fill="#F1F5F9"/>
                <rect x="4" y="${row * 34 + 3}" width="${row % 2 === 0 ? 110 : 76}" height="16" rx="3" fill="#E2E8F0" fill-opacity="0.55"/>
                <rect x="${row % 2 === 0 ? 182 : 142}" y="${row * 34 + 3}" width="84" height="16" rx="3" fill="#FFE4E6" stroke="${C_WARN}" stroke-dasharray="3 2"/>
              `
              )
              .join("")}
          </g>

          <text x="476" y="116" fill="${C_PRI}" font-size="12.8" font-weight="700">破晓石协同编排：多卡同步启动 + 紧凑无碎片（提效 40%+）</text>
          <g transform="translate(476, 128)">
            ${[0, 1, 2, 3]
              .map(
                (row) => `
                <rect x="0" y="${row * 34}" width="356" height="22" rx="4" fill="#F1F5F9"/>
                <rect x="4" y="${row * 34 + 3}" width="204" height="16" rx="3" fill="url(#glassCore)"/>
                <rect x="214" y="${row * 34 + 3}" width="138" height="16" rx="3" fill="url(#ribbonMain)"/>
              `
              )
              .join("")}
            <line x1="4" y1="-6" x2="4" y2="130" stroke="${C_PRI}" stroke-width="2"/>
            <line x1="214" y1="-6" x2="214" y2="130" stroke="${C_CYN}" stroke-width="2"/>
          </g>

          <line x1="72" y1="306" x2="832" y2="306" stroke="#E2E8F0" stroke-width="1"/>
          <text x="72" y="338" fill="${C_INK}" font-size="15" font-weight="700">开发容器下班空闲自动休眠与夜间离线批推理错峰回填</text>

          <line x1="72" y1="462" x2="832" y2="462" stroke="${C_INK}" stroke-width="1.3"/>
          <path d="M 72 462 L 110 384 L 165 390 L 220 372 L 285 382 L 330 456 L 832 456" fill="none" stroke="${C_PRI}" stroke-width="2.5"/>
          <line x1="72" y1="432" x2="832" y2="432" stroke="${C_MUTED}" stroke-width="1" stroke-dasharray="4 4"/>
          <text x="196" y="424" text-anchor="middle" fill="${C_SLATE}" font-size="12.2" font-weight="600">空闲自动休眠判定线</text>

          <path d="M 342 462 C 384 386, 464 370, 566 372 C 668 374, 748 388, 800 462 Z" fill="url(#ribbonMain)" fill-opacity="0.18" stroke="${C_CYN}" stroke-width="2"/>
          <circle cx="330" cy="456" r="4.5" fill="${C_ACC}"/>
          <text x="188" y="486" text-anchor="middle" fill="${C_PRI}" font-size="12.2" font-weight="600">日间交互式写码调试</text>
          <text x="348" y="486" text-anchor="middle" fill="${C_SLATE}" font-size="12.2" font-weight="600">超阈值自动休眠释卡</text>
          <text x="572" y="416" text-anchor="middle" fill="${C_INK}" font-size="13.6" font-weight="700">夜间波谷算力自动回填离线批量推理</text>
        `);
      }
    },

    /* 11. 原生 PD 分离推理：NVIDIA GPU 与华为昇腾 NPU 双生态对称支撑的分光双轨光路图 */
    "pd-optical-split": {
      name: "NVIDIA GPU 与华为昇腾双生态原生 PD 分池解耦光路图",
      render() {
        const tensorCells = [];
        for (let r = 0; r < 2; r += 1) {
          const rowClr = r === 0 ? C_PRI : C_CYN;
          for (let c = 0; c < 7; c += 1) {
            tensorCells.push(
              `<rect x="${452 + c * 52}" y="${152 + r * 30}" width="42" height="20" rx="4" fill="#FFFFFF" stroke="${rowClr}" stroke-width="1.2"/>`,
              `<rect x="${458 + c * 52}" y="${159 + r * 30}" width="${16 + ((c + r) % 3) * 5}" height="6" rx="3" fill="${rowClr}"/>`
            );
          }
        }

        return wrapArt(`
          <!-- 顶部双生态同构原生支撑轨 -->
          <text x="48" y="34" fill="${C_PRI}" font-size="11.8" font-weight="600" letter-spacing="0.1em">DUAL-ECOSYSTEM NATIVE · 异构双生态同等原生支持</text>
          <line x1="48" y1="46" x2="432" y2="46" stroke="${C_PRI}" stroke-width="2.4"/>
          <text x="48" y="66" fill="${C_INK}" font-size="13.6" font-weight="700">NVIDIA GPU 全系集群</text>
          <text x="432" y="66" text-anchor="end" fill="${C_PRI}" font-size="12.2" font-weight="600">vLLM · SGLang · TensorRT-LLM</text>

          <line x1="458" y1="46" x2="842" y2="46" stroke="${C_CYN}" stroke-width="2.4"/>
          <text x="458" y="66" fill="${C_INK}" font-size="13.6" font-weight="700">华为昇腾 NPU 全系集群</text>
          <text x="842" y="66" text-anchor="end" fill="${C_SEC}" font-size="12.2" font-weight="600">MindIE · vLLM-Ascend</text>

          <!-- 请求流入与智能请求分流节点 -->
          <line x1="48" y1="292" x2="100" y2="292" stroke="${C_INK}" stroke-width="2.2" marker-end="url(#arrowSlate)"/>
          <text x="48" y="274" fill="${C_MUTED}" font-size="12.2" font-weight="600">请求流入</text>
          <g filter="url(#artFloat)">
            <polygon points="168,224 232,292 168,360 104,292" fill="url(#glassCore)"/>
            <polygon points="168,238 218,292 168,346 118,292" fill="none" stroke="${C_CYN}" stroke-opacity="0.5" stroke-width="1"/>
            <text x="168" y="288" text-anchor="middle" fill="#FFFFFF" font-size="13.9" font-weight="700">智能请求分流</text>
            <text x="168" y="306" text-anchor="middle" fill="${C_CYN}" font-size="11.8" font-weight="600">缓存优先复用</text>
          </g>

          <path d="M 212 266 C 272 228, 304 164, 368 164" fill="none" stroke="${C_PRI}" stroke-width="2.6" marker-end="url(#arrowPri)"/>
          <text x="290" y="190" text-anchor="end" fill="${C_PRI}" font-size="12.2" font-weight="700">长文档输入块</text>
          <path d="M 212 318 C 272 356, 304 430, 368 430" fill="none" stroke="${C_ACC}" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#arrowAcc)"/>

          <!-- 上轨：Prefill 预填充池（NVIDIA + 昇腾双行并行张量） -->
          <line x1="384" y1="96" x2="842" y2="96" stroke="${C_PRI}" stroke-width="2.2"/>
          <text x="384" y="120" fill="${C_INK}" font-size="15.2" font-weight="700">Prefill 预填充池（长文档并行阅读 · 计算密集）</text>
          <text x="842" y="119" text-anchor="end" fill="${C_PRI}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">GPU / NPU POOL</text>
          <text x="384" y="139" fill="${C_MUTED}" font-size="12.2">英伟达与昇腾各自按需弹性组池，高吞吐消化海量上下文不阻塞生成</text>
          <text x="384" y="166" fill="${C_PRI}" font-size="11.8" font-weight="700">NVIDIA</text>
          <text x="384" y="196" fill="${C_SEC}" font-size="11.8" font-weight="700">昇腾 NPU</text>
          ${tensorCells.join("")}

          <!-- 中间高速 KV-Cache 传输桥 -->
          <rect x="520" y="224" width="64" height="114" fill="url(#beamVert)" fill-opacity="0.48"/>
          ${[-20, -12, -4, 4, 12, 20]
            .map(
              (dx, idx) => `
              <line x1="${552 + dx}" y1="226" x2="${552 + dx}" y2="334" stroke="${
                idx % 2 === 0 ? C_CYN : C_PRI
              }" stroke-width="1.5" stroke-dasharray="${idx % 2 === 0 ? "none" : "4 3"}" ${
                idx === 2 ? 'marker-end="url(#arrowCyn)"' : ""
              }/>`
            )
            .join("")}
          <text x="600" y="274" fill="${C_PRI}" font-size="13.6" font-weight="700">RDMA / HCCS 高速 KV-Cache 直传 ↓</text>
          <text x="600" y="294" fill="${C_MUTED}" font-size="12.2">NVLink / IB 与昇腾高速互联统一适配 · 零重复计算</text>

          <!-- 下轨：Decode 解码池 -->
          <line x1="384" y1="358" x2="842" y2="358" stroke="${C_ACC}" stroke-width="2.2"/>
          <text x="384" y="382" fill="${C_INK}" font-size="15.2" font-weight="700">Decode 解码池（逐字流式输出 · 显存带宽密集）</text>
          <text x="842" y="381" text-anchor="end" fill="${C_ACC}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">STREAMING POOL</text>
          <text x="384" y="401" fill="${C_MUTED}" font-size="12.2">英伟达与昇腾同享高并发连续批处理流式吐字，支持 LoRA 动态热挂载</text>

          <line x1="388" y1="450" x2="834" y2="450" stroke="#E2E8F0" stroke-width="1.2" marker-end="url(#arrowAcc)"/>
          <path d="M 388 450 Q 418 422 448 450 T 508 450 T 568 450 T 628 450 T 688 450 T 748 450" fill="none" stroke="url(#ribbonViolet)" stroke-width="2.6" stroke-linecap="round"/>
          ${[418, 478, 538, 598, 658, 718]
            .map(
              (tx, ti) => `
              <circle cx="${tx}" cy="${ti % 2 === 0 ? 436 : 464}" r="3.8" fill="#FFFFFF" stroke="${C_ACC}" stroke-width="2"/>
              <text x="${tx}" y="${ti % 2 === 0 ? 476 : 486}" text-anchor="middle" fill="${C_ACC}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">t${
                ti + 1
              }</text>`
            )
            .join("")}
        `);
      }
    },

    /* 12. 节点级 P2P 数据预热：六边形星群并发互传 + 左右建筑引注（全局公约：隐藏底层分发技术栈名） */
    "p2p-constellation": {
      name: "节点级 P2P 六边形星群分片互传与完整性校验本地直挂图",
      render() {
        const pts = [
          [450, 146, "Node 01"],
          [572, 206, "Node 02"],
          [572, 322, "Node 03"],
          [450, 382, "Node 04"],
          [328, 322, "Node 05"],
          [328, 206, "Node 06"]
        ];
        const chords = [
          [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
          [0, 3], [1, 4], [2, 5], [1, 5], [2, 4], [0, 2], [3, 5]
        ];

        return wrapArt(`
          <text x="450" y="38" text-anchor="middle" fill="${C_INK}" font-size="15" font-weight="700">魔哈源端百 GB 模型权重（加密密文分片）</text>
          <line x1="450" y1="54" x2="450" y2="104" stroke="${C_PRI}" stroke-width="2.2" marker-end="url(#arrowPri)"/>

          <circle cx="450" cy="264" r="142" fill="none" stroke="${C_LINE}" stroke-width="1" stroke-dasharray="3 5"/>
          ${chords
            .map(([a, b], idx) => {
              const p1 = pts[a];
              const p2 = pts[b];
              const mx = (p1[0] + p2[0]) / 2;
              const my = (p1[1] + p2[1]) / 2;
              return `
                <line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="${C_CYN}" stroke-width="1.35" stroke-opacity="0.48"/>
                ${idx % 2 === 0 ? `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="2.3" fill="${C_PRI}"/>` : ""}
              `;
            })
            .join("")}

          ${pts
            .map(
              ([x, y, label]) => `
              <g filter="url(#artFloat)">
                <circle cx="${x}" cy="${y}" r="34" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.4"/>
                <circle cx="${x}" cy="${y}" r="28" fill="none" stroke="${C_CYN}" stroke-width="2.6" stroke-dasharray="18 4"/>
                <text x="${x}" y="${y - 1}" text-anchor="middle" fill="${C_INK}" font-size="12.2" font-weight="700">${esc(label)}</text>
                <text x="${x}" y="${y + 13}" text-anchor="middle" fill="${C_PRI}" font-size="11.2" font-family="JetBrains Mono, monospace" font-weight="600">NVMe 8/8</text>
              </g>`
            )
            .join("")}

          <g filter="url(#artFloat)">
            <circle cx="450" cy="264" r="44" fill="url(#glassCore)"/>
            <text x="450" y="261" text-anchor="middle" fill="#FFFFFF" font-size="13.6" font-weight="700">P2P 预热</text>
            <text x="450" y="278" text-anchor="middle" fill="${C_CYN}" font-size="11.8" font-weight="600">并发预热核</text>
          </g>

          ${leaderNote(294, 206, 234, "right", C_PRI, "SINGLE SEED READ", "源端仅 1 次读取", "消除对象存储并发拥塞")}
          ${leaderNote(606, 264, 666, "left", C_CYN, "IDLE NVME MESH", "空闲本地盘高速互传", "节点越多 · 聚合带宽越高")}

          <line x1="130" y1="442" x2="770" y2="442" stroke="${C_PRI}" stroke-width="1.8"/>
          <rect x="310" y="429" width="280" height="26" rx="13" fill="url(#glassCore)"/>
          <text x="450" y="446" text-anchor="middle" fill="#FFFFFF" font-size="12.2" font-weight="600">全节点 SHA-256 完整性强校验门控</text>
          <text x="450" y="484" text-anchor="middle" fill="${C_INK}" font-size="14.9" font-weight="700">本地 NVMe 只读直挂零网络回源  ·  百 GB 模型扩容提速 5 ~ 8 倍</text>
        `);
      }
    },

    /* 17. 魔哈私域资产仓：DAG 血缘图谱与全链路密文防拷门锁（不写具体加密算法与实现细节） */
    "moha-vault-lineage": {
      name: "魔哈私域资产血缘谱系与“可用不可拷”全链路密文保护图",
      render() {
        return wrapArt(`
          <line x1="36" y1="40" x2="864" y2="40" stroke="${C_LINE}" stroke-width="1"/>
          <text x="172" y="26" text-anchor="middle" fill="${C_PRI}" font-size="12.2" font-family="JetBrains Mono, monospace" font-weight="600">01 · ASSET LINEAGE DAG</text>
          <text x="518" y="26" text-anchor="middle" fill="${C_ACC}" font-size="12.2" font-family="JetBrains Mono, monospace" font-weight="600">02 · MODEL PROTECTION GATE</text>
          <text x="772" y="26" text-anchor="middle" fill="${C_CYN}" font-size="12.2" font-family="JetBrains Mono, monospace" font-weight="600">03 · IN-MEMORY UNLOCK</text>

          <line x1="68" y1="126" x2="68" y2="412" stroke="${C_PRI}" stroke-width="2" stroke-dasharray="4 4"/>

          <rect x="52" y="100" width="32" height="32" rx="8" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.8"/>
          <circle cx="68" cy="116" r="5" fill="${C_PRI}"/>
          <text x="98" y="103" fill="${C_PRI}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">BASE · 基座与开源镜像</text>
          <text x="98" y="124" fill="${C_INK}" font-size="15" font-weight="700">开源基座模型 &amp; OCI 镜像</text>
          <text x="98" y="143" fill="${C_MUTED}" font-size="12.8">定时私域同步 · 镜像漏洞扫描</text>

          <rect x="52" y="252" width="32" height="32" rx="8" fill="#FFFFFF" stroke="${C_CYN}" stroke-width="1.8"/>
          <circle cx="68" cy="268" r="5" fill="${C_CYN}"/>
          <text x="98" y="255" fill="${C_SEC}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">FREEZE · 私域精调快照</text>
          <text x="98" y="276" fill="${C_INK}" font-size="15" font-weight="700">行业语料 + SFT / LoRA 微调</text>
          <text x="98" y="295" fill="${C_MUTED}" font-size="12.8">自动绑定训练语料与父代谱系</text>

          <rect x="52" y="404" width="32" height="32" rx="8" fill="#FFFFFF" stroke="${C_ACC}" stroke-width="1.8"/>
          <circle cx="68" cy="420" r="5" fill="${C_ACC}"/>
          <text x="98" y="407" fill="${C_ACC}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">RELEASE · 多芯量化制品</text>
          <text x="98" y="428" fill="${C_INK}" font-size="15" font-weight="700">昇腾 / GPU 量化权重 &amp; Space</text>
          <text x="98" y="447" fill="${C_MUTED}" font-size="12.8">版本不可篡改 · 一键推送生产</text>

          <path d="M 326 120 C 378 120, 392 224, 422 246" fill="none" stroke="${C_PRI}" stroke-width="2" marker-end="url(#arrowPri)"/>
          <path d="M 336 268 L 418 268" fill="none" stroke="${C_CYN}" stroke-width="2.4" marker-end="url(#arrowCyn)"/>
          <path d="M 326 420 C 378 420, 392 312, 422 290" fill="none" stroke="${C_ACC}" stroke-width="2" marker-end="url(#arrowAcc)"/>

          <!-- 中央：双层精密六角国密信封锁晶体（去圆表盘） -->
          <g filter="url(#artFloat)">
            <polygon points="518,168 604,218 604,318 518,368 432,318 432,218" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.6"/>
            <polygon points="518,182 590,225 590,311 518,354 446,311 446,225" fill="url(#glassCore)"/>
            <polygon points="518,198 574,232 574,304 518,338 462,304 462,232" fill="none" stroke="${C_CYN}" stroke-opacity="0.45" stroke-width="1"/>
            <text x="518" y="250" text-anchor="middle" fill="${C_CYN}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.08em">MODEL GUARD</text>
            <text x="518" y="272" text-anchor="middle" fill="#FFFFFF" font-size="15.8" font-weight="700">密文存储与防拷</text>
            <text x="518" y="292" text-anchor="middle" fill="#F1F5F9" font-size="12.2">落盘与分发全程密文</text>
          </g>

          <path d="M 588 214 C 618 164, 636 128, 664 128" fill="none" stroke="${C_WARN}" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arrowWarn)"/>
          <circle cx="686" cy="128" r="16" fill="#FFF1F2" stroke="${C_WARN}" stroke-width="1.6"/>
          <path d="M 680 122 L 692 134 M 692 122 L 680 134" stroke="${C_WARN}" stroke-width="2" stroke-linecap="round"/>
          <text x="714" y="114" fill="${C_WARN}" font-size="12.2" font-weight="700">不可拷 · 防外包与运维泄密</text>
          <text x="714" y="134" fill="${C_INK}" font-size="14.6" font-weight="700">脱离授权拷走硬盘无法运行</text>
          <text x="714" y="152" fill="${C_MUTED}" font-size="12.2">磁盘与传输不留明文权重</text>

          <path d="M 604 268 C 646 268, 664 332, 718 332" fill="none" stroke="url(#ribbonMain)" stroke-width="3.2" stroke-linecap="round" marker-end="url(#arrowCyn)"/>
          ${precisionWaferDie(772, 332, 64, C_CYN, "授权容器内存态即时解密", "启动瞬间验权 · 明文永不落盘")}
        `);
      }
    },

    /* 21. RuneBox 云原生开发机：SSH 直连、VM 级隔离舱、全盘持久化底座与环境快照时间轴（纯平面无框风格） */
    "runebox-workspace": {
      name: "RuneBox SSH 直连、虚拟机级体验、数据持久化与环境快照架构图",
      render() {
        const clients = [
          ["VSCode / Cursor", "Remote-SSH 原生插件直连", C_PRI],
          ["JetBrains / PyCharm", "远程解释器与断点联调", C_ACC],
          ["本地终端 / WebShell", "零配置密钥免密登录", C_CYN]
        ];
        const caps = [
          ["独立系统环境与 Root 权限", "自由 apt / pip / conda 装包 · 租户隔离"],
          ["虚拟机级常驻守护体验", "后台服务与多任务长跑不随会话断开"],
          ["算力规格按需热切换", "CPU 写码调试 ⇄ GPU/NPU 训推无缝升配"]
        ];
        const snaps = [
          ["v1.0 基础框架基线", "CUDA / CANN 驱动预装", C_PRI],
          ["v1.2 依赖固化快照", "调试完成一键冻结状态", C_CYN],
          ["v2.0 团队共享复刻", "新人秒级克隆一致环境", C_ACC]
        ];

        return wrapArt(`
          <!-- 顶部三段建筑基准标尺 -->
          <line x1="34" y1="54" x2="866" y2="54" stroke="${C_LINE}" stroke-width="1"/>
          <text x="114" y="42" text-anchor="middle" fill="${C_PRI}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">01 · NATIVE SSH ACCESS</text>
          <text x="425" y="42" text-anchor="middle" fill="${C_ACC}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">02 · RUNEBOX WORKSPACE &amp; PERSISTENCE</text>
          <text x="760" y="42" text-anchor="middle" fill="${C_CYN}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">03 · ENV SNAPSHOTS</text>

          <!-- 左侧：本地 IDE 与终端 SSH 直连入口 -->
          <text x="34" y="84" fill="${C_INK}" font-size="15" font-weight="700">主流 IDE 与终端直连</text>
          ${clients
            .map(
              ([name, sub, clr], idx) => `
              <g transform="translate(34, ${110 + idx * 80})">
                <line x1="0" y1="0" x2="156" y2="0" stroke="${clr}" stroke-width="2.2"/>
                <text x="0" y="23" fill="${C_INK}" font-size="13.6" font-weight="700">${esc(name)}</text>
                <text x="0" y="42" fill="${C_MUTED}" font-size="12.2">${esc(sub)}</text>
              </g>
              <path d="M 196 ${132 + idx * 80} C 228 ${132 + idx * 80}, 230 206, 264 206" fill="none" stroke="${clr}" stroke-width="1.8" marker-end="url(#arrowPri)"/>`
            )
            .join("")}
          <text x="228" y="166" text-anchor="middle" fill="${C_PRI}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">OpenSSH</text>
          <text x="228" y="180" text-anchor="middle" fill="${C_MUTED}" font-size="11.8">加密直通</text>

          <!-- 中央：RuneBox 平面精工隔离舱（与 sbp/gateway 同款 glassCore 晶碑） -->
          <g filter="url(#artFloat)">
            <rect x="272" y="76" width="306" height="236" rx="16" fill="url(#glassCore)"/>
            <rect x="280" y="84" width="290" height="220" rx="12" fill="none" stroke="${C_CYN}" stroke-opacity="0.32" stroke-width="1"/>
          </g>
          ${dawnCapsules(304, 108, 20)}
          <text x="324" y="108" fill="#FFFFFF" font-size="15.5" font-weight="700">RuneBox 云原生开发机</text>
          <text x="324" y="127" fill="${C_CYN}" font-size="12.2" font-weight="600">容器级秒启弹性  ·  虚拟机级完整体验</text>
          ${caps
            .map(
              ([t, s], i) => `
              <line x1="292" y1="${146 + i * 52}" x2="558" y2="${146 + i * 52}" stroke="${C_CYN}" stroke-opacity="0.22" stroke-width="1"/>
              <circle cx="298" cy="${163 + i * 52}" r="3" fill="${C_CYN}"/>
              <text x="309" y="${167 + i * 52}" fill="#FFFFFF" font-size="12.8" font-weight="700">${esc(t)}</text>
              <text x="309" y="${184 + i * 52}" fill="#F1F5F9" font-size="11.8">${esc(s)}</text>`
            )
            .join("")}

          <!-- 双向持久化光束 -->
          <rect x="380" y="314" width="90" height="58" fill="url(#beamVert)" fill-opacity="0.35"/>
          <line x1="398" y1="316" x2="398" y2="368" stroke="${C_SEC}" stroke-width="2" marker-end="url(#arrowCyn)"/>
          <line x1="452" y1="370" x2="452" y2="318" stroke="${C_PRI}" stroke-width="2" marker-end="url(#arrowPri)"/>
          <text x="486" y="341" fill="${C_SEC}" font-size="11.8" font-weight="700">全盘实时落盘</text>
          <text x="486" y="357" fill="${C_MUTED}" font-size="11.8">系统盘 + 数据卷挂载</text>

          <!-- 底部：无框建筑细线持久化底座 -->
          <line x1="272" y1="382" x2="578" y2="382" stroke="${C_SEC}" stroke-width="2.6"/>
          <text x="272" y="405" fill="${C_SEC}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.08em">PERSISTENT STORAGE · 重启 0 丢失</text>
          <text x="272" y="429" fill="${C_INK}" font-size="14.9" font-weight="700">全盘数据持久化（重启 / 休眠不丢环境）</text>
          <text x="272" y="450" fill="${C_MUTED}" font-size="12.2">关机释放算力、改配重建或跨节点漂移，系统包与代码完整留存</text>

          <!-- 右侧：环境快照时间轴 -->
          <path d="M 584 164 C 612 164, 616 164, 642 164" fill="none" stroke="${C_CYN}" stroke-width="2" marker-end="url(#arrowCyn)"/>
          <path d="M 644 234 C 616 234, 612 234, 586 234" fill="none" stroke="${C_ACC}" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arrowAcc)"/>
          <text x="614" y="153" text-anchor="middle" fill="${C_SEC}" font-size="11.8" font-weight="700">固化快照</text>
          <text x="614" y="252" text-anchor="middle" fill="${C_ACC}" font-size="11.8" font-weight="700">回滚复刻</text>

          <text x="656" y="84" fill="${C_INK}" font-size="15" font-weight="700">环境快照与团队复刻</text>
          <line x1="666" y1="112" x2="666" y2="394" stroke="${C_LINE}" stroke-width="1.6" stroke-dasharray="4 4"/>
          ${snaps
            .map(
              ([ver, desc, clr], i) => `
              <g transform="translate(656, ${120 + i * 116})">
                <circle cx="10" cy="18" r="6" fill="#FFFFFF" stroke="${clr}" stroke-width="2.4"/>
                <line x1="22" y1="18" x2="206" y2="18" stroke="${clr}" stroke-width="1.8"/>
                <text x="24" y="42" fill="${C_INK}" font-size="13.6" font-weight="700">${esc(ver)}</text>
                <text x="24" y="62" fill="${C_MUTED}" font-size="12.2">${esc(desc)}</text>
              </g>`
            )
            .join("")}
        `);
      }
    },

    /* 23. 魔哈 Moha 私域 AI 开发者社区：四维资产托管（含魔空间）、Moha SDK 工具链与社区共创（纯平面无框风格） */
    "moha-community-hub": {
      name: "魔哈 Moha 四维资产管理（含魔空间）、SDK 工具链与社区交流全景图",
      render() {
        const quads = [
          { x: 38, y: 62, clr: C_PRI, tag: "01 · MODELS", title: "模型库", sub: "大语言 / 多模态权重 · 分支与卡片文档", lx: 282, ly: 100, tx: 358, ty: 164 },
          { x: 38, y: 204, clr: C_CYN, tag: "02 · DATASETS", title: "数据集", sub: "训练与评测语料托管 · 在线抽样预览", lx: 282, ly: 242, tx: 358, ty: 222 },
          { x: 618, y: 62, clr: C_ACC, tag: "03 · IMAGES", title: "容器镜像仓", sub: "训推基础镜像统一沉淀 · 集群极速拉取", lx: 618, ly: 100, tx: 542, ty: 164 },
          { x: 618, y: 204, clr: C_SEC, tag: "04 · SPACES", title: "魔空间（在线应用）", sub: "Gradio / Streamlit 交互 Demo 一键托管", lx: 618, ly: 242, tx: 542, ty: 222 }
        ];

        return wrapArt(`
          <!-- 精密星轨刻度环 -->
          <circle cx="450" cy="192" r="126" fill="none" stroke="${C_LINE}" stroke-width="1" stroke-dasharray="3 5"/>
          ${polarTicks(450, 192, 114, 120, 48, C_MUTED, 0.48)}

          <!-- 四维资产模块（纯粹无框建筑细线）及连接光路 -->
          ${quads
            .map(
              (q) => `
              <path d="M ${q.lx} ${q.ly} C ${(q.lx + q.tx) / 2} ${q.ly}, ${(q.lx + q.tx) / 2} ${q.ty}, ${q.tx} ${q.ty}" fill="none" stroke="${q.clr}" stroke-width="1.8" marker-end="url(#arrowPri)"/>
              <g transform="translate(${q.x}, ${q.y})">
                <line x1="0" y1="0" x2="240" y2="0" stroke="${q.clr}" stroke-width="2.4"/>
                <text x="0" y="22" fill="${q.clr}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600">${esc(q.tag)}</text>
                <text x="0" y="48" fill="${C_INK}" font-size="15" font-weight="700">${esc(q.title)}</text>
                <text x="0" y="70" fill="${C_MUTED}" font-size="12.2">${esc(q.sub)}</text>
              </g>`
            )
            .join("")}

          <!-- 中央平面精工八角晶核 -->
          <g filter="url(#artFloat)">
            <polygon points="450,96 524,124 552,192 524,260 450,288 376,260 348,192 376,124" fill="#FFFFFF" stroke="${C_PRI}" stroke-width="1.4"/>
            <polygon points="450,106 516,131 541,192 516,253 450,278 384,253 359,192 384,131" fill="url(#glassCore)"/>
            <polygon points="450,116 508,138 530,192 508,246 450,268 392,246 370,192 392,138" fill="none" stroke="${C_CYN}" stroke-opacity="0.45" stroke-width="1"/>
          </g>
          ${dawnCapsules(450, 148, 18)}
          <text x="450" y="188" text-anchor="middle" fill="#FFFFFF" font-size="15.2" font-weight="700">魔哈 Moha 社区</text>
          <text x="450" y="209" text-anchor="middle" fill="${C_CYN}" font-size="11.4" font-weight="600">四维 AI 资产托管中枢</text>
          <text x="450" y="229" text-anchor="middle" fill="#F1F5F9" font-size="10.2">私域 HuggingFace · 协作共享</text>

          <!-- 下行光路分叉至底部双翼 -->
          <line x1="450" y1="282" x2="450" y2="322" stroke="${C_PRI}" stroke-width="2"/>
          <line x1="230" y1="322" x2="670" y2="322" stroke="${C_INK}" stroke-width="1.2"/>
          <line x1="230" y1="322" x2="230" y2="356" stroke="${C_PRI}" stroke-width="1.8" marker-end="url(#arrowPri)"/>
          <line x1="670" y1="322" x2="670" y2="356" stroke="${C_ACC}" stroke-width="1.8" marker-end="url(#arrowAcc)"/>

          <!-- 底部左翼：Moha SDK 与 CLI 开发者工具链（无框建筑细线） -->
          <g transform="translate(38, 366)">
            <line x1="0" y1="0" x2="386" y2="0" stroke="${C_PRI}" stroke-width="2.4"/>
            <text x="0" y="22" fill="${C_PRI}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.08em">DEVELOPER TOOLCHAIN · MOHA SDK &amp; CLI</text>
            <text x="0" y="47" fill="${C_INK}" font-size="14.9" font-weight="700">Moha Python SDK / CLI 极简开发者接入</text>
            <rect x="0" y="60" width="386" height="34" rx="6" fill="#0F172A" fill-opacity="0.92"/>
            <text x="14" y="81" fill="${C_CYN}" font-size="12.2" font-family="JetBrains Mono, monospace">moha.download("org/qwen-72b", revision="v2")</text>
          </g>

          <!-- 底部右翼：私域社区交流与协同共创（无框建筑细线） -->
          <g transform="translate(476, 366)">
            <line x1="0" y1="0" x2="386" y2="0" stroke="${C_ACC}" stroke-width="2.4"/>
            <text x="0" y="22" fill="${C_ACC}" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="600" letter-spacing="0.08em">COMMUNITY COLLABORATION · 社区协作交流</text>
            <text x="0" y="47" fill="${C_INK}" font-size="14.9" font-weight="700">讨论区、评审点赞与跨团队资产共享</text>
            <text x="0" y="72" fill="${C_MUTED}" font-size="12.2">● 模型卡片文档 · 话题讨论与变更评审 · 收藏与热度排行</text>
            <text x="0" y="92" fill="${C_MUTED}" font-size="12.2">● 按组织 / 部门分级可见，打通个人实验到团队标准资产</text>
          </g>
        `);
      }
    }
  });
});
