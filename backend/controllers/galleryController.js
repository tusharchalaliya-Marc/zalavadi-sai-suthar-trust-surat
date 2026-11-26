const Gallery = require('../models/Gallery');

// @desc    Get all gallery photos with filters
// @route   GET /api/gallery
// @access  Public
exports.getGallery = async (req, res) => {
  try {
    const { album, category, featured } = req.query;

    let items = await Gallery.find({});

    if (album) {
      items = items.filter(g => g.albumName.toLowerCase() === album.toLowerCase());
    }

    if (category) {
      items = items.filter(g => g.category === category);
    }

    if (featured === 'true') {
      items = items.filter(g => g.isFeatured);
    }

    // Sort newest first
    items.sort((a, b) => new Date(b.eventDate || b.createdAt) - new Date(a.eventDate || a.createdAt));

    return res.status(200).json({
      success: true,
      count: items.length,
      photos: items,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get list of unique albums
// @route   GET /api/gallery/albums
// @access  Public
exports.getAlbums = async (req, res) => {
  try {
    const items = await Gallery.find({});
    const albumsMap = {};

    items.forEach(it => {
      if (!albumsMap[it.albumName]) {
        albumsMap[it.albumName] = {
          name: it.albumName,
          category: it.category,
          coverImage: it.imageUrl,
          count: 0,
          eventDate: it.eventDate,
        };
      }
      albumsMap[it.albumName].count += 1;
    });

    return res.status(200).json({
      success: true,
      albums: Object.values(albumsMap),
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add single photo/video to gallery
// @route   POST /api/gallery
// @access  Admin / Super Admin
exports.createPhoto = async (req, res) => {
  try {
    const uploadedBy = req.user?.role === 'super_admin' ? 'Super Admin' : 'Admin';
    const photo = await Gallery.create({
      ...req.body,
      titleEnglish: req.body.titleEnglish || req.body.titleGujarati,
      albumName: req.body.albumName || 'વાર્ષિક મહોત્સવ (Annual Fest)',
      uploadedBy: req.body.uploadedBy || uploadedBy,
    });
    return res.status(201).json({
      success: true,
      message: 'Media added to gallery',
      photo,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add a bunch of photos & videos to gallery
// @route   POST /api/gallery/bulk
// @access  Admin / Super Admin
exports.createBulkGallery = async (req, res) => {
  try {
    const { items, titleGujarati, titleEnglish, caption, albumName, eventDate, isFeatured } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No gallery items provided' });
    }

    const uploadedBy = req.user?.role === 'super_admin' ? 'Super Admin' : 'Admin';
    const created = [];

    for (const item of items) {
      const doc = await Gallery.create({
        titleGujarati: item.titleGujarati || titleGujarati || 'સમાજ ગેલેરી',
        titleEnglish: item.titleEnglish || titleEnglish || item.titleGujarati || titleGujarati || 'Samaj Gallery',
        albumName: item.albumName || albumName || 'વાર્ષિક મહોત્સવ (Annual Fest)',
        category: item.category || 'cultural',
        imageUrl: item.url || item.imageUrl,
        mediaType: item.mediaType || 'image',
        caption: item.caption !== undefined ? item.caption : (caption || ''),
        eventDate: item.eventDate || eventDate || new Date().toISOString().split('T')[0],
        uploadedBy,
        isFeatured: item.isFeatured !== undefined ? item.isFeatured : Boolean(isFeatured),
      });
      created.push(doc);
    }

    return res.status(201).json({
      success: true,
      message: `${created.length} photos/videos added to gallery`,
      photos: created,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update photo
// @route   PUT /api/gallery/:id
// @access  Admin
exports.updatePhoto = async (req, res) => {
  try {
    const updated = await Gallery.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Photo not found' });
    }
    return res.status(200).json({
      success: true,
      message: 'Photo updated',
      photo: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete photo
// @route   DELETE /api/gallery/:id
// @access  Admin
exports.deletePhoto = async (req, res) => {
  try {
    const deleted = await Gallery.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Photo not found' });
    }
    return res.status(200).json({
      success: true,
      message: 'Photo deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
