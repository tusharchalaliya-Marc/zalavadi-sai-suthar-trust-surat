const express = require('express');
const router = express.Router();
const {
  getBusinesses,
  getBusinessById,
  createBusiness,
  updateBusiness,
  updateBusinessStatus,
  deleteBusiness,
} = require('../controllers/businessController');
const { protect, optionalAuth, authorize, requireApproved } = require('../middleware/auth');

router.get('/', protect, requireApproved, getBusinesses);
router.get('/:id', protect, requireApproved, getBusinessById);
router.post('/', protect, createBusiness);
router.put('/:id', protect, updateBusiness);
router.put('/:id/status', protect, authorize('admin', 'super_admin'), updateBusinessStatus);
router.delete('/:id', protect, deleteBusiness);

module.exports = router;
