const mongoose = require('mongoose');
const { getStore } = require('../config/store');

const matrimonialProfileSchema = new mongoose.Schema({
  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member',
    default: null,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  fullName: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    enum: ['Male', 'Female'],
    required: true,
  },
  dob: {
    type: String,
    required: true,
  },
  age: Number,
  birthTime: String,
  birthPlace: String,
  height: String,
  weight: String,
  bloodGroup: String,
  complexion: String,
  education: {
    type: String,
    required: true,
  },
  occupation: {
    type: String,
    required: true,
  },
  companyName: String,
  annualIncome: String,
  nativeVillage: {
    type: String,
    required: true,
  },
  currentCity: {
    type: String,
    required: true,
  },
  subcaste: String,
  maritalStatus: {
    type: String,
    enum: ['Never Married', 'Divorced', 'Widowed'],
    default: 'Never Married',
  },
  fatherName: {
    type: String,
    required: true,
  },
  fatherOccupation: String,
  motherName: String,
  brothersCount: { type: Number, default: 0 },
  sistersCount: { type: Number, default: 0 },
  familyAddress: String,
  photo: {
    type: String,
    default: '',
  },
  bio: String,
  contactPhone: {
    type: String,
    required: true,
  },
  contactEmail: String,
  isVerified: {
    type: Boolean,
    default: false,
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'approved',
  },
  contactRequests: [
    {
      requestedByUserId: String,
      requesterName: String,
      requesterPhone: String,
      requesterVillage: String,
      status: { type: String, enum: ['pending', 'accepted', 'declined'], default: 'pending' },
      requestDate: { type: Date, default: Date.now },
      message: String,
    }
  ],
}, { timestamps: true });

const MongooseModel = mongoose.models.MatrimonialProfile || mongoose.model('MatrimonialProfile', matrimonialProfileSchema);
const store = getStore('matrimonial_profiles', MongooseModel);

module.exports = store;
