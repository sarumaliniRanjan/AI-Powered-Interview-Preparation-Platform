const express = require('express');
const { body } = require('express-validator');
const { register, login, forgotPassword, resetPassword } = require('../controllers/authController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/register', [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], register);

router.post('/login', [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').exists().withMessage('Password is required')
], login);

router.get('/me', auth, async (req, res) => {
  console.log('=== /ME ENDPOINT DEBUG ===');
  console.log('Request received');
  console.log('Headers:', req.headers.authorization);
  
  try {
    console.log('User from middleware:', req.user);
    if (!req.user) {
      console.log('No user found, returning 401');
      return res.status(401).json({ message: 'User not found' });
    }
    console.log('Sending user data');
    res.json({ user: req.user });
  } catch (error) {
    console.error('Get user error:', error.message);
    console.error('Stack:', error.stack);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.post('/forgot-password', [
  body('email').isEmail().withMessage('Please provide a valid email')
], forgotPassword);

router.post('/reset-password', [
  body('token').notEmpty().withMessage('Reset token is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], resetPassword);

router.put('/profile', auth, async (req, res) => {
  try {
    const { name, email, bio, profileImage } = req.body;
    const userId = req.user.id;
    
    const User = require('../models/User');
    const user = await User.findByIdAndUpdate(
      userId,
      { name, email, bio, profileImage },
      { new: true, select: '-password' }
    );
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json({ message: 'Profile updated successfully', user });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;