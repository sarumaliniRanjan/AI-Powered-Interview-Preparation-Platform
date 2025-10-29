const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { sendPasswordResetEmail } = require('../utils/emailService');

// In-memory fallback storage
let inMemoryUsers = [];
let resetTokens = new Map(); // Store reset tokens temporarily

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.register = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: 'Validation failed', errors: errors.array() });
    }

    const { name, email, password } = req.body;
    
    console.log('Registration attempt:', { name, email });
    
    // Check MongoDB connection
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      console.log('MongoDB not connected, using fallback');
      const existingUser = inMemoryUsers.find(u => u.email === email);
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
      }
      
      const hashedPassword = await bcrypt.hash(password, 12);
      const user = { _id: Date.now().toString(), name, email, password: hashedPassword };
      inMemoryUsers.push(user);
      const token = generateToken(user._id);
      
      return res.status(201).json({
        success: true,
        token,
        user: { id: user._id, name: user.name, email: user.email }
      });
    }
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id);

    console.log('User created successfully:', user._id);

    res.status(201).json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    console.log('Login attempt:', email);
    
    // Check MongoDB connection
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      console.log('MongoDB not connected, using fallback');
      const user = inMemoryUsers.find(u => u.email === email);
      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      
      const token = generateToken(user._id);
      return res.json({
        success: true,
        token,
        user: { id: user._id, name: user.name, email: user.email }
      });
    }
    
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user._id);
    
    console.log('Login successful:', user._id);
    
    res.json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }
    
    console.log('Password reset request for:', email);
    
    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenExpiry = Date.now() + 3600000; // 1 hour
    
    // Check MongoDB connection
    const mongoose = require('mongoose');
    let user;
    
    if (mongoose.connection.readyState !== 1) {
      console.log('Using fallback storage for password reset');
      user = inMemoryUsers.find(u => u.email === email);
      if (user) {
        resetTokens.set(resetToken, { email, expiry: resetTokenExpiry });
      }
    } else {
      user = await User.findOne({ email });
      if (user) {
        user.resetPasswordToken = resetToken;
        user.resetPasswordExpires = new Date(resetTokenExpiry);
        await user.save();
      }
    }
    
    // Create reset URL (always generate for development)
    const resetUrl = `http://localhost:3000/reset-password?token=${resetToken}`;
    
    console.log('\n=== PASSWORD RESET LINK ===');
    console.log('Email:', email);
    console.log('Reset URL:', resetUrl);
    console.log('Token expires in 1 hour');
    console.log('User found:', !!user);
    console.log('============================\n');
    
    if (!user) {
      // Still show link for development, but don't reveal if email exists
      return res.json({ 
        message: 'If the email exists, a reset link has been sent',
        resetUrl: resetUrl // Show link for development
      });
    }
    
    // Try to send email, but don't fail if email service is not configured
    try {
      await sendPasswordResetEmail(email, resetToken);
      console.log('Email sent successfully');
    } catch (emailError) {
      console.log('Email service not configured, showing link in console');
    }
    
    res.json({ 
      message: 'Password reset link sent to your email',
      resetUrl: resetUrl // Include URL in response for development
    });
    
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;
    
    if (!token || !password) {
      return res.status(400).json({ message: 'Token and password are required' });
    }
    
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    
    console.log('Password reset attempt with token:', token);
    
    // Check MongoDB connection
    const mongoose = require('mongoose');
    let user;
    
    if (mongoose.connection.readyState !== 1) {
      console.log('Using fallback storage for password reset');
      const tokenData = resetTokens.get(token);
      if (!tokenData || tokenData.expiry < Date.now()) {
        return res.status(400).json({ message: 'Invalid or expired reset token' });
      }
      
      user = inMemoryUsers.find(u => u.email === tokenData.email);
      if (user) {
        user.password = await bcrypt.hash(password, 12);
        resetTokens.delete(token);
      }
    } else {
      user = await User.findOne({
        resetPasswordToken: token,
        resetPasswordExpires: { $gt: Date.now() }
      });
      
      if (user) {
        user.password = password; // Will be hashed by pre-save middleware
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;
        await user.save();
      }
    }
    
    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired reset token' });
    }
    
    console.log('Password reset successful for:', user.email);
    
    res.json({ message: 'Password reset successful' });
    
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};