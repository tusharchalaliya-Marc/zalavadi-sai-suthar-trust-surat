const mongoose = require('mongoose');
const { getStore } = require('../config/store');

const eventSchema = new mongoose.Schema({
  titleGujarati: {
    type: String,
    required: true,
  },
  titleEnglish: {
    type: String,
    required: true,
  },
  descriptionGujarati: String,
  descriptionEnglish: String,
  category: {
    type: String,
    enum: ['agm', 'cultural', 'sports', 'medical', 'saraswati_sanman', 'festival', 'other'],
    default: 'cultural',
  },
  date: {
    type: String,
    required: true,
  },
  time: String,
  venue: {
    type: String,
    required: true,
  },
  address: String,
  city: {
    type: String,
    default: 'Ahmedabad',
  },
  bannerImage: {
    type: String,
    default: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
  },
  capacity: {
    type: Number,
    default: 500,
  },
  registeredMembers: [
    {
      memberId: { type: mongoose.Schema.Types.ObjectId, ref: 'Member' },
      name: String,
      phone: String,
      email: String,
      ticketsCount: { type: Number, default: 1 },
      registeredAt: { type: Date, default: Date.now },
      registrationCode: String,
    }
  ],
  status: {
    type: String,
    enum: ['upcoming', 'completed', 'cancelled'],
    default: 'upcoming',
  },
  chiefGuests: [String],
  contactPerson: String,
  contactPhone: String,
}, { timestamps: true });

const MongooseModel = mongoose.models.Event || mongoose.model('Event', eventSchema);
const store = getStore('events', MongooseModel);

module.exports = store;
