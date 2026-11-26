const mongoose = require('mongoose');
const { getStore } = require('../config/store');

const gallerySchema = new mongoose.Schema({
  titleGujarati: {
    type: String,
    required: true,
  },
  titleEnglish: {
    type: String,
    default: '',
  },
  albumName: {
    type: String,
    default: 'વાર્ષિક મહોત્સવ (Annual Fest)',
  },
  category: {
    type: String,
    enum: ['cultural', 'sports', 'annual_meet', 'historical', 'temple', 'youth', 'other'],
    default: 'cultural',
  },
  imageUrl: {
    type: String,
    required: true,
  },
  mediaType: {
    type: String,
    enum: ['image', 'video'],
    default: 'image',
  },
  caption: String,
  eventDate: String,
  uploadedBy: {
    type: String,
    default: 'Admin',
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

const MongooseModel = mongoose.models.Gallery || mongoose.model('Gallery', gallerySchema);
const store = getStore('galleries', MongooseModel);

module.exports = store;
