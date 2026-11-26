const mongoose = require('mongoose');
const { getStore } = require('../config/store');

const committeeSchema = new mongoose.Schema({
  nameGujarati: {
    type: String,
    required: true,
  },
  nameEnglish: {
    type: String,
    required: true,
  },
  designationGujarati: {
    type: String,
    required: true,
  },
  designationEnglish: {
    type: String,
    required: true,
  },
  roleCategory: {
    type: String,
    enum: ['trustee', 'executive', 'youth_wing', 'women_wing', 'advisory'],
    default: 'executive',
  },
  photo: {
    type: String,
    default: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  },
  phone: String,
  email: String,
  village: String,
  term: {
    type: String,
    default: '2024 - 2027',
  },
  orderPriority: {
    type: Number,
    default: 10,
  },
}, { timestamps: true });

const MongooseModel = mongoose.models.Committee || mongoose.model('Committee', committeeSchema);
const store = getStore('committees', MongooseModel);

module.exports = store;
