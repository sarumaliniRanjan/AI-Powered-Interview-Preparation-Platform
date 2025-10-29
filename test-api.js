const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testAPI() {
  console.log('🧪 Testing API endpoints...\n');

  try {
    // Test 1: Health check (if available)
    try {
      const health = await axios.get(`${BASE_URL}/health`);
      console.log('✅ Health check:', health.data.message);
    } catch (e) {
      console.log('⚠️  Health endpoint not available');
    }

    // Test 2: Get questions
    const questions = await axios.get(`${BASE_URL}/interview/questions?category=hr&limit=2`);
    console.log('✅ Questions endpoint:', questions.data.questions.length, 'questions received');

    // Test 3: Register user
    const registerData = {
      name: 'Test User API',
      email: `test${Date.now()}@example.com`,
      password: 'password123'
    };
    
    const register = await axios.post(`${BASE_URL}/auth/register`, registerData);
    console.log('✅ Registration:', register.data.user.name, 'registered successfully');
    
    const token = register.data.token;

    // Test 4: Get user profile
    const profile = await axios.get(`${BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Profile endpoint:', profile.data.user.name, 'profile retrieved');

    // Test 5: Login
    const login = await axios.post(`${BASE_URL}/auth/login`, {
      email: registerData.email,
      password: registerData.password
    });
    console.log('✅ Login:', login.data.user.name, 'logged in successfully');

    console.log('\n🎉 All API endpoints are working correctly!');
    console.log('✅ No 500 errors detected');
    
  } catch (error) {
    console.error('❌ API Test Failed:', error.response?.data || error.message);
  }
}

testAPI();