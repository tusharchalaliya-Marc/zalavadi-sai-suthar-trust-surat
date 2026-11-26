const mongoose = require('mongoose');
const { getStore } = require('../config/store');

const newsSchema = new mongoose.Schema({
  titleGujarati: {
    type: String,
    required: true,
  },
  titleEnglish: {
    type: String,
    required: true,
  },
  contentGujarati: {
    type: String,
    required: true,
  },
  contentEnglish: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['general', 'notice', 'besnu', 'celebration', 'circular'],
    default: 'general',
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80',
  },
  publishDate: {
    type: String,
    default: () => new Date().toISOString().split('T')[0],
  },
  isUrgent: {
    type: Boolean,
    default: false,
  },
  besnuDetails: {
    deceasedName: String,
    age: Number,
    nativeVillage: String,
    dateOfDeath: String,
    besnuDate: String,
    besnuTime: String,
    besnuVenue: String,
    condolencePhone: String,
    familyMembersNames: String,
  },
  attachmentUrl: String,
  author: {
    type: String,
    default: 'સમાજ વહીવટી સમિતિ',
  },
}, { timestamps: true });

const MongooseModel = mongoose.models.News || mongoose.model('News', newsSchema);
const store = getStore('news', MongooseModel);

module.exports = store;
