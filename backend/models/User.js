const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { getStore } = require('../config/store');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
  },
  role: {
    type: String,
    enum: ['super_admin', 'admin', 'committee', 'member', 'visitor'],
    default: 'member',
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'suspended'],
    default: 'approved',
  },
  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Member',
    default: null,
  },
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  lastLogin: Date,
}, { timestamps: true });

// Password hashing helper
userSchema.statics.hashPassword = async function(password) {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

userSchema.statics.comparePassword = async function(candidatePassword, hashedPassword) {
  return await bcrypt.compare(candidatePassword, hashedPassword);
};

const MongooseModel = mongoose.models.User || mongoose.model('User', userSchema);
const store = getStore('users', MongooseModel);

// Add password helper to store
store.hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

store.comparePassword = async (candidate, hashed) => {
  return await bcrypt.compare(candidate, hashed);
};

module.exports = store;
