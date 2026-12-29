const Member = require('../models/Member');
const User = require('../models/User');

// Helper to mask sensitive information for public visitors
const applyPrivacyFilter = (member, requestingUser) => {
  const isSelf = requestingUser && (String(member.userId) === String(requestingUser._id) || String(member.email) === String(requestingUser.email));
  const isAdmin = requestingUser && (requestingUser.role === 'admin' || requestingUser.role === 'super_admin');
  const isVerifiedMember = requestingUser && requestingUser.role === 'member' && requestingUser.status === 'approved';

  const memberCopy = member.toObject ? member.toObject() : { ...member };

  // If not admin and not self
  if (!isAdmin && !isSelf) {
    // If not a verified logged-in member, mask address and phone
    if (!isVerifiedMember) {
      memberCopy.phone = member.phone ? member.phone.replace(/(\d{2})\d{5}(\d{3})/, '$1*****$2') : 'Contact Admin';
      memberCopy.address = member.currentCity ? `${member.currentCity}, Gujarat` : 'Private';
      memberCopy.email = member.email ? member.email.replace(/(.{2})(.*)(@.*)/, '$1***$3') : '';
    } else {
      // Logged in member respects privacy settings
      if (member.privacySettings) {
        if (!member.privacySettings.showPhone) {
          memberCopy.phone = member.phone ? member.phone.replace(/(\d{2})\d{5}(\d{3})/, '$1*****$2') : 'Private';
        }
        if (!member.privacySettings.showAddress) {
          memberCopy.address = member.currentCity ? `${member.currentCity}, Gujarat` : 'Private';
        }
        if (!member.privacySettings.showEmail) {
          memberCopy.email = member.email ? member.email.replace(/(.{2})(.*)(@.*)/, '$1***$3') : '';
        }
      }
    }
  }

  return memberCopy;
};

// @desc    Get all members with filters & pagination
// @route   GET /api/members
// @access  Public (sensitive fields filtered)
exports.getMembers = async (req, res) => {
  try {
    const {
      search,
      village,
      profession,
      education,
      bloodGroup,
      status,
      page = 1,
      limit = 12,
    } = req.query;

    const query = {};

    // Only admins can view pending or rejected members
    const isAdmin = req.user && (req.user.role === 'admin' || req.user.role === 'super_admin');
    if (isAdmin) {
      if (status && status !== 'all') {
        query.status = status;
      }
      // If admin doesn't pass status or passes 'all', query.status is not set (returns all)
    } else {
      // Public visitors & regular members only see approved members
      query.status = 'approved';
    }

    if (village) {
      query.nativeVillage = village;
    }

    if (profession) {
      query.profession = profession;
    }

    if (education) {
      query.education = education;
    }

    if (bloodGroup) {
      query.bloodGroup = bloodGroup;
    }

    let allMembers = await Member.find(query);
    if (Array.isArray(allMembers)) {
      allMembers.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    }

    // Free-text search across Gujarati & English names, phone, village
    if (search) {
      const s = search.toLowerCase().trim();
      allMembers = allMembers.filter(m => {
        return (
          (m.fullNameGujarati && m.fullNameGujarati.toLowerCase().includes(s)) ||
          (m.fullNameEnglish && m.fullNameEnglish.toLowerCase().includes(s)) ||
          (m.nativeVillage && m.nativeVillage.toLowerCase().includes(s)) ||
          (m.currentCity && m.currentCity.toLowerCase().includes(s)) ||
          (m.profession && m.profession.toLowerCase().includes(s)) ||
          (m.memberCode && m.memberCode.toLowerCase().includes(s))
        );
      });
    }

    const total = allMembers.length;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const startIndex = (pageNum - 1) * limitNum;
    const paginated = allMembers.slice(startIndex, startIndex + limitNum);

    // Apply privacy filter to each member
    const filteredResults = paginated.map(m => applyPrivacyFilter(m, req.user));

    return res.status(200).json({
      success: true,
      count: filteredResults.length,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum) || 1,
      members: filteredResults,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single member by ID
// @route   GET /api/members/:id
// @access  Public (sensitive fields filtered)
exports.getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }

    // Status check
    const isAdmin = req.user && (req.user.role === 'admin' || req.user.role === 'super_admin');
    if (member.status !== 'approved' && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Profile is awaiting admin verification' });
    }

    const filtered = applyPrivacyFilter(member, req.user);
    return res.status(200).json({ success: true, member: filtered });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new member (Admin or self registration)
// @route   POST /api/members
// @access  Admin or Authenticated User
exports.createMember = async (req, res) => {
  try {
    const memberCount = await Member.countDocuments();
    const memberCode = `SMJ-${new Date().getFullYear()}-${String(memberCount + 1).padStart(4, '0')}`;

    const newMember = await Member.create({
      ...req.body,
      memberCode,
      status: req.user && (req.user.role === 'admin' || req.user.role === 'super_admin') ? 'approved' : 'pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Member profile created successfully',
      member: newMember,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update member profile
// @route   PUT /api/members/:id
// @access  Private (Self or Admin)
exports.updateMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }

    const isAdmin = req.user.role === 'admin' || req.user.role === 'super_admin';
    const isSelf = String(member.userId) === String(req.user._id) || String(member.email) === String(req.user.email);

    if (!isAdmin && !isSelf) {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this profile' });
    }

    // If non-admin is updating, prevent changing status or memberCode
    const updateData = { ...req.body };
    if (!isAdmin) {
      delete updateData.status;
      delete updateData.memberCode;
      delete updateData.userId;
    }

    const updated = await Member.findByIdAndUpdate(req.params.id, updateData, { new: true });
    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      member: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Approve/Reject member registration (Admin only)
// @route   PUT /api/members/:id/status
// @access  Admin
exports.updateMemberStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;
    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }

    const updated = await Member.findByIdAndUpdate(
      req.params.id,
      {
        status,
        notes: notes || member.notes,
        approvedAt: status === 'approved' ? new Date() : null,
        approvedBy: status === 'approved' ? req.user.email : null,
      },
      { new: true }
    );

    // Also update associated user account status if linked
    if (member.userId) {
      await User.findByIdAndUpdate(member.userId, { status });
    }

    return res.status(200).json({
      success: true,
      message: `Member status updated to '${status}' successfully`,
      member: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete member (Admin only)
// @route   DELETE /api/members/:id
// @access  Admin
exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }

    await Member.findByIdAndDelete(req.params.id);

    // Also delete linked User account so the email can re-register cleanly
    if (member.userId) {
      await User.findByIdAndDelete(member.userId);
    } else if (member.email) {
      await User.findOneAndDelete({ email: member.email.toLowerCase().trim(), role: 'member' });
    }

    return res.status(200).json({
      success: true,
      message: 'Member and linked login account deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get distinct filter lists (Villages, Professions, Blood Groups)
// @route   GET /api/members/filters
// @access  Public
exports.getMemberFilters = async (req, res) => {
  try {
    const members = await Member.find({ status: 'approved' });

    const villages = [...new Set(members.map(m => m.nativeVillage).filter(Boolean))].sort();
    const professions = [...new Set(members.map(m => m.profession).filter(Boolean))].sort();
    const educations = [...new Set(members.map(m => m.education).filter(Boolean))].sort();
    const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

    return res.status(200).json({
      success: true,
      villages,
      professions,
      educations,
      bloodGroups,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
