const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

// Isolate tests from live Supabase & production storage without modifying backend/.env
const testStorageDir = fs.mkdtempSync(path.join(os.tmpdir(), 'doxtract-test-storage-'));
process.env.STORAGE_DRIVER = 'local';
process.env.PRIVATE_STORAGE_DIR = testStorageDir;

const request = require('supertest');
const { PDFDocument } = require('pdf-lib');

const app = require('../src/app');
const { parsePageRanges, mergePdfs, splitPdf } = require('../src/services/pdf/pdfService');
const { chunkText } = require('../src/services/extraction/extractionService');
const { wordToPdf } = require('../src/services/conversion/conversionService');
const { deletePrivateFile } = require('../src/services/storage/storageService');
const env = require('../src/config/env');

test('GET /api/health returns 200 OK with capabilities', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.equal(res.body.data.status, 'ok');
  assert.equal(typeof res.body.data.capabilities.libreoffice, 'boolean');
  assert.equal(typeof res.body.data.capabilities.ghostscript, 'boolean');
});

test('Unauthenticated access to protected routes returns 401', async () => {
  const res = await request(app).get('/api/documents');
  assert.equal(res.status, 401);
});

test('parsePageRanges parses valid ranges and rejects invalid ones', () => {
  assert.deepEqual(parsePageRanges('1-3, 5', 6), [0, 1, 2, 4]);
  assert.throws(() => parsePageRanges('1-10', 5));
  assert.throws(() => parsePageRanges('0', 5));
});

test('mergePdfs and splitPdf produce valid PDFs', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'doxtract-test-'));
  const pdf1Path = path.join(tmpDir, 'a.pdf');
  const pdf2Path = path.join(tmpDir, 'b.pdf');

  const doc1 = await PDFDocument.create();
  doc1.addPage();
  fs.writeFileSync(pdf1Path, await doc1.save());

  const doc2 = await PDFDocument.create();
  doc2.addPage();
  doc2.addPage();
  fs.writeFileSync(pdf2Path, await doc2.save());

  const merged = await mergePdfs([pdf1Path, pdf2Path]);
  assert.ok(merged.size > 0);

  const split = await splitPdf(merged.fullPath, '1-2');
  assert.equal(split.totalPages, 3);
  assert.equal(split.extractedPages, 2);

  // Test pagePlan reordering & rotation
  const plannedMerge = await mergePdfs(
    [pdf1Path, pdf2Path],
    [
      { fileIndex: 1, pageIndex: 1, rotation: 90 },
      { fileIndex: 0, pageIndex: 0, rotation: 0 },
      { fileIndex: 1, pageIndex: 0, rotation: 180 },
    ]
  );
  const plannedDoc = await PDFDocument.load(fs.readFileSync(plannedMerge.fullPath));
  assert.equal(plannedDoc.getPageCount(), 3);
  assert.equal(plannedDoc.getPage(0).getRotation().angle, 90);

  await deletePrivateFile(merged.storageKey);
  await deletePrivateFile(split.storageKey);
  await deletePrivateFile(plannedMerge.storageKey);
  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.rmSync(testStorageDir, { recursive: true, force: true });
});

test('chunkText splits long text into chunks', () => {
  const longText = 'Sentence one. '.repeat(300);
  const chunks = chunkText(longText, 1000, 100);
  assert.ok(chunks.length > 1);
  assert.ok(chunks[0].tokenCount > 0);
});

test('wordToPdf rejects with BINARY_UNAVAILABLE when soffice is missing', async () => {
  await assert.rejects(
    () => wordToPdf(path.join(os.tmpdir(), 'nonexistent.docx')),
    (err) => err.code === 'BINARY_UNAVAILABLE' || err.code === 'CONVERSION_FAILED'
  );
});

test('Free Plan 3/day limits updated to 5/day and Premium unchanged', () => {
  const free = env.PLAN_LIMITS.free.dailyLimits;
  assert.equal(free.word_to_pdf, 5);
  assert.equal(free.pdf_to_word, 5);
  assert.equal(free.merge_pdf, 5);
  assert.equal(free.split_pdf, 5);
  assert.equal(free.compress_pdf, 5);
  assert.equal(free.ai_summarize, 5);
  assert.equal(free.ai_key_points, 5);
  assert.equal(free.ai_chat, 5);
  assert.equal(free.ai_extract, 2);

  const prem = env.PLAN_LIMITS.premium.dailyLimits;
  assert.equal(prem.merge_pdf, 100);
  assert.equal(prem.ai_chat, 200);
});
