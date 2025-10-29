require('dotenv').config();
const mongoose = require('mongoose');

const testConnection = async () => {
  console.log('🔍 Testing MongoDB Connection...');
  console.log('URI:', process.env.MONGODB_URI?.replace(/\/\/.*@/, '//***:***@'));
  
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000
    });
    
    console.log('✅ MongoDB Connected Successfully!');
    console.log('📊 Connection Details:');
    console.log('  - Host:', mongoose.connection.host);
    console.log('  - Database:', mongoose.connection.name);
    console.log('  - Ready State:', mongoose.connection.readyState);
    
    // Test creating a simple document
    const testSchema = new mongoose.Schema({ test: String });
    const TestModel = mongoose.model('Test', testSchema);
    
    const doc = new TestModel({ test: 'connection-test' });
    await doc.save();
    console.log('✅ Database Write Test: SUCCESS');
    
    await TestModel.deleteOne({ test: 'connection-test' });
    console.log('✅ Database Delete Test: SUCCESS');
    
    await mongoose.disconnect();
    console.log('✅ Connection Test Completed Successfully');
    
  } catch (error) {
    console.log('❌ MongoDB Connection Failed:');
    console.log('Error Type:', error.name);
    console.log('Error Message:', error.message);
    
    if (error.message.includes('authentication failed')) {
      console.log('\n💡 Authentication Fix:');
      console.log('1. Check username/password in connection string');
      console.log('2. Verify user exists in Database Access');
      console.log('3. Ensure user has correct permissions');
    }
    
    if (error.message.includes('ENOTFOUND')) {
      console.log('\n💡 DNS/Network Fix:');
      console.log('1. Check cluster URL is correct');
      console.log('2. Verify network access allows your IP');
      console.log('3. Try different network/VPN');
    }
  }
  
  process.exit(0);
};

testConnection();