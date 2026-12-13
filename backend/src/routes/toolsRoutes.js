const express = require('express');
const { authenticate } = require('../middleware/auth');
const { createUploadMiddleware } = require('../middleware/upload');
const toolsController = require('../controllers/toolsController');

const router = express.Router();

router.post(
  '/word-to-pdf',
  authenticate,
  createUploadMiddleware({ allowedTypes: ['docx'], maxFiles: 1 }),
  toolsController.handleWordToPdf
);

router.post(
  '/pdf-to-word',
  authenticate,
  createUploadMiddleware({ allowedTypes: ['pdf'], maxFiles: 1 }),
  toolsController.handlePdfToWord
);

router.post(
  '/merge',
  authenticate,
  createUploadMiddleware({ allowedTypes: ['pdf'], maxFiles: 10 }),
  toolsController.handleMergePdf
);

router.post(
  '/split',
  authenticate,
  createUploadMiddleware({ allowedTypes: ['pdf'], maxFiles: 1 }),
  toolsController.handleSplitPdf
);

router.post(
  '/compress',
  authenticate,
  createUploadMiddleware({ allowedTypes: ['pdf'], maxFiles: 1 }),
  toolsController.handleCompressPdf
);

module.exports = router;
