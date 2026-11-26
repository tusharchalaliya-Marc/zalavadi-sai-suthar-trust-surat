const Member = require('../models/Member');
const Family = require('../models/Family');
const Business = require('../models/Business');
const Event = require('../models/Event');
const News = require('../models/News');
const EducationAchievement = require('../models/EducationAchievement');

// @desc    Global search across multiple entities (Gujarati & English)
// @route   GET /api/search
// @access  Public
exports.globalSearch = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.trim() === '') {
      return res.status(200).json({
        success: true,
        query: '',
        results: {
          members: [],
          families: [],
          businesses: [],
          events: [],
          news: [],
          achievements: [],
        },
      });
    }

    const term = q.toLowerCase().trim();

    // 1. Members
    const allMembers = await Member.find({ status: 'approved' });
    const members = allMembers
      .filter(m => {
        return (
          (m.fullNameGujarati && m.fullNameGujarati.toLowerCase().includes(term)) ||
          (m.fullNameEnglish && m.fullNameEnglish.toLowerCase().includes(term)) ||
          (m.email && m.email.toLowerCase().includes(term)) ||
          (m.nativeVillage && m.nativeVillage.toLowerCase().includes(term)) ||
          (m.currentCity && m.currentCity.toLowerCase().includes(term)) ||
          (m.profession && m.profession.toLowerCase().includes(term))
        );
      })
      .slice(0, 8)
      .map(m => ({
        id: m._id,
        title: `${m.fullNameGujarati} (${m.fullNameEnglish})`,
        subtitle: `${m.nativeVillage} • ${m.profession || 'સભ્ય'}`,
        type: 'member',
        link: `/members/${m._id}`,
        photo: m.photo,
      }));

    // 2. Families
    const allFamilies = await Family.find({});
    const families = allFamilies
      .filter(f => {
        return (
          f.familyNameGujarati.toLowerCase().includes(term) ||
          f.familyNameEnglish.toLowerCase().includes(term) ||
          f.headName.toLowerCase().includes(term) ||
          f.nativeVillage.toLowerCase().includes(term)
        );
      })
      .slice(0, 6)
      .map(f => ({
        id: f._id,
        title: `${f.familyNameGujarati} (${f.familyNameEnglish})`,
        subtitle: `મોભી: ${f.headName} • ${f.nativeVillage}`,
        type: 'family',
        link: `/families/${f._id}`,
      }));

    // 3. Businesses
    const allBusinesses = await Business.find({ status: 'approved' });
    const businesses = allBusinesses
      .filter(b => {
        return (
          b.businessName.toLowerCase().includes(term) ||
          b.ownerName.toLowerCase().includes(term) ||
          b.category.toLowerCase().includes(term) ||
          b.city.toLowerCase().includes(term)
        );
      })
      .slice(0, 6)
      .map(b => ({
        id: b._id,
        title: b.businessName,
        subtitle: `${b.ownerName} • ${b.city} (${b.category})`,
        type: 'business',
        link: `/business`,
        logo: b.logo,
      }));

    // 4. Events
    const allEvents = await Event.find({});
    const events = allEvents
      .filter(e => {
        return (
          e.titleGujarati.toLowerCase().includes(term) ||
          e.titleEnglish.toLowerCase().includes(term) ||
          (e.venue && e.venue.toLowerCase().includes(term))
        );
      })
      .slice(0, 6)
      .map(e => ({
        id: e._id,
        title: e.titleGujarati,
        subtitle: `${e.date} • ${e.venue}`,
        type: 'event',
        link: `/events/${e._id}`,
        banner: e.bannerImage,
      }));

    // 5. News
    const allNews = await News.find({});
    const news = allNews
      .filter(n => {
        return (
          n.titleGujarati.toLowerCase().includes(term) ||
          n.titleEnglish.toLowerCase().includes(term) ||
          (n.besnuDetails && n.besnuDetails.deceasedName && n.besnuDetails.deceasedName.toLowerCase().includes(term))
        );
      })
      .slice(0, 6)
      .map(n => ({
        id: n._id,
        title: n.titleGujarati,
        subtitle: `${n.category.toUpperCase()} • ${n.publishDate}`,
        type: 'news',
        link: `/news/${n._id}`,
        image: n.image,
      }));

    // 6. Achievements
    const allAchievements = await EducationAchievement.find({ status: 'approved' });
    const achievements = allAchievements
      .filter(a => {
        return (
          a.studentName.toLowerCase().includes(term) ||
          a.title.toLowerCase().includes(term) ||
          (a.details && a.details.toLowerCase().includes(term))
        );
      })
      .slice(0, 6)
      .map(a => ({
        id: a._id,
        title: a.title,
        subtitle: `${a.studentName} (${a.year})`,
        type: 'achievement',
        link: `/education`,
      }));

    const totalMatches =
      members.length + families.length + businesses.length + events.length + news.length + achievements.length;

    return res.status(200).json({
      success: true,
      query: q,
      totalMatches,
      results: {
        members,
        families,
        businesses,
        events,
        news,
        achievements,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
