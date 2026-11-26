const express = require('express');
const router = express.Router();
const {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  updateMemberStatus,
  deleteMember,
  getMemberFilters,
} = require('../controllers/memberController');
const { protect, optionalAuth, authorize, requireApproved } = require('../middleware/auth');

router.get('/filters', protect, requireApproved, getMemberFilters);
router.get('/', protect, requireApproved, getMembers);
router.get('/:id', protect, requireApproved, getMemberById);
router.post('/', optionalAuth, createMember);
router.put('/:id', protect, updateMember);
router.put('/:id/status', protect, authorize('admin', 'super_admin'), updateMemberStatus);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteMember);

module.exports = router;
