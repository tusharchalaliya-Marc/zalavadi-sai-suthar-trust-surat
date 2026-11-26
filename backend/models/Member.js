const mongoose = require('mongoose');
const { getStore } = require('../config/store');

const memberSchema = new mongoose.Schema({
  memberCode: {
    type: String,
    unique: true,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  fullNameGujarati: {
    type: String,
    required: [true, 'Gujarati name is required'],
    trim: true,
  },
  fullNameEnglish: {
    type: String,
    required: [true, 'English name is required'],
    trim: true,
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    default: 'Male',
  },
  dob: {
    type: String,
  },
  age: {
    type: Number,
  },
  bloodGroup: {
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'],
    default: 'Unknown',
  },
  nativeVillage: {
    type: String,
    required: true,
    trim: true,
  },
  currentCity: {
    type: String,
    required: true,
    trim: true,
  },
  address: {
    type: String,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  education: {
    type: String,
    trim: true,
  },
  profession: {
    type: String,
    trim: true,
  },
  companyName: {
    type: String,
    trim: true,
  },
  mosalAtak: {
    type: String,
    default: '',
    trim: true,
  },
  kuldevi: {
    type: String,
    default: '',
    trim: true,
  },
  maritalStatus: {
    type: String,
    default: 'પરિણીત',
  },
  photo: {
    type: String,
    default: '',
  },
  familyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Family',
    default: null,
  },
  relationshipWithHead: {
    type: String,
    default: 'Self',
  },
  isHeadOfFamily: {
    type: Boolean,
    default: false,
  },
  privacySettings: {
    showPhone: { type: Boolean, default: false },
    showAddress: { type: Boolean, default: false },
    showEmail: { type: Boolean, default: false },
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'approved',
  },
  registeredAt: {
    type: Date,
    default: Date.now,
  },
  notes: String,
}, { timestamps: true });

const MongooseModel = mongoose.models.Member || mongoose.model('Member', memberSchema);
const store = getStore('members', MongooseModel);

module.exports = store;
