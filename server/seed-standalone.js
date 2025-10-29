const mongoose = require('mongoose');
require('dotenv').config();

const Question = require('./models/Question');

const sampleQuestions = [
  // HR Questions
  {
    category: 'HR',
    topic: 'General',
    difficulty: 'Easy',
    question: 'Tell me about yourself.',
    expectedKeywords: ['background', 'experience', 'skills', 'goals'],
    sampleAnswer: 'I am a software developer with 3 years of experience...'
  },
  {
    category: 'HR',
    topic: 'Behavioral',
    difficulty: 'Medium',
    question: 'Describe a challenging situation you faced at work and how you handled it.',
    expectedKeywords: ['challenge', 'solution', 'result', 'teamwork'],
    sampleAnswer: 'I faced a tight deadline situation where...'
  },

  // Technical Questions - JavaScript
  {
    category: 'Technical',
    topic: 'JavaScript',
    difficulty: 'Easy',
    question: 'What is the difference between == and === in JavaScript?',
    expectedKeywords: ['equality', 'strict', 'type', 'coercion'],
    sampleAnswer: '== performs type coercion while === checks both value and type without conversion'
  },
  {
    category: 'Technical',
    topic: 'JavaScript',
    difficulty: 'Medium',
    question: 'Explain the difference between let, const, and var in JavaScript.',
    expectedKeywords: ['scope', 'hoisting', 'block', 'reassignment'],
    sampleAnswer: 'var has function scope, let and const have block scope...'
  },
  {
    category: 'Technical',
    topic: 'JavaScript',
    difficulty: 'Medium',
    question: 'What is closure in JavaScript? Provide an example.',
    expectedKeywords: ['closure', 'scope', 'function', 'variables', 'lexical'],
    sampleAnswer: 'A closure is when a function has access to variables from its outer scope even after the outer function returns'
  },
  {
    category: 'Technical',
    topic: 'JavaScript',
    difficulty: 'Hard',
    question: 'Explain event loop and how asynchronous operations work in JavaScript.',
    expectedKeywords: ['event loop', 'callback queue', 'call stack', 'asynchronous', 'promises'],
    sampleAnswer: 'The event loop manages asynchronous operations by moving callbacks from the queue to the call stack'
  },

  // Technical Questions - React
  {
    category: 'Technical',
    topic: 'React',
    difficulty: 'Easy',
    question: 'What is JSX and why is it used in React?',
    expectedKeywords: ['JSX', 'syntax', 'JavaScript', 'HTML', 'components'],
    sampleAnswer: 'JSX is a syntax extension that allows writing HTML-like code in JavaScript for React components'
  },
  {
    category: 'Technical',
    topic: 'React',
    difficulty: 'Medium',
    question: 'What is the difference between state and props in React?',
    expectedKeywords: ['state', 'props', 'mutable', 'immutable', 'component'],
    sampleAnswer: 'State is mutable data within a component, props are immutable data passed from parent to child'
  },
  {
    category: 'Technical',
    topic: 'React',
    difficulty: 'Hard',
    question: 'What are React hooks and how do they work?',
    expectedKeywords: ['hooks', 'useState', 'useEffect', 'functional', 'lifecycle'],
    sampleAnswer: 'React hooks are functions that allow functional components to use state and lifecycle methods'
  },
  {
    category: 'Technical',
    topic: 'React',
    difficulty: 'Hard',
    question: 'Explain React Context API and when to use it.',
    expectedKeywords: ['context', 'provider', 'consumer', 'prop drilling', 'global state'],
    sampleAnswer: 'Context API provides a way to share data across components without prop drilling'
  },

  // Technical Questions - Node.js
  {
    category: 'Technical',
    topic: 'Node.js',
    difficulty: 'Easy',
    question: 'What is Node.js and what makes it different from browser JavaScript?',
    expectedKeywords: ['runtime', 'server-side', 'V8', 'non-blocking', 'modules'],
    sampleAnswer: 'Node.js is a server-side JavaScript runtime built on V8 engine with access to file system and networking'
  },
  {
    category: 'Technical',
    topic: 'Node.js',
    difficulty: 'Medium',
    question: 'Explain the concept of middleware in Express.js.',
    expectedKeywords: ['middleware', 'request', 'response', 'next', 'pipeline'],
    sampleAnswer: 'Middleware functions execute during request-response cycle and can modify req/res objects'
  },
  {
    category: 'Technical',
    topic: 'Node.js',
    difficulty: 'Hard',
    question: 'How does Node.js handle concurrent requests with a single thread?',
    expectedKeywords: ['event loop', 'non-blocking', 'libuv', 'thread pool', 'asynchronous'],
    sampleAnswer: 'Node.js uses event loop and libuv for non-blocking I/O operations with a thread pool for heavy tasks'
  },

  // Technical Questions - Database
  {
    category: 'Technical',
    topic: 'Database',
    difficulty: 'Easy',
    question: 'What is the difference between SQL and NoSQL databases?',
    expectedKeywords: ['SQL', 'NoSQL', 'relational', 'document', 'schema'],
    sampleAnswer: 'SQL databases are relational with fixed schema, NoSQL are flexible with various data models'
  },
  {
    category: 'Technical',
    topic: 'Database',
    difficulty: 'Medium',
    question: 'Explain ACID properties in database transactions.',
    expectedKeywords: ['ACID', 'atomicity', 'consistency', 'isolation', 'durability'],
    sampleAnswer: 'ACID ensures reliable database transactions: Atomicity, Consistency, Isolation, Durability'
  },
  {
    category: 'Technical',
    topic: 'Database',
    difficulty: 'Hard',
    question: 'What is database indexing and how does it improve performance?',
    expectedKeywords: ['indexing', 'performance', 'B-tree', 'query optimization', 'trade-offs'],
    sampleAnswer: 'Indexing creates data structures to speed up queries but requires additional storage and maintenance'
  },

  // Technical Questions - Data Structures & Algorithms
  {
    category: 'Technical',
    topic: 'Algorithms',
    difficulty: 'Easy',
    question: 'What is Big O notation and why is it important?',
    expectedKeywords: ['Big O', 'complexity', 'performance', 'scalability', 'efficiency'],
    sampleAnswer: 'Big O notation describes algorithm efficiency and how performance scales with input size'
  },
  {
    category: 'Technical',
    topic: 'Data Structures',
    difficulty: 'Medium',
    question: 'Explain the difference between Array and Linked List.',
    expectedKeywords: ['array', 'linked list', 'memory', 'access time', 'insertion'],
    sampleAnswer: 'Arrays provide O(1) access but fixed size, linked lists allow dynamic size but O(n) access'
  },
  {
    category: 'Technical',
    topic: 'Algorithms',
    difficulty: 'Hard',
    question: 'Describe how a hash table works and handle collisions.',
    expectedKeywords: ['hash table', 'hash function', 'collisions', 'chaining', 'open addressing'],
    sampleAnswer: 'Hash tables use hash functions to map keys to indices, handling collisions via chaining or probing'
  },

  // Technical Questions - System Design
  {
    category: 'Technical',
    topic: 'System Design',
    difficulty: 'Medium',
    question: 'What is REST API and what are its principles?',
    expectedKeywords: ['REST', 'stateless', 'HTTP', 'resources', 'CRUD'],
    sampleAnswer: 'REST is an architectural style using HTTP methods for stateless communication with resources'
  },
  {
    category: 'Technical',
    topic: 'System Design',
    difficulty: 'Hard',
    question: 'How would you design a scalable web application?',
    expectedKeywords: ['scalability', 'load balancing', 'caching', 'database', 'microservices'],
    sampleAnswer: 'Use load balancers, caching layers, database optimization, and consider microservices architecture'
  },

  // Behavioral Questions
  {
    category: 'Behavioral',
    topic: 'Leadership',
    difficulty: 'Medium',
    question: 'Tell me about a time when you had to lead a team.',
    expectedKeywords: ['leadership', 'team', 'communication', 'result'],
    sampleAnswer: 'I led a team of 5 developers on a critical project...'
  }
];

const seedQuestions = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    await Question.deleteMany({});
    console.log('Cleared existing questions');
    
    await Question.insertMany(sampleQuestions);
    console.log(`✅ Successfully seeded ${sampleQuestions.length} questions`);
    
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding questions:', error);
    process.exit(1);
  }
};

seedQuestions();