const express = require('express');
const router = express.Router();
const {
  getAchievements,
  createAchievement,
  updateAchievement,
  updateAchievementStatus,
  deleteAchievement,
} = require('../controllers/educationController');
const { protect, optionalAuth, authorize } = require('../middleware/auth');

router.get('/', optionalAuth, getAchievements);
router.post('/', protect, createAchievement);
router.put('/:id', protect, updateAchievement);
router.put('/:id/status', protect, authorize('admin', 'super_admin'), updateAchievementStatus);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteAchievement);

module.exports = router;
