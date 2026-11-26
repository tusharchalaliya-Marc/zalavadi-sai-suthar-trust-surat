const express = require('express');
const router = express.Router();
const {
  getGallery,
  getAlbums,
  createPhoto,
  createBulkGallery,
  updatePhoto,
  deletePhoto,
} = require('../controllers/galleryController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getGallery);
router.get('/albums', getAlbums);
router.post('/bulk', protect, authorize('admin', 'super_admin'), createBulkGallery);
router.post('/', protect, authorize('admin', 'super_admin'), createPhoto);
router.put('/:id', protect, authorize('admin', 'super_admin'), updatePhoto);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deletePhoto);

module.exports = router;
