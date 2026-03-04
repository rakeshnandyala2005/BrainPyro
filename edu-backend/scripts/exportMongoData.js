import mongoose from 'mongoose';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

async function exportData() {
  try {
    console.log('📤 Exporting MongoDB data...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/edu_platform');
    console.log('✅ Connected to MongoDB');
    
    // Export collections
    const collections = {
      users: mongoose.connection.db.collection('users'),
      courses: mongoose.connection.db.collection('courses'),
      enrollments: mongoose.connection.db.collection('enrollments'),
      tutorials: mongoose.connection.db.collection('tutorials'),
    };
    
    const exportData = {};
    
    for (const [name, collection] of Object.entries(collections)) {
      const data = await collection.find({}).toArray();
      exportData[name] = data;
      console.log(`✅ Exported ${data.length} documents from ${name}`);
    }
    
    // Save to JSON file
    fs.writeFileSync('mongo_export.json', JSON.stringify(exportData, null, 2));
    console.log('💾 Data saved to mongo_export.json');
    
    await mongoose.disconnect();
    console.log('✅ Disconnected from MongoDB');
    
  } catch (error) {
    console.error('❌ Export error:', error);
    process.exit(1);
  }
}

exportData();