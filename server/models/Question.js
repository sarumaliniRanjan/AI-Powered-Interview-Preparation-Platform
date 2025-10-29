const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  category: { type: String, enum: ['Technical', 'HR', 'Behavioral'], required: true },
  topic: { type: String, required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
  question: { type: String, required: true },
  type: { type: String, enum: ['theory', 'coding', 'system-design', 'debugging'], default: 'theory' },
  expectedKeywords: [String],
  sampleAnswer: String,
  codeTemplate: String,
  testCases: [{
    input: String,
    expectedOutput: String,
    description: String
  }],
  hints: [String],
  timeLimit: { type: Number, default: 300 },
  languages: [{ type: String, default: ['javascript'] }],
  tags: [String]
}, { timestamps: true });

module.exports = mongoose.model('Question', questionSchema);