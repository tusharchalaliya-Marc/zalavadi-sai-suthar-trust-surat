const mongoose = require('mongoose');
const { getStore } = require('../config/store');

const educationAchievementSchema = new mongoose.Schema({
  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member',
    default: null,
  },
  studentName: {
    type: String,
    required: true,
  },
  fatherName: String,
  nativeVillage: String,
  category: {
    type: String,
    enum: ['board_topper', 'degree', 'competitive_exam', 'sports', 'award', 'scholarship'],
    default: 'board_topper',
  },
  title: {
    type: String,
    required: true,
  },
  details: String,
  year: {
    type: String,
    default: '2025-2026',
  },
  marksOrRank: String,
  institution: String,
  certificateImage: {
    type: String,
    default: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80',
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'approved',
  },
}, { timestamps: true });

const MongooseModel = mongoose.models.EducationAchievement || mongoose.model('EducationAchievement', educationAchievementSchema);
const store = getStore('education_achievements', MongooseModel);

module.exports = store;
