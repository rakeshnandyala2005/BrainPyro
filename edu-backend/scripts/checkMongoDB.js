import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

async function checkMongoDB() {
  try {
    console.log('🔍 Checking MongoDB...');
    console.log('📋 MongoDB URI:', process.env.MONGO_URI || 'mongodb://localhost:27017/edu_platform');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/edu_platform', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');
    
    // Get database
    const db = mongoose.connection.db;
    
    // List all databases
    const adminDb = mongoose.connection.getClient().db('admin');
    const dbList = await adminDb.admin().listDatabases();
    console.log('\n📋 Available databases:');
    dbList.databases.forEach(database => {
      console.log(`   - ${database.name} (${database.sizeOnDisk} bytes)`);
    });
    
    // List collections in current database
    const collections = await db.listCollections().toArray();
    console.log('\n📋 Collections in current database:');
    collections.forEach(collection => {
      console.log(`   - ${collection.name}`);
    });
    
    // Count documents in each collection
    for (const collection of collections) {
      const count = await db.collection(collection.name).countDocuments();
      console.log(`   📊 ${collection.name}: ${count} documents`);
      
      // Show first few documents if any
      if (count > 0) {
        const docs = await db.collection(collection.name).find({}).limit(3).toArray();
        console.log(`     First ${Math.min(3, count)} documents:`);
        docs.forEach((doc, index) => {
          console.log(`     ${index + 1}. ID: ${doc._id}, Type: ${typeof doc}`);
          console.log(`        Keys: ${Object.keys(doc).join(', ')}`);
        });
      }
    }
    
    // Try to find data in different collections
    const possibleCollections = ['users', 'courses', 'enrollments', 'tutorials'];
    console.log('\n🔍 Looking for data in common collections:');
    
    for (const collName of possibleCollections) {
      try {
        const collection = db.collection(collName);
        const count = await collection.countDocuments();
        console.log(`   ${collName}: ${count} documents`);
        
        if (count > 0) {
          const sample = await collection.findOne({});
          console.log(`     Sample: ${JSON.stringify(sample, null, 2).substring(0, 200)}...`);
        }
      } catch (err) {
        console.log(`   ${collName}: Collection not found`);
      }
    }
    
    await mongoose.disconnect();
    console.log('\n✅ Disconnected from MongoDB');
    
  } catch (error) {
    console.error('❌ Error checking MongoDB:', error);
    process.exit(1);
  }
}

checkMongoDB();