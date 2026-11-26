const mongoose = require('mongoose');
const { getStore } = require('../config/store');

const familySchema = new mongoose.Schema({
  familyCode: {
    type: String,
    unique: true,
    required: true,
  },
  familyNameGujarati: {
    type: String,
    required: true,
  },
  familyNameEnglish: {
    type: String,
    required: true,
  },
  headOfFamilyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member',
  },
  headName: {
    type: String,
    required: true,
  },
  nativeVillage: {
    type: String,
    required: true,
  },
  kuldevi: {
    type: String,
    default: '',
  },
  currentCity: {
    type: String,
    required: true,
  },
  address: String,
  contactPhone: String,
  members: [
    {
      memberId: { type: mongoose.Schema.Types.ObjectId, ref: 'Member' },
      name: String,
      nameGujarati: String,
      relationship: String,
      age: Number,
      profession: String,
      phone: String,
    }
  ],
  totalMembers: {
    type: Number,
    default: 1,
  },
}, { timestamps: true });

const MongooseModel = mongoose.models.Family || mongoose.model('Family', familySchema);
const store = getStore('families', MongooseModel);

module.exports = store;
