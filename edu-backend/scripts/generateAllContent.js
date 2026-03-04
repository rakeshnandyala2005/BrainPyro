import fetch from "node-fetch";
import TOPICS_WITH_SUBTOPICS from "../topics.js";

const LANGUAGE = "python";
const BASE_URL = "http://localhost:5000/api/tutorials";

async function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Health check function with retry
export async function checkServerHealth(maxRetries = 5) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      console.log(`🔍 Health check attempt ${i + 1}/${maxRetries}...`);
      const res = await fetch(`${BASE_URL}/test`, { timeout: 5000 });
      const data = await res.json();
      
      if (data.success) {
        console.log('✅ Server is healthy and responding');
        return true;
      }
    } catch (error) {
      console.log(`   Attempt ${i + 1} failed: ${error.message}`);
      if (i < maxRetries - 1) {
        console.log('   Retrying in 3 seconds...');
        await wait(3000);
      }
    }
  }
  
  console.error('❌ Server health check failed after all retries');
  return false;
}

// Enhanced fetch with better error handling
async function fetchWithRetry(url, maxRetries = 3) {
  let lastError;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      console.log(`   📡 Request attempt ${i + 1}/${maxRetries}: ${url}`);
      const res = await fetch(url, { 
        timeout: 30000,
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`HTTP ${res.status}: ${errorText}`);
      }
      
      const data = await res.json();
      return data;
      
    } catch (error) {
      lastError = error;
      console.log(`   ❌ Attempt ${i + 1} failed: ${error.message}`);
      
      if (i < maxRetries - 1) {
        const waitTime = 5000 * (i + 1); // Exponential backoff: 5s, 10s, 15s
        console.log(`   ⏳ Retrying in ${waitTime/1000} seconds...`);
        await wait(waitTime);
      }
    }
  }
  
  throw lastError;
}

export async function generateFullTutorial() {
  console.log("🚀 Starting FULL tutorial generation...");
  
  try {
    const url = `${BASE_URL}/${LANGUAGE}?force=true&t=${Date.now()}`;
    console.log(`📡 Requesting: ${url}`);
    
    const data = await fetchWithRetry(url);
    
    if (data.success) {
      console.log("✅ Full tutorial generated successfully");
      console.log(`📊 Content length: ${data.content?.length || 0} characters`);
      return true;
    } else {
      console.warn("⚠️ Full tutorial generation had issues:", data.error);
      return false;
    }
  } catch (err) {
    console.error("❌ Error generating full tutorial:", err.message);
    return false;
  }
}

export async function generateMainTopics() {
  console.log("\n📚 Generating main topics...");
  const topics = Object.keys(TOPICS_WITH_SUBTOPICS);
  
  let successCount = 0;
  let failCount = 0;
  
  for (const topic of topics) {
    console.log(`\n🔄 Generating main topic: ${topic}`);
    
    try {
      const url = `${BASE_URL}/${LANGUAGE}/topic/${topic}?force=true&t=${Date.now()}`;
      
      const data = await fetchWithRetry(url);

      if (data.success && data.content) {
        console.log(`✅ Generated main topic: ${topic} (${data.content.length} chars)`);
        successCount++;
      } else {
        console.warn(`❌ Failed to generate topic: ${topic}`, data.error || 'Unknown error');
        failCount++;
      }
    } catch (err) {
      console.error(`❌ Error generating topic ${topic}:`, err.message);
      failCount++;
    }
    
    // Wait between API calls to avoid rate limiting
    console.log('   ⏳ Waiting 3 seconds before next request...');
    await wait(3000);
  }
  
  console.log(`\n📊 Main Topics Summary: ${successCount} successful, ${failCount} failed`);
  return { successCount, failCount };
}

export async function generateAllSubtopics() {
  console.log("\n🔬 Generating all subtopics...");
  
  let successCount = 0;
  let failCount = 0;
  let totalSubtopics = 0;
  
  for (const [mainTopicSlug, mainTopicData] of Object.entries(TOPICS_WITH_SUBTOPICS)) {
    console.log(`\n📖 Processing subtopics for: ${mainTopicData.name}`);
    
    if (!mainTopicData.subtopics || mainTopicData.subtopics.length === 0) {
      console.log("⏩ No subtopics found, skipping...");
      continue;
    }
    
    totalSubtopics += mainTopicData.subtopics.length;
    
    for (const subtopic of mainTopicData.subtopics) {
      console.log(`   🔄 Generating subtopic: ${subtopic.name}`);
      
      try {
        const url = `${BASE_URL}/${LANGUAGE}/subtopic/${mainTopicSlug}/${subtopic.slug}?force=true&t=${Date.now()}`;
        
        const data = await fetchWithRetry(url);

        if (data.success && data.content) {
          console.log(`   ✅ Generated subtopic: ${subtopic.name} (${data.content.length} chars)`);
          successCount++;
        } else {
          console.warn(`   ❌ Failed to generate subtopic: ${subtopic.name}`, data.error || 'Unknown error');
          failCount++;
        }
      } catch (err) {
        console.error(`   ❌ Error generating subtopic ${subtopic.name}:`, err.message);
        failCount++;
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
  
  console.log(`\n📊 Subtopics Summary: ${successCount}/${totalSubtopics} successful, ${failCount} failed`);
  return { successCount, failCount, total: totalSubtopics };
}

export async function generateAllContent() {
  console.log("🎯 Starting comprehensive content generation...");
  console.log("==============================================");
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
  
  // Step 1: Generate full tutorial (main page)
  console.log("\n1️⃣ Step 1: Generating full tutorial overview...");
  const fullTutorialSuccess = await generateFullTutorial();
  
  if (!fullTutorialSuccess) {
    console.warn("⚠️ Full tutorial generation had issues, but continuing...");
  }
  
  // Step 2: Generate all main topics
  console.log("\n2️⃣ Step 2: Generating main topics...");
  const mainTopicsResult = await generateMainTopics();
  
  // Step 3: Generate all subtopics
  console.log("\n3️⃣ Step 3: Generating subtopics...");
  const subtopicsResult = await generateAllSubtopics();
  
  // Final summary
  console.log("\n🎉 ALL DONE! Content generation completed.");
  console.log("==============================================");
  console.log("📊 FINAL SUMMARY:");
  console.log(`   ✅ Full Tutorial: ${fullTutorialSuccess ? 'SUCCESS' : 'HAD ISSUES'}`);
  console.log(`   ✅ Main Topics: ${mainTopicsResult.successCount}/${Object.keys(TOPICS_WITH_SUBTOPICS).length} successful`);
  console.log(`   ✅ Subtopics: ${subtopicsResult.successCount}/${subtopicsResult.total} successful`);
  console.log("==============================================");
  console.log("✨ Your tutorial should now have:");
  console.log("   - Full tutorial overview page");
  console.log("   - All main topic pages"); 
  console.log("   - All subtopic pages");
  console.log(`\n🚀 You can now visit: http://localhost:3000/tutorial/${LANGUAGE}`);
  
  return {
    fullTutorial: fullTutorialSuccess,
    mainTopics: mainTopicsResult,
    subtopics: subtopicsResult
  };
}

// Allow running directly
if (import.meta.url === `file://${process.argv[1]}`.replace(/\\/g, '/')) {
  console.log('🚀 Starting generateAllContent script directly...');
  generateAllContent().catch(error => {
    console.error('💥 Script failed:', error.message);
    console.log('\n💡 Make sure:');
    console.log('   1. Backend server is running: npm run dev');
    console.log('   2. MongoDB is running');
    console.log('   3. OpenAI API key is valid');
    process.exit(1);
  });
}