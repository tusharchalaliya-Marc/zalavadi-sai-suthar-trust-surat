const Member = require('../models/Member');
const Family = require('../models/Family');

exports.generateUniqueMemberCode = async () => {
  const year = new Date().getFullYear();
  let seq = (await Member.countDocuments()) + 1;
  while (true) {
    const code = `SMJ-${year}-${String(seq).padStart(4, '0')}`;
    const exists = await Member.findOne({ memberCode: code });
    if (!exists) return code;
    seq += 1;
  }
};

exports.generateUniqueFamilyCode = async () => {
  let seq = (await Family.countDocuments()) + 1;
  while (true) {
    const code = `FAM-${String(seq).padStart(4, '0')}`;
    const exists = await Family.findOne({ familyCode: code });
    if (!exists) return code;
    seq += 1;
  }
};
