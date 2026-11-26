const mongoose = require('mongoose');
const { getStore } = require('../config/store');

const businessSchema = new mongoose.Schema({
  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member',
    default: null,
  },
  businessName: {
    type: String,
    required: true,
    trim: true,
  },
  ownerName: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    enum: [
      'it',
      'diamond_jewellery',
      'textiles',
      'construction',
      'healthcare',
      'services',
      'agriculture',
      'manufacturing',
      'retail',
      'other',
    ],
    default: 'services',
  },
  description: {
    type: String,
    required: true,
  },
  address: String,
  city: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  email: String,
  website: String,
  whatsapp: String,
  logo: {
    type: String,
    default: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80',
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'approved',
  },
}, { timestamps: true });

const MongooseModel = mongoose.models.Business || mongoose.model('Business', businessSchema);
const store = getStore('businesses', MongooseModel);

module.exports = store;
