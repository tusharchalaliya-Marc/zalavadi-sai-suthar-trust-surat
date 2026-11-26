const Member = require('../models/Member');
const Family = require('../models/Family');
const Event = require('../models/Event');
const News = require('../models/News');
const Business = require('../models/Business');
const Donation = require('../models/Donation');
const MatrimonialProfile = require('../models/MatrimonialProfile');
const EducationAchievement = require('../models/EducationAchievement');
const User = require('../models/User');

// @desc    Get public stats for Homepage
// @route   GET /api/stats/public
// @access  Public
exports.getPublicStats = async (req, res) => {
  try {
    const totalMembers = await Member.countDocuments({ status: 'approved' });
    const totalFamilies = await Family.countDocuments({});
    const totalEvents = await Event.countDocuments({});
    const totalBusinesses = await Business.countDocuments({ status: 'approved' });
    const totalAchievements = await EducationAchievement.countDocuments({ status: 'approved' });

    // Distinct villages count
    const allMembers = await Member.find({ status: 'approved' });
    const villages = new Set(allMembers.map(m => m.nativeVillage).filter(Boolean));

    // Total donations sum
    const verifiedDonations = await Donation.find({ status: 'verified' });
    const totalDonationAmount = verifiedDonations.reduce((acc, d) => acc + (Number(d.amount) || 0), 0);

    return res.status(200).json({
      success: true,
      stats: {
        totalMembers,
        totalFamilies,
        villagesCount: villages.size,
        totalEvents,
        totalBusinesses,
        totalAchievements,
        totalDonationAmount,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get admin dashboard stats
// @route   GET /api/stats/admin
// @access  Admin
exports.getAdminStats = async (req, res) => {
  try {
    const totalMembers = await Member.countDocuments({});
    const approvedMembers = await Member.countDocuments({ status: 'approved' });
    const pendingMembers = await Member.countDocuments({ status: 'pending' });

    const totalFamilies = await Family.countDocuments({});
    const totalEvents = await Event.countDocuments({});
    const upcomingEvents = await Event.countDocuments({ status: 'upcoming' });

    const totalNews = await News.countDocuments({});
    const totalBusinesses = await Business.countDocuments({});
    const pendingBusinesses = await Business.countDocuments({ status: 'pending' });

    const totalAchievements = await EducationAchievement.countDocuments({});
    const pendingAchievements = await EducationAchievement.countDocuments({ status: 'pending' });

    const totalUsers = await User.countDocuments({});

    const allDonations = await Donation.find({});
    const totalDonationAmount = allDonations.reduce((acc, d) => acc + (Number(d.amount) || 0), 0);
    const pendingDonations = allDonations.filter(d => d.status === 'pending').length;

    return res.status(200).json({
      success: true,
      stats: {
        members: {
          total: totalMembers,
          approved: approvedMembers,
          pending: pendingMembers,
        },
        families: {
          total: totalFamilies,
        },
        events: {
          total: totalEvents,
          upcoming: upcomingEvents,
        },
        news: {
          total: totalNews,
        },
        businesses: {
          total: totalBusinesses,
          pending: pendingBusinesses,
        },
        achievements: {
          total: totalAchievements,
          pending: pendingAchievements,
        },
        donations: {
          totalCount: allDonations.length,
          totalAmount: totalDonationAmount,
          pendingCount: pendingDonations,
        },
        users: {
          total: totalUsers,
        },
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
