import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Import the Tutorial model directly to avoid dynamic import issues
import Tutorial from '../models/Tutorial.js';

async function clearAllContent() {
  let connection;
  try {
    console.log('🔄 Starting database cleanup...');
    console.log('📋 MongoDB URI:', process.env.MONGO_URI || 'mongodb://localhost:27017/edu_platform');
    
    // Connect to MongoDB
    connection = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/edu_platform', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ Connected to MongoDB');

    // Get the database instance
    const db = mongoose.connection.db;
    
    // List all collections for debugging
    const collections = await db.listCollections().toArray();
    console.log('\n📋 Available collections:');
    collections.forEach(c => console.log(`   - ${c.name}`));

    // Method 1: Clear using Mongoose model (recommended)
    console.log('\n🗑️ Method 1: Clearing using Mongoose model...');
    const deleteResult = await Tutorial.deleteMany({});
    console.log(`✅ Deleted ${deleteResult.deletedCount} documents from tutorials collection`);

    // Method 2: Clear using native MongoDB driver (backup method)
    console.log('\n🗑️ Method 2: Clearing using native driver...');
    const tutorialsCollection = db.collection('tutorials');
    const nativeDeleteResult = await tutorialsCollection.deleteMany({});
    console.log(`✅ Native driver deleted ${nativeDeleteResult.deletedCount} documents`);

    // Verify cleanup
    console.log('\n🔍 Verifying cleanup...');
    const remainingCountModel = await Tutorial.countDocuments({});
    const remainingCountNative = await tutorialsCollection.countDocuments({});
    
    console.log(`📊 Remaining documents (Mongoose): ${remainingCountModel}`);
    console.log(`📊 Remaining documents (Native): ${remainingCountNative}`);

    if (remainingCountModel > 0 || remainingCountNative > 0) {
      console.log('\n⚠️ WARNING: Some documents still remain in the database!');
      
      // Show remaining documents
      const remainingDocs = await Tutorial.find({}).limit(5);
      console.log('First 5 remaining documents:');
      remainingDocs.forEach(doc => {
        console.log(`   - ID: ${doc._id}, Language: ${doc.language}, Topic: ${doc.topic}`);
      });
      
      // Try force drop collection
      console.log('\n💥 Attempting force drop of collection...');
      try {
        await tutorialsCollection.drop();
        console.log('✅ Successfully dropped tutorials collection');
      } catch (dropError) {
        console.log('ℹ️ Could not drop collection (might not exist):', dropError.message);
      }
    } else {
      console.log('✅ Database successfully cleared!');
    }

    await mongoose.disconnect();
    console.log('✅ Disconnected from MongoDB');
    console.log('🎉 Database cleanup completed successfully!');
    
  } catch (error) {
    console.error('❌ Error clearing content:', error);
    
    // Ensure we disconnect even on error
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      console.log('✅ Disconnected from MongoDB after error');
    }
    
    process.exit(1);
  }
}

// Handle command line execution
if (import.meta.url === `file://${process.argv[1]}`.replace(/\\/g, '/')) {
  console.log('🚀 Starting clearAllContent script...');
  clearAllContent().catch(error => {
    console.error('💥 Fatal error:', error);
    process.exit(1);
  });
}

export default clearAllContent;