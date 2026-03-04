import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

dotenv.config();

async function testMySQL() {
  console.log('🧪 Testing MySQL setup...');
  
  try {
    // Test basic connection
    const connection = await mysql.createConnection({
      host: process.env.MYSQL_HOST || 'localhost',
      user: process.env.MYSQL_USERNAME || 'root',
      password: process.env.MYSQL_PASSWORD || '',
    });
    
    console.log('✅ MySQL connection successful');
    
    // Check if database exists
    const [databases] = await connection.execute('SHOW DATABASES');
    const dbName = process.env.MYSQL_DATABASE || 'edu_platform';
    const dbExists = databases.some(db => db.Database === dbName);
    
    if (dbExists) {
      console.log(`✅ Database "${dbName}" exists`);
    } else {
      console.log(`📝 Database "${dbName}" doesn't exist, creating...`);
      await connection.execute(`CREATE DATABASE ${dbName}`);
      console.log(`✅ Database "${dbName}" created`);
    }
    
    await connection.end();
    console.log('🎉 MySQL setup test passed!');
    
  } catch (error) {
    console.error('❌ MySQL test failed:', error.message);
    console.log('\n💡 Troubleshooting:');
    console.log('   1. Install MySQL: https://dev.mysql.com/downloads/installer/');
    console.log('   2. Start MySQL service');
    console.log('   3. Check if MySQL is running:');
    console.log('      - Windows: Open Services, find MySQL');
    console.log('      - Mac/Linux: sudo service mysql status');
    console.log('   4. Try connecting with: mysql -u root -p');
  }
}

testMySQL();