const SiteSettings = require('../models/SiteSettings');

// @desc    Get website settings
// @route   GET /api/settings
// @access  Public
exports.getSettings = async (req, res) => {
  try {
    const list = await SiteSettings.find({});
    let settings = list[0];

    if (!settings) {
      // Create default settings if not exists
      settings = await SiteSettings.create({});
    }

    return res.status(200).json({
      success: true,
      settings,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update website settings
// @route   PUT /api/settings
// @access  Admin
exports.updateSettings = async (req, res) => {
  try {
    const list = await SiteSettings.find({});
    let settings;

    if (list.length > 0) {
      settings = await SiteSettings.findByIdAndUpdate(list[0]._id, req.body, { new: true });
    } else {
      settings = await SiteSettings.create(req.body);
    }

    return res.status(200).json({
      success: true,
      message: 'Website settings updated successfully',
      settings,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
