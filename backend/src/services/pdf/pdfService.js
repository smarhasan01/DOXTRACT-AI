const fs = require('fs');
const { PDFDocument, degrees } = require('pdf-lib');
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

async function mergePdfs(filePaths, pagePlan = null) {
  if (!filePaths || filePaths.length < 1) {
    throw new AppError('At least 1 PDF file is required.', 400, 'MIN_FILES_REQUIRED');
  }

  const loadedPdfs = [];
  for (const filePath of filePaths) {
    const bytes = await fs.promises.readFile(filePath);
    loadedPdfs.push(await PDFDocument.load(bytes));
  }

  const mergedPdf = await PDFDocument.create();

  if (Array.isArray(pagePlan) && pagePlan.length > 0) {
    for (const item of pagePlan) {
      const src = loadedPdfs[item.fileIndex];
      if (!src) {
        throw new AppError(`Invalid fileIndex ${item.fileIndex} in page plan.`, 400, 'INVALID_PAGE_PLAN');
      }
      if (item.pageIndex < 0 || item.pageIndex >= src.getPageCount()) {
        throw new AppError(`Invalid pageIndex ${item.pageIndex} in page plan.`, 400, 'INVALID_PAGE_PLAN');
      }
      const [copied] = await mergedPdf.copyPages(src, [item.pageIndex]);
      if (item.rotation) {
        const currentRot = copied.getRotation().angle;
        copied.setRotation(degrees((currentRot + item.rotation) % 360));
      }
      mergedPdf.addPage(copied);
    }
  } else {
    if (filePaths.length < 2) {
      throw new AppError('At least 2 PDF files are required to merge.', 400, 'MIN_FILES_REQUIRED');
    }
    for (const pdf of loadedPdfs) {
      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    }
  }

  const mergedBytes = await mergedPdf.save();
  const buffer = Buffer.from(mergedBytes);
  return saveBufferToPrivateStorage(buffer, '.pdf', 'application/pdf');
}

async function splitPdf(filePath, rangeStr, pagePlan = null) {
  const bytes = await fs.promises.readFile(filePath);
  const srcPdf = await PDFDocument.load(bytes);
  const totalPages = srcPdf.getPageCount();
  const outPdf = await PDFDocument.create();
  let extractedCount = 0;

  if (Array.isArray(pagePlan) && pagePlan.length > 0) {
    for (const item of pagePlan) {
      if (item.pageIndex < 0 || item.pageIndex >= totalPages) {
        throw new AppError(`Invalid pageIndex ${item.pageIndex}. Document has ${totalPages} pages.`, 400, 'INVALID_PAGE_RANGE');
      }
      const [copied] = await outPdf.copyPages(srcPdf, [item.pageIndex]);
      if (item.rotation) {
        const currentRot = copied.getRotation().angle;
        copied.setRotation(degrees((currentRot + item.rotation) % 360));
      }
      outPdf.addPage(copied);
      extractedCount += 1;
    }
  } else {
    const selectedIndices = parsePageRanges(rangeStr, totalPages);
    const copiedPages = await outPdf.copyPages(srcPdf, selectedIndices);
    copiedPages.forEach((page) => outPdf.addPage(page));
    extractedCount = selectedIndices.length;
  }

  const outBytes = await outPdf.save();
  const buffer = Buffer.from(outBytes);
  const saved = await saveBufferToPrivateStorage(buffer, '.pdf', 'application/pdf');

  return {
    ...saved,
    totalPages,
    extractedPages: extractedCount,
  };
}

module.exports = {
  parsePageRanges,
  mergePdfs,
  splitPdf,
};
