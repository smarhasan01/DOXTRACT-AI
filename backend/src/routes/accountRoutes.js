const express = require('express');
const { authenticate } = require('../middleware/auth');
const accountController = require('../controllers/accountController');

const router = express.Router();

router.get('/usage', authenticate, accountController.getUsage);
router.get('/subscription', authenticate, accountController.getSubscription);
router.post('/subscription/request-upgrade', authenticate, accountController.requestUpgrade);
router.get('/history', authenticate, accountController.getHistory);

module.exports = router;
