const express = require('express');
const router = express.Router();
const {
  getProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  requestContact,
  respondContactRequest,
  verifyProfile,
  deleteProfile,
} = require('../controllers/matrimonialController');
const { protect, authorize } = require('../middleware/auth');

// Private section: requires authenticated user
router.get('/', protect, getProfiles);
router.get('/:id', protect, getProfileById);
router.post('/', protect, createProfile);
router.put('/:id', protect, updateProfile);
router.post('/:id/request-contact', protect, requestContact);
router.put('/:id/requests/:reqIndex', protect, respondContactRequest);
router.put('/:id/verify', protect, authorize('admin', 'super_admin'), verifyProfile);
router.delete('/:id', protect, deleteProfile);

module.exports = router;
