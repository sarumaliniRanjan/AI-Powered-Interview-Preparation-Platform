const Question = require('../models/Question');
const User = require('../models/User');
const { evaluateAnswer: aiEvaluateAnswer } = require('../utils/aiService');
const CodeExecutor = require('../utils/codeExecutor');

const fallbackQuestions = {
  behavioral: [
    { _id: '1', question: 'Tell me about a time when you had to work under pressure.', category: 'behavioral', difficulty: 'medium' },
    { _id: '2', question: 'Describe a situation where you had to work with a difficult team member.', category: 'behavioral', difficulty: 'medium' },
    { _id: '3', question: 'Give me an example of a goal you reached and tell me how you achieved it.', category: 'behavioral', difficulty: 'easy' },
    { _id: '4', question: 'Tell me about a time you made a mistake. How did you handle it?', category: 'behavioral', difficulty: 'medium' },
    { _id: '5', question: 'Describe a time when you had to learn something new quickly.', category: 'behavioral', difficulty: 'hard' }
  ],
  hr: [
    { _id: '6', question: 'Why do you want to work for our company?', category: 'hr', difficulty: 'easy' },
    { _id: '7', question: 'What are your greatest strengths and weaknesses?', category: 'hr', difficulty: 'medium' },
    { _id: '8', question: 'Where do you see yourself in 5 years?', category: 'hr', difficulty: 'easy' },
    { _id: '9', question: 'Why are you leaving your current job?', category: 'hr', difficulty: 'medium' },
    { _id: '10', question: 'What motivates you?', category: 'hr', difficulty: 'easy' }
  ],
  technical: [
    // Coding Challenges - Easy
    { 
      _id: '20', 
      question: 'Two Sum: Find two numbers in an array that add up to a target sum', 
      category: 'technical', 
      difficulty: 'easy', 
      type: 'coding', 
      topic: 'Arrays',
      codeTemplate: 'function twoSum(nums, target) {\n  // Your code here\n}',
      testCases: [
        { input: '[2,7,11,15], 9', expectedOutput: '[0,1]', description: 'Basic case: 2 + 7 = 9' },
        { input: '[3,2,4], 6', expectedOutput: '[1,2]', description: 'Different indices: 2 + 4 = 6' }
      ],
      hints: ['Use a hash map to store seen numbers', 'Check if target - current exists in map']
    },
    { 
      _id: '21', 
      question: 'Reverse String: Write a function that reverses a string', 
      category: 'technical', 
      difficulty: 'easy', 
      type: 'coding', 
      topic: 'Strings',
      codeTemplate: 'function reverseString(s) {\n  // Your code here\n}',
      testCases: [
        { input: '"hello"', expectedOutput: '"olleh"', description: 'Simple reverse' },
        { input: '"world"', expectedOutput: '"dlrow"', description: 'Another test' }
      ],
      hints: ['Use two pointers approach', 'Swap characters from both ends']
    },
    { 
      _id: '22', 
      question: 'FizzBuzz: Return array with "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both', 
      category: 'technical', 
      difficulty: 'easy', 
      type: 'coding', 
      topic: 'Logic',
      codeTemplate: 'function fizzBuzz(n) {\n  // Return array of results for 1 to n\n}',
      testCases: [
        { input: '5', expectedOutput: '["1","2","Fizz","4","Buzz"]', description: 'First 5 numbers' }
      ],
      hints: ['Check divisibility by 15 first', 'Use modulo operator %']
    },
    
    // Coding Challenges - Medium
    { 
      _id: '30', 
      question: 'Valid Parentheses: Check if brackets are properly balanced', 
      category: 'technical', 
      difficulty: 'medium', 
      type: 'coding', 
      topic: 'Stack',
      codeTemplate: 'function isValid(s) {\n  // Your code here\n}',
      testCases: [
        { input: '"()[]{}"', expectedOutput: 'true', description: 'All types balanced' },
        { input: '"([)]"', expectedOutput: 'false', description: 'Incorrectly nested' }
      ],
      hints: ['Use a stack data structure', 'Push opening brackets, pop for closing']
    },
    { 
      _id: '31', 
      question: 'Maximum Subarray: Find the contiguous subarray with the largest sum', 
      category: 'technical', 
      difficulty: 'medium', 
      type: 'coding', 
      topic: 'Arrays',
      codeTemplate: 'function maxSubArray(nums) {\n  // Your code here\n}',
      testCases: [
        { input: '[-2,1,-3,4,-1,2,1,-5,4]', expectedOutput: '6', description: 'Subarray [4,-1,2,1] has sum 6' }
      ],
      hints: ['Use Kadane\'s algorithm', 'Track current and maximum sum']
    }
  ]
};

exports.getQuestions = async (req, res) => {
  try {
    const { category, difficulty, limit = 5, type } = req.query;
    
    // Ensure we get the right category questions
    const categoryKey = category.toLowerCase();
    let questions = fallbackQuestions[categoryKey] || [];
    
    if (questions.length === 0) {
      return res.status(404).json({ message: `No questions found for category: ${category}` });
    }
    
    if (difficulty) {
      questions = questions.filter(q => q.difficulty === difficulty);
    }
    
    if (type) {
      questions = questions.filter(q => q.type === type);
    }
    
    if (categoryKey === 'technical') {
      questions = ensureTechnicalDiversity(questions, parseInt(limit));
    } else {
      questions = shuffleArray(questions).slice(0, parseInt(limit));
    }
    
    res.json({ success: true, questions });
  } catch (error) {
    console.error('Questions error:', error);
    res.status(500).json({ message: 'Failed to load questions' });
  }
};

exports.runCode = async (req, res) => {
  try {
    const { code, language, testCases } = req.body;
    
    if (!code || !testCases) {
      return res.status(400).json({ message: 'Code and test cases required' });
    }
    
    const results = await CodeExecutor.executeCode(code, language, testCases);
    
    res.json({ success: true, results });
  } catch (error) {
    console.error('Code execution error:', error);
    res.status(500).json({ message: 'Code execution failed', error: error.message });
  }
};

function ensureTechnicalDiversity(questions, limit) {
  // Since we only have coding questions now, just shuffle and return
  const shuffled = shuffleArray(questions);
  return shuffled.slice(0, Math.min(limit, shuffled.length));
}

function selectByDifficulty(questions, difficulty, count) {
  const filtered = questions.filter(q => q.difficulty === difficulty);
  return shuffleArray(filtered).slice(0, count);
}

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

exports.getUserStats = async (req, res) => {
  try {
    const userId = req.user?.id;
    
    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }
    
    // Check MongoDB connection
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      return res.json({ 
        totalInterviews: 0,
        averageScore: 0,
        bestCategory: '-',
        recentInterviews: []
      });
    }
    
    const User = require('../models/User');
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Calculate best category
    const categoryScores = {};
    user.interviewHistory.forEach(interview => {
      if (!categoryScores[interview.type]) {
        categoryScores[interview.type] = { total: 0, count: 0 };
      }
      categoryScores[interview.type].total += interview.score;
      categoryScores[interview.type].count += 1;
    });
    
    let bestCategory = '-';
    let bestScore = 0;
    Object.keys(categoryScores).forEach(category => {
      const avgScore = categoryScores[category].total / categoryScores[category].count;
      if (avgScore > bestScore) {
        bestScore = avgScore;
        bestCategory = category;
      }
    });
    
    res.json({
      totalInterviews: user.totalInterviews || 0,
      averageScore: user.averageScore || 0,
      bestCategory,
      recentInterviews: user.interviewHistory.slice(-5).reverse()
    });
    
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({ message: 'Failed to get user stats' });
  }
};

exports.saveInterviewResults = async (req, res) => {
  try {
    const { results, category, totalQuestions, averageScore, totalDuration } = req.body;
    const userId = req.user?.id;
    
    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }
    
    console.log('Saving interview results for user:', userId);
    
    // Check MongoDB connection
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      console.log('MongoDB not connected, using fallback storage');
      return res.json({ success: true, message: 'Interview completed successfully!' });
    }
    
    const User = require('../models/User');
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Add interview to history
    const interviewRecord = {
      type: category,
      score: Math.round(averageScore),
      feedback: `Completed ${totalQuestions} questions with ${Math.round(averageScore)}% average score`,
      duration: totalDuration,
      date: new Date()
    };
    
    user.interviewHistory.push(interviewRecord);
    user.totalInterviews = user.interviewHistory.length;
    
    // Calculate new average score
    const totalScore = user.interviewHistory.reduce((sum, interview) => sum + interview.score, 0);
    user.averageScore = Math.round(totalScore / user.interviewHistory.length);
    
    await user.save();
    
    console.log('Interview results saved successfully');
    
    res.json({ 
      success: true, 
      message: 'Interview completed successfully!',
      stats: {
        totalInterviews: user.totalInterviews,
        averageScore: user.averageScore
      }
    });
    
  } catch (error) {
    console.error('Save interview results error:', error);
    res.status(500).json({ message: 'Failed to save interview results' });
  }
};

exports.evaluateAnswer = async (req, res) => {
  try {
    const { answer, category, question, duration, questionType, codeResults } = req.body;
    
    if (!answer || answer.trim().length === 0) {
      return res.status(400).json({ message: 'Answer is required' });
    }
    
    let evaluation;
    try {
      if (questionType === 'coding' && codeResults) {
        evaluation = await evaluateCodingAnswer(question, answer, codeResults, duration);
      } else {
        evaluation = await aiEvaluateAnswer(question, answer, category);
      }
    } catch (aiError) {
      console.log('AI evaluation failed, using fallback:', aiError.message);
      evaluation = generateEvaluation(answer, category, question, duration, questionType, codeResults);
    }
    
    res.json({ success: true, evaluation });
  } catch (error) {
    console.error('Evaluation error:', error);
    res.status(500).json({ message: 'Evaluation failed' });
  }
};

async function evaluateCodingAnswer(question, answer, codeResults, duration) {
  const passedTests = codeResults.filter(r => r.passed).length;
  const totalTests = codeResults.length;
  const passRate = totalTests > 0 ? (passedTests / totalTests) * 100 : 0;
  
  let baseScore = Math.round(passRate * 0.7); // 70% weight for test results
  
  // Code quality analysis
  const codeQuality = analyzeCodeQuality(answer);
  baseScore += codeQuality.score;
  
  // Time efficiency
  if (duration < 300) baseScore += 10; // Bonus for quick solution
  else if (duration > 900) baseScore -= 5; // Penalty for very slow
  
  baseScore = Math.min(Math.max(baseScore, 0), 100);
  
  const strengths = [];
  const improvements = [];
  
  if (passRate === 100) strengths.push('All test cases passed');
  else if (passRate >= 70) strengths.push('Most test cases passed');
  else improvements.push('Focus on edge cases and correctness');
  
  strengths.push(...codeQuality.strengths);
  improvements.push(...codeQuality.improvements);
  
  return {
    score: baseScore,
    feedback: `Code solution achieved ${passRate.toFixed(0)}% test pass rate. ${codeQuality.feedback}`,
    strengths: strengths.slice(0, 4),
    improvements: improvements.slice(0, 4),
    testResults: { passed: passedTests, total: totalTests }
  };
}

function analyzeCodeQuality(code) {
  const strengths = [];
  const improvements = [];
  let score = 0;
  
  // Check for good practices
  if (code.includes('const ') || code.includes('let ')) {
    strengths.push('Uses modern variable declarations');
    score += 5;
  }
  
  if (code.includes('//') || code.includes('/*')) {
    strengths.push('Includes code comments');
    score += 5;
  }
  
  if (code.match(/function\s+\w+|\w+\s*=>|\w+\s*:\s*function/)) {
    strengths.push('Well-structured function definition');
    score += 5;
  }
  
  // Check for potential issues
  if (code.includes('var ')) {
    improvements.push('Consider using let/const instead of var');
  }
  
  if (!code.includes('return')) {
    improvements.push('Ensure function returns expected value');
  }
  
  if (code.length < 50) {
    improvements.push('Solution might be too simplistic');
  }
  
  return {
    score: Math.min(score, 20),
    strengths,
    improvements,
    feedback: 'Code structure and style analysis completed.'
  };
}

function generateEvaluation(answer, category, question, duration, questionType, codeResults) {
  // Check relevance first
  const relevanceCheck = checkAnswerRelevance(question, answer, category);
  if (!relevanceCheck.relevant) {
    return {
      score: 0,
      feedback: relevanceCheck.feedback,
      strengths: [],
      improvements: relevanceCheck.improvements
    };
  }
  
  if (questionType === 'coding' && codeResults) {
    return evaluateCodingAnswer(question, answer, codeResults, duration);
  }
  
  const wordCount = answer.split(' ').filter(word => word.length > 0).length;
  const lowerAnswer = answer.toLowerCase();
  const sentences = answer.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
  
  let baseScore = 60; // Start lower for more realistic scoring
  let feedback = '';
  let strengths = [];
  let improvements = [];
  
  // Detailed word count analysis
  if (wordCount >= 150) {
    baseScore += 15;
    strengths.push('Comprehensive and detailed response');
  } else if (wordCount >= 100) {
    baseScore += 10;
    strengths.push('Good level of detail provided');
  } else if (wordCount >= 60) {
    baseScore += 5;
    strengths.push('Adequate response length');
  } else if (wordCount >= 30) {
    baseScore -= 5;
    improvements.push('Provide more detailed explanations and examples');
  } else {
    baseScore -= 15;
    improvements.push('Response is too brief - expand significantly with details and examples');
  }
  
  // Structure analysis
  if (sentences >= 5) {
    baseScore += 5;
    strengths.push('Well-structured response with multiple points');
  } else if (sentences <= 2) {
    improvements.push('Break down your response into multiple clear points');
  }
  
  // Time management analysis
  if (duration < 45) {
    baseScore -= 8;
    improvements.push('Take more time to think through and elaborate your response');
  } else if (duration > 300) {
    improvements.push('Practice organizing thoughts more quickly');
  } else if (duration >= 120 && duration <= 240) {
    baseScore += 5;
    strengths.push('Good time management and thoughtful response');
  }
  
  const categoryLower = category.toLowerCase();
  
  // Category-specific evaluation
  switch (categoryLower) {
    case 'technical':
      baseScore = evaluateAdvancedTechnicalResponse(lowerAnswer, question, baseScore, strengths, improvements, wordCount);
      feedback = generateTechnicalFeedback(strengths, improvements, wordCount);
      break;
    case 'behavioral':
      baseScore = evaluateBehavioralResponse(lowerAnswer, question, baseScore, strengths, improvements, wordCount);
      feedback = generateBehavioralFeedback(strengths, improvements, wordCount);
      break;
    case 'hr':
      baseScore = evaluateHRResponse(lowerAnswer, question, baseScore, strengths, improvements, wordCount);
      feedback = generateHRFeedback(strengths, improvements, wordCount);
      break;
    default:
      feedback = `Response demonstrates ${strengths.length > 2 ? 'strong' : 'basic'} understanding. ${improvements.length > 2 ? 'Several areas need improvement.' : 'Some refinement needed.'}`;
  }
  
  baseScore = Math.min(Math.max(baseScore, 25), 95); // More realistic score range
  
  return {
    score: baseScore,
    feedback,
    strengths: strengths.slice(0, 4),
    improvements: improvements.slice(0, 4)
  };
}

function generateTechnicalFeedback(strengths, improvements, wordCount) {
  if (wordCount < 50) {
    return "Technical response lacks sufficient depth and detail. Expand with specific examples, implementation details, and practical applications.";
  }
  return `Technical response shows ${strengths.length > 2 ? 'solid' : 'basic'} understanding. ${improvements.length > 0 ? 'Focus on ' + improvements[0].toLowerCase() + '.' : 'Continue building on technical knowledge.'}`;
}

function generateBehavioralFeedback(strengths, improvements, wordCount) {
  if (wordCount < 60) {
    return "Behavioral response needs more specific examples and details. Use the STAR method (Situation, Task, Action, Result) for better structure.";
  }
  return `Behavioral response demonstrates ${strengths.length > 2 ? 'good' : 'basic'} self-awareness. ${improvements.length > 0 ? improvements[0] : 'Continue developing storytelling skills.'}`;
}

function generateHRFeedback(strengths, improvements, wordCount) {
  if (wordCount < 40) {
    return "HR response is too brief and lacks personal insight. Expand with specific examples and demonstrate self-awareness.";
  }
  return `HR response shows ${strengths.length > 2 ? 'good' : 'basic'} self-reflection. ${improvements.length > 0 ? improvements[0] : 'Continue developing professional communication.'}`;
}



function evaluateAdvancedTechnicalResponse(answer, question, baseScore, strengths, improvements, wordCount) {
  const lowerAnswer = answer.toLowerCase();
  const lowerQuestion = question.toLowerCase();
  
  // Check for specific technical concepts
  const technicalTerms = ['algorithm', 'complexity', 'optimization', 'scalability', 'performance', 'architecture', 'design pattern', 'data structure'];
  const foundTerms = technicalTerms.filter(term => lowerAnswer.includes(term));
  
  if (foundTerms.length >= 3) {
    baseScore += 12;
    strengths.push('Demonstrates strong technical vocabulary and concepts');
  } else if (foundTerms.length >= 1) {
    baseScore += 6;
    strengths.push('Shows technical understanding');
  } else {
    improvements.push('Include more technical terminology and concepts');
  }
  
  // Check for examples and implementations
  if (lowerAnswer.includes('example') || lowerAnswer.includes('for instance') || lowerAnswer.includes('such as')) {
    baseScore += 10;
    strengths.push('Provided concrete examples to illustrate points');
  } else {
    improvements.push('Include specific examples to demonstrate understanding');
  }
  
  // Check for code or pseudo-code
  if (lowerAnswer.includes('function') || lowerAnswer.includes('class') || lowerAnswer.includes('method') || answer.includes('()')) {
    baseScore += 8;
    strengths.push('Included code examples or technical implementation details');
  } else if (lowerQuestion.includes('implement') || lowerQuestion.includes('code') || lowerQuestion.includes('algorithm')) {
    improvements.push('Include code examples or implementation details');
  }
  
  // Check for trade-offs and considerations
  if (lowerAnswer.includes('trade-off') || lowerAnswer.includes('advantage') || lowerAnswer.includes('disadvantage') || lowerAnswer.includes('pros and cons')) {
    baseScore += 8;
    strengths.push('Discussed trade-offs and considerations');
  } else {
    improvements.push('Discuss pros, cons, and trade-offs of different approaches');
  }
  
  // Check for best practices
  if (lowerAnswer.includes('best practice') || lowerAnswer.includes('recommended') || lowerAnswer.includes('should avoid')) {
    baseScore += 6;
    strengths.push('Mentioned best practices and recommendations');
  }
  
  return baseScore;
}

function evaluateBehavioralResponse(answer, question, baseScore, strengths, improvements, wordCount) {
  const lowerAnswer = answer.toLowerCase();
  
  // Check for STAR method components
  const starIndicators = {
    situation: ['situation', 'when', 'at my previous', 'during', 'while working'],
    task: ['task', 'needed to', 'had to', 'responsible for', 'my role was'],
    action: ['i did', 'i took', 'i implemented', 'i decided', 'my approach', 'i worked'],
    result: ['result', 'outcome', 'achieved', 'improved', 'increased', 'decreased', 'successfully']
  };
  
  let starScore = 0;
  Object.keys(starIndicators).forEach(component => {
    if (starIndicators[component].some(indicator => lowerAnswer.includes(indicator))) {
      starScore++;
    }
  });
  
  if (starScore >= 3) {
    baseScore += 15;
    strengths.push('Used STAR method effectively (Situation, Task, Action, Result)');
  } else if (starScore >= 2) {
    baseScore += 8;
    strengths.push('Partially used structured approach');
    improvements.push('Complete the STAR method with all components');
  } else {
    improvements.push('Use STAR method: describe Situation, Task, Action, and Result');
  }
  
  // Check for specific metrics or quantifiable results
  const hasNumbers = /\d+/.test(answer);
  if (hasNumbers && (lowerAnswer.includes('%') || lowerAnswer.includes('percent') || lowerAnswer.includes('increased') || lowerAnswer.includes('reduced'))) {
    baseScore += 10;
    strengths.push('Provided quantifiable results and metrics');
  } else {
    improvements.push('Include specific, measurable outcomes and results');
  }
  
  // Check for learning and growth
  if (lowerAnswer.includes('learned') || lowerAnswer.includes('grew') || lowerAnswer.includes('developed') || lowerAnswer.includes('improved')) {
    baseScore += 6;
    strengths.push('Demonstrated learning and personal growth');
  }
  
  return baseScore;
}

function checkAnswerRelevance(question, answer, category) {
  const lowerQuestion = question.toLowerCase();
  const lowerAnswer = answer.toLowerCase();
  
  // Extract key terms from question
  const questionKeywords = extractKeywords(lowerQuestion, category);
  
  // Check if answer contains any relevant keywords or concepts
  const relevantTermsFound = questionKeywords.some(keyword => 
    lowerAnswer.includes(keyword) || 
    lowerAnswer.includes(keyword.substring(0, keyword.length - 1))
  );
  
  // Check for completely off-topic responses
  const offTopicIndicators = [
    'i don\'t know',
    'not sure',
    'can you repeat',
    'what was the question',
    'i forgot',
    'pass on this',
    'skip this question'
  ];
  
  const isOffTopic = offTopicIndicators.some(indicator => lowerAnswer.includes(indicator));
  
  // Check if answer is too generic or completely unrelated
  const isGenericOnly = lowerAnswer.length < 20 && !relevantTermsFound;
  
  if (isOffTopic || isGenericOnly || (!relevantTermsFound && lowerAnswer.length < 50)) {
    return {
      relevant: false,
      feedback: `Your answer doesn't address the question. Please read the question carefully and provide a relevant response that directly answers what was asked.`,
      improvements: [
        'Read the question carefully and identify key topics',
        'Focus on the specific topic mentioned in the question',
        'Provide information that directly relates to what was asked'
      ]
    };
  }
  
  return { relevant: true };
}

function extractKeywords(question, category) {
  const categoryKeywords = {
    'technical': ['algorithm', 'function', 'code', 'programming', 'javascript', 'python', 'database', 'api', 'closure', 'array', 'object', 'class', 'method', 'variable', 'loop'],
    'behavioral': ['situation', 'experience', 'team', 'project', 'challenge', 'conflict', 'leadership', 'problem', 'goal', 'achievement', 'mistake', 'learning'],
    'hr': ['company', 'role', 'position', 'career', 'strength', 'weakness', 'motivation', 'goals', 'culture', 'values', 'salary', 'experience']
  };
  
  // Extract specific terms from question
  const words = question.split(' ').filter(word => word.length > 3);
  const questionSpecific = words.filter(word => 
    !['what', 'how', 'why', 'when', 'where', 'tell', 'describe', 'explain', 'about', 'your', 'the', 'and', 'with', 'for', 'from', 'this', 'that', 'would', 'could', 'should'].includes(word)
  );
  
  // Combine question-specific terms with category keywords
  const categoryTerms = categoryKeywords[category.toLowerCase()] || [];
  
  return [...questionSpecific, ...categoryTerms.filter(term => question.includes(term))];
}

function evaluateHRResponse(answer, question, baseScore, strengths, improvements, wordCount) {
  const lowerAnswer = answer.toLowerCase();
  const lowerQuestion = question.toLowerCase();
  
  // Check for self-awareness indicators
  const selfAwarenessTerms = ['i realize', 'i understand', 'i recognize', 'my strength', 'my weakness', 'i need to improve'];
  if (selfAwarenessTerms.some(term => lowerAnswer.includes(term))) {
    baseScore += 10;
    strengths.push('Demonstrates self-awareness and introspection');
  } else {
    improvements.push('Show more self-awareness and reflection');
  }
  
  // Check for authenticity vs generic responses
  const genericPhrases = ['team player', 'hard worker', 'perfectionist', 'work too hard'];
  const genericCount = genericPhrases.filter(phrase => lowerAnswer.includes(phrase)).length;
  
  if (genericCount >= 2) {
    baseScore -= 8;
    improvements.push('Avoid generic responses - be more specific and authentic');
  } else if (genericCount === 0) {
    baseScore += 5;
    strengths.push('Provided authentic, non-generic responses');
  }
  
  // Check for company/role relevance
  if (lowerQuestion.includes('company') || lowerQuestion.includes('role') || lowerQuestion.includes('position')) {
    if (lowerAnswer.includes('research') || lowerAnswer.includes('company') || lowerAnswer.includes('mission') || lowerAnswer.includes('values')) {
      baseScore += 8;
      strengths.push('Shows research and understanding of company/role');
    } else {
      improvements.push('Demonstrate knowledge of the company and role');
    }
  }
  
  return baseScore;
}



















