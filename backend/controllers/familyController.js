const Family = require('../models/Family');
const Member = require('../models/Member');

// @desc    Get all families with search & village filter
// @route   GET /api/families
// @access  Public (sensitive details restricted)
exports.getFamilies = async (req, res) => {
  try {
    const { search, village, page = 1, limit = 12 } = req.query;

    let families = await Family.find({});

    if (village) {
      families = families.filter(f => f.nativeVillage.toLowerCase() === village.toLowerCase());
    }

    if (search) {
      const s = search.toLowerCase().trim();
      families = families.filter(f => {
        return (
          f.familyNameGujarati.toLowerCase().includes(s) ||
          f.familyNameEnglish.toLowerCase().includes(s) ||
          f.headName.toLowerCase().includes(s) ||
          f.nativeVillage.toLowerCase().includes(s) ||
          f.currentCity.toLowerCase().includes(s) ||
          f.familyCode.toLowerCase().includes(s)
        );
      });
    }

    const total = families.length;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const startIndex = (pageNum - 1) * limitNum;
    const paginated = families.slice(startIndex, startIndex + limitNum);

    // If visitor is not logged in, mask contact phone
    const isLoggedIn = !!req.user;
    const sanitized = paginated.map(f => {
      const copy = f.toObject ? f.toObject() : { ...f };
      if (!isLoggedIn) {
        copy.contactPhone = copy.contactPhone ? copy.contactPhone.replace(/(\d{2})\d{5}(\d{3})/, '$1*****$2') : '';
        copy.address = copy.currentCity ? `${copy.currentCity}, Gujarat` : '';
      }
      return copy;
    });

    return res.status(200).json({
      success: true,
      count: sanitized.length,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum) || 1,
      families: sanitized,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get family by ID with full member list
// @route   GET /api/families/:id
// @access  Public (contact restricted for guests)
exports.getFamilyById = async (req, res) => {
  try {
    const family = await Family.findById(req.params.id);
    if (!family) {
      return res.status(404).json({ success: false, message: 'Family record not found' });
    }

    const isLoggedIn = !!req.user;
    const sanitized = family.toObject ? family.toObject() : { ...family };
    if (!isLoggedIn) {
      sanitized.contactPhone = sanitized.contactPhone ? sanitized.contactPhone.replace(/(\d{2})\d{5}(\d{3})/, '$1*****$2') : '';
      sanitized.address = sanitized.currentCity ? `${sanitized.currentCity}, Gujarat` : '';
    }

    return res.status(200).json({
      success: true,
      family: sanitized,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new family
// @route   POST /api/families
// @access  Private (Admin or Member)
exports.createFamily = async (req, res) => {
  try {
    const count = await Family.countDocuments();
    const familyCode = `FAM-${String(count + 1).padStart(4, '0')}`;

    const newFamily = await Family.create({
      ...req.body,
      familyCode,
      totalMembers: (req.body.members && req.body.members.length) || 1,
    });

    return res.status(201).json({
      success: true,
      message: 'Family record created successfully',
      family: newFamily,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update family details
// @route   PUT /api/families/:id
// @access  Private (Admin or Family Head)
exports.updateFamily = async (req, res) => {
  try {
    const family = await Family.findById(req.params.id);
    if (!family) {
      return res.status(404).json({ success: false, message: 'Family not found' });
    }

    const updated = await Family.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        totalMembers: (req.body.members && req.body.members.length) || family.totalMembers,
      },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: 'Family updated successfully',
      family: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete family
// @route   DELETE /api/families/:id
// @access  Admin
exports.deleteFamily = async (req, res) => {
  try {
    const family = await Family.findById(req.params.id);
    if (!family) {
      return res.status(404).json({ success: false, message: 'Family not found' });
    }

    await Family.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Family deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get logged in user's family
// @route   GET /api/families/my-family
// @access  Private
exports.getMyFamily = async (req, res) => {
  try {
    let member = null;
    if (req.user.memberId) {
      member = await Member.findById(req.user.memberId);
    }
    if (!member) {
      member = await Member.findOne({
        $or: [{ userId: req.user._id }, { email: req.user.email.toLowerCase() }],
      });
    }

    if (!member) {
      return res.status(404).json({ success: false, message: 'Member profile not found' });
    }

    let family = null;
    if (member.familyId) {
      family = await Family.findById(member.familyId);
    }
    if (!family) {
      family = await Family.findOne({ headOfFamilyId: member._id });
    }

    // If family doesn't exist yet, initialize it automatically for this member
    if (!family) {
      const count = await Family.countDocuments();
      const familyCode = `FAM-${String(count + 1).padStart(4, '0')}`;
      family = await Family.create({
        familyCode,
        familyNameGujarati: `${member.fullNameGujarati || 'જ્ઞાતિજન'} પરિવાર`,
        familyNameEnglish: `${member.fullNameEnglish || 'Samaj Member'} Family`,
        headOfFamilyId: member._id,
        headName: member.fullNameGujarati || 'મુખ્ય સભ્ય',
        nativeVillage: member.nativeVillage || 'ઝાલાવાડ (સુરેન્દ્રનગર)',
        kuldevi: member.kuldevi || '',
        currentCity: member.currentCity || 'અમદાવાદ',
        address: member.address || '',
        contactPhone: member.phone || '',
        members: [
          {
            memberId: member._id,
            name: member.fullNameEnglish || 'Head Member',
            nameGujarati: member.fullNameGujarati || 'મુખ્ય સભ્ય',
            relationship: 'પોતે (મુખ્ય સભ્ય)',
            age: member.age || null,
            profession: member.profession || '',
            phone: member.phone || '',
            gender: member.gender || 'Male',
            bloodGroup: member.bloodGroup || 'Unknown',
            mosalAtak: member.mosalAtak || '',
            education: member.education || '',
            maritalStatus: member.maritalStatus || 'પરિણીત',
            address: member.address || '',
          },
        ],
        totalMembers: 1,
      });

      await Member.findByIdAndUpdate(member._id, {
        familyId: family._id,
        isHeadOfFamily: true,
        relationshipWithHead: 'પોતે (મુખ્ય સભ્ય)',
      });
      member.familyId = family._id;
      member.isHeadOfFamily = true;
    }

    // Populate or sync member details
    const memberIds = (family.members || []).map((m) => m.memberId).filter(Boolean);
    const populatedMembers = await Member.find({ _id: { $in: memberIds } });

    const detailedMembers = (family.members || []).map((fm) => {
      const dbm = populatedMembers.find((p) => String(p._id) === String(fm.memberId));
      return {
        _id: fm.memberId || fm._id,
        memberId: fm.memberId,
        fullNameGujarati: dbm?.fullNameGujarati || fm.nameGujarati,
        fullNameEnglish: dbm?.fullNameEnglish || fm.name,
        relationshipWithHead: fm.relationship || dbm?.relationshipWithHead || '',
        dob: dbm?.dob || '',
        age: dbm?.age || fm.age,
        mosalAtak: dbm?.mosalAtak || fm.mosalAtak || '',
        education: dbm?.education || fm.education || '',
        profession: dbm?.profession || fm.profession || '',
        maritalStatus: dbm?.maritalStatus || fm.maritalStatus || 'પરિણીત',
        bloodGroup: dbm?.bloodGroup || fm.bloodGroup || 'Unknown',
        gender: dbm?.gender || fm.gender || 'Male',
        phone: dbm?.phone || fm.phone || '',
        address: dbm?.address || fm.address || family.address || '',
        isHeadOfFamily: dbm?.isHeadOfFamily || String(family.headOfFamilyId) === String(fm.memberId),
      };
    });

    const isHead = member.isHeadOfFamily || String(family.headOfFamilyId) === String(member._id);

    return res.status(200).json({
      success: true,
      family: {
        ...family,
        members: detailedMembers,
      },
      currentMember: member,
      isHeadOfFamily: isHead,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update family details (Vatan, Kuldevi, Family Address, etc.)
// @route   PUT /api/families/my-family
// @access  Private (Main Person only or Admin)
exports.updateMyFamily = async (req, res) => {
  try {
    const { nativeVillage, kuldevi, address, currentCity, contactPhone } = req.body;

    let member = null;
    if (req.user.memberId) {
      member = await Member.findById(req.user.memberId);
    }
    if (!member) {
      member = await Member.findOne({
        $or: [{ userId: req.user._id }, { email: req.user.email.toLowerCase() }],
      });
    }

    if (!member) {
      return res.status(404).json({ success: false, message: 'Member profile not found' });
    }

    let family = null;
    if (member.familyId) {
      family = await Family.findById(member.familyId);
    }
    if (!family) {
      family = await Family.findOne({ headOfFamilyId: member._id });
    }

    if (!family) {
      return res.status(404).json({ success: false, message: 'Family record not found' });
    }

    const isAdmin = req.user.role === 'admin' || req.user.role === 'super_admin';
    const isHead = member.isHeadOfFamily || String(family.headOfFamilyId) === String(member._id);

    if (!isHead && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'પરિવારની મૂળ વિગત (વતન, કુળદેવી, ઘરનું સરનામું) ફક્ત પરિવારના મુખ્ય સભ્ય (Head of Family) જ બદલી શકે છે.',
      });
    }

    const updated = await Family.findByIdAndUpdate(
      family._id,
      {
        ...(nativeVillage && { nativeVillage }),
        ...(kuldevi !== undefined && { kuldevi }),
        ...(address !== undefined && { address }),
        ...(currentCity && { currentCity }),
        ...(contactPhone !== undefined && { contactPhone }),
      },
      { new: true }
    );

    // Keep head's member profile synced
    await Member.findByIdAndUpdate(member._id, {
      ...(nativeVillage && { nativeVillage }),
      ...(kuldevi !== undefined && { kuldevi }),
    });

    return res.status(200).json({
      success: true,
      message: 'પરિવારની વિગતો સફળતાપૂર્વક અપડેટ થઈ!',
      family: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add a family member to the family
// @route   POST /api/families/my-family/members
// @access  Private (Main Person only or Admin)
exports.addFamilyMember = async (req, res) => {
  try {
    const {
      fullNameGujarati,
      fullNameEnglish,
      relationshipWithHead,
      dob,
      age,
      mosalAtak,
      education,
      profession,
      maritalStatus,
      bloodGroup,
      gender,
      phone,
      address,
    } = req.body;

    if (!fullNameGujarati || !fullNameEnglish || !relationshipWithHead) {
      return res.status(400).json({
        success: false,
        message: 'કૃપા કરી પૂરું નામ (ગુજરાતી અને અંગ્રેજી) તથા સંબંધ દાખલ કરો.',
      });
    }

    let headMember = null;
    if (req.user.memberId) {
      headMember = await Member.findById(req.user.memberId);
    }
    if (!headMember) {
      headMember = await Member.findOne({
        $or: [{ userId: req.user._id }, { email: req.user.email.toLowerCase() }],
      });
    }

    if (!headMember) {
      return res.status(404).json({ success: false, message: 'Member profile not found' });
    }

    let family = null;
    if (headMember.familyId) {
      family = await Family.findById(headMember.familyId);
    }
    if (!family) {
      family = await Family.findOne({ headOfFamilyId: headMember._id });
    }

    if (!family) {
      return res.status(404).json({ success: false, message: 'Family record not found' });
    }

    const isAdmin = req.user.role === 'admin' || req.user.role === 'super_admin';
    const isHead = headMember.isHeadOfFamily || String(family.headOfFamilyId) === String(headMember._id);

    if (!isHead && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'પરિવારના નવા સભ્ય ફક્ત પરિવારના મુખ્ય સભ્ય (Head of Family) દ્વારા જ ઉમેરી શકાય છે.',
      });
    }

    const memberCount = await Member.countDocuments();
    const memberCode = `SMJ-${new Date().getFullYear()}-${String(memberCount + 1).padStart(4, '0')}`;

    let computedAge = age ? Number(age) : null;
    if (!computedAge && dob) {
      const birthDate = new Date(dob);
      if (!isNaN(birthDate.getTime())) {
        const diff = Date.now() - birthDate.getTime();
        computedAge = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
      }
    }

    const effectivePersonalAddress = address || family.address || '';

    // Create sub-member record in Member store
    const newMember = await Member.create({
      memberCode,
      familyId: family._id,
      isHeadOfFamily: false,
      relationshipWithHead,
      fullNameGujarati,
      fullNameEnglish,
      gender: gender || 'Male',
      dob: dob || '',
      age: computedAge,
      mosalAtak: mosalAtak || '',
      education: education || '',
      profession: profession || '',
      maritalStatus: maritalStatus || 'પરિણીત',
      bloodGroup: bloodGroup || 'Unknown',
      nativeVillage: family.nativeVillage,
      kuldevi: family.kuldevi || '',
      currentCity: family.currentCity,
      address: effectivePersonalAddress,
      phone: phone || '',
      email: '',
      status: 'approved',
    });

    const updatedMembersList = [
      ...(family.members || []),
      {
        memberId: newMember._id,
        name: fullNameEnglish,
        nameGujarati: fullNameGujarati,
        relationship: relationshipWithHead,
        age: computedAge,
        profession: profession || '',
        phone: phone || '',
        gender: gender || 'Male',
        bloodGroup: bloodGroup || 'Unknown',
        mosalAtak: mosalAtak || '',
        education: education || '',
        maritalStatus: maritalStatus || 'પરિણીત',
        address: effectivePersonalAddress,
      },
    ];

    const updatedFamily = await Family.findByIdAndUpdate(
      family._id,
      {
        members: updatedMembersList,
        totalMembers: updatedMembersList.length,
      },
      { new: true }
    );

    return res.status(201).json({
      success: true,
      message: 'પરિવારના સભ્ય સફળતાપૂર્વક ઉમેરાયા!',
      member: newMember,
      family: updatedFamily,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Remove a family member from the family
// @route   DELETE /api/families/my-family/members/:memberId
// @access  Private (Main Person only or Admin)
exports.removeFamilyMember = async (req, res) => {
  try {
    const { memberId } = req.params;

    let headMember = null;
    if (req.user.memberId) {
      headMember = await Member.findById(req.user.memberId);
    }
    if (!headMember) {
      headMember = await Member.findOne({
        $or: [{ userId: req.user._id }, { email: req.user.email.toLowerCase() }],
      });
    }

    if (!headMember) {
      return res.status(404).json({ success: false, message: 'Member profile not found' });
    }

    let family = null;
    if (headMember.familyId) {
      family = await Family.findById(headMember.familyId);
    }
    if (!family) {
      family = await Family.findOne({ headOfFamilyId: headMember._id });
    }

    if (!family) {
      return res.status(404).json({ success: false, message: 'Family record not found' });
    }

    const isAdmin = req.user.role === 'admin' || req.user.role === 'super_admin';
    const isHead = headMember.isHeadOfFamily || String(family.headOfFamilyId) === String(headMember._id);

    if (!isHead && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'પરિવારના સભ્ય ફક્ત પરિવારના મુખ્ય સભ્ય જ હટાવી શકે છે.',
      });
    }

    if (String(family.headOfFamilyId) === String(memberId)) {
      return res.status(400).json({
        success: false,
        message: 'પરિવારના મુખ્ય સભ્ય (Head of Family) ને હટાવી શકાય નહીં.',
      });
    }

    const updatedMembers = (family.members || []).filter(
      (m) => String(m.memberId || m._id) !== String(memberId)
    );

    const updatedFamily = await Family.findByIdAndUpdate(
      family._id,
      {
        members: updatedMembers,
        totalMembers: updatedMembers.length,
      },
      { new: true }
    );

    // Also delete member record
    await Member.findByIdAndDelete(memberId);

    return res.status(200).json({
      success: true,
      message: 'પરિવારના સભ્ય સફળતાપૂર્વક હટાવવામાં આવ્યા.',
      family: updatedFamily,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
