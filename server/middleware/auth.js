const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  console.log('=== AUTH MIDDLEWARE DEBUG ===');
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    console.log('Token received:', token ? 'Yes' : 'No');
    
    if (!token) {
      console.log('No token provided');
      return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    console.log('Verifying token...');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Token decoded:', decoded);
    
    // Check if MongoDB is connected
    const mongoose = require('mongoose');
    console.log('DB connection state:', mongoose.connection.readyState);
    
    if (mongoose.connection.readyState === 1) {
      try {
        console.log('Looking up user in database...');
        const user = await User.findById(decoded.id).select('-password');
        if (!user) {
          console.log('User not found in database');
          return res.status(401).json({ message: 'Token is not valid.' });
        }
        console.log('User found:', user.email);
        req.user = user;
      } catch (dbError) {
        console.log('Database error, using fallback:', dbError.message);
        req.user = { _id: decoded.id, id: decoded.id };
      }
    } else {
      console.log('Database not connected, using token data');
      req.user = { _id: decoded.id, id: decoded.id };
    }
    
    console.log('Auth middleware completed successfully');
    next();
  } catch (error) {
    console.error('Auth middleware error:', error.message);
    res.status(401).json({ message: 'Token is not valid.' });
  }
};

module.exports = auth;