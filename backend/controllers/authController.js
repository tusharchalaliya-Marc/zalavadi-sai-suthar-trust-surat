const User = require('../models/User');
const Member = require('../models/Member');
const Family = require('../models/Family');
const { generateToken } = require('../middleware/auth');
const { generateUniqueMemberCode, generateUniqueFamilyCode } = require('../utils/codeGenerator');
const { deleteMemberCascade } = require('../utils/cascadeDelete');

// @desc    Register a new user (with option to submit member registration)
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  let createdUserId = null;
  let createdMemberId = null;
  try {
    const {
      email,
      password,
      fullNameGujarati,
      fullNameEnglish,
      phone,
      nativeVillage,
      kuldevi,
      currentCity,
      gender,
      bloodGroup,
      education,
      profession,
      maritalStatus,
      dob,
      age,
      mosalAtak,
      relationshipWithHead,
      familyAddress,
      address,
    } = req.body;

    if (!email || !password || !fullNameGujarati || !fullNameEnglish || !phone || !nativeVillage) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (email, password, names, phone, native village)',
      });
    }

    const cleanEmail = email.toLowerCase().trim();

    // Check if user already exists
    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'A user with this email address already exists.',
      });
    }

    // Compute age if DOB is provided and age is missing
    let computedAge = age ? Number(age) : null;
    if (!computedAge && dob) {
      const birthDate = new Date(dob);
      if (!isNaN(birthDate.getTime())) {
        const diff = Date.now() - birthDate.getTime();
        computedAge = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
      }
    }

    // Hash password
    const hashedPassword = await User.hashPassword(password);

    // Create user with 'member' role and 'pending' status
    const newUser = await User.create({
      email: cleanEmail,
      password: hashedPassword,
      role: 'member',
      status: 'pending', // Requires admin approval
    });
    createdUserId = newUser._id;

    // Generate unique member code
    const memberCode = await generateUniqueMemberCode();

    const effectivePersonalAddress = address || familyAddress || '';
    const effectiveFamilyAddress = familyAddress || address || '';

    // Create Member profile as Head of Family
    const newMember = await Member.create({
      memberCode,
      userId: newUser._id,
      fullNameGujarati,
      fullNameEnglish,
      gender: gender || 'Male',
      dob: dob || '',
      age: computedAge,
      bloodGroup: bloodGroup || 'Unknown',
      nativeVillage,
      kuldevi: kuldevi || '',
      currentCity: currentCity || nativeVillage,
      address: effectivePersonalAddress,
      phone,
      email: cleanEmail,
      education: education || '',
      profession: profession || '',
      mosalAtak: mosalAtak || '',
      maritalStatus: maritalStatus || 'પરિણીત',
      relationshipWithHead: relationshipWithHead || 'પોતે (મુખ્ય સભ્ય)',
      isHeadOfFamily: true,
      status: 'pending', // Pending admin approval
      privacySettings: {
        showPhone: false,
        showAddress: false,
        showEmail: false,
      },
    });

    // Create Family record in their name
    createdMemberId = newMember._id;
    const familyCode = await generateUniqueFamilyCode();
    const newFamily = await Family.create({
      familyCode,
      familyNameGujarati: `${fullNameGujarati} પરિવાર`,
      familyNameEnglish: `${fullNameEnglish} Family`,
      headOfFamilyId: newMember._id,
      headName: fullNameGujarati,
      nativeVillage,
      kuldevi: kuldevi || '',
      currentCity: currentCity || nativeVillage,
      address: effectiveFamilyAddress,
      contactPhone: phone,
      members: [
        {
          memberId: newMember._id,
          name: fullNameEnglish,
          nameGujarati: fullNameGujarati,
          relationship: relationshipWithHead || 'પોતે (મુખ્ય સભ્ય)',
          age: computedAge,
          profession: profession || '',
          phone: phone,
          gender: gender || 'Male',
          bloodGroup: bloodGroup || 'Unknown',
          mosalAtak: mosalAtak || '',
          education: education || '',
          maritalStatus: maritalStatus || 'પરિણીત',
          address: effectivePersonalAddress,
        }
      ],
      totalMembers: 1,
    });

    // Link familyId to member
    await Member.findByIdAndUpdate(newMember._id, { familyId: newFamily._id });
    newMember.familyId = newFamily._id;

    // Link member to user
    await User.findByIdAndUpdate(newUser._id, { memberId: newMember._id });

    // Generate token
    const token = generateToken(newUser._id, newUser.role);

    return res.status(201).json({
      success: true,
      message: 'Registration successful! Your profile has been submitted for admin verification.',
      token,
      user: {
        id: newUser._id,
        email: newUser.email,
        role: newUser.role,
        status: newUser.status,
        memberProfile: newMember,
      },
    });
  } catch (error) {
    // Rollback partial User / Member if registration failed mid-way
    if (createdMemberId) {
      await Member.findByIdAndDelete(createdMemberId).catch(() => {});
    }
    if (createdUserId) {
      await User.findByIdAndDelete(createdUserId).catch(() => {});
    }
    console.error('Registration error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error during registration',
    });
  }
};

// Helper to find a user by email, memberCode, or phone
const findUserByIdentifier = async (identifier) => {
  if (!identifier) return null;
  const term = identifier.trim();

  // 1. Direct Email lookup
  let user = await User.findOne({ email: term.toLowerCase() });
  if (user) return user;

  // 2. Lookup by Member Code (e.g. SMJ-2026-0001)
  const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const memberByCode = await Member.findOne({
    memberCode: { $regex: new RegExp(`^${escapedTerm}$`, 'i') }
  });
  if (memberByCode && memberByCode.userId) {
    user = await User.findById(memberByCode.userId);
    if (user) return user;
  }
  if (memberByCode && memberByCode.email) {
    user = await User.findOne({ email: memberByCode.email.toLowerCase() });
    if (user) return user;
  }

  // 3. Lookup by Phone number
  const cleanPhone = term.replace(/[^0-9]/g, '');
  if (cleanPhone.length >= 7) {
    const allMembers = await Member.find({});
    const memberByPhone = allMembers.find(m => {
      if (!m.phone) return false;
      const p = m.phone.replace(/[^0-9]/g, '');
      return p.endsWith(cleanPhone) || cleanPhone.endsWith(p);
    });

    if (memberByPhone) {
      if (memberByPhone.userId) {
        user = await User.findById(memberByPhone.userId);
        if (user) return user;
      }
      if (memberByPhone.email) {
        user = await User.findOne({ email: memberByPhone.email.toLowerCase() });
        if (user) return user;
      }
    }
  }

  return null;
};

// @desc    Unified Login (supports email, member code, or phone)
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, identifier, password } = req.body;
    const loginIdentifier = identifier || email;

    if (!loginIdentifier || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both identifier (email, member code, or phone) and password',
      });
    }

    const user = await findUserByIdentifier(loginIdentifier);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid login credentials. User not found.',
      });
    }

    const isMatch = user.password ? await User.comparePassword(password, user.password) : false;
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid password. Please check your credentials.',
      });
    }

    // Update lastLogin
    await User.findByIdAndUpdate(user._id, { lastLogin: new Date() });

    // Fetch linked member profile if any
    let memberProfile = null;
    if (user.memberId) {
      memberProfile = await Member.findById(user.memberId);
    } else {
      memberProfile = await Member.findOne({ email: user.email });
    }

    const token = generateToken(user._id, user.role);

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        status: user.status,
        memberProfile,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during login',
    });
  }
};

// @desc    Dedicated Member Login (allows Member ID, Phone, or Email)
// @route   POST /api/auth/member-login
// @access  Public
exports.memberLogin = async (req, res) => {
  try {
    const { identifier, email, password } = req.body;
    const memberIdentifier = identifier || email;

    if (!memberIdentifier || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide Member ID, Phone Number, or Email, and your password.',
      });
    }

    const user = await findUserByIdentifier(memberIdentifier);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'No registered member found with these credentials. Please check your Member ID or Email.',
      });
    }

    const isMatch = user.password ? await User.comparePassword(password, user.password) : false;
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid password. Please try again.',
      });
    }

    await User.findByIdAndUpdate(user._id, { lastLogin: new Date() });

    let memberProfile = null;
    if (user.memberId) {
      memberProfile = await Member.findById(user.memberId);
    } else {
      memberProfile = await Member.findOne({ email: user.email });
    }

    const token = generateToken(user._id, user.role);

    return res.status(200).json({
      success: true,
      message: 'સભ્ય પ્રવેશ સફળ! (Member login successful)',
      loginType: 'member',
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        status: user.status,
        memberProfile,
      },
    });
  } catch (error) {
    console.error('Member login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during member login',
    });
  }
};

// @desc    Dedicated Admin Login (Strictly for super_admin, admin, committee)
// @route   POST /api/auth/admin-login
// @access  Public (Strict Role Verification)
exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide administrator email and password',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Administrator account not found.',
      });
    }

    // Role check: Only administrative roles permitted
    if (!['super_admin', 'admin', 'committee'].includes(user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Access Denied: This account is a Registered Member and does not possess Administrative privileges. Please use Member Login.',
        messageGujarati: 'આ એકાઉન્ટ પાસે વહીવટી અધિકાર નથી. કૃપા કરી સભ્ય પ્રવેશ (Member Login) નો ઉપયોગ કરો.',
      });
    }

    const isMatch = user.password ? await User.comparePassword(password, user.password) : false;
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid administrative password.',
      });
    }

    await User.findByIdAndUpdate(user._id, { lastLogin: new Date() });

    let memberProfile = null;
    if (user.memberId) {
      memberProfile = await Member.findById(user.memberId);
    } else {
      memberProfile = await Member.findOne({ email: user.email });
    }

    const token = generateToken(user._id, user.role);

    return res.status(200).json({
      success: true,
      message: 'વહીવટી પ્રવેશ સફળ! (Administrator login successful)',
      loginType: 'admin',
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        status: user.status,
        memberProfile,
      },
    });
  } catch (error) {
    console.error('Admin login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during admin login',
    });
  }
};

// @desc    Get current logged in user & profile
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    let memberProfile = null;
    if (user.memberId) {
      memberProfile = await Member.findById(user.memberId);
    } else {
      memberProfile = await Member.findOne({ email: user.email });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        status: user.status,
        memberProfile,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update password directly for authenticated user (no current password needed)
// @route   PUT /api/auth/change-password
// @access  Private
exports.changePassword = async (req, res) => {
  try {
    const { newPassword } = req.body;

    if (!newPassword) {
      return res.status(400).json({
        success: false,
        message: 'કૃપા કરી નવો પાસવર્ડ દાખલ કરો (Please provide a new password)',
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'નવો પાસવર્ડ ઓછામાં ઓછો 6 અક્ષરનો હોવો જોઈએ (New password must be at least 6 characters long)',
      });
    }

    const hashedPassword = await User.hashPassword(newPassword);
    await User.findByIdAndUpdate(req.user._id, { password: hashedPassword });

    return res.status(200).json({
      success: true,
      message: 'પાસવર્ડ સફળતાપૂર્વક અપડેટ થઈ ગયો છે! હવે તમે નવા પાસવર્ડથી લૉગિન કરી શકો છો (Password updated successfully)',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all users (Admin only)
// @route   GET /api/auth/users
// @access  Admin
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({});
    // Sanitize passwords
    const safeUsers = users.map(u => ({
      id: u._id,
      email: u.email,
      role: u.role,
      status: u.status,
      memberId: u.memberId,
      createdAt: u.createdAt,
      lastLogin: u.lastLogin,
    }));

    return res.status(200).json({
      success: true,
      count: safeUsers.length,
      users: safeUsers,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update user role & status (Admin only)
// @route   PUT /api/auth/users/:id
// @access  Admin
exports.updateUser = async (req, res) => {
  try {
    const { role, status } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const updated = await User.findByIdAndUpdate(
      req.params.id,
      {
        ...(role && { role }),
        ...(status && { status }),
      },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: 'User updated successfully',
      user: {
        id: updated._id,
        email: updated.email,
        role: updated.role,
        status: updated.status,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete user (Admin only)
// @route   DELETE /api/auth/users/:id
// @access  Admin
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.role === 'super_admin' && req.user.role !== 'super_admin') {
      return res.status(403).json({ success: false, message: 'Cannot delete super admin' });
    }

    let linkedMember = null;
    if (user.memberId) {
      linkedMember = await Member.findById(user.memberId);
    } else if (user.email) {
      linkedMember = await Member.findOne({ email: user.email.toLowerCase().trim() });
    }

    if (linkedMember) {
      await deleteMemberCascade(linkedMember);
    }
    await User.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'User, member profile, and family (if head) deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Firebase Auth (Google Sign-In / Firebase Token Login)
// @route   POST /api/auth/firebase-login
// @access  Public
exports.firebaseLogin = async (req, res) => {
  try {
    const { email, displayName, photoURL } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required for Firebase authentication.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    let user = await User.findOne({ email: normalizedEmail });

    // If user does not exist, auto-create account as verified community member
    if (!user) {
      const randomPassword = await User.hashPassword('Firebase@' + Math.random().toString(36).substring(2, 10));
      user = await User.create({
        email: normalizedEmail,
        password: randomPassword,
        role: 'member',
        status: 'approved',
      });

      // Also create linked Member profile
      const memberCode = await generateUniqueMemberCode();
      
      const newMember = await Member.create({
        memberCode,
        userId: user._id,
        fullNameGujarati: displayName || 'જ્ઞાતિ સભ્ય',
        fullNameEnglish: displayName || 'Samaj Member',
        email: normalizedEmail,
        phone: '',
        nativeVillage: '',
        kuldevi: '',
        currentCity: '',
        photo: '',
        relationshipWithHead: 'પોતે (મુખ્ય સભ્ય)',
        isHeadOfFamily: true,
        maritalStatus: '',
        bloodGroup: '',
        status: 'approved',
        privacySettings: {
          showPhone: true,
          showAddress: false,
          showEmail: false,
        },
      });

      // Auto-create Family record for Google login user
      const familyCode = await generateUniqueFamilyCode();
      const newFamily = await Family.create({
        familyCode,
        familyNameGujarati: `${displayName || 'જ્ઞાતિ સભ્ય'} પરિવાર`,
        familyNameEnglish: `${displayName || 'Samaj Member'} Family`,
        headOfFamilyId: newMember._id,
        headName: displayName || 'જ્ઞાતિ સભ્ય',
        nativeVillage: '',
        kuldevi: '',
        currentCity: '',
        address: '',
        contactPhone: '',
        members: [
          {
            memberId: newMember._id,
            name: displayName || 'Samaj Member',
            nameGujarati: displayName || 'શ્રી જ્ઞાતિ સભ્ય',
            relationship: 'પોતે (મુખ્ય સભ્ય)',
            age: null,
            profession: '',
            phone: '',
            gender: 'Male',
            bloodGroup: 'Unknown',
            mosalAtak: '',
            education: '',
            maritalStatus: 'પરિણીત',
            address: '',
          }
        ],
        totalMembers: 1,
      });

      await Member.findByIdAndUpdate(newMember._id, { familyId: newFamily._id });
      newMember.familyId = newFamily._id;

      await User.findByIdAndUpdate(user._id, { memberId: newMember._id });
      user.memberId = newMember._id;
    }

    await User.findByIdAndUpdate(user._id, { lastLogin: new Date() });

    let memberProfile = null;
    if (user.memberId) {
      memberProfile = await Member.findById(user.memberId);
    } else {
      memberProfile = await Member.findOne({ email: user.email });
    }

    const token = generateToken(user._id, user.role);

    return res.status(200).json({
      success: true,
      message: 'Google / Firebase પ્રવેશ સફળ! (Firebase login successful)',
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        status: user.status,
        memberProfile,
      },
    });
  } catch (error) {
    console.error('Firebase login error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error during Firebase login',
    });
  }
};
