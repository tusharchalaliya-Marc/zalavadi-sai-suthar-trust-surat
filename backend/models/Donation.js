const mongoose = require('mongoose');
const { getStore } = require('../config/store');

const donationSchema = new mongoose.Schema({
  donorNameGujarati: {
    type: String,
    required: true,
  },
  donorNameEnglish: {
    type: String,
    required: true,
  },
  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member',
    default: null,
  },
  village: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
    min: 1,
  },
  purpose: {
    type: String,
    enum: ['temple_bhavan', 'education_aid', 'medical_fund', 'general_fund', 'gau_seva', 'hostel_building'],
    default: 'general_fund',
  },
  paymentMethod: {
    type: String,
    enum: ['upi', 'bank_transfer', 'cash', 'cheque'],
    default: 'upi',
  },
  transactionReference: String,
  receiptNumber: {
    type: String,
    unique: true,
    required: true,
  },
  receiptDate: {
    type: String,
    default: () => new Date().toISOString().split('T')[0],
  },
  status: {
    type: String,
    enum: ['pending', 'verified'],
    default: 'verified',
  },
  isAnonymous: {
    type: Boolean,
    default: false,
  },
  displayInHonorRoll: {
    type: Boolean,
    default: true,
  },
  notes: String,
}, { timestamps: true });

const MongooseModel = mongoose.models.Donation || mongoose.model('Donation', donationSchema);
const store = getStore('donations', MongooseModel);

module.exports = store;
