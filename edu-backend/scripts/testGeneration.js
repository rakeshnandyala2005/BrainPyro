import dotenv from 'dotenv';
dotenv.config();

async function testGeneration() {
  console.log('🧪 Testing tutorial generation...');
  
  try {
    // Test if server is running
    console.log('1. Testing server connection...');
    const testResponse = await fetch('http://localhost:5000/api/tutorials/test');
    const testData = await testResponse.json();
    console.log('✅ Server test:', testData);
    
    // Test generating one topic
    console.log('2. Testing topic generation...');
    const topicResponse = await fetch('http://localhost:5000/api/tutorials/python/topic/preface?force=true');
    const topicData = await topicResponse.json();
    console.log('✅ Topic generation:', topicData.success ? 'SUCCESS' : 'FAILED');
    
    if (topicData.success) {
      console.log(`📊 Content length: ${topicData.content?.length || 0} characters`);
    } else {
      console.log('❌ Error:', topicData.error);
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\n💡 Make sure:');
    console.log('   - Backend server is running (npm run dev)');
    console.log('   - Port 5000 is not blocked');
    console.log('   - MongoDB is running');
  }
}

testGeneration();