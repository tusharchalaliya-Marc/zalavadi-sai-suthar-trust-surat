const crypto = require('crypto');
const Member = require('../models/Member');
const Family = require('../models/Family');

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function randomCode(length = 6) {
  const bytes = crypto.randomBytes(length);
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return out;
}

exports.generateUniqueMemberCode = async () => {
  const year = new Date().getFullYear();
  while (true) {
    const code = `SMJ-${year}-${randomCode(6)}`;
    const exists = await Member.findOne({ memberCode: code });
    if (!exists) return code;
  }
};

exports.generateUniqueFamilyCode = async () => {
  while (true) {
    const code = `FAM-${randomCode(6)}`;
    const exists = await Family.findOne({ familyCode: code });
    if (!exists) return code;
  }
};
