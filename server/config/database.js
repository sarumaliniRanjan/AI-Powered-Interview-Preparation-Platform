const mongoose = require('mongoose');

const connectDB = async () => {
  if (process.env.SKIP_DB_CONNECT === 'true') {
    console.log('⚡ Fast mode: Skipping MongoDB');
    return;
  }
  
  try {
    mongoose.set('strictQuery', false);
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-interview-platform', {
      serverSelectionTimeoutMS: 1000,
      connectTimeoutMS: 1000
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log('⚡ Using fallback storage');
  }
};

module.exports = connectDB;