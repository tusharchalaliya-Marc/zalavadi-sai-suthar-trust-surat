const express = require('express');
const router = express.Router();
const {
  getDonations,
  getDonationStats,
  createDonation,
  verifyDonation,
  deleteDonation,
} = require('../controllers/donationController');
const { protect, optionalAuth, authorize } = require('../middleware/auth');

router.get('/', optionalAuth, getDonations);
router.get('/stats', getDonationStats);
router.post('/', optionalAuth, createDonation);
router.put('/:id/verify', protect, authorize('admin', 'super_admin'), verifyDonation);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteDonation);

module.exports = router;
