const EducationAchievement = require('../models/EducationAchievement');

// @desc    Get all achievements & scholarships
// @route   GET /api/education
// @access  Public
exports.getAchievements = async (req, res) => {
  try {
    const { category, year, status } = req.query;

    const isAdmin = req.user && (req.user.role === 'admin' || req.user.role === 'super_admin');
    let items = await EducationAchievement.find({});

    if (isAdmin && status) {
      items = items.filter(a => a.status === status);
    } else if (!isAdmin) {
      items = items.filter(a => a.status === 'approved');
    }

    if (category) {
      items = items.filter(a => a.category === category);
    }

    if (year) {
      items = items.filter(a => a.year === year);
    }

    return res.status(200).json({
      success: true,
      count: items.length,
      achievements: items,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Submit new achievement
// @route   POST /api/education
// @access  Private (Member or Admin)
exports.createAchievement = async (req, res) => {
  try {
    const isAdmin = req.user && (req.user.role === 'admin' || req.user.role === 'super_admin');
    const created = await EducationAchievement.create({
      ...req.body,
      memberId: req.user ? req.user.memberId : null,
      status: isAdmin ? 'approved' : 'pending',
    });

    return res.status(201).json({
      success: true,
      message: isAdmin
        ? 'Achievement published successfully'
        : 'Achievement submitted for committee review!',
      achievement: created,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update achievement
// @route   PUT /api/education/:id
// @access  Admin or Owner
exports.updateAchievement = async (req, res) => {
  try {
    const updated = await EducationAchievement.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }
    return res.status(200).json({
      success: true,
      message: 'Achievement updated successfully',
      achievement: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Approve/Reject achievement
// @route   PUT /api/education/:id/status
// @access  Admin
exports.updateAchievementStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await EducationAchievement.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }
    return res.status(200).json({
      success: true,
      message: `Achievement status updated to ${status}`,
      achievement: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete achievement
// @route   DELETE /api/education/:id
// @access  Admin
exports.deleteAchievement = async (req, res) => {
  try {
    const deleted = await EducationAchievement.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Record not found' });
    }
    return res.status(200).json({
      success: true,
      message: 'Record deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
