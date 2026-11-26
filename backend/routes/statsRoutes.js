const express = require('express');
const router = express.Router();
const { getPublicStats, getAdminStats } = require('../controllers/statsController');
const { protect, authorize } = require('../middleware/auth');

router.get('/public', getPublicStats);
router.get('/admin', protect, authorize('admin', 'super_admin'), getAdminStats);

module.exports = router;
