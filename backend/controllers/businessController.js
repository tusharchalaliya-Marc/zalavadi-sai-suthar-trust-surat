const Business = require('../models/Business');

// @desc    Get all businesses (approved for public, all for admin)
// @route   GET /api/businesses
// @access  Public
exports.getBusinesses = async (req, res) => {
  try {
    const { category, search, city, status } = req.query;

    const isAdmin = req.user && (req.user.role === 'admin' || req.user.role === 'super_admin');
    let businesses = await Business.find({});

    if (isAdmin && status) {
      businesses = businesses.filter(b => b.status === status);
    } else if (!isAdmin) {
      businesses = businesses.filter(b => b.status === 'approved');
    }

    if (category) {
      businesses = businesses.filter(b => b.category === category);
    }

    if (city) {
      businesses = businesses.filter(b => b.city.toLowerCase() === city.toLowerCase());
    }

    if (search) {
      const s = search.toLowerCase();
      businesses = businesses.filter(b => {
        return (
          b.businessName.toLowerCase().includes(s) ||
          b.ownerName.toLowerCase().includes(s) ||
          b.description.toLowerCase().includes(s) ||
          b.city.toLowerCase().includes(s)
        );
      });
    }

    return res.status(200).json({
      success: true,
      count: businesses.length,
      businesses,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single business
// @route   GET /api/businesses/:id
// @access  Public
exports.getBusinessById = async (req, res) => {
  try {
    const business = await Business.findById(req.params.id);
    if (!business) {
      return res.status(404).json({ success: false, message: 'Business listing not found' });
    }
    return res.status(200).json({ success: true, business });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create business listing
// @route   POST /api/businesses
// @access  Private (Member or Admin)
exports.createBusiness = async (req, res) => {
  try {
    const isAdmin = req.user && (req.user.role === 'admin' || req.user.role === 'super_admin');
    const newBusiness = await Business.create({
      ...req.body,
      memberId: req.user ? req.user.memberId : null,
      status: isAdmin ? 'approved' : 'pending',
    });

    return res.status(201).json({
      success: true,
      message: isAdmin
        ? 'Business directory listing created successfully'
        : 'Business listing submitted! It will appear publicly upon admin review.',
      business: newBusiness,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update business
// @route   PUT /api/businesses/:id
// @access  Private (Owner or Admin)
exports.updateBusiness = async (req, res) => {
  try {
    const business = await Business.findById(req.params.id);
    if (!business) {
      return res.status(404).json({ success: false, message: 'Business listing not found' });
    }

    const updated = await Business.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return res.status(200).json({
      success: true,
      message: 'Business updated successfully',
      business: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Approve/Reject business (Admin)
// @route   PUT /api/businesses/:id/status
// @access  Admin
exports.updateBusinessStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const business = await Business.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!business) {
      return res.status(404).json({ success: false, message: 'Business listing not found' });
    }
    return res.status(200).json({
      success: true,
      message: `Business status updated to ${status}`,
      business,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete business
// @route   DELETE /api/businesses/:id
// @access  Admin or Owner
exports.deleteBusiness = async (req, res) => {
  try {
    const deleted = await Business.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Business listing not found' });
    }
    return res.status(200).json({
      success: true,
      message: 'Business listing deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
