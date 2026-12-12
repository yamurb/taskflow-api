const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

router.get('/completed', reportController.getCompletedReport);
router.get('/pending', reportController.getPendingReport);
router.get('/summary', reportController.getSummaryReport);

module.exports = router;
