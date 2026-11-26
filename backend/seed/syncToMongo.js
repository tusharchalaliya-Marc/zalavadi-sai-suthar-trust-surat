const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const dataDir = path.join(__dirname, '..', 'data');

async function syncToMongo() {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/gujarati_samaj';
  console.log(`[Sync Engine] Connecting to MongoDB: ${mongoURI}...`);

  try {
    const conn = await mongoose.connect(mongoURI, { serverSelectionTimeoutMS: 5000 });
    console.log(`[Sync Engine] Connected successfully to MongoDB: ${conn.connection.host}`);

    const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json'));

    for (const file of files) {
      const collectionName = path.basename(file, '.json');
      const filePath = path.join(dataDir, file);
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8') || '[]');

      if (data.length > 0) {
        const collection = mongoose.connection.collection(collectionName);
        console.log(`[Sync Engine] Migrating ${data.length} records to collection '${collectionName}'...`);
        
        // Remove existing and insert
        await collection.deleteMany({});
        // Format ObjectId if present
        const docs = data.map(item => {
          const doc = { ...item };
          if (doc._id && typeof doc._id === 'string' && doc._id.length === 24) {
            try {
              doc._id = new mongoose.Types.ObjectId(doc._id);
            } catch (e) {}
          }
          return doc;
        });

        await collection.insertMany(docs);
        console.log(`  ✓ Synced '${collectionName}' successfully.`);
      }
    }

    console.log('------------------------------------------------------------');
    console.log('✅ All JSON data has been migrated into MongoDB collections!');
    console.log('------------------------------------------------------------');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ MongoDB sync failed:', error.message);
    console.log('Tip: Ensure MongoDB service is running or provide MONGODB_URI in backend/.env');
    process.exit(1);
  }
}

syncToMongo();
