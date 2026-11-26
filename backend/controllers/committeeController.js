const Committee = require('../models/Committee');

// @desc    Get all committee members
// @route   GET /api/committee
// @access  Public
exports.getCommittee = async (req, res) => {
  try {
    const { category } = req.query;

    let members = await Committee.find({});

    if (category) {
      members = members.filter(m => m.roleCategory === category);
    }

    // Sort by orderPriority ascending
    members.sort((a, b) => (a.orderPriority || 99) - (b.orderPriority || 99));

    return res.status(200).json({
      success: true,
      count: members.length,
      committee: members,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add committee member
// @route   POST /api/committee
// @access  Admin
exports.createCommitteeMember = async (req, res) => {
  try {
    const created = await Committee.create(req.body);
    return res.status(201).json({
      success: true,
      message: 'Committee member added successfully',
      member: created,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update committee member
// @route   PUT /api/committee/:id
// @access  Admin
exports.updateCommitteeMember = async (req, res) => {
  try {
    const updated = await Committee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }
    return res.status(200).json({
      success: true,
      message: 'Committee member updated',
      member: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete committee member
// @route   DELETE /api/committee/:id
// @access  Admin
exports.deleteCommitteeMember = async (req, res) => {
  try {
    await Committee.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      success: true,
      message: 'Committee member deleted',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
