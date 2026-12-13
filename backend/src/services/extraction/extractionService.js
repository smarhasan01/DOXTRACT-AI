const fs = require('fs');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const { AppError } = require('../../utils/errors');

function estimateTokens(text) {
  return Math.ceil(text.length / 4);
}

function cleanText(text) {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function chunkText(text, maxChars = 2500, overlapChars = 250) {
  const cleaned = cleanText(text);
  if (!cleaned) return [];

  const chunks = [];
  let start = 0;
  let index = 0;

  while (start < cleaned.length) {
    let end = Math.min(start + maxChars, cleaned.length);
    if (end < cleaned.length) {
      const lastPeriod = cleaned.lastIndexOf('.', end);
      const lastNewline = cleaned.lastIndexOf('\n', end);
      const breakPoint = Math.max(lastPeriod, lastNewline);
      if (breakPoint > start + maxChars * 0.5) {
        end = breakPoint + 1;
      }
    }

    const slice = cleaned.slice(start, end).trim();
    if (slice) {
      chunks.push({
        chunkIndex: index++,
        text: slice,
        tokenCount: estimateTokens(slice),
      });
    }

    if (end >= cleaned.length) break;
    start = Math.max(end - overlapChars, start + 1);
  }

  return chunks;
}

async function extractDocumentText(filePath, fileType) {
  if (fileType === 'pdf') {
    const buffer = await fs.promises.readFile(filePath);
    const data = await pdfParse(buffer);
    const text = cleanText(data.text || '');
    if (!text || text.length < 20) {
      throw new AppError(
        'This PDF appears to be scanned or contains no extractable text. OCR is not supported in the MVP.',
        422,
        'UNSUPPORTED_SCANNED_PDF'
      );
    }
    return {
      text,
      pageCount: data.numpages || 1,
    };
  }

  if (fileType === 'docx') {
    const result = await mammoth.extractRawText({ path: filePath });
    const text = cleanText(result.value || '');
    if (!text) {
      throw new AppError('Could not extract any text from this DOCX file.', 422, 'EMPTY_DOCUMENT');
    }
    return {
      text,
      pageCount: 1,
    };
  }

  throw new AppError(`Unsupported file type for extraction: ${fileType}`, 400, 'INVALID_FILE_TYPE');
}

module.exports = {
  extractDocumentText,
  chunkText,
  cleanText,
  estimateTokens,
};
