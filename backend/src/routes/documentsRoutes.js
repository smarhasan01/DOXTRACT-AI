const express = require('express');
const { authenticate } = require('../middleware/auth');
const { createUploadMiddleware } = require('../middleware/upload');
const documentsController = require('../controllers/documentsController');

const router = express.Router();

router.post(
  '/upload',
  authenticate,
  createUploadMiddleware({ allowedTypes: ['pdf', 'docx'], maxFiles: 1 }),
  documentsController.uploadDocument
);

router.get('/', authenticate, documentsController.listDocuments);
router.get('/:id', authenticate, documentsController.getDocument);
router.delete('/:id', authenticate, documentsController.deleteDocument);

module.exports = router;
