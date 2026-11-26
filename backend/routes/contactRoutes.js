const express = require('express');
const router = express.Router();
const {
  submitMessage,
  getMessages,
  updateMessage,
  deleteMessage,
} = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', submitMessage);
router.get('/', protect, authorize('admin', 'super_admin'), getMessages);
router.put('/:id', protect, authorize('admin', 'super_admin'), updateMessage);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteMessage);

module.exports = router;
