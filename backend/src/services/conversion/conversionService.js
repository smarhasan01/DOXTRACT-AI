const { execFile } = require('child_process');
const { promisify } = require('util');
const path = require('path');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const { Document, Packer, Paragraph, TextRun } = require('docx');
const env = require('../../config/env');
const { AppError } = require('../../utils/errors');
const { saveBufferToPrivateStorage, moveTempFileToPrivateStorage, safeUnlink } = require('../storage/storageService');

const execFileAsync = promisify(execFile);

async function isBinaryAvailable(binPath, args = ['--version']) {
  try {
    await execFileAsync(binPath, args, { timeout: 5000 });
    return true;
  } catch {
    return false;
  }
}

async function wordToPdf(inputPath) {
  const available = await isBinaryAvailable(env.libreOfficePath);
  if (!available) {
    throw new AppError(
      'LibreOffice headless (soffice) is not installed in this environment. Word-to-PDF conversion requires a worker with LibreOffice.',
      503,
      'BINARY_UNAVAILABLE'
    );
  }

  const outDir = path.dirname(inputPath);
  await execFileAsync(
    env.libreOfficePath,
    ['--headless', '--convert-to', 'pdf', '--outdir', outDir, inputPath],
    { timeout: 60000 }
  );

  const baseName = path.basename(inputPath, path.extname(inputPath));
  const expectedPdf = path.join(outDir, `${baseName}.pdf`);
  if (!fs.existsSync(expectedPdf)) {
    throw new AppError('Word to PDF conversion failed to produce an output file.', 500, 'CONVERSION_FAILED');
  }

  return moveTempFileToPrivateStorage(expectedPdf, '.pdf');
}

async function pdfToWord(inputPath) {
  const buffer = await fs.promises.readFile(inputPath);
  const parsed = await pdfParse(buffer);
  const rawText = (parsed.text || '').trim();

  if (!rawText) {
    throw new AppError(
      'This PDF appears to be scanned or contains no extractable text. OCR is not supported in the MVP.',
      422,
      'UNSUPPORTED_SCANNED_PDF'
    );
  }

  // Build a real .docx document from extracted paragraphs
  const paragraphs = rawText
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.replace(/\r?\n/g, ' ').trim())
    .filter(Boolean);

  const doc = new Document({
    sections: [
      {
        children: paragraphs.map(
          (text) =>
            new Paragraph({
              children: [new TextRun({ text, size: 24 })],
              spacing: { after: 200 },
            })
        ),
      },
    ],
  });

  const docxBuffer = await Packer.toBuffer(doc);
  const saved = await saveBufferToPrivateStorage(docxBuffer, '.docx');
  return {
    ...saved,
    note: 'Converted using text-based PDF-to-DOCX extraction. Complex visual layouts may vary.',
  };
}

async function compressPdf(inputPath, level = 'ebook') {
  const originalStat = await fs.promises.stat(inputPath);
  const originalSize = originalStat.size;

  const gsAvailable = await isBinaryAvailable(env.ghostscriptPath);
  if (!gsAvailable) {
    throw new AppError(
      'Ghostscript (gs) is not installed in this environment. PDF compression requires a worker with Ghostscript.',
      503,
      'BINARY_UNAVAILABLE'
    );
  }

  const qualityMap = {
    low: '/screen',
    medium: '/ebook',
    high: '/printer',
  };
  const pdfSetting = qualityMap[level] || '/ebook';
  const outPath = `${inputPath}.compressed.pdf`;

  try {
    await execFileAsync(
      env.ghostscriptPath,
      [
        '-sDEVICE=pdfwrite',
        '-dCompatibilityLevel=1.4',
        `-dPDFSETTINGS=${pdfSetting}`,
        '-dNOPAUSE',
        '-dQUIET',
        '-dBATCH',
        `-sOutputFile=${outPath}`,
        inputPath,
      ],
      { timeout: 60000 }
    );

    if (!fs.existsSync(outPath)) {
      throw new AppError('PDF compression failed to produce an output file.', 500, 'COMPRESSION_FAILED');
    }

    const compressedStat = await fs.promises.stat(outPath);
    const compressedSize = compressedStat.size;

    if (compressedSize >= originalSize) {
      await safeUnlink(outPath);
      throw new AppError(
        `Compression did not reduce file size (original: ${originalSize} bytes, output: ${compressedSize} bytes). The PDF may already be optimized.`,
        422,
        'COMPRESSION_NO_REDUCTION'
      );
    }

    const saved = await moveTempFileToPrivateStorage(outPath, '.pdf');
    const reductionPercent = Number((((originalSize - compressedSize) / originalSize) * 100).toFixed(2));

    return {
      ...saved,
      originalSize,
      compressedSize,
      reductionPercent,
    };
  } catch (err) {
    await safeUnlink(outPath);
    throw err;
  }
}

module.exports = {
  isBinaryAvailable,
  wordToPdf,
  pdfToWord,
  compressPdf,
};
