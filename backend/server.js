const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const dotenv = require('dotenv');
const rateLimit = require('express-rate-limit');

dotenv.config();

const { connectDB } = require('./config/db');
const User = require('./models/User');
const seedDatabase = require('./seed/seed');

// Import Route Handlers
const authRoutes = require('./routes/authRoutes');
const memberRoutes = require('./routes/memberRoutes');
const familyRoutes = require('./routes/familyRoutes');
const eventRoutes = require('./routes/eventRoutes');
const newsRoutes = require('./routes/newsRoutes');
const galleryRoutes = require('./routes/galleryRoutes');
const businessRoutes = require('./routes/businessRoutes');
const educationRoutes = require('./routes/educationRoutes');
const matrimonialRoutes = require('./routes/matrimonialRoutes');
const donationRoutes = require('./routes/donationRoutes');
const committeeRoutes = require('./routes/committeeRoutes');
const contactRoutes = require('./routes/contactRoutes');
const settingsRoutes = require('./routes/settingsRoutes');
const searchRoutes = require('./routes/searchRoutes');
const statsRoutes = require('./routes/statsRoutes');
const uploadRoutes = require('./routes/uploadRoutes');

const app = express();

// Security & Utility Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(morgan('dev'));

// Rate Limiter for general API traffic
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500, // limit each IP to 500 requests per window
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', limiter);

// Serve static uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    portal: 'શ્રી સમસ્ત ગુજરાતી સમાજ મેનેજમેન્ટ પોર્ટલ',
    version: '1.0.0',
    timestamp: new Date(),
  });
});

// Mount Application Routes
app.use('/api/auth', authRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/families', familyRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/businesses', businessRoutes);
app.use('/api/education', educationRoutes);
app.use('/api/matrimonial', matrimonialRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/committee', committeeRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/upload', uploadRoutes);

// Serve built frontend in production (for single-service Render deployment)
const fs = require('fs');
const frontendDistPath = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
}

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[Global Error]', err.stack || err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    // Check if initial seed is needed
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('[Bootstrap] Initial database empty. Running auto-seeding...');
      await seedDatabase();
    }

    app.listen(PORT, () => {
      console.log('================================================================');
      console.log(`🚀 Gujarati Samaj Portal API running on http://localhost:${PORT}`);
      console.log('================================================================');
    });
  } catch (error) {
    console.error('Fatal error starting server:', error);
  }
};

startServer();

module.exports = app;
