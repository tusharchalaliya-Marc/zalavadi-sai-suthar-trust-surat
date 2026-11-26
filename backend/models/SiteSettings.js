const mongoose = require('mongoose');
const { getStore } = require('../config/store');

const siteSettingsSchema = new mongoose.Schema({
  siteNameGujarati: {
    type: String,
    default: 'શ્રી સમસ્ત ગુજરાતી સમાજ',
  },
  siteNameEnglish: {
    type: String,
    default: 'Shree Samast Gujarati Samaj',
  },
  sloganGujarati: {
    type: String,
    default: 'સંગઠન એ જ શક્તિ - શિક્ષણ, સંસ્કાર અને સમૃદ્ધિનું સંગમ',
  },
  sloganEnglish: {
    type: String,
    default: 'Unity is Strength - Fostering Education, Culture & Prosperity',
  },
  registrationNumber: {
    type: String,
    default: 'GUJ/AHM/F-18452/2004',
  },
  historyGujarati: String,
  historyEnglish: String,
  missionGujarati: String,
  missionEnglish: String,
  visionGujarati: String,
  visionEnglish: String,
  rulesGujarati: [String],
  rulesEnglish: [String],
  addressGujarati: {
    type: String,
    default: 'શ્રી સમસ્ત ગુજરાતી સમાજ ભવન, સરખેજ-ગાંધીનગર હાઇવે, થલતેજ, અમદાવાદ - ૩૮૦૦૫૪',
  },
  addressEnglish: {
    type: String,
    default: 'Shree Samast Gujarati Samaj Bhavan, SG Highway, Thaltej, Ahmedabad - 380054',
  },
  phone: {
    type: String,
    default: '+91 79 2685 4321',
  },
  email: {
    type: String,
    default: 'info@samastgujarati.org',
  },
  emergencyHelpline: {
    type: String,
    default: '+91 98250 12345 (24x7 બ્લડ & મેડિકલ હેલ્પલાઇન)',
  },
  bankDetails: {
    accountName: { type: String, default: 'SHREE SAMAST GUJARATI SAMAJ TRUST' },
    accountNumber: { type: String, default: '50200084729184' },
    bankName: { type: String, default: 'State Bank of India' },
    ifscCode: { type: String, default: 'SBIN0001234' },
    branch: { type: String, default: 'Thaltej Branch, Ahmedabad' },
    upiId: { type: String, default: 'samastgujarati@sbi' },
    qrCodeImage: { type: String, default: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=samastgujarati@sbi&pn=SamajTrust' },
  },
  socialLinks: {
    facebook: { type: String, default: 'https://facebook.com' },
    youtube: { type: String, default: 'https://youtube.com' },
    whatsapp: { type: String, default: 'https://chat.whatsapp.com' },
    instagram: { type: String, default: 'https://instagram.com' },
  },
  announcementBanner: {
    enabled: { type: Boolean, default: true },
    textGujarati: { type: String, default: 'વાર્ષિક સામાન્ય સભા અને તેજસ્વી વિદ્યાર્થી સન્માન સમારોહ આગામી રવિવારે સમાજ ભવન ખાતે યોજાશે.' },
    textEnglish: { type: String, default: 'Annual General Meeting and Merit Student Felicitation Ceremony this upcoming Sunday at Samaj Bhavan.' },
    link: { type: String, default: '/events' },
  }
}, { timestamps: true });

const MongooseModel = mongoose.models.SiteSettings || mongoose.model('SiteSettings', siteSettingsSchema);
const store = getStore('site_settings', MongooseModel);

module.exports = store;
