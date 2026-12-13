const express = require('express');
const { body } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validate');
const aiController = require('../controllers/aiController');

const router = express.Router();

router.post(
  '/summarize',
  authenticate,
  [
    body('documentId').isMongoId().withMessage('Valid documentId is required.'),
    body('mode').optional().isIn(['short', 'detailed', 'topics', 'findings']),
    validateRequest,
  ],
  aiController.summarize
);

router.post(
  '/chat',
  authenticate,
  [
    body('documentId').isMongoId().withMessage('Valid documentId is required.'),
    body('question').trim().isLength({ min: 1, max: 1000 }).withMessage('Question is required.'),
    validateRequest,
  ],
  aiController.chat
);

router.post(
  '/key-points',
  authenticate,
  [body('documentId').isMongoId().withMessage('Valid documentId is required.'), validateRequest],
  aiController.keyPoints
);

router.post(
  '/extract',
  authenticate,
  [
    body('documentId').isMongoId().withMessage('Valid documentId is required.'),
    body('fields').optional().isArray(),
    validateRequest,
  ],
  aiController.extract
);

module.exports = router;
