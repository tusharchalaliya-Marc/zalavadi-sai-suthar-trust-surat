const MatrimonialProfile = require('../models/MatrimonialProfile');

// @desc    Get matrimonial profiles (Private: registered members only)
// @route   GET /api/matrimonial
// @access  Private (Registered members & Admin)
exports.getProfiles = async (req, res) => {
  try {
    const { gender, minAge, maxAge, education, maritalStatus, village, status } = req.query;

    const isAdmin = req.user.role === 'admin' || req.user.role === 'super_admin';
    let profiles = await MatrimonialProfile.find({});

    if (isAdmin && status) {
      profiles = profiles.filter(p => p.status === status);
    } else if (!isAdmin) {
      profiles = profiles.filter(p => p.status === 'approved');
    }

    if (gender) {
      profiles = profiles.filter(p => p.gender.toLowerCase() === gender.toLowerCase());
    }

    if (maritalStatus) {
      profiles = profiles.filter(p => p.maritalStatus.toLowerCase() === maritalStatus.toLowerCase());
    }

    if (village) {
      profiles = profiles.filter(p => p.nativeVillage.toLowerCase() === village.toLowerCase());
    }

    if (minAge) {
      profiles = profiles.filter(p => p.age >= parseInt(minAge, 10));
    }

    if (maxAge) {
      profiles = profiles.filter(p => p.age <= parseInt(maxAge, 10));
    }

    // Mask direct contact number unless user is admin or has accepted contact request
    const sanitized = profiles.map(p => {
      const copy = p.toObject ? p.toObject() : { ...p };
      const isOwner = String(p.userId) === String(req.user._id);
      const hasAcceptedRequest = p.contactRequests && p.contactRequests.some(
        r => String(r.requestedByUserId) === String(req.user._id) && r.status === 'accepted'
      );

      if (!isAdmin && !isOwner && !hasAcceptedRequest) {
        copy.contactPhone = 'Requires Contact Request';
        copy.contactEmail = 'Requires Contact Request';
      }
      return copy;
    });

    return res.status(200).json({
      success: true,
      count: sanitized.length,
      profiles: sanitized,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single matrimonial profile
// @route   GET /api/matrimonial/:id
// @access  Private
exports.getProfileById = async (req, res) => {
  try {
    const profile = await MatrimonialProfile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    const isAdmin = req.user.role === 'admin' || req.user.role === 'super_admin';
    const isOwner = String(profile.userId) === String(req.user._id);
    const hasAcceptedRequest = profile.contactRequests && profile.contactRequests.some(
      r => String(r.requestedByUserId) === String(req.user._id) && r.status === 'accepted'
    );

    const sanitized = profile.toObject ? profile.toObject() : { ...profile };
    if (!isAdmin && !isOwner && !hasAcceptedRequest) {
      sanitized.contactPhone = 'Requires Contact Request';
      sanitized.contactEmail = 'Requires Contact Request';
    }

    return res.status(200).json({ success: true, profile: sanitized });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create matrimonial profile
// @route   POST /api/matrimonial
// @access  Private (Member or Admin)
exports.createProfile = async (req, res) => {
  try {
    const isAdmin = req.user.role === 'admin' || req.user.role === 'super_admin';
    const newProfile = await MatrimonialProfile.create({
      ...req.body,
      userId: req.user._id,
      memberId: req.user.memberId,
      status: isAdmin ? 'approved' : 'pending',
      isVerified: isAdmin,
      contactRequests: [],
    });

    return res.status(201).json({
      success: true,
      message: isAdmin
        ? 'Matrimonial profile created and published'
        : 'Profile registered successfully! It will be verified by Samaj committee.',
      profile: newProfile,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update matrimonial profile
// @route   PUT /api/matrimonial/:id
// @access  Private (Owner or Admin)
exports.updateProfile = async (req, res) => {
  try {
    const profile = await MatrimonialProfile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    const updated = await MatrimonialProfile.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      profile: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Submit contact request
// @route   POST /api/matrimonial/:id/request-contact
// @access  Private
exports.requestContact = async (req, res) => {
  try {
    const profile = await MatrimonialProfile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    const requests = profile.contactRequests || [];
    const alreadyRequested = requests.some(r => String(r.requestedByUserId) === String(req.user._id));
    if (alreadyRequested) {
      return res.status(400).json({
        success: false,
        message: 'You have already submitted a contact request for this profile.',
      });
    }

    const { requesterName, requesterPhone, requesterVillage, message } = req.body;
    requests.push({
      requestedByUserId: String(req.user._id),
      requesterName: requesterName || req.user.email,
      requesterPhone: requesterPhone || '',
      requesterVillage: requesterVillage || '',
      status: 'pending',
      requestDate: new Date(),
      message: message || 'Interested in connecting for matrimonial consideration.',
    });

    await MatrimonialProfile.findByIdAndUpdate(req.params.id, { contactRequests: requests });

    return res.status(200).json({
      success: true,
      message: 'Contact request submitted to the candidate family and Samaj committee.',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Respond to contact request (accept/decline)
// @route   PUT /api/matrimonial/:id/requests/:reqIndex
// @access  Private (Owner or Admin)
exports.respondContactRequest = async (req, res) => {
  try {
    const profile = await MatrimonialProfile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    const { status } = req.body; // 'accepted' | 'declined'
    const index = parseInt(req.params.reqIndex, 10);

    const requests = profile.contactRequests || [];
    if (index < 0 || index >= requests.length) {
      return res.status(404).json({ success: false, message: 'Request item not found' });
    }

    requests[index].status = status;
    await MatrimonialProfile.findByIdAndUpdate(req.params.id, { contactRequests: requests });

    return res.status(200).json({
      success: true,
      message: `Request has been marked as ${status}`,
      requests,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Verify / Approve profile (Admin)
// @route   PUT /api/matrimonial/:id/verify
// @access  Admin
exports.verifyProfile = async (req, res) => {
  try {
    const { status, isVerified } = req.body;
    const updated = await MatrimonialProfile.findByIdAndUpdate(
      req.params.id,
      {
        ...(status && { status }),
        ...(isVerified !== undefined && { isVerified }),
      },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: 'Matrimonial profile status updated',
      profile: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete matrimonial profile
// @route   DELETE /api/matrimonial/:id
// @access  Admin or Owner
exports.deleteProfile = async (req, res) => {
  try {
    await MatrimonialProfile.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      success: true,
      message: 'Profile deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
