const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const env = require('../config/env');
const { AppError } = require('../utils/errors');
const { ensureStorageDirs, safeUnlink } = require('../services/storage/storageService');

const ALLOWED_MIME_TYPES = {
  pdf: ['application/pdf'],
  docx: [
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/octet-stream', // some browsers/clients send this for docx
  ],
};

function validateMagicBytes(filePath, expectedType) {
  const fd = fs.openSync(filePath, 'r');
  try {
    const buffer = Buffer.alloc(8);
    const bytesRead = fs.readSync(fd, buffer, 0, 8, 0);
    if (bytesRead < 4) return false;

    if (expectedType === 'pdf') {
      return buffer.subarray(0, 5).toString('ascii') === '%PDF-';
    }
    if (expectedType === 'docx') {
      // ZIP header: PK\x03\x04
      return buffer[0] === 0x50 && buffer[1] === 0x4b && buffer[2] === 0x03 && buffer[3] === 0x04;
    }
    return false;
  } finally {
    fs.closeSync(fd);
  }
}

function createUploadMiddleware({ allowedTypes = ['pdf', 'docx'], maxFiles = 1 } = {}) {
  ensureStorageDirs();

  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      ensureStorageDirs();
      cb(null, env.tempUploadDir);
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${uuidv4()}${ext}`);
    },
  });

  const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase().replace('.', '');
    if (!allowedTypes.includes(ext)) {
      return cb(new AppError(`Unsupported file extension .${ext}. Allowed: ${allowedTypes.join(', ')}`, 400, 'INVALID_FILE_TYPE'));
    }
    const allowedMimes = ALLOWED_MIME_TYPES[ext] || [];
    if (!allowedMimes.includes(file.mimetype)) {
      return cb(new AppError(`Invalid MIME type ${file.mimetype} for .${ext} file.`, 400, 'INVALID_MIME_TYPE'));
    }
    return cb(null, true);
  };

  const maxLimit = env.PLAN_LIMITS.premium.maxFileSizeBytes;

  const upload = multer({
    storage,
    fileFilter,
    limits: {
      fileSize: maxLimit,
      files: maxFiles,
    },
  });

  const multerHandler = maxFiles > 1 ? upload.array('files', maxFiles) : upload.single('file');

  return (req, res, next) => {
    multerHandler(req, res, async (err) => {
      if (err) return next(err);

      const files = req.files || (req.file ? [req.file] : []);
      if (files.length === 0) {
        return next(new AppError('No file uploaded.', 400, 'NO_FILE'));
      }

      // Check user plan file size limit & magic bytes
      const userPlan = req.userPlan || 'free';
      const planMaxBytes = env.PLAN_LIMITS[userPlan]?.maxFileSizeBytes || env.PLAN_LIMITS.free.maxFileSizeBytes;

      for (const f of files) {
        const ext = path.extname(f.originalname).toLowerCase().replace('.', '');
        if (f.size > planMaxBytes) {
          await Promise.all(files.map((item) => safeUnlink(item.path)));
          return next(
            new AppError(
              `File "${f.originalname}" exceeds the ${Math.round(planMaxBytes / (1024 * 1024))}MB limit for the ${userPlan} plan.`,
              413,
              'PLAN_FILE_SIZE_EXCEEDED'
            )
          );
        }
        if (!validateMagicBytes(f.path, ext)) {
          await Promise.all(files.map((item) => safeUnlink(item.path)));
          return next(
            new AppError(
              `File "${f.originalname}" failed file-signature verification. It may be corrupted or not a valid ${ext.toUpperCase()} file.`,
              400,
              'INVALID_FILE_SIGNATURE'
            )
          );
        }
      }

      return next();
    });
  };
}

module.exports = { createUploadMiddleware, validateMagicBytes };
