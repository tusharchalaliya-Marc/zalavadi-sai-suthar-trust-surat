const express = require('express');
const router = express.Router();
const {
  getNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
} = require('../controllers/newsController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getNews);
router.get('/:id', getNewsById);
router.post('/', protect, authorize('admin', 'super_admin'), createNews);
router.put('/:id', protect, authorize('admin', 'super_admin'), updateNews);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteNews);

module.exports = router;
