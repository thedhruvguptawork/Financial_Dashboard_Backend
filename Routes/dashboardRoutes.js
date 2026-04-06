const express = require('express');
const router = express.Router();
const { getSummary } = require('../Controllers/dashboardController');
const { protect, authorize } = require('../Middlewares/authMiddleware');

router.use(protect);



router.get('/summary', authorize('analyst', 'admin'), getSummary);

module.exports = router;
