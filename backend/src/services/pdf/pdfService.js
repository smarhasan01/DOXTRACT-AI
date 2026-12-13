const fs = require('fs');
const { PDFDocument } = require('pdf-lib');
const { AppError } = require('../../utils/errors');
const { saveBufferToPrivateStorage } = require('../storage/storageService');

/**
 * Parse page range strings like "1-3, 5, 7-9" into 0-based page indices.
 */
function parsePageRanges(rangeStr, totalPages) {
  if (!rangeStr || typeof rangeStr !== 'string') {
    throw new AppError('Page range is required (e.g. "1-3, 5").', 400, 'INVALID_PAGE_RANGE');
  }

  const indices = new Set();
  const parts = rangeStr.split(',').map((p) => p.trim()).filter(Boolean);
  if (parts.length === 0) {
    throw new AppError('Page range cannot be empty.', 400, 'INVALID_PAGE_RANGE');
  }

  for (const part of parts) {
    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-').map((s) => s.trim());
      const start = Number(startStr);
      const end = Number(endStr);
      if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end > totalPages || start > end) {
        throw new AppError(
          `Invalid page range "${part}". Document has ${totalPages} pages.`,
          400,
          'INVALID_PAGE_RANGE'
        );
      }
      for (let p = start; p <= end; p++) {
        indices.add(p - 1);
      }
    } else {
      const page = Number(part);
      if (!Number.isInteger(page) || page < 1 || page > totalPages) {
        throw new AppError(
          `Invalid page number "${part}". Document has ${totalPages} pages.`,
          400,
          'INVALID_PAGE_RANGE'
        );
      }
      indices.add(page - 1);
    }
  }

  return Array.from(indices).sort((a, b) => a - b);
}

async function mergePdfs(filePaths) {
  if (!filePaths || filePaths.length < 2) {
    throw new AppError('At least 2 PDF files are required to merge.', 400, 'MIN_FILES_REQUIRED');
  }

  const mergedPdf = await PDFDocument.create();
  for (const filePath of filePaths) {
    const bytes = await fs.promises.readFile(filePath);
    const pdf = await PDFDocument.load(bytes);
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  const mergedBytes = await mergedPdf.save();
  const buffer = Buffer.from(mergedBytes);
  return saveBufferToPrivateStorage(buffer, '.pdf');
}

async function splitPdf(filePath, rangeStr) {
  const bytes = await fs.promises.readFile(filePath);
  const srcPdf = await PDFDocument.load(bytes);
  const totalPages = srcPdf.getPageCount();
  const selectedIndices = parsePageRanges(rangeStr, totalPages);

  const outPdf = await PDFDocument.create();
  const copiedPages = await outPdf.copyPages(srcPdf, selectedIndices);
  copiedPages.forEach((page) => outPdf.addPage(page));

  const outBytes = await outPdf.save();
  const buffer = Buffer.from(outBytes);
  const saved = await saveBufferToPrivateStorage(buffer, '.pdf');

  return {
    ...saved,
    totalPages,
    extractedPages: selectedIndices.length,
  };
}

module.exports = {
  parsePageRanges,
  mergePdfs,
  splitPdf,
};
