const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const env = require('../../config/env');

function ensureStorageDirs() {
  fs.mkdirSync(env.privateStorageDir, { recursive: true });
  fs.mkdirSync(env.tempUploadDir, { recursive: true });
}

function generateStorageKey(ext) {
  const cleanExt = ext.startsWith('.') ? ext.toLowerCase() : `.${ext.toLowerCase()}`;
  return `${uuidv4()}${cleanExt}`;
}

function resolvePrivatePath(storageKey) {
  const safeKey = path.basename(storageKey);
  return path.join(env.privateStorageDir, safeKey);
}

async function saveBufferToPrivateStorage(buffer, ext) {
  ensureStorageDirs();
  const storageKey = generateStorageKey(ext);
  const fullPath = resolvePrivatePath(storageKey);
  await fs.promises.writeFile(fullPath, buffer);
  return {
    storageKey,
    fullPath,
    size: buffer.length,
  };
}

async function moveTempFileToPrivateStorage(tempFilePath, ext) {
  ensureStorageDirs();
  const storageKey = generateStorageKey(ext);
  const fullPath = resolvePrivatePath(storageKey);
  await fs.promises.copyFile(tempFilePath, fullPath);
  await safeUnlink(tempFilePath);
  const stat = await fs.promises.stat(fullPath);
  return {
    storageKey,
    fullPath,
    size: stat.size,
  };
}

async function readPrivateFile(storageKey) {
  const fullPath = resolvePrivatePath(storageKey);
  return fs.promises.readFile(fullPath);
}

async function deletePrivateFile(storageKey) {
  if (!storageKey) return;
  const fullPath = resolvePrivatePath(storageKey);
  await safeUnlink(fullPath);
}

async function safeUnlink(filePath) {
  if (!filePath) return;
  try {
    await fs.promises.unlink(filePath);
  } catch (err) {
    if (err.code !== 'ENOENT') {
      console.warn('Failed to delete temp/private file:', err.message);
    }
  }
}

module.exports = {
  ensureStorageDirs,
  generateStorageKey,
  resolvePrivatePath,
  saveBufferToPrivateStorage,
  moveTempFileToPrivateStorage,
  readPrivateFile,
  deletePrivateFile,
  safeUnlink,
};
