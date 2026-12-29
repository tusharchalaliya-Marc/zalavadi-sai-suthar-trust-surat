const Member = require('../models/Member');
const Family = require('../models/Family');
const User = require('../models/User');

async function deleteUserSafely({ userId, email }) {
  if (userId) {
    const u = await User.findById(userId);
    if (u && u.role !== 'super_admin') {
      await User.findByIdAndDelete(u._id);
      return;
    }
  }
  if (email) {
    const u = await User.findOne({ email: email.toLowerCase().trim() });
    if (u && u.role !== 'super_admin') {
      await User.findByIdAndDelete(u._id);
    }
  }
}

/**
 * Deletes a Member and, if they are the Head of a Family,
 * cascade-deletes their entire Family, sub-members, and linked User accounts.
 */
exports.deleteMemberCascade = async (member) => {
  if (!member) return;

  // Check if this member is head of any family
  let headFamily = await Family.findOne({ headOfFamilyId: member._id });
  if (!headFamily && member.isHeadOfFamily && member.familyId) {
    headFamily = await Family.findById(member.familyId);
  }

  if (headFamily) {
    const familyMembers = await Member.find({ familyId: headFamily._id });
    for (const fm of familyMembers) {
      if (String(fm._id) !== String(member._id)) {
        await deleteUserSafely({ userId: fm.userId, email: fm.email });
        await Member.findByIdAndDelete(fm._id);
      }
    }
    await Family.findByIdAndDelete(headFamily._id);
  } else if (member.familyId) {
    // Sub-member: pull from Family.members list
    const fam = await Family.findById(member.familyId);
    if (fam && Array.isArray(fam.members)) {
      const remaining = fam.members.filter(
        (m) => String(m.memberId) !== String(member._id)
      );
      await Family.findByIdAndUpdate(fam._id, {
        members: remaining,
        totalMembers: remaining.length,
      });
    }
  }

  await deleteUserSafely({ userId: member.userId, email: member.email });
  await Member.findByIdAndDelete(member._id);
};

/**
 * Deletes a Family and all Members + linked User accounts belonging to it.
 */
exports.deleteFamilyCascade = async (family) => {
  if (!family) return;

  const familyMembers = await Member.find({
    $or: [{ familyId: family._id }, ...(family.headOfFamilyId ? [{ _id: family.headOfFamilyId }] : [])],
  });

  for (const fm of familyMembers) {
    await deleteUserSafely({ userId: fm.userId, email: fm.email });
    await Member.findByIdAndDelete(fm._id);
  }

  await Family.findByIdAndDelete(family._id);
};
