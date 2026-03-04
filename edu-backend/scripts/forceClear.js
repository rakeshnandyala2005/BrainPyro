import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

async function forceClear() {
  try {
    console.log('💥 FORCE CLEARING DATABASE...');
    
    // Connect
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/edu_platform');
    console.log('✅ Connected to MongoDB');
    
    // Get database
    const db = mongoose.connection.db;
    
    // List collections
    const collections = await db.listCollections().toArray();
    console.log('📋 Collections found:', collections.map(c => c.name));
    
    // Delete from tutorials collection
    const tutorialsCollection = db.collection('tutorials');
    const result = await tutorialsCollection.deleteMany({});
    console.log(`🗑️ Deleted ${result.deletedCount} documents from tutorials`);
    
    // Verify
    const count = await tutorialsCollection.countDocuments({});
    console.log(`📊 Remaining documents: ${count}`);
    
    if (count > 0) {
      console.log('💥 Force dropping collection...');
      await tutorialsCollection.drop();
      console.log('✅ Collection dropped');
    }
    
    await mongoose.disconnect();
    console.log('✅ Disconnected');
    console.log('🎉 Force clear completed!');
    
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

// Run immediately
forceClear();