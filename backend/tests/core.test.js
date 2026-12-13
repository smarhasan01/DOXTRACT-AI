const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const request = require('supertest');
const { PDFDocument } = require('pdf-lib');

const app = require('../src/app');
const { parsePageRanges, mergePdfs, splitPdf } = require('../src/services/pdf/pdfService');
const { chunkText } = require('../src/services/extraction/extractionService');
const { deletePrivateFile } = require('../src/services/storage/storageService');

test('GET /api/health returns 200 OK', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.equal(res.body.data.status, 'ok');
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

  await deletePrivateFile(merged.storageKey);
  await deletePrivateFile(split.storageKey);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

test('chunkText splits long text into chunks', () => {
  const longText = 'Sentence one. '.repeat(300);
  const chunks = chunkText(longText, 1000, 100);
  assert.ok(chunks.length > 1);
  assert.ok(chunks[0].tokenCount > 0);
});
