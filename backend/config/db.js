const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

let isMongoConnected = false;

const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/gujarati_samaj';
  
  try {
    // Attempt Mongoose connection with a short timeout to prevent long blocking if daemon is absent
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000,
    });
    isMongoConnected = true;
    console.log(`[MongoDB] Connected successfully: ${conn.connection.host}`);
    return true;
  } catch (error) {
    isMongoConnected = false;
    console.warn(`[MongoDB Notice] Live MongoDB service not detected (${error.message}).`);
    console.log('[Storage Engine] Initializing built-in resilient file-backed persistent database at backend/data/');
    
    // Ensure backend/data directory exists
    const dataDir = path.join(__dirname, '..', 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    return false;
  }
};

const getDBStatus = () => ({
  isMongoConnected,
  mode: isMongoConnected ? 'MongoDB (Mongoose)' : 'Resilient File Store (Persistent JSON)',
});

module.exports = { connectDB, getDBStatus };
