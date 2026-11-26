const express = require('express');
const router = express.Router();
const {
  getFamilies,
  getFamilyById,
  createFamily,
  updateFamily,
  deleteFamily,
  getMyFamily,
  updateMyFamily,
  addFamilyMember,
  removeFamilyMember,
} = require('../controllers/familyController');
const { protect, optionalAuth, authorize, requireApproved } = require('../middleware/auth');

// Dedicated family portal routes for logged-in users (must come before /:id)
router.get('/my-family', protect, getMyFamily);
router.put('/my-family', protect, updateMyFamily);
router.post('/my-family/members', protect, addFamilyMember);
router.delete('/my-family/members/:memberId', protect, removeFamilyMember);

// General family directory routes
router.get('/', protect, requireApproved, getFamilies);
router.get('/:id', protect, requireApproved, getFamilyById);
router.post('/', protect, createFamily);
router.put('/:id', protect, updateFamily);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteFamily);

module.exports = router;
