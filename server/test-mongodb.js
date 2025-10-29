const mongoose = require('mongoose');
require('dotenv').config();

const testConnection = async () => {
  console.log('🔍 Testing MongoDB connection...');
  console.log('📍 MongoDB URI:', process.env.MONGODB_URI ? 'Set' : 'Not set');
  
  if (!process.env.MONGODB_URI || process.env.MONGODB_URI.includes('username:password')) {
    console.log('❌ MongoDB URI not properly configured');
    console.log('📝 Please update your .env file with a valid MongoDB connection string');
    console.log('💡 You can use MongoDB Atlas (free) or local MongoDB');
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    
    console.log('✅ MongoDB connection successful!');
    console.log('🏠 Connected to:', mongoose.connection.host);
    console.log('📊 Database:', mongoose.connection.name);
    
    // Test basic operations
    const testCollection = mongoose.connection.db.collection('test');
    await testCollection.insertOne({ test: 'connection', timestamp: new Date() });
    console.log('✅ Write test successful');
    
    const doc = await testCollection.findOne({ test: 'connection' });
    console.log('✅ Read test successful');
    
    await testCollection.deleteOne({ test: 'connection' });
    console.log('✅ Delete test successful');
    
  } catch (error) {
    console.log('❌ MongoDB connection failed:');
    console.log('🔍 Error:', error.message);
    
    if (error.message.includes('authentication failed')) {
      console.log('💡 Check your username and password');
    } else if (error.message.includes('ENOTFOUND')) {
      console.log('💡 Check your connection string and network');
    } else if (error.message.includes('timeout')) {
      console.log('💡 Check your IP whitelist in MongoDB Atlas');
    }
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

testConnection();