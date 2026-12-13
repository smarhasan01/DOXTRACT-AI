const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const env = require('../../config/env');
const { getSupabaseClient } = require('../../config/supabase');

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

function isSupabaseEnabled() {
  return env.storageDriver === 'supabase' && Boolean(getSupabaseClient());
}

async function saveBufferToPrivateStorage(buffer, ext, contentType = 'application/octet-stream') {
  const storageKey = generateStorageKey(ext);

  if (isSupabaseEnabled()) {
    const supabase = getSupabaseClient();
    const { error } = await supabase.storage
      .from(env.supabaseBucket)
      .upload(storageKey, buffer, { contentType, upsert: false });

    if (error) {
      throw new Error(`Supabase upload failed: ${error.message}`);
    }
    return {
      storageKey,
      fullPath: null,
      size: buffer.length,
      driver: 'supabase',
    };
  }

  ensureStorageDirs();
  const fullPath = resolvePrivatePath(storageKey);
  await fs.promises.writeFile(fullPath, buffer);
  return {
    storageKey,
    fullPath,
    size: buffer.length,
    driver: 'local',
  };
}

async function moveTempFileToPrivateStorage(tempFilePath, ext, contentType = 'application/octet-stream') {
  const buffer = await fs.promises.readFile(tempFilePath);
  const result = await saveBufferToPrivateStorage(buffer, ext, contentType);
  await safeUnlink(tempFilePath);
  return result;
}

async function readPrivateFile(storageKey) {
  if (isSupabaseEnabled()) {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.storage.from(env.supabaseBucket).download(storageKey);
    if (error) {
      throw new Error(`Supabase download failed: ${error.message}`);
    }
    const arrayBuffer = await data.arrayBuffer();
    return Buffer.from(arrayBuffer);
  }

  const fullPath = resolvePrivatePath(storageKey);
  return fs.promises.readFile(fullPath);
}

async function getSignedDownloadUrl(storageKey, expiresInSeconds = 300) {
  if (!isSupabaseEnabled()) {
    return null;
  }
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.storage
    .from(env.supabaseBucket)
    .createSignedUrl(storageKey, expiresInSeconds);

  if (error) {
    throw new Error(`Supabase signed URL failed: ${error.message}`);
  }
  return data.signedUrl;
}

async function deletePrivateFile(storageKey) {
  if (!storageKey) return;

  if (isSupabaseEnabled()) {
    const supabase = getSupabaseClient();
    const { error } = await supabase.storage.from(env.supabaseBucket).remove([storageKey]);
    if (error) {
      console.warn('Supabase delete warning:', error.message);
    }
    return;
  }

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
  isSupabaseEnabled,
  saveBufferToPrivateStorage,
  moveTempFileToPrivateStorage,
  readPrivateFile,
  getSignedDownloadUrl,
  deletePrivateFile,
  safeUnlink,
};
