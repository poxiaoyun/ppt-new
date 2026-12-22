/* ==========================================================================
   3D 机房数字孪生与服务器三维剖切建模图 (diagrams/digital-twin.js)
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

  /* 3D 轴测投影与数据中心精密建模原语（服务数字孪生图，保持高细度与零冗余代码） */
  function makeIsoProjector(ox, oy, sx, sy) {
    const c = sx || 0.866;
    const s = sy || 0.48;
    return function pt(u, v, z) {
      return [Number((ox + (u - v) * c).toFixed(1)), Number((oy + (u + v) * s - (z || 0)).toFixed(1))];
    };
  }

  function isoPoly(pts) {
    return pts.map((p) => `${p[0]},${p[1]}`).join(" ");
  }

  function isoBox(pt, u, v, z, du, dv, dz, fills, stroke, strokeW) {
    const p000 = pt(u, v, z);
    const p100 = pt(u + du, v, z);
    const p110 = pt(u + du, v + dv, z);
    const p010 = pt(u, v + dv, z);
    const p001 = pt(u, v, z + dz);
    const p101 = pt(u + du, v, z + dz);
    const p111 = pt(u + du, v + dv, z + dz);
    const p011 = pt(u, v + dv, z + dz);
    const st = stroke || "none";
    const sw = strokeW || 0.8;
    return `
      <polygon points="${isoPoly([p010, p110, p111, p011])}" fill="${fills.front}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round"/>
      <polygon points="${isoPoly([p110, p100, p101, p111])}" fill="${fills.right}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round"/>
      <polygon points="${isoPoly([p001, p101, p111, p011])}" fill="${fills.top}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round"/>
    `;
  }

  function isoServerRack(pt, u, v, opts) {
    const du = opts.du || 46;
    const dv = opts.dv || 50;
    const dz = opts.dz || 96;
    const selected = Boolean(opts.selected);
    const warnSlot = opts.warnSlot !== undefined ? opts.warnSlot : -1;
    const loadPct = opts.loadPct || 0.78;
    const baseFills = selected
      ? { top: "#E0F2FE", front: "#0F172A", right: "#1E3A8A" }
      : { top: "#E2E8F0", front: "#1E293B", right: "#334155" };
    const edgeClr = selected ? C_PRI : "#94A3B8";

    /* 1. 顶部 1U ToR 交换机面板（银灰面板 + 密排光纤口） */
    const swZ0 = dz - 13;
    const swZ1 = dz - 5;
    const swFace = isoPoly([pt(u + 3, v + dv, swZ0), pt(u + du - 3, v + dv, swZ0), pt(u + du - 3, v + dv, swZ1), pt(u + 3, v + dv, swZ1)]);
    const swPorts = [0, 1, 2, 3, 4, 5]
      .map((k) => {
        const p = pt(u + 7 + k * 5.2, v + dv, (swZ0 + swZ1) * 0.5);
        return `<circle cx="${p[0]}" cy="${p[1]}" r="1.05" fill="${k % 2 === 0 ? C_CYN : "#93C5FD"}"/>`;
      })
      .join("");

    /* 2. 中部 5 层高密 4U GPU/NPU 服务器机箱（带拉手、透气格栅、LED 指示灯与抽屉槽线） */
    const slots = [];
    const slotCount = 5;
    const startZ = 8;
    const slotH = (dz - 26) / slotCount;
    for (let i = 0; i < slotCount; i += 1) {
      const sz = startZ + i * slotH;
      const isWarn = i === warnSlot;
      const isPulled = selected && i === 2;
      const a = pt(u + 3, v + dv, sz + 1.2);
      const b = pt(u + du - 3, v + dv, sz + 1.2);
      const c = pt(u + du - 3, v + dv, sz + slotH - 1.4);
      const d = pt(u + 3, v + dv, sz + slotH - 1.4);
      const earL1 = pt(u + 4.5, v + dv, sz + 3);
      const earL2 = pt(u + 4.5, v + dv, sz + slotH - 3.2);
      const earR1 = pt(u + du - 4.5, v + dv, sz + 3);
      const earR2 = pt(u + du - 4.5, v + dv, sz + slotH - 3.2);
      const led1 = pt(u + 8, v + dv, sz + slotH * 0.52);
      const led2 = pt(u + 12.2, v + dv, sz + slotH * 0.52);
      const g1a = pt(u + 16.5, v + dv, sz + slotH * 0.36);
      const g1b = pt(u + du - 8, v + dv, sz + slotH * 0.36);
      const g2a = pt(u + 16.5, v + dv, sz + slotH * 0.68);
      const g2b = pt(u + du - 8, v + dv, sz + slotH * 0.68);
      slots.push(`
        <polygon points="${isoPoly([a, b, c, d])}" fill="${isPulled ? C_PRI : isWarn ? "#4C0519" : "#090E1A"}" fill-opacity="${
        isPulled ? "0.86" : "0.96"
      }" stroke="${isPulled ? C_CYN : isWarn ? C_WARN : "#334155"}" stroke-width="${isPulled || isWarn ? "1.05" : "0.6"}"/>
        <line x1="${earL1[0]}" y1="${earL1[1]}" x2="${earL2[0]}" y2="${earL2[1]}" stroke="#64748B" stroke-width="1.3"/>
        <line x1="${earR1[0]}" y1="${earR1[1]}" x2="${earR2[0]}" y2="${earR2[1]}" stroke="#64748B" stroke-width="1.3"/>
        <circle cx="${led1[0]}" cy="${led1[1]}" r="1.5" fill="${isWarn ? C_WARN : isPulled ? "#FFFFFF" : C_CYN}"/>
        <circle cx="${led2[0]}" cy="${led2[1]}" r="1.2" fill="${isWarn ? "#FB7185" : C_PRI}" fill-opacity="0.9"/>
        <line x1="${g1a[0]}" y1="${g1a[1]}" x2="${g1b[0]}" y2="${g1b[1]}" stroke="${isPulled ? "#E0F2FE" : "#475569"}" stroke-width="1.15" stroke-dasharray="3 2"/>
        <line x1="${g2a[0]}" y1="${g2a[1]}" x2="${g2b[0]}" y2="${g2b[1]}" stroke="${isPulled ? "#BAE6FD" : "#334155"}" stroke-width="1.05" stroke-dasharray="3 2"/>
      `);
    }

    /* 3. 机柜右侧散热百叶窗与垂直结构筋 */
    const louvers = [];
    for (let k = 0; k < 7; k += 1) {
      const lz = 12 + k * 11;
      const l1 = pt(u + du, v + 8, lz);
      const l2 = pt(u + du, v + dv - 8, lz);
      louvers.push(`<line x1="${l1[0]}" y1="${l1[1]}" x2="${l2[0]}" y2="${l2[1]}" stroke="${selected ? C_CYN : "#334155"}" stroke-opacity="0.48" stroke-width="0.9"/>`);
    }

    /* 4. 机柜顶部双圆形排风扇 + 负载灯带 + 顶部供电下拉线 */
    const fan1 = pt(u + du * 0.34, v + dv * 0.36, dz + 0.5);
    const fan2 = pt(u + du * 0.68, v + dv * 0.36, dz + 0.5);
    const t0 = pt(u + 5, v + dv - 8, dz + 0.6);
    const t1 = pt(u + du - 5, v + dv - 8, dz + 0.6);
    const tm = pt(u + 5 + (du - 10) * loadPct, v + dv - 8, dz + 0.6);
    const whip0 = pt(u + du * 0.5, v + dv * 0.2, dz);
    const whip1 = pt(u + du * 0.5, v + dv * 0.2, dz + 16);
    const lblPt = pt(u + du * 0.5, v + dv * 0.64, dz + 0.8);

    /* 5. 选中态：3D 发光底座选框 + 四角数字孪生框选线 */
    const halo = selected
      ? `
        <polygon points="${isoPoly([pt(u - 4, v - 4, 0.6), pt(u + du + 4, v - 4, 0.6), pt(u + du + 4, v + dv + 4, 0.6), pt(u - 4, v + dv + 4, 0.6)])}" fill="${C_PRI}" fill-opacity="0.18" stroke="${C_CYN}" stroke-width="1.5" stroke-dasharray="5 3"/>
        <polygon points="${isoPoly([pt(u - 3, v - 3, dz + 4), pt(u + du + 3, v - 3, dz + 4), pt(u + du + 3, v + dv + 3, dz + 4), pt(u - 3, v + dv + 3, dz + 4)])}" fill="none" stroke="${C_CYN}" stroke-width="1.2" stroke-opacity="0.8"/>
      `
      : "";

    return `
      <g>
        ${halo}
        ${isoBox(pt, u, v, 0, du, dv, dz, baseFills, edgeClr, selected ? 1.35 : 0.8)}
        <polygon points="${swFace}" fill="#1E293B" stroke="#64748B" stroke-width="0.65"/>
        ${swPorts}
        ${slots.join("")}
        ${louvers.join("")}
        <ellipse cx="${fan1[0]}" cy="${fan1[1]}" rx="5.5" ry="3.1" fill="#334155" stroke="#64748B" stroke-width="0.8"/>
        <ellipse cx="${fan2[0]}" cy="${fan2[1]}" rx="5.5" ry="3.1" fill="#334155" stroke="#64748B" stroke-width="0.8"/>
        <line x1="${t0[0]}" y1="${t0[1]}" x2="${t1[0]}" y2="${t1[1]}" stroke="#CBD5E1" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="${t0[0]}" y1="${t0[1]}" x2="${tm[0]}" y2="${tm[1]}" stroke="${warnSlot >= 0 ? C_WARN : selected ? C_CYN : C_PRI}" stroke-width="2.8" stroke-linecap="round"/>
        <line x1="${whip0[0]}" y1="${whip0[1]}" x2="${whip1[0]}" y2="${whip1[1]}" stroke="${selected ? C_CYN : C_PRI}" stroke-width="1.6" stroke-opacity="0.78"/>
        <text x="${lblPt[0]}" y="${lblPt[1] + 2}" text-anchor="middle" fill="${selected ? C_PRI : C_INK}" font-size="11.2" font-family="JetBrains Mono, monospace" font-weight="700">${esc(
      opts.code || ""
    )}</text>
      </g>
    `;
  }

  /* 3D 精密空调 CRAC / 列头柜 PDU（丰富真实机房基础设施细节） */
  function isoFacilityCabinet(pt, u, v, opts) {
    const du = opts.du || 38;
    const dv = opts.dv || 50;
    const dz = opts.dz || 92;
    const isCrac = opts.kind === "crac";
    const fills = isCrac
      ? { top: "#F1F5F9", front: "#E2E8F0", right: "#CBD5E1" }
      : { top: "#E2E8F0", front: "#CBD5E1", right: "#94A3B8" };
    const accent = isCrac ? C_CYN : C_PRI;
    const grille1 = isoPoly([pt(u + 4, v + dv, 12), pt(u + du - 4, v + dv, 12), pt(u + du - 4, v + dv, 44), pt(u + 4, v + dv, 44)]);
    const screen = isoPoly([pt(u + 6, v + dv, 58), pt(u + du - 6, v + dv, 58), pt(u + du - 6, v + dv, 74), pt(u + 6, v + dv, 74)]);
    const lbl = pt(u + du * 0.5, v + dv * 0.5, dz + 0.6);
    const barL = pt(u + 4, v + dv, 82);
    const barR = pt(u + du - 4, v + dv, 82);
    const gLines = [18, 25, 32, 39]
      .map((gz) => {
        const a = pt(u + 6, v + dv, gz);
        const b = pt(u + du - 6, v + dv, gz);
        return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#64748B" stroke-width="0.9"/>`;
      })
      .join("");
    return `
      <g>
        ${isoBox(pt, u, v, 0, du, dv, dz, fills, "#94A3B8", 0.9)}
        <polygon points="${grille1}" fill="#F8FAFC" stroke="#94A3B8" stroke-width="0.7"/>
        ${gLines}
        <polygon points="${screen}" fill="#0F172A" stroke="${accent}" stroke-width="0.9"/>
        <line x1="${barL[0]}" y1="${barL[1]}" x2="${barR[0]}" y2="${barR[1]}" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
        <text x="${lbl[0]}" y="${lbl[1] + 2.5}" text-anchor="middle" fill="${C_SLATE}" font-size="11.2" font-family="JetBrains Mono, monospace" font-weight="700">${esc(
      opts.code || ""
    )}</text>
      </g>
    `;
  }

  /* 3D 数据中心主厅构建器（含架空地板管线剖面、CRAC/PDU、双列高密机柜与封闭冷通道天窗） */
  function buildTwinDataHall(pt) {
    const tiles = [];
    for (let i = 1; i < 10; i += 1) {
      const u = (248 / 10) * i;
      tiles.push(`<line x1="${pt(u, 0, 0.3)[0]}" y1="${pt(u, 0, 0.3)[1]}" x2="${pt(u, 196, 0.3)[0]}" y2="${pt(u, 196, 0.3)[1]}" stroke="#CBD5E1" stroke-width="0.6" stroke-opacity="0.65"/>`);
    }
    for (let j = 1; j < 8; j += 1) {
      const v = (196 / 8) * j;
      tiles.push(`<line x1="${pt(0, v, 0.3)[0]}" y1="${pt(0, v, 0.3)[1]}" x2="${pt(248, v, 0.3)[0]}" y2="${pt(248, v, 0.3)[1]}" stroke="#CBD5E1" stroke-width="0.6" stroke-opacity="0.65"/>`);
    }
    const pedestals = [40, 96, 152, 208]
      .map((u) => `<line x1="${pt(u, 196, 0)[0]}" y1="${pt(u, 196, 0)[1]}" x2="${pt(u, 196, -14)[0]}" y2="${pt(u, 196, -14)[1]}" stroke="#64748B" stroke-width="1"/>`)
      .join("");
    const wallL = isoPoly([pt(0, 0, 0), pt(0, 196, 0), pt(0, 196, 92), pt(0, 0, 92)]);
    const wallR = isoPoly([pt(0, 0, 0), pt(248, 0, 0), pt(248, 0, 92), pt(0, 0, 92)]);
    const aisleFloor = isoPoly([pt(12, 70, 0.5), pt(234, 70, 0.5), pt(234, 122, 0.5), pt(12, 122, 0.5)]);
    const canopyRoof = isoPoly([pt(50, 62, 86.8), pt(230, 62, 86.8), pt(230, 130, 86.8), pt(50, 130, 86.8)]);
    const canopyEnd = isoPoly([pt(230, 62, 0.8), pt(230, 130, 0.8), pt(230, 130, 86.8), pt(230, 62, 86.8)]);
    const canopyRibs = [50, 95, 140, 185, 230]
      .map((u) => `<line x1="${pt(u, 62, 86.8)[0]}" y1="${pt(u, 62, 86.8)[1]}" x2="${pt(u, 130, 86.8)[0]}" y2="${pt(u, 130, 86.8)[1]}" stroke="${C_CYN}" stroke-width="1.1" stroke-opacity="0.62"/>`)
      .join("");
    const coldFlows = [72, 118, 164, 210]
      .map((u) => {
        const b = pt(u, 96, 3);
        const t = pt(u, 96, 36);
        return `<path d="M ${b[0]} ${b[1]} Q ${b[0] - 5} ${(b[1] + t[1]) * 0.5} ${t[0]} ${t[1]}" fill="none" stroke="${C_CYN}" stroke-width="1.4" stroke-opacity="0.78" marker-end="url(#arrowCyn)"/>`;
      })
      .join("");
    const rowA = [
      isoFacilityCabinet(pt, 10, 16, { du: 34, dv: 46, dz: 84, kind: "crac", code: "CRAC" }),
      ...[
        { u: 52, code: "A01", loadPct: 0.74 },
        { u: 98, code: "A02", loadPct: 0.85 },
        { u: 144, code: "A03", loadPct: 0.79 },
        { u: 190, code: "A04", loadPct: 0.88 }
      ].map((r) => isoServerRack(pt, r.u, 16, { du: 38, dv: 46, dz: 86, code: r.code, loadPct: r.loadPct }))
    ].join("");
    const rowB = [
      isoFacilityCabinet(pt, 10, 130, { du: 34, dv: 46, dz: 84, kind: "pdu", code: "PDU" }),
      ...[
        { u: 52, code: "B01", loadPct: 0.71 },
        { u: 98, code: "B02", loadPct: 0.83 },
        { u: 144, code: "B03", loadPct: 0.77 },
        { u: 190, code: "B04", loadPct: 0.93, selected: true, warnSlot: 2 }
      ].map((r) => isoServerRack(pt, r.u, 130, { du: 38, dv: 46, dz: 86, ...r }))
    ].join("");
    const hallAnchor = pt(64, 0, 92);
    const hallLabelY = Number((hallAnchor[1] - 35).toFixed(1));
    const hallLineTopY = Number((hallAnchor[1] - 30).toFixed(1));
    const shadowC = pt(124, 98, 0);
    const b04Badge = pt(209, 153, 100);
    return `
      <ellipse cx="${Number((shadowC[0] - 8).toFixed(1))}" cy="${Number((shadowC[1] + 24).toFixed(1))}" rx="204" ry="94" fill="#0F172A" fill-opacity="0.045"/>
      ${isoBox(pt, 0, 0, -14, 248, 196, 14, { top: "#F8FAFC", front: "#1E293B", right: "#334155" }, "#94A3B8", 0.95)}
      ${pedestals}
      <line x1="${pt(6, 196, -5)[0]}" y1="${pt(6, 196, -5)[1]}" x2="${pt(242, 196, -5)[0]}" y2="${pt(242, 196, -5)[1]}" stroke="${C_CYN}" stroke-width="2.2"/>
      <line x1="${pt(6, 196, -9.5)[0]}" y1="${pt(6, 196, -9.5)[1]}" x2="${pt(242, 196, -9.5)[0]}" y2="${pt(242, 196, -9.5)[1]}" stroke="${C_PRI}" stroke-width="1.8" stroke-dasharray="7 3"/>
      <line x1="${pt(248, 190, -6)[0]}" y1="${pt(248, 190, -6)[1]}" x2="${pt(248, 8, -6)[0]}" y2="${pt(248, 8, -6)[1]}" stroke="${C_ACC}" stroke-width="1.9"/>
      ${tiles.join("")}
      <polygon points="${aisleFloor}" fill="${C_CYN}" fill-opacity="0.12" stroke="${C_CYN}" stroke-opacity="0.48" stroke-width="0.9" stroke-dasharray="4 2.5"/>
      <polygon points="${wallL}" fill="url(#glassBlue)" fill-opacity="0.28" stroke="#CBD5E1" stroke-width="0.9"/>
      <polygon points="${wallR}" fill="url(#glassWhite)" fill-opacity="0.52" stroke="#CBD5E1" stroke-width="0.9"/>
      <line x1="${hallAnchor[0]}" y1="${hallAnchor[1]}" x2="${hallAnchor[0]}" y2="${hallLineTopY}" stroke="#94A3B8" stroke-width="0.9" stroke-dasharray="2.5 2"/>
      <circle cx="${hallAnchor[0]}" cy="${hallAnchor[1]}" r="2" fill="${C_SLATE}"/>
      <text x="${Number((hallAnchor[0] - 34).toFixed(1))}" y="${hallLabelY}" fill="${C_SLATE}" font-size="11.2" font-family="JetBrains Mono, monospace" font-weight="700" letter-spacing="0.07em">CLUSTER-01 · 400-CARD AI COMPUTE HALL</text>
      ${rowA}
      ${coldFlows}
      <polygon points="${canopyEnd}" fill="${C_CYN}" fill-opacity="0.08" stroke="${C_CYN}" stroke-opacity="0.42" stroke-width="0.85"/>
      ${rowB}
      <polygon points="${canopyRoof}" fill="#E0F2FE" fill-opacity="0.34" stroke="${C_CYN}" stroke-opacity="0.72" stroke-width="1"/>
      ${canopyRibs}
      <line x1="${pt(12, 39, 95)[0]}" y1="${pt(12, 39, 95)[1]}" x2="${pt(232, 39, 95)[0]}" y2="${pt(232, 39, 95)[1]}" stroke="${C_PRI}" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="${pt(12, 153, 95)[0]}" y1="${pt(12, 153, 95)[1]}" x2="${pt(232, 153, 95)[0]}" y2="${pt(232, 153, 95)[1]}" stroke="${C_CYN}" stroke-width="2.4" stroke-linecap="round"/>
      <g filter="url(#artFloat)">
        <rect x="${b04Badge[0] - 66}" y="${b04Badge[1] - 30}" width="132" height="23" rx="11.5" fill="url(#glassCore)"/>
        <circle cx="${b04Badge[0] - 54}" cy="${b04Badge[1] - 18.5}" r="2.8" fill="${C_WARN}"/>
        <text x="${b04Badge[0] + 5}" y="${b04Badge[1] - 14.5}" text-anchor="middle" fill="#FFFFFF" font-size="10.4" font-family="JetBrains Mono, monospace" font-weight="700">B04 · 36.8kW · 61°C</text>
      </g>
    `;
  }

  /* 4U 八卡训推服务器整机三维剖切构建器（双电 + 双路 CPU/内存 + 6 风扇墙 + 8 张 SXM/OAM 加速卡） */
  function buildTwinServerCutaway(ptS) {
    const shadow = isoPoly([ptS(-4, -4, -3), ptS(152, -4, -3), ptS(152, 90, -3), ptS(-4, 90, -3)]);
    const innerTray = isoPoly([ptS(4, 4, 15), ptS(144, 4, 15), ptS(144, 82, 15), ptS(4, 82, 15)]);
    const psus = [8, 46]
      .map((pv) => isoBox(ptS, 6, pv, 6, 14, 30, 14, { top: "#CBD5E1", front: "#475569", right: "#334155" }, "#94A3B8", 0.7))
      .join("");
    const cpus = [15, 51]
      .map((cv) => {
        const dimm1 = ptS(25, cv - 4, 14.5);
        const dimm2 = ptS(47, cv - 4, 14.5);
        const dimm3 = ptS(25, cv + 22, 14.5);
        const dimm4 = ptS(47, cv + 22, 14.5);
        return `
          ${isoBox(ptS, 26, cv, 6, 20, 18, 9, { top: "#E0F2FE", front: "#64748B", right: "#475569" }, C_ACC, 0.9)}
          <line x1="${dimm1[0]}" y1="${dimm1[1]}" x2="${dimm2[0]}" y2="${dimm2[1]}" stroke="${C_CYN}" stroke-width="1.6"/>
          <line x1="${dimm3[0]}" y1="${dimm3[1]}" x2="${dimm4[0]}" y2="${dimm4[1]}" stroke="${C_CYN}" stroke-width="1.6"/>
        `;
      })
      .join("");
    const fans = [7, 21, 35, 49, 63]
      .map((fv) => isoBox(ptS, 52, fv, 6, 10, 12, 15, { top: "#94A3B8", front: "#334155", right: "#1E293B" }, "#CBD5E1", 0.65))
      .join("");
    const gpus = [];
    for (let row = 0; row < 2; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        const idx = row * 4 + col;
        const isAlert = idx === 6;
        const gu = 68 + col * 19;
        const gv = row === 0 ? 8 : 48;
        const fills = isAlert
          ? { top: "#FFE4E6", front: "#E11D48", right: "#9F1239" }
          : { top: "#E0F2FE", front: C_PRI, right: "#1E3A8A" };
        const f1 = ptS(gu + 4.5, gv + 4, 21.4);
        const f2 = ptS(gu + 4.5, gv + 26, 21.4);
        const f3 = ptS(gu + 10.5, gv + 4, 21.4);
        const f4 = ptS(gu + 10.5, gv + 26, 21.4);
        gpus.push(
          isoBox(ptS, gu, gv, 6, 15, 30, 15, fills, isAlert ? C_WARN : C_CYN, isAlert ? 1.3 : 0.8),
          `<line x1="${f1[0]}" y1="${f1[1]}" x2="${f2[0]}" y2="${f2[1]}" stroke="${isAlert ? C_WARN : C_PRI}" stroke-width="0.95" stroke-opacity="0.75"/>`,
          `<line x1="${f3[0]}" y1="${f3[1]}" x2="${f4[0]}" y2="${f4[1]}" stroke="${isAlert ? C_WARN : C_CYN}" stroke-width="0.95" stroke-opacity="0.75"/>`
        );
      }
    }
    const nvLinkA = ptS(72, 43, 19);
    const nvLinkB = ptS(138, 43, 19);
    const nvmeBays = [16, 34, 52, 70, 88, 106, 124, 138]
      .map((nu, i) => {
        const p = ptS(nu, 86, 10);
        return `<circle cx="${p[0]}" cy="${p[1]}" r="1.5" fill="${i === 6 ? C_WARN : C_CYN}"/>`;
      })
      .join("");
    const frontTip = ptS(148, 86, 0);
    const alertPt = ptS(113.5, 63, 21.5);
    return `
      <polygon points="${shadow}" fill="#0F172A" fill-opacity="0.065"/>
      ${isoBox(ptS, 0, 0, 0, 148, 86, 22, { top: "#E2E8F0", front: "#1E293B", right: "#334155" }, "#94A3B8", 1.1)}
      <polygon points="${innerTray}" fill="#090E1A" stroke="#475569" stroke-width="0.85"/>
      ${psus}
      ${cpus}
      ${fans}
      <line x1="${nvLinkA[0]}" y1="${nvLinkA[1]}" x2="${nvLinkB[0]}" y2="${nvLinkB[1]}" stroke="${C_CYN}" stroke-width="2" stroke-dasharray="4 2"/>
      ${gpus.join("")}
      ${nvmeBays}
      <circle cx="${alertPt[0]}" cy="${alertPt[1]}" r="9.5" fill="${C_WARN}" fill-opacity="0.18" stroke="${C_WARN}" stroke-width="1.3" stroke-dasharray="2.5 2"/>
      <text x="${frontTip[0] - 28}" y="${frontTip[1] + 15}" text-anchor="middle" fill="${C_SLATE}" font-size="11.2" font-family="JetBrains Mono, monospace" font-weight="700">NODE B04-U12 · 4U 8×GPU/NPU CHASSIS</text>
    `;
  }

  registerDiagrams({
    /* 18. 3D 机房数字孪生：宽幅高精度 3D 轴测数据中心建模（主厅 + 8 卡整机剖切 + 双遥测面板 + 四级引注） */
    "digital-twin-telemetry": {
      name: "3D 数据中心数字孪生建模与四级遥测穿透图",
      render() {
        const pt = makeIsoProjector(358, 152, 0.85, 0.44);
        const ptS = makeIsoProjector(518, 336, 0.85, 0.42);

        const b04SlotL = pt(193, 176, 36);
        const b04SlotR = pt(225, 176, 36);
        const sLeftTop = ptS(0, 86, 22);
        const sBackTop = ptS(0, 0, 22);

        const anchorRoom = pt(238, 0, 92);
        const anchorRack = pt(228, 39, 54);
        const anchorServer = ptS(76, 0, 22);
        const anchorCard = ptS(113.5, 63, 21.5);
        const tierNoteOpts = { tagSize: 10.2, titleSize: 12.8, descSize: 10.8, tagDy: -13, titleDy: 4, descDy: 20 };

        return wrapArt(`
          <!-- 左中主视觉：大比例 3D 数据中心机房 + 右前景拉出式 4U 八卡整机剖切 -->
          <g>
            ${buildTwinDataHall(pt)}
            <polygon points="${b04SlotL[0]},${b04SlotL[1]} ${b04SlotR[0]},${b04SlotR[1]} ${sBackTop[0]},${sBackTop[1]} ${sLeftTop[0]},${sLeftTop[1]}" fill="${C_PRI}" fill-opacity="0.075"/>
            <line x1="${b04SlotL[0]}" y1="${b04SlotL[1]}" x2="${sLeftTop[0]}" y2="${sLeftTop[1]}" stroke="${C_PRI}" stroke-width="1.15" stroke-dasharray="3.5 2.5" stroke-opacity="0.65"/>
            <line x1="${b04SlotR[0]}" y1="${b04SlotR[1]}" x2="${sBackTop[0]}" y2="${sBackTop[1]}" stroke="${C_CYN}" stroke-width="1.15" stroke-dasharray="3.5 2.5" stroke-opacity="0.75"/>
            ${buildTwinServerCutaway(ptS)}
          </g>

          <!-- 左上：机房全局实时监控遥测 HUD（加宽至 198，下移与机房顶线/TIER 01 齐平，零遮挡） -->
          <g transform="translate(2, 48)">
            <line x1="0" y1="0" x2="198" y2="0" stroke="${C_PRI}" stroke-width="2"/>
            <circle cx="5" cy="13" r="2.8" fill="${C_SEC}"/>
            <text x="13" y="16.5" fill="${C_INK}" font-size="11.2" font-family="JetBrains Mono, monospace" font-weight="700">LIVE TELEMETRY</text>
            <text x="198" y="16.5" text-anchor="end" fill="${C_SEC}" font-size="11.2" font-family="JetBrains Mono, monospace" font-weight="700">PUE 1.16</text>
            <text x="0" y="35" fill="${C_MUTED}" font-size="11.2">集群算力负载</text>
            <text x="0" y="51.5" fill="${C_INK}" font-size="14.4" font-family="JetBrains Mono, monospace" font-weight="700">87.4%</text>
            <text x="92" y="35" fill="${C_MUTED}" font-size="11.2">总功耗 / 均温</text>
            <text x="92" y="51.5" fill="${C_PRI}" font-size="12.8" font-family="JetBrains Mono, monospace" font-weight="700">342kW · 56°C</text>
            <path d="M 0 74 L 25 70 L 50 72 L 74 65 L 99 67 L 124 60 L 148 63 L 173 57 L 198 55 L 198 82 L 0 82 Z" fill="url(#ribbonMain)" fill-opacity="0.16"/>
            <path d="M 0 74 L 25 70 L 50 72 L 74 65 L 99 67 L 124 60 L 148 63 L 173 57 L 198 55" fill="none" stroke="url(#ribbonMain)" stroke-width="1.75" stroke-linecap="round"/>
            <circle cx="198" cy="55" r="2.6" fill="${C_CYN}"/>
          </g>

          <!-- 左下：机房环控与配电状态栏（冷热风道 / 地板冷水 / 在线机柜） -->
          <g transform="translate(2, 364)">
            <line x1="0" y1="0" x2="278" y2="0" stroke="#CBD5E1" stroke-width="1"/>
            <text x="0" y="16" fill="${C_SLATE}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="700" letter-spacing="0.04em">FACILITY &amp; COOLING</text>
            <text x="278" y="16" text-anchor="end" fill="${C_CYN}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="700">8 RACKS · 64 NODES</text>
            <text x="0" y="36" fill="${C_MUTED}" font-size="11.2">冷通道送风</text>
            <text x="0" y="52" fill="${C_INK}" font-size="12.8" font-family="JetBrains Mono, monospace" font-weight="700">19.2°C</text>
            <text x="86" y="36" fill="${C_MUTED}" font-size="11.2">冷冻水供/回</text>
            <text x="86" y="52" fill="${C_CYN}" font-size="12.8" font-family="JetBrains Mono, monospace" font-weight="700">12 / 17°C</text>
            <text x="178" y="36" fill="${C_MUTED}" font-size="11.2">UPS 负载率</text>
            <text x="178" y="52" fill="${C_PRI}" font-size="12.8" font-family="JetBrains Mono, monospace" font-weight="700">74.8%</text>
          </g>

          <!-- 右侧：4 级数字孪生能力引出式标注（收紧字号，保持精致层级） -->
          ${leaderNote(anchorRoom[0], anchorRoom[1], 674, "left", C_SLATE, "TIER 01 · DIGITAL ROOM", "三维数字机房视图（1 集群 = 1 机房）", "台账程序化自动映射空间布局，无需人工维护", 72, tierNoteOpts)}
          ${leaderNote(anchorRack[0], anchorRack[1], 674, "left", C_PRI, "TIER 02 · RACK & THERMAL", "机柜配电密度与封闭冷通道巡检", "整柜供电（kW）、PUE 与冷热气流三维可视", 164, tierNoteOpts)}
          ${leaderNote(anchorServer[0], anchorServer[1], 674, "left", C_ACC, "TIER 03 · SERVER CHASSIS", "4U 八卡训推整机部件级工况下钻", "实时查看双路 CPU、内存、NVMe、电源与风扇", 256, tierNoteOpts)}
          ${leaderNote(anchorCard[0], anchorCard[1], 674, "left", C_CYN, "TIER 04 · SILICON TELEMETRY", "加速卡级遥测与故障槽位秒级定位", "核心负载 87% · HBM 带宽 84% · 掉卡/过热告警", 348, tierNoteOpts)}

          <!-- 右下：加速卡级实时遥测刻度条 -->
          <g transform="translate(674, 398)">
            <text x="0" y="9" fill="${C_MUTED}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">CORE 87%</text>
            <rect x="0" y="14" width="68" height="4.4" rx="2.2" fill="#F1F5F9"/>
            <rect x="0" y="14" width="59" height="4.4" rx="2.2" fill="${C_PRI}"/>

            <text x="78" y="9" fill="${C_MUTED}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="600">HBM 84%</text>
            <rect x="78" y="14" width="68" height="4.4" rx="2.2" fill="#F1F5F9"/>
            <rect x="78" y="14" width="57" height="4.4" rx="2.2" fill="${C_CYN}"/>

            <text x="156" y="9" fill="${C_WARN}" font-size="10.2" font-family="JetBrains Mono, monospace" font-weight="700">#6 · 61°C</text>
            <rect x="156" y="14" width="72" height="4.4" rx="2.2" fill="#FFE4E6"/>
            <rect x="156" y="14" width="55" height="4.4" rx="2.2" fill="${C_WARN}"/>
          </g>
        `);
      }
    }
  });
});
