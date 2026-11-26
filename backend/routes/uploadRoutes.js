const express = require('express');
const router = express.Router();
const upload = require('../config/upload');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const fileUrl = `/uploads/${req.file.filename}`;
    return res.status(200).json({
      success: true,
      message: 'File uploaded successfully',
      url: fileUrl,
      mediaType: req.file.mimetype.startsWith('video/') ? 'video' : 'image',
      filename: req.file.filename,
      size: req.file.size,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Upload multiple photos & videos (Admin / Super Admin only)
// @route   POST /api/upload/multiple
router.post('/multiple', protect, authorize('admin', 'super_admin'), upload.array('files', 30), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'No files uploaded' });
    }

    const uploaded = req.files.map((f) => ({
      url: `/uploads/${f.filename}`,
      mediaType: f.mimetype.startsWith('video/') ? 'video' : 'image',
      filename: f.filename,
      originalName: f.originalname,
      size: f.size,
    }));

    return res.status(200).json({
      success: true,
      message: `${uploaded.length} files uploaded successfully`,
      files: uploaded,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
