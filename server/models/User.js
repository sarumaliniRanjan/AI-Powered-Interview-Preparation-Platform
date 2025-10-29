const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const interviewHistorySchema = new mongoose.Schema({
  type: { type: String, enum: ['HR', 'Technical', 'Behavioral'], required: true },
  score: { type: Number, min: 0, max: 100 },
  feedback: String,
  duration: Number,
  date: { type: Date, default: Date.now }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  bio: { type: String, default: '' },
  profileImage: { type: String, default: '' },
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  interviewHistory: [interviewHistorySchema],
  totalInterviews: { type: Number, default: 0 },
  averageScore: { type: Number, default: 0 }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);