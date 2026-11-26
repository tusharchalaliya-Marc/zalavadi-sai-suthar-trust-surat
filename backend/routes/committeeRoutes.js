const express = require('express');
const router = express.Router();
const {
  getCommittee,
  createCommitteeMember,
  updateCommitteeMember,
  deleteCommitteeMember,
} = require('../controllers/committeeController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getCommittee);
router.post('/', protect, authorize('admin', 'super_admin'), createCommitteeMember);
router.put('/:id', protect, authorize('admin', 'super_admin'), updateCommitteeMember);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteCommitteeMember);

module.exports = router;
