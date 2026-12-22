/* ==========================================================================
   出厂默认状态与 Schema 归一化复用加载器 (server/default-state-loader.mjs)
   职责：在 Node VM 中直接复用前端 js/core.js + js/data/* + js/store.js，保证前后端单一真源
   ========================================================================== */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const STATE_RUNTIME_FILES = [
  "js/core.js",
  "js/i18n.js",
  "js/data/config.js",
  "js/data/ppt-pages-intro.js",
  "js/data/ppt-pages-core.js",
  "js/data/ppt-pages-closing.js",
  "js/data/brochure-pages.js",
  "js/data/en-config.js",
  "js/data/en-ppt-pages-intro.js",
  "js/data/en-ppt-pages-core.js",
  "js/data/en-ppt-pages-closing.js",
  "js/data/en-brochure-pages.js",
  "js/draft-storage.js",
  "js/store.js"
];

export function loadStateToolkit(projectRoot) {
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
    Promise
  };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  vm.createContext(sandbox);

  for (const rel of STATE_RUNTIME_FILES) {
    const abs = path.join(projectRoot, rel);
    const code = fs.readFileSync(abs, "utf8");
    vm.runInContext(code, sandbox, { filename: rel });
  }

  const PXS = sandbox.PXSPresentation;
  return {
    createDefaultState: () => JSON.parse(JSON.stringify(PXS.createDefaultState())),
    normalizeState: (raw) => JSON.parse(JSON.stringify(PXS.normalizeState(raw)))
  };
}
