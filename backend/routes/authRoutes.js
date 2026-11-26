const express = require('express');
const router = express.Router();
const {
  register,
  login,
  memberLogin,
  adminLogin,
  firebaseLogin,
  getMe,
  changePassword,
  getAllUsers,
  updateUser,
  deleteUser,
} = require('../controllers/authController');
const { protect, authorize } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.post('/member-login', memberLogin);
router.post('/admin-login', adminLogin);
router.post('/firebase-login', firebaseLogin);
router.get('/me', protect, getMe);
router.put('/change-password', protect, changePassword);

// Admin user management routes
router.get('/users', protect, authorize('admin', 'super_admin'), getAllUsers);
router.put('/users/:id', protect, authorize('admin', 'super_admin'), updateUser);
router.delete('/users/:id', protect, authorize('admin', 'super_admin'), deleteUser);

module.exports = router;
