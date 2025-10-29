require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

const app = express();

// Connect to database (non-blocking)
connectDB().catch(err => {
  console.log('❌ DB connection failed, using fallback mode');
  console.log('Error:', err.message);
});

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));

// Minimal request logging
app.use((req, res, next) => {
  if (req.path !== '/api/health') {
    console.log(`${req.method} ${req.path}`);
  }
  next();
});

// Handle favicon requests first
app.get('/favicon.ico', (req, res) => {
  res.status(204).send();
});

app.get('*/favicon.ico', (req, res) => {
  res.status(204).send();
});

// Health check (before other routes)
app.get('/api/health', (req, res) => {
  try {
    const mongoose = require('mongoose');
    const dbStatus = mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected';
    
    res.json({ 
      message: 'AI Interview Platform API is running!',
      database: dbStatus,
      port: process.env.PORT || 9999,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Health check error:', error);
    res.status(500).json({ message: 'Health check failed', error: error.message });
  }
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/interview', require('./routes/interview'));



// Global error handler
app.use((error, req, res, next) => {
  console.error('🚨 GLOBAL ERROR HANDLER TRIGGERED:');
  console.error('📍 Path:', req.method, req.path);
  console.error('📦 Body:', req.body);
  console.error('🔍 Headers:', req.headers);
  console.error('❌ Error:', error.message);
  console.error('📚 Stack:', error.stack);
  
  // Don't send response if headers already sent
  if (res.headersSent) {
    return next(error);
  }
  
  res.status(500).json({
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong',
    path: req.path,
    method: req.method
  });
});

// 404 handler for API routes only
app.use('/api/*', (req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

// Handle all other non-API requests
app.use('*', (req, res) => {
  res.status(204).end();
});



const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`❌ Port ${PORT} is already in use`);
    console.log('💡 Kill existing processes: taskkill /F /IM node.exe');
    process.exit(1);
  } else {
    console.error('Server error:', err);
  }
});