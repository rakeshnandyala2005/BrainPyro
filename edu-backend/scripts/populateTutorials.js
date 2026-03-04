import fetch from "node-fetch";
import TOPICS_WITH_SUBTOPICS from "../topics.js";

const TOPICS = Object.keys(TOPICS_WITH_SUBTOPICS);

(async () => {
  console.log("🚀 Starting tutorial population...");
  
  // First, trigger the full tutorial generation
  try {
    console.log("🔄 Generating full tutorial...");
    const fullRes = await fetch('http://localhost:5000/api/tutorials/python');
    const fullData = await fullRes.json();
    
    if (fullData.success) {
      console.log("✅ Full tutorial generated successfully");
    } else {
      console.warn("⚠️ Full tutorial generation had issues:", fullData.error);
    }
  } catch (err) {
    console.error("❌ Error generating full tutorial:", err.message);
  }

  // Then populate individual topics
  for (const topic of TOPICS) {
    console.log(`\n📚 Requesting tutorial topic: ${topic}`);

    try {
      // Use the correct endpoint format
      const res = await fetch(`http://localhost:5000/api/tutorials/python/topic/${topic}`);
      
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${await res.text()}`);
      }
      
      const data = await res.json();

      if (data.success && data.content) {
        console.log(`✅ Saved topic: ${topic} (length: ${data.content.length})`);
      } else {
        console.warn(`❌ Failed to get topic: ${topic}`, data.error || data);
      }
    } catch (err) {
      console.error(`Request error for topic ${topic}:`, err.message || err);
    }
    
    // Wait between API calls to avoid rate limiting
    await new Promise(r => setTimeout(r, 3000));
  }
  
  console.log("\n🎉 Done populating all tutorial topics.");
})();