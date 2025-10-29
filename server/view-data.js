require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function viewData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-interview-platform');
    console.log('✅ Connected to MongoDB\n');
    
    const users = await User.find({});
    console.log(`📊 Total Users: ${users.length}\n`);
    
    users.forEach((user, index) => {
      console.log(`👤 User ${index + 1}:`);
      console.log(`   Name: ${user.name}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Created: ${user.createdAt}`);
      console.log(`   Total Interviews: ${user.totalInterviews}`);
      console.log(`   Average Score: ${user.averageScore}`);
      console.log(`   Interview History: ${user.interviewHistory.length} sessions`);
      console.log('   ---');
    });
    
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

viewData();