const path = require('path');
const ProcessingHistory = require('../models/ProcessingHistory');
const ProcessedFile = require('../models/ProcessedFile');
const { assertWithinUsageLimit, checkAndIncrementUsage } = require('../services/usage/usageService');
const { mergePdfs, splitPdf } = require('../services/pdf/pdfService');
const { wordToPdf, pdfToWord, compressPdf } = require('../services/conversion/conversionService');
const { safeUnlink, resolvePrivatePath, isSupabaseEnabled, getSignedDownloadUrl } = require('../services/storage/storageService');
const { AppError } = require('../utils/errors');

async function cleanupFiles(files) {
  await Promise.all((files || []).map((f) => safeUnlink(f.path)));
}

async function runToolOperation({ req, res, next, processingType, originalFilename, totalSize, handler, outputExt, outputMime }) {
  let history;
  const files = req.files || (req.file ? [req.file] : []);

  try {
    await assertWithinUsageLimit({
      userId: req.user._id,
      plan: req.userPlan,
      toolKey: processingType,
    });

    history = await ProcessingHistory.create({
      userId: req.user._id,
      originalFilename,
      processingType,
      status: 'processing',
      fileSize: totalSize,
    });

    const result = await handler();

    const baseName = path.basename(originalFilename, path.extname(originalFilename));
    const outputFilename = `${baseName}-${processingType.replace(/_/g, '-')}${outputExt}`;

    const processedFile = await ProcessedFile.create({
      historyId: history._id,
      userId: req.user._id,
      storageKey: result.storageKey,
      outputFilename,
      mimeType: outputMime,
      fileSize: result.size,
    });

    history.status = 'completed';
    history.completedAt = new Date();
    history.metadata = {
      ...(result.originalSize ? { originalSize: result.originalSize } : {}),
      ...(result.compressedSize ? { compressedSize: result.compressedSize } : {}),
      ...(result.reductionPercent !== undefined ? { reductionPercent: result.reductionPercent } : {}),
      ...(result.totalPages ? { totalPages: result.totalPages } : {}),
      ...(result.extractedPages ? { extractedPages: result.extractedPages } : {}),
      ...(result.note ? { note: result.note } : {}),
    };
    await history.save();

    // Deduct usage only after processing & storage succeed
    await checkAndIncrementUsage({
      userId: req.user._id,
      plan: req.userPlan,
      toolKey: processingType,
      fileSize: totalSize,
      isAi: false,
    });

    res.status(200).json({
      success: true,
      data: {
        jobId: history._id,
        status: history.status,
        fileId: processedFile._id,
        outputFilename: processedFile.outputFilename,
        fileSize: processedFile.fileSize,
        downloadUrl: `/api/files/${processedFile._id}/download`,
        metadata: history.metadata,
      },
    });
  } catch (err) {
    if (history) {
      history.status = 'failed';
      history.errorMessage = err.message;
      history.completedAt = new Date();
      await history.save().catch(() => {});
    }
    next(err);
  } finally {
    await cleanupFiles(files);
  }
}

async function handleWordToPdf(req, res, next) {
  const file = req.file;
  return runToolOperation({
    req,
    res,
    next,
    processingType: 'word_to_pdf',
    originalFilename: file.originalname,
    totalSize: file.size,
    handler: () => wordToPdf(file.path),
    outputExt: '.pdf',
    outputMime: 'application/pdf',
  });
}

async function handlePdfToWord(req, res, next) {
  const file = req.file;
  return runToolOperation({
    req,
    res,
    next,
    processingType: 'pdf_to_word',
    originalFilename: file.originalname,
    totalSize: file.size,
    handler: () => pdfToWord(file.path),
    outputExt: '.docx',
    outputMime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
}

async function handleMergePdf(req, res, next) {
  const files = req.files || [];
  const totalSize = files.reduce((sum, f) => sum + f.size, 0);
  const originalFilename = files.map((f) => f.originalname).join(' + ');
  let pagePlan = null;
  if (req.body?.pagePlan) {
    try {
      pagePlan = JSON.parse(req.body.pagePlan);
    } catch {
      return next(new AppError('Invalid pagePlan JSON.', 400, 'INVALID_PAGE_PLAN'));
    }
  }
  return runToolOperation({
    req,
    res,
    next,
    processingType: 'merge_pdf',
    originalFilename: originalFilename.slice(0, 200),
    totalSize,
    handler: () => mergePdfs(files.map((f) => f.path), pagePlan),
    outputExt: '.pdf',
    outputMime: 'application/pdf',
  });
}

async function handleSplitPdf(req, res, next) {
  const file = req.file;
  const { pageRange } = req.body;
  let pagePlan = null;
  if (req.body?.pagePlan) {
    try {
      pagePlan = JSON.parse(req.body.pagePlan);
    } catch {
      return next(new AppError('Invalid pagePlan JSON.', 400, 'INVALID_PAGE_PLAN'));
    }
  }
  return runToolOperation({
    req,
    res,
    next,
    processingType: 'split_pdf',
    originalFilename: file.originalname,
    totalSize: file.size,
    handler: () => splitPdf(file.path, pageRange, pagePlan),
    outputExt: '.pdf',
    outputMime: 'application/pdf',
  });
}

async function handleCompressPdf(req, res, next) {
  const file = req.file;
  const { level } = req.body;
  return runToolOperation({
    req,
    res,
    next,
    processingType: 'compress_pdf',
    originalFilename: file.originalname,
    totalSize: file.size,
    handler: () => compressPdf(file.path, level),
    outputExt: '.pdf',
    outputMime: 'application/pdf',
  });
}

async function getJobStatus(req, res, next) {
  try {
    const history = await ProcessingHistory.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!history) {
      return next(new AppError('Job not found.', 404, 'JOB_NOT_FOUND'));
    }
    const processedFile = await ProcessedFile.findOne({ historyId: history._id, userId: req.user._id });
    res.status(200).json({
      success: true,
      data: {
        jobId: history._id,
        status: history.status,
        processingType: history.processingType,
        originalFilename: history.originalFilename,
        errorMessage: history.errorMessage,
        metadata: history.metadata,
        downloadUrl: processedFile ? `/api/files/${processedFile._id}/download` : null,
        createdAt: history.createdAt,
        completedAt: history.completedAt,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function downloadProcessedFile(req, res, next) {
  try {
    const file = await ProcessedFile.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!file) {
      return next(new AppError('File not found or access denied.', 404, 'FILE_NOT_FOUND'));
    }
    if (file.expiresAt && file.expiresAt < new Date()) {
      return next(new AppError('This download link has expired.', 410, 'FILE_EXPIRED'));
    }

    if (isSupabaseEnabled()) {
      const signedUrl = await getSignedDownloadUrl(file.storageKey, 300);
      return res.redirect(signedUrl);
    }

    const fullPath = resolvePrivatePath(file.storageKey);
    res.download(fullPath, file.outputFilename);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  handleWordToPdf,
  handlePdfToWord,
  handleMergePdf,
  handleSplitPdf,
  handleCompressPdf,
  getJobStatus,
  downloadProcessedFile,
};
