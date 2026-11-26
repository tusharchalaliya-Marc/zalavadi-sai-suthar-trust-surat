const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const { connectDB } = require('../config/db');
const User = require('../models/User');
const Member = require('../models/Member');
const Family = require('../models/Family');
const Event = require('../models/Event');
const News = require('../models/News');
const Gallery = require('../models/Gallery');
const Business = require('../models/Business');
const EducationAchievement = require('../models/EducationAchievement');
const MatrimonialProfile = require('../models/MatrimonialProfile');
const Donation = require('../models/Donation');
const Committee = require('../models/Committee');
const SiteSettings = require('../models/SiteSettings');

const seedData = require('./seedData');

const seedDatabase = async () => {
  try {
    console.log('[Seed Engine] Connecting to database...');
    await connectDB();

    console.log('[Seed Engine] Clearing existing records...');
    await User.deleteMany({});
    await Member.deleteMany({});
    await Family.deleteMany({});
    await Event.deleteMany({});
    await News.deleteMany({});
    await Gallery.deleteMany({});
    await Business.deleteMany({});
    await EducationAchievement.deleteMany({});
    await MatrimonialProfile.deleteMany({});
    await Donation.deleteMany({});
    await Committee.deleteMany({});
    await SiteSettings.deleteMany({});

    console.log('[Seed Engine] Seeding Site Settings...');
    await SiteSettings.create(seedData.settings);

    console.log('[Seed Engine] Seeding Super Admin User...');
    // Keep only the real Super Admin account (no fake/demo members or data)
    await User.create({
      email: 'tusharchalaliya@gmail.com',
      password: '$2a$10$0T9PYdATQQMdlQp.VXS5T.qLV1qw8hf0hJHRYN3N9Gxv67Hl39w42',
      role: 'super_admin',
      status: 'approved',
    });

    console.log('------------------------------------------------------------');
    console.log('✅ Clean Samaj Portal Database initialized (Zero fake data)!');
    console.log('  Super Admin : tusharchalaliya@gmail.com');
    console.log('------------------------------------------------------------');

    if (require.main === module && mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
    }
    return true;
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    return false;
  }
};

if (require.main === module) {
  seedDatabase().then(() => {
    process.exit(0);
  });
}

module.exports = seedDatabase;
