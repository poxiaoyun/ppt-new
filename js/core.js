/* ==========================================================================
   核心共享工具与编辑占位契约 (core.js)
   职责：跨模块共享的 HTML 转义、深拷贝、路径读写、ID 生成与直编占位符单一真源
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function getByPath(obj, dotPath) {
    return String(dotPath)
      .split(".")
      .reduce((acc, part) => (acc == null ? undefined : acc[part]), obj);
  }

  function setByPath(target, dotPath, value) {
    const parts = String(dotPath).split(".");
    let cur = target;
    for (let i = 0; i < parts.length - 1; i += 1) {
      const key = parts[i];
      const nextKey = parts[i + 1];
      const idx = Number(key);
      const prop = Number.isInteger(idx) && Array.isArray(cur) ? idx : key;
      if (cur[prop] == null || typeof cur[prop] !== "object") {
        cur[prop] = Number.isInteger(Number(nextKey)) ? [] : {};
      }
      cur = cur[prop];
    }
    const last = parts[parts.length - 1];
    const lastIdx = Number(last);
    if (Number.isInteger(lastIdx) && Array.isArray(cur)) {
      cur[lastIdx] = value;
    } else {
      cur[last] = value;
    }
  }

  const EDIT_PLACEHOLDERS = {
    mediaCaption: "点击输入图片说明（留空则放映时不显示）",
    brochureCoverLead: "点击输入白皮书简介说明（2~3 句概括文档定位与核心价值）...",
    brochureLead: "点击输入围绕本页核心观点展开的白皮书深度说明段落..."
  };

  function isEditPlaceholder(path, text) {
    if (path === "media.caption") {
      return text === EDIT_PLACEHOLDERS.mediaCaption;
    }
    if (path === "lead") {
      return text === EDIT_PLACEHOLDERS.brochureLead || text === EDIT_PLACEHOLDERS.brochureCoverLead;
    }
    return false;
  }

  NS.esc = esc;
  NS.deepClone = deepClone;
  NS.uid = uid;
  NS.getByPath = getByPath;
  NS.setByPath = setByPath;
  NS.EDIT_PLACEHOLDERS = EDIT_PLACEHOLDERS;
  NS.isEditPlaceholder = isEditPlaceholder;
});
