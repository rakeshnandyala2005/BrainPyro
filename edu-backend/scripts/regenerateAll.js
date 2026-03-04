import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

async function checkServerHealth(maxRetries = 5) {
  const BASE_URL = "http://localhost:5000/api/tutorials";
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      console.log(`🔍 Health check attempt ${i + 1}/${maxRetries}...`);
      const response = await fetch(`${BASE_URL}/test`);
      const data = await response.json();
      
      if (data.success) {
        console.log('✅ Server is healthy and responding');
        return true;
      }
    } catch (error) {
      console.log(`   Attempt ${i + 1} failed: ${error.message}`);
      if (i < maxRetries - 1) {
        console.log('   Retrying in 3 seconds...');
        await new Promise(resolve => setTimeout(resolve, 3000));
      }
    }
  }
  
  console.error('❌ Server health check failed after all retries');
  return false;
}

async function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function generateAllContent() {
  const LANGUAGE = "python";
  const BASE_URL = "http://localhost:5000/api/tutorials";
  
  console.log("🎯 Starting comprehensive content generation...");
  console.log("==============================================");
  
  // Import topics directly
  const { default: TOPICS_WITH_SUBTOPICS } = await import('../topics.js');
  
  console.log(`📝 Language: ${LANGUAGE}`);
  console.log(`📚 Total Topics: ${Object.keys(TOPICS_WITH_SUBTOPICS).length}`);
  
  const totalSubtopics = Object.values(TOPICS_WITH_SUBTOPICS).reduce(
    (acc, topic) => acc + (topic.subtopics?.length || 0), 0
  );
  console.log(`🔬 Total Subtopics: ${totalSubtopics}`);
  console.log("==============================================");
  
  // Verify server is running first
  console.log("\n🔍 Checking server health...");
  if (!await checkServerHealth()) {
    throw new Error("Server is not responding. Please make sure your backend is running on port 5000.");
  }
  
  let fullTutorialSuccess = false;
  let mainTopicSuccess = 0;
  let mainTopicFail = 0;
  let subtopicSuccess = 0;
  let subtopicFail = 0;
  
  // Generate full tutorial first
  console.log("\n1️⃣ Step 1: Generating full tutorial overview...");
  try {
    const url = `${BASE_URL}/${LANGUAGE}?force=true&t=${Date.now()}`;
    console.log(`📡 Requesting: ${url}`);
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.success) {
      console.log("✅ Full tutorial generated successfully");
      console.log(`📊 Content length: ${data.content?.length || 0} characters`);
      fullTutorialSuccess = true;
    } else {
      console.warn("⚠️ Full tutorial generation had issues:", data.error);
    }
  } catch (error) {
    console.error("❌ Error generating full tutorial:", error.message);
  }
  
  // Wait before next step
  await wait(2000);
  
  // Generate main topics
  console.log("\n2️⃣ Step 2: Generating main topics...");
  const topics = Object.keys(TOPICS_WITH_SUBTOPICS);
  
  for (const topic of topics) {
    console.log(`\n🔄 Generating main topic: ${topic}`);
    
    try {
      const url = `${BASE_URL}/${LANGUAGE}/topic/${topic}?force=true&t=${Date.now()}`;
      console.log(`📡 Requesting: ${url}`);
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.success && data.content) {
        console.log(`✅ Generated main topic: ${topic} (${data.content.length} chars)`);
        mainTopicSuccess++;
      } else {
        console.warn(`❌ Failed to generate topic: ${topic}`, data.error || 'Unknown error');
        mainTopicFail++;
      }
    } catch (error) {
      console.error(`❌ Error generating topic ${topic}:`, error.message);
      mainTopicFail++;
    }
    
    // Wait between API calls to avoid rate limiting
    console.log('   ⏳ Waiting 3 seconds before next request...');
    await wait(3000);
  }
  
  // Wait before next step
  await wait(2000);
  
  // Generate subtopics
  console.log("\n3️⃣ Step 3: Generating subtopics...");
  let processedSubtopics = 0;
  
  for (const [mainTopicSlug, mainTopicData] of Object.entries(TOPICS_WITH_SUBTOPICS)) {
    console.log(`\n📖 Processing subtopics for: ${mainTopicData.name}`);
    
    if (!mainTopicData.subtopics || mainTopicData.subtopics.length === 0) {
      console.log("⏩ No subtopics found, skipping...");
      continue;
    }
    
    for (const subtopic of mainTopicData.subtopics) {
      processedSubtopics++;
      console.log(`   🔄 Generating subtopic: ${subtopic.name}`);
      
      try {
        const url = `${BASE_URL}/${LANGUAGE}/subtopic/${mainTopicSlug}/${subtopic.slug}?force=true&t=${Date.now()}`;
        console.log(`   📡 Requesting: ${url}`);
        
        const response = await fetch(url);
        const data = await response.json();

        if (data.success && data.content) {
          console.log(`   ✅ Generated subtopic: ${subtopic.name} (${data.content.length} chars)`);
          subtopicSuccess++;
        } else {
          console.warn(`   ❌ Failed to generate subtopic: ${subtopic.name}`, data.error || 'Unknown error');
          subtopicFail++;
        }
      } catch (error) {
        console.error(`   ❌ Error generating subtopic ${subtopic.name}:`, error.message);
        subtopicFail++;
      }
      
      // Wait between API calls
      console.log('   ⏳ Waiting 2.5 seconds before next subtopic...');
      await wait(2500);
    }
    
    // Wait between main topics
    if (mainTopicData.subtopics.length > 0) {
      console.log('   ⏳ Waiting 2 seconds before next main topic...');
      await wait(2000);
    }
  }
  
  // Final summary
  console.log("\n🎉 ALL DONE! Content generation completed.");
  console.log("==============================================");
  console.log("📊 FINAL SUMMARY:");
  console.log(`   ✅ Full Tutorial: ${fullTutorialSuccess ? 'SUCCESS' : 'HAD ISSUES'}`);
  console.log(`   ✅ Main Topics: ${mainTopicSuccess}/${topics.length} successful`);
  console.log(`   ✅ Subtopics: ${subtopicSuccess}/${processedSubtopics} successful`);
  console.log("==============================================");
  console.log("✨ Your tutorial should now have:");
  console.log("   - Full tutorial overview page");
  console.log("   - All main topic pages"); 
  console.log("   - All subtopic pages");
  console.log(`\n🚀 You can now visit: http://localhost:3000/tutorial/${LANGUAGE}`);
  
  return {
    fullTutorial: fullTutorialSuccess,
    mainTopics: { successCount: mainTopicSuccess, failCount: mainTopicFail },
    subtopics: { successCount: subtopicSuccess, failCount: subtopicFail }
  };
}

async function regenerateAll() {
  try {
    console.log("🔄 Starting complete regeneration...");
    console.log("=====================================");
    
    // Step 1: Clear all content
    console.log("🗑️ Step 1: Clearing existing content...");
    
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/edu_platform', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');
    
    // Import Tutorial model
    const { default: Tutorial } = await import('../models/Tutorial.js');
    
    // Delete all tutorials
    const deleteResult = await Tutorial.deleteMany({});
    console.log(`🗑️ Deleted ${deleteResult.deletedCount} tutorial documents`);
    
    // Drop the collection completely
    try {
      await mongoose.connection.db.collection('tutorials').drop();
      console.log('🗑️ Dropped tutorials collection completely');
    } catch (dropError) {
      console.log('ℹ️ Collection might not exist or already dropped, continuing...');
    }
    
    await mongoose.disconnect();
    console.log('✅ Disconnected from MongoDB');
    
    // Step 2: Wait for complete disconnect
    console.log("⏳ Step 2: Waiting for cleanup to complete...");
    await wait(2000);
    
    // Step 3: Generate content
    console.log("🚀 Step 3: Starting content generation...");
    await generateAllContent();
    
    console.log("🎉 Complete regeneration finished successfully!");
    
  } catch (error) {
    console.error('❌ Error during regeneration:', error.message);
    console.log('\n💡 TROUBLESHOOTING:');
    console.log('   1. Make sure your backend server is running: npm run dev');
    console.log('   2. Check if port 5000 is available');
    console.log('   3. Verify your OpenAI API key in .env file');
    console.log('   4. Check if MongoDB is running');
    process.exit(1);
  }
}

// Handle command line execution
if (import.meta.url === `file://${process.argv[1]}`.replace(/\\/g, '/')) {
  console.log('🚀 Starting regenerateAll script...');
  regenerateAll().catch(error => {
    console.error('💥 Fatal error:', error.message);
    process.exit(1);
  });
}

export default regenerateAll;