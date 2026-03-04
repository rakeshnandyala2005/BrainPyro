import dotenv from 'dotenv';
dotenv.config();

const BASE_URL = "http://localhost:5000/api/tutorials";
const LANGUAGE = "python";

// List of endpoints to generate
const ENDPOINTS = [
  `${BASE_URL}/${LANGUAGE}?force=true`,
  `${BASE_URL}/${LANGUAGE}/topic/preface?force=true`,
  `${BASE_URL}/${LANGUAGE}/topic/getting-started?force=true`,
  `${BASE_URL}/${LANGUAGE}/subtopic/preface/about-this-manual?force=true`,
  `${BASE_URL}/${LANGUAGE}/subtopic/preface/what-is-python?force=true`,
  `${BASE_URL}/${LANGUAGE}/subtopic/preface/history-and-evolution-of-python?force=true`,
  `${BASE_URL}/${LANGUAGE}/subtopic/preface/how-to-use-this-documentation?force=true`,
  `${BASE_URL}/${LANGUAGE}/subtopic/getting-started/installing-python-windows-macos-linux?force=true`,
  `${BASE_URL}/${LANGUAGE}/subtopic/getting-started/understanding-the-python-interpreter?force=true`,
  `${BASE_URL}/${LANGUAGE}/subtopic/getting-started/running-python-scripts?force=true`,
  `${BASE_URL}/${LANGUAGE}/subtopic/getting-started/idle-and-basic-editors?force=true`,
  `${BASE_URL}/${LANGUAGE}/subtopic/getting-started/first-python-program-print-hello-world?force=true`,
  `${BASE_URL}/${LANGUAGE}/subtopic/getting-started/using-python-interactive-shell-repl?force=true`,
];

async function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function generateBatch() {
  console.log('🚀 Starting batch generation...');
  console.log(`📝 Generating ${ENDPOINTS.length} endpoints`);
  
  let successCount = 0;
  let failCount = 0;
  
  for (let i = 0; i < ENDPOINTS.length; i++) {
    const endpoint = ENDPOINTS[i];
    const name = endpoint.split('/').pop().split('?')[0];
    
    console.log(`\n${i + 1}/${ENDPOINTS.length}: Generating ${name}`);
    
    try {
      const response = await fetch(endpoint);
      const data = await response.json();
      
      if (data.success) {
        console.log(`✅ SUCCESS: ${name} (${data.content?.length || 0} chars)`);
        successCount++;
      } else {
        console.log(`❌ FAILED: ${name} - ${data.error}`);
        failCount++;
      }
    } catch (error) {
      console.log(`💥 ERROR: ${name} - ${error.message}`);
      failCount++;
    }
    
    // Wait between requests
    if (i < ENDPOINTS.length - 1) {
      console.log('⏳ Waiting 3 seconds...');
      await wait(3000);
    }
  }
  
  console.log('\n🎉 BATCH GENERATION COMPLETE!');
  console.log(`📊 Results: ${successCount} successful, ${failCount} failed`);
  console.log(`🚀 Visit: http://localhost:3000/tutorial/${LANGUAGE}`);
}

generateBatch().catch(console.error);