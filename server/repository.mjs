/* ==========================================================================
   版本快照、草稿与上传图片文件仓储 (server/repository.mjs)
   职责：唯一可信源管理 versions.json、不可变 snapshots/<id>.json、draft.json 与去重 uploads/
   ========================================================================== */

import crypto from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";

const ALLOWED_IMAGE_MIMES = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg"
};

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const SAFE_UPLOAD_NAME_RE = /^[a-f0-9]{16,32}\.(png|jpg|webp|gif|svg)$/;

function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function makeVersionId(versionStr) {
  const slug = String(versionStr || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
  const suffix = crypto.randomBytes(3).toString("hex");
  return slug ? `ver-${slug}-${suffix}` : `ver-${Date.now().toString(36)}-${suffix}`;
}

async function atomicWriteJson(filePath, data) {
  const dir = path.dirname(filePath);
  await fsp.mkdir(dir, { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  await fsp.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf8");
  await fsp.rename(tmpPath, filePath);
}

async function readJsonIfExists(filePath) {
  try {
    const raw = await fsp.readFile(filePath, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    if (err && err.code === "ENOENT") return null;
    throw err;
  }
}

export function createRepository(opts) {
  const dataDir = path.resolve(opts.dataDir);
  const snapshotsDir = path.join(dataDir, "snapshots");
  const uploadsDir = path.join(dataDir, "uploads");
  const versionsPath = path.join(dataDir, "versions.json");
  const draftPath = path.join(dataDir, "draft.json");
  const { createDefaultState, normalizeState } = opts.stateToolkit;

  let writeChain = Promise.resolve();
  function enqueueWrite(task) {
    const next = writeChain.then(task, task);
    writeChain = next.catch(() => {});
    return next;
  }

  async function ensureInitialized() {
    await fsp.mkdir(snapshotsDir, { recursive: true });
    await fsp.mkdir(uploadsDir, { recursive: true });

    let index = await readJsonIfExists(versionsPath);
    if (!index || !Array.isArray(index.versions) || index.versions.length === 0) {
      const initialState = createDefaultState();
      const baseId = "ver-v2-0-0-baseline";
      const nowIso = new Date().toISOString();
      index = {
        schemaVersion: 1,
        defaultVersionId: baseId,
        versions: [
          {
            id: baseId,
            version: "v2.0.0",
            summary: "出厂初始基线版本",
            publishedAt: nowIso,
            publishedBy: "system",
            visible: true
          }
        ]
      };
      await atomicWriteJson(path.join(snapshotsDir, `${baseId}.json`), initialState);
      await atomicWriteJson(versionsPath, index);
      await atomicWriteJson(draftPath, {
        updatedAt: nowIso,
        baseVersionId: baseId,
        state: initialState
      });
      return index;
    }

    const draft = await readJsonIfExists(draftPath);
    if (!draft) {
      const defSnap =
        (await readJsonIfExists(path.join(snapshotsDir, `${index.defaultVersionId}.json`))) ||
        createDefaultState();
      await atomicWriteJson(draftPath, {
        updatedAt: new Date().toISOString(),
        baseVersionId: index.defaultVersionId,
        state: defSnap
      });
    }
    return index;
  }

  async function readIndex() {
    return (await readJsonIfExists(versionsPath)) || (await ensureInitialized());
  }

  function findVersionMeta(index, ref) {
    const clean = String(ref || "").trim();
    if (!clean) return null;
    return (
      index.versions.find((v) => v.id === clean) ||
      index.versions.find((v) => v.version.toLowerCase() === clean.toLowerCase()) ||
      null
    );
  }

  function decorateVersion(v, defaultVersionId) {
    return {
      ...v,
      isDefault: v.id === defaultVersionId
    };
  }

  async function listPublicVersions() {
    const index = await readIndex();
    const visibleList = index.versions
      .filter((v) => v.visible)
      .map((v) => decorateVersion(v, index.defaultVersionId));
    return {
      defaultVersionId: index.defaultVersionId,
      versions: visibleList
    };
  }

  async function getPublicVersion(ref) {
    const index = await readIndex();
    const targetRef = ref || index.defaultVersionId;
    const meta = findVersionMeta(index, targetRef);
    if (!meta || !meta.visible) {
      throw httpError(404, "指定版本不存在或已下架");
    }
    const state = await readJsonIfExists(path.join(snapshotsDir, `${meta.id}.json`));
    if (!state) {
      throw httpError(404, "版本快照文件缺失");
    }
    return {
      meta: decorateVersion(meta, index.defaultVersionId),
      state
    };
  }

  async function listAdminVersions() {
    const index = await readIndex();
    return {
      defaultVersionId: index.defaultVersionId,
      versions: index.versions.map((v) => decorateVersion(v, index.defaultVersionId))
    };
  }

  async function getAdminVersion(ref) {
    const index = await readIndex();
    const meta = findVersionMeta(index, ref);
    if (!meta) {
      throw httpError(404, "指定版本不存在");
    }
    const state = await readJsonIfExists(path.join(snapshotsDir, `${meta.id}.json`));
    if (!state) {
      throw httpError(404, "版本快照文件缺失");
    }
    return {
      meta: decorateVersion(meta, index.defaultVersionId),
      state
    };
  }

  async function getDraft() {
    const index = await readIndex();
    let draft = await readJsonIfExists(draftPath);
    if (!draft || !draft.state) {
      const defSnap =
        (await readJsonIfExists(path.join(snapshotsDir, `${index.defaultVersionId}.json`))) ||
        createDefaultState();
      draft = {
        updatedAt: new Date().toISOString(),
        baseVersionId: index.defaultVersionId,
        state: defSnap
      };
    }
    const baseMeta = findVersionMeta(index, draft.baseVersionId);
    const baseSnap = baseMeta
      ? await readJsonIfExists(path.join(snapshotsDir, `${baseMeta.id}.json`))
      : null;
    const hasUnpublishedChanges = baseSnap
      ? JSON.stringify(draft.state) !== JSON.stringify(baseSnap)
      : true;
    return {
      updatedAt: draft.updatedAt,
      baseVersionId: draft.baseVersionId,
      baseVersionLabel: baseMeta ? baseMeta.version : "",
      hasUnpublishedChanges,
      state: draft.state
    };
  }

  async function saveDraft(rawState) {
    return enqueueWrite(async () => {
      const index = await readIndex();
      const existing = await readJsonIfExists(draftPath);
      const normalized = normalizeState(rawState);
      const nowIso = new Date().toISOString();
      const nextDraft = {
        updatedAt: nowIso,
        baseVersionId: (existing && existing.baseVersionId) || index.defaultVersionId,
        state: normalized
      };
      await atomicWriteJson(draftPath, nextDraft);
      return {
        updatedAt: nowIso,
        baseVersionId: nextDraft.baseVersionId
      };
    });
  }

  async function publishVersion({ version, summary, setAsDefault, visible, state, publishedBy }) {
    return enqueueWrite(async () => {
      const cleanVersion = String(version || "").trim();
      if (!cleanVersion || cleanVersion.length > 40) {
        throw httpError(400, "版本号不能为空且长度不能超过 40 个字符");
      }
      if (!/^[a-zA-Z0-9._\-\u4e00-\u9fa5]+$/.test(cleanVersion)) {
        throw httpError(400, "版本号仅支持中英文、数字、点、横线与下划线");
      }

      const index = await readIndex();
      if (index.versions.some((v) => v.version.toLowerCase() === cleanVersion.toLowerCase())) {
        throw httpError(409, `版本号「${cleanVersion}」已存在，请使用新的版本号`);
      }

      const makeDefault = setAsDefault !== false;
      const isVisible = makeDefault ? true : visible !== false;
      const snapshotState = state ? normalizeState(state) : (await getDraft()).state;
      const id = makeVersionId(cleanVersion);
      const nowIso = new Date().toISOString();

      const meta = {
        id,
        version: cleanVersion,
        summary: String(summary || "").trim().slice(0, 200) || "内容更新发布",
        publishedAt: nowIso,
        publishedBy: String(publishedBy || "admin"),
        visible: isVisible
      };

      await atomicWriteJson(path.join(snapshotsDir, `${id}.json`), snapshotState);
      index.versions.unshift(meta);
      if (makeDefault) {
        index.defaultVersionId = id;
      }
      await atomicWriteJson(versionsPath, index);
      await atomicWriteJson(draftPath, {
        updatedAt: nowIso,
        baseVersionId: id,
        state: snapshotState
      });

      return {
        meta: decorateVersion(meta, index.defaultVersionId),
        defaultVersionId: index.defaultVersionId
      };
    });
  }

  async function updateVersion(ref, patch) {
    return enqueueWrite(async () => {
      const index = await readIndex();
      const meta = findVersionMeta(index, ref);
      if (!meta) {
        throw httpError(404, "指定版本不存在");
      }

      if (patch.summary !== undefined) {
        meta.summary = String(patch.summary || "").trim().slice(0, 200);
      }

      if (patch.setAsDefault === true) {
        if (!meta.visible && patch.visible !== true) {
          meta.visible = true;
        }
        index.defaultVersionId = meta.id;
      }

      if (patch.visible !== undefined) {
        const nextVisible = Boolean(patch.visible);
        if (!nextVisible && index.defaultVersionId === meta.id) {
          throw httpError(400, "当前前台默认版本不可下架，请先切换其他版本为默认版");
        }
        const otherVisibleCount = index.versions.filter((v) => v.id !== meta.id && v.visible).length;
        if (!nextVisible && otherVisibleCount === 0) {
          throw httpError(400, "至少保留 1 个前台可见版本");
        }
        meta.visible = nextVisible;
      }

      await atomicWriteJson(versionsPath, index);
      return {
        meta: decorateVersion(meta, index.defaultVersionId),
        defaultVersionId: index.defaultVersionId
      };
    });
  }

  async function restoreVersionToDraft(ref) {
    return enqueueWrite(async () => {
      const index = await readIndex();
      const meta = findVersionMeta(index, ref);
      if (!meta) {
        throw httpError(404, "指定版本不存在");
      }
      const snap = await readJsonIfExists(path.join(snapshotsDir, `${meta.id}.json`));
      if (!snap) {
        throw httpError(404, "版本快照文件缺失");
      }
      const nowIso = new Date().toISOString();
      const nextDraft = {
        updatedAt: nowIso,
        baseVersionId: meta.id,
        state: normalizeState(snap)
      };
      await atomicWriteJson(draftPath, nextDraft);
      return {
        updatedAt: nowIso,
        baseVersionId: meta.id,
        baseVersionLabel: meta.version,
        state: nextDraft.state
      };
    });
  }

  async function deleteVersion(ref) {
    return enqueueWrite(async () => {
      const index = await readIndex();
      const meta = findVersionMeta(index, ref);
      if (!meta) {
        throw httpError(404, "指定版本不存在");
      }
      if (index.defaultVersionId === meta.id) {
        throw httpError(400, "当前前台默认版本不可删除，请先切换其他版本为默认版");
      }
      const remainVisible = index.versions.filter((v) => v.id !== meta.id && v.visible);
      if (remainVisible.length === 0) {
        throw httpError(400, "至少保留 1 个前台可见版本");
      }

      index.versions = index.versions.filter((v) => v.id !== meta.id);
      await atomicWriteJson(versionsPath, index);
      await fsp.unlink(path.join(snapshotsDir, `${meta.id}.json`)).catch(() => {});
      return { deletedId: meta.id };
    });
  }

  async function saveUploadedImage(dataUrl) {
    const raw = String(dataUrl || "");
    const match = raw.match(/^data:(image\/[a-zA-Z0-9+.-]+);(base64|utf8|charset=utf-8),([\s\S]+)$/i);
    if (!match) {
      throw httpError(400, "仅支持上传有效的图片数据（PNG / JPG / WebP / GIF / SVG）");
    }
    const mime = match[1].toLowerCase();
    const encoding = match[2].toLowerCase();
    const payload = match[3];
    const ext = ALLOWED_IMAGE_MIMES[mime];
    if (!ext) {
      throw httpError(400, `不支持的图片类型：${mime}`);
    }

    const buf =
      encoding === "base64"
        ? Buffer.from(payload, "base64")
        : Buffer.from(decodeURIComponent(payload), "utf8");

    if (buf.length === 0 || buf.length > MAX_UPLOAD_BYTES) {
      throw httpError(400, "图片体积无效或超过 10MB 上限");
    }

    if (ext === "svg") {
      const svgText = buf.toString("utf8");
      if (/<script\b|javascript:|on[a-z]+\s*=/i.test(svgText)) {
        throw httpError(400, "SVG 文件包含潜在不安全脚本属性，已拒绝上传");
      }
    }

    const hash = crypto.createHash("sha256").update(buf).digest("hex").slice(0, 20);
    const filename = `${hash}.${ext}`;
    const targetPath = path.join(uploadsDir, filename);

    await enqueueWrite(async () => {
      await fsp.mkdir(uploadsDir, { recursive: true });
      if (!fs.existsSync(targetPath)) {
        const tmpPath = `${targetPath}.${process.pid}.tmp`;
        await fsp.writeFile(tmpPath, buf);
        await fsp.rename(tmpPath, targetPath);
      }
    });

    return {
      url: `/uploads/${filename}`,
      filename,
      size: buf.length
    };
  }

  function resolveUploadPath(filename) {
    if (!SAFE_UPLOAD_NAME_RE.test(String(filename || ""))) return null;
    const resolved = path.resolve(uploadsDir, filename);
    if (!resolved.startsWith(uploadsDir + path.sep)) return null;
    return resolved;
  }

  return {
    ensureInitialized,
    listPublicVersions,
    getPublicVersion,
    listAdminVersions,
    getAdminVersion,
    getDraft,
    saveDraft,
    publishVersion,
    updateVersion,
    restoreVersionToDraft,
    deleteVersion,
    saveUploadedImage,
    resolveUploadPath
  };
}
