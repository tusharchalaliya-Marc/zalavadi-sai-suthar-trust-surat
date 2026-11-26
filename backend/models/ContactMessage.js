const mongoose = require('mongoose');
const { getStore } = require('../config/store');

const contactMessageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: String,
  subject: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['new', 'in_progress', 'resolved'],
    default: 'new',
  },
  adminReply: String,
}, { timestamps: true });

const MongooseModel = mongoose.models.ContactMessage || mongoose.model('ContactMessage', contactMessageSchema);
const store = getStore('contact_messages', MongooseModel);

module.exports = store;
