import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchQuestions, evaluateAnswer } from '../redux/slices/interviewSlice';
import { ClockIcon, MicrophoneIcon, LightBulbIcon, CheckCircleIcon, CodeBracketIcon, PlayIcon, BeakerIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import CodeEditor from '../components/CodeEditor';
import { runCode } from '../utils/api';

const Interview = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { questions, evaluation, isLoading } = useSelector((state) => state.interview);
  const { mode } = useSelector((state) => state.theme);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [codeAnswer, setCodeAnswer] = useState('');
  const [showCodeEditor, setShowCodeEditor] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const [isRecording, setIsRecording] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [interviewResults, setInterviewResults] = useState([]);
  const [testResults, setTestResults] = useState([]);
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');

  useEffect(() => {
    dispatch(fetchQuestions({ category: type.charAt(0).toUpperCase() + type.slice(1), limit: 5 }));
  }, [dispatch, type]);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  useEffect(() => {
    if (questions.length > 0) {
      const currentQuestion = questions[currentQuestionIndex];
      // For technical interviews, always show code editor
      if (type === 'technical') {
        setShowCodeEditor(true);
        setCodeAnswer(currentQuestion.codeTemplate || 'function solution() {\n  // Your code here\n}');
      } else {
        setShowCodeEditor(false);
        setCodeAnswer('');
      }
      setTestResults([]);
    }
  }, [currentQuestionIndex, questions, type]);

  const handleRunTests = async () => {
    const currentQuestion = questions[currentQuestionIndex];
    if (!codeAnswer.trim()) {
      toast.error('Please write some code first');
      return;
    }

    // Default test cases if none provided
    const testCases = currentQuestion?.testCases || [
      { input: '"hello"', expectedOutput: '"olleh"', description: 'Basic test case' }
    ];

    setIsRunningTests(true);
    try {
      const response = await runCode({
        code: codeAnswer,
        language: selectedLanguage,
        testCases
      });
      
      if (response.success) {
        setTestResults(response.results);
        const passedCount = response.results.filter(r => r.passed).length;
        toast.success(`${passedCount}/${response.results.length} tests passed`);
      }
    } catch (error) {
      toast.error('Code execution failed: ' + error.message);
    } finally {
      setIsRunningTests(false);
    }
  };

  const handleSubmitAnswer = async () => {
    const currentQuestion = questions[currentQuestionIndex];
    
    if (!answer.trim() && (!showCodeEditor || !codeAnswer.trim())) {
      toast.error('Please provide an answer');
      return;
    }

    const finalAnswer = showCodeEditor ? 
      `${answer}\n\nCode Solution:\n\`\`\`${selectedLanguage}\n${codeAnswer}\n\`\`\`` : answer;
    
    const questionData = {
      questionId: currentQuestion._id,
      question: currentQuestion.question,
      answer: finalAnswer,
      category: type.charAt(0).toUpperCase() + type.slice(1),
      questionType: currentQuestion.type,
      duration: 300 - timeLeft,
      codeResults: testResults
    };

    const result = await dispatch(evaluateAnswer(questionData));
    if (result.payload) {
      setInterviewResults([...interviewResults, {
        question: currentQuestion.question,
        answer: finalAnswer,
        evaluation: result.payload,
        duration: 300 - timeLeft,
        testResults
      }]);
    }
    
    setAnswer('');
    setCodeAnswer('');
    setTestResults([]);
    setTimeLeft(300);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setAnswer('');
      setCodeAnswer('');
      setTestResults([]);
      setTimeLeft(300);
      setShowHints(false);
    }
  };

  const finishInterview = async () => {
    const avgScore = interviewResults.reduce((sum, result) => sum + result.evaluation.score, 0) / interviewResults.length;
    const totalDuration = interviewResults.reduce((sum, result) => sum + result.duration, 0);
    
    try {
      const { saveInterviewResults } = await import('../utils/api');
      await saveInterviewResults({
        results: interviewResults,
        category: type.charAt(0).toUpperCase() + type.slice(1),
        totalQuestions: questions.length,
        averageScore: avgScore,
        totalDuration
      });
      
      toast.success(`Interview completed! Average score: ${Math.round(avgScore)}/100`);
    } catch (error) {
      console.error('Failed to save interview results:', error);
      toast.success(`Interview completed! Average score: ${Math.round(avgScore)}/100`);
    }
    
    navigate('/dashboard');
  };

  const getHints = (question, category) => {
    const hintsByCategory = {
      hr: {
        'Why do you want to work for our company?': [
          'Research the company values and mission',
          'Connect your skills to their needs',
          'Show genuine enthusiasm'
        ],
        'What are your greatest strengths and weaknesses?': [
          'Choose relevant strengths with examples',
          'Pick a real weakness you\'re working to improve',
          'Show self-awareness and growth mindset'
        ],
        'Where do you see yourself in 5 years?': [
          'Align with career progression at this company',
          'Show ambition but be realistic',
          'Mention skill development goals'
        ],
        'Tell me about yourself.': [
          'Keep it professional and relevant',
          'Follow past-present-future structure',
          'Connect to the role you\'re applying for'
        ],
        'Why should we hire you?': [
          'Highlight unique value proposition',
          'Use specific achievements',
          'Address their needs directly'
        ]
      },
      technical: {
        // JavaScript
        'Explain the difference between var, let, and const in JavaScript. Include scope and hoisting behavior.': [
          'Cover scope differences (function vs block)',
          'Explain hoisting behavior for each',
          'Mention reassignment and redeclaration rules'
        ],
        'What is a closure in JavaScript? Provide an example and explain its use cases.': [
          'Define closure as function + lexical environment',
          'Show practical example with nested functions',
          'Mention use cases: data privacy, callbacks, modules'
        ],
        'Explain event bubbling and capturing in JavaScript. How would you stop event propagation?': [
          'Describe event flow: capturing → target → bubbling',
          'Explain stopPropagation() and stopImmediatePropagation()',
          'Mention preventDefault() for default actions'
        ],
        'Explain promises, async/await, and how they handle asynchronous operations in JavaScript.': [
          'Compare callbacks vs promises vs async/await',
          'Explain promise states: pending, fulfilled, rejected',
          'Show error handling with try/catch and .catch()'
        ],
        
        // Databases
        'Compare SQL and NoSQL databases. When would you use each? Give examples.': [
          'Compare structure: relational tables vs documents/key-value',
          'Discuss ACID vs BASE properties',
          'Mention scalability: vertical vs horizontal'
        ],
        'Explain database indexing. How do indexes improve query performance and what are the trade-offs?': [
          'Explain how indexes work (B-tree structure)',
          'Discuss query performance improvements',
          'Mention trade-offs: storage space, write performance'
        ],
        'Explain ACID properties in database transactions. Why are they important?': [
          'Define Atomicity, Consistency, Isolation, Durability',
          'Explain why each property matters',
          'Give examples of what happens without ACID'
        ],
        
        // APIs
        'Explain REST API principles. What makes an API RESTful?': [
          'Cover REST constraints: stateless, cacheable, uniform interface',
          'Explain resource-based URLs and HTTP methods',
          'Mention HATEOAS and layered system'
        ],
        'Compare GET, POST, PUT, PATCH, and DELETE HTTP methods. When do you use each?': [
          'Explain idempotency and safety properties',
          'Describe when to use each method',
          'Mention request body and caching behavior'
        ],
        'What is GraphQL? How does it differ from REST APIs? What are the pros and cons?': [
          'Explain single endpoint vs multiple endpoints',
          'Discuss over-fetching and under-fetching solutions',
          'Compare learning curve and tooling'
        ],
        
        // OOP & Design Patterns
        'Explain the four pillars of Object-Oriented Programming with real-world examples.': [
          'Define Encapsulation, Inheritance, Polymorphism, Abstraction',
          'Provide real-world analogies (car, animal hierarchy)',
          'Show code examples for each pillar'
        ],
        'What are SOLID principles in software development? Explain each with examples.': [
          'Define each principle: SRP, OCP, LSP, ISP, DIP',
          'Explain how each improves code maintainability',
          'Provide code examples showing violations and fixes'
        ],
        'What are design patterns? Explain Singleton, Factory, and Observer patterns.': [
          'Define design patterns and their purpose',
          'Explain each pattern with use cases',
          'Show implementation examples'
        ],
        
        // Data Structures & Algorithms
        'Compare stack and queue data structures. Implement basic operations for each.': [
          'Explain LIFO vs FIFO behavior',
          'Show push/pop for stack, enqueue/dequeue for queue',
          'Mention use cases: function calls, BFS/DFS'
        ],
        'Explain Big O notation. What is the time complexity of common sorting algorithms?': [
          'Define Big O and its purpose',
          'Compare O(1), O(log n), O(n), O(n²)',
          'List complexities: bubble sort O(n²), merge sort O(n log n)'
        ],
        'Explain binary search tree. How do you insert, delete, and search elements?': [
          'Define BST property: left < root < right',
          'Explain recursive insertion and search',
          'Discuss deletion cases: leaf, one child, two children'
        ],
        
        // System Design
        'Explain microservices architecture. What are the advantages and challenges?': [
          'Compare with monolithic architecture',
          'Discuss benefits: scalability, technology diversity',
          'Mention challenges: complexity, network latency, data consistency'
        ],
        'What is load balancing? Explain different load balancing algorithms.': [
          'Define load balancing purpose',
          'Explain algorithms: round-robin, least connections, weighted',
          'Discuss Layer 4 vs Layer 7 load balancing'
        ],
        
        // Coding Challenge Hints
        'Write a function to reverse a string without using built-in reverse methods. Explain time and space complexity.': [
          'Use two-pointer approach or loop backwards',
          'Consider converting string to array first',
          'Time: O(n), Space: O(n) for new string'
        ],
        'Implement a function to check if a string is a palindrome. Handle edge cases and optimize for performance.': [
          'Compare characters from both ends moving inward',
          'Handle case sensitivity and non-alphanumeric characters',
          'Consider two-pointer technique for O(1) space'
        ],
        'Write a function to find the first non-repeating character in a string. Discuss different approaches.': [
          'Use hash map to count character frequencies',
          'Two-pass approach: count then find first with count 1',
          'Consider using Map to maintain insertion order'
        ],
        'Implement a debounce function in JavaScript. Explain when and why you would use it.': [
          'Use setTimeout and clearTimeout',
          'Return a function that delays execution',
          'Use cases: search input, resize events, API calls'
        ],
        'Write a function to flatten a nested array. Handle arrays of any depth recursively.': [
          'Use recursion to handle nested arrays',
          'Check if element is array using Array.isArray()',
          'Consider iterative approach with stack for large depths'
        ],
        'Implement a simple LRU (Least Recently Used) cache with get and put operations.': [
          'Use Map for O(1) access and maintain insertion order',
          'Move accessed items to end (most recent)',
          'Remove first item when capacity exceeded'
        ],
        'Write a function to merge two sorted arrays into one sorted array without using built-in sort.': [
          'Use two pointers, one for each array',
          'Compare elements and add smaller to result',
          'Handle remaining elements after one array is exhausted'
        ],
        'Implement a function to validate if a given string has balanced parentheses, brackets, and braces.': [
          'Use stack data structure',
          'Push opening brackets, pop and match closing ones',
          'Stack should be empty at end for balanced string'
        ]
      },
      behavioral: {
        'Tell me about a time when you had to work under pressure.': [
          'Use STAR method: Situation, Task, Action, Result',
          'Choose a specific, recent example',
          'Focus on your actions and problem-solving'
        ],
        'Describe a situation where you had to work with a difficult team member.': [
          'Show emotional intelligence and diplomacy',
          'Focus on resolution and positive outcomes',
          'Demonstrate communication skills'
        ],
        'Give me an example of a goal you reached and tell me how you achieved it.': [
          'Choose a significant, measurable goal',
          'Break down your strategy and steps',
          'Quantify the results achieved'
        ],
        'Tell me about a time you made a mistake. How did you handle it?': [
          'Show accountability and ownership',
          'Focus on learning and improvement',
          'Demonstrate problem-solving skills'
        ]
      }
    };
    
    const categoryHints = hintsByCategory[category] || {};
    return categoryHints[question] || [
      category === 'technical' ? 'Explain with examples and use cases' : 'Use STAR method with specific examples',
      category === 'technical' ? 'Cover edge cases and best practices' : 'Focus on your actions and results',
      category === 'technical' ? 'Mention pros and cons' : 'Show learning and growth'
    ];
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (questions.length === 0) {
    return (
      <div className={`text-center py-12 ${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        Loading questions...
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-8 rounded-full ${
              type === 'hr' ? 'bg-blue-500' :
              type === 'technical' ? 'bg-green-500' :
              type === 'behavioral' ? 'bg-purple-500' : 'bg-gray-500'
            }`}></div>
            <h1 className={`text-3xl font-bold capitalize ${mode === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}>
              {type} Interview
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className={`px-3 py-1 rounded-full text-sm ${mode === 'dark' ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
              Question {currentQuestionIndex + 1} of {questions.length}
            </div>
            <div className={`flex items-center space-x-2 ${timeLeft < 60 ? 'text-red-600' : 'text-blue-600'}`}>
              <ClockIcon className="h-5 w-5" />
              <span className="font-mono font-semibold">{formatTime(timeLeft)}</span>
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className={`w-full rounded-full h-2 ${mode === 'dark' ? 'bg-gray-700' : 'bg-gray-200'}`}>
          <div 
            className={`h-2 rounded-full transition-all duration-300 ${
              type === 'hr' ? 'bg-blue-600' :
              type === 'technical' ? 'bg-green-600' :
              type === 'behavioral' ? 'bg-purple-600' : 'bg-gray-600'
            }`}
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className={`grid ${type === 'technical' ? 'lg:grid-cols-1' : 'lg:grid-cols-3'} gap-6`}>
        <div className={`${type === 'technical' ? '' : 'lg:col-span-2'} rounded-lg shadow p-6 ${mode === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <h3 className={`text-lg font-semibold ${mode === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}>Question</h3>
              {currentQuestion?.type && (
                <span className={`px-2 py-1 text-xs rounded-full ${
                  currentQuestion.type === 'coding' ? 'bg-green-100 text-green-800' :
                  currentQuestion.type === 'theory' ? 'bg-blue-100 text-blue-800' :
                  currentQuestion.type === 'system-design' ? 'bg-purple-100 text-purple-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {currentQuestion.type.replace('-', ' ')}
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2">
              {currentQuestion?.hints && (
                <button
                  onClick={() => setShowHints(!showHints)}
                  className={`flex items-center space-x-1 px-3 py-1 rounded-lg text-sm transition-colors ${
                    showHints ? 'bg-yellow-100 text-yellow-800' : mode === 'dark' ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <LightBulbIcon className="h-4 w-4" />
                  <span>Hints</span>
                </button>
              )}
            </div>
          </div>
          
          <p className={`text-lg mb-4 leading-relaxed ${mode === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
            {currentQuestion.question}
          </p>
          
          <div className={`flex items-center justify-between text-sm ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            <span className="capitalize">Difficulty: {currentQuestion.difficulty}</span>
            <span className="capitalize">Category: {currentQuestion.category}</span>
          </div>
          
          {showHints && currentQuestion?.hints && (
            <div className={`mt-4 p-4 rounded-lg ${mode === 'dark' ? 'bg-yellow-900/20 border border-yellow-800' : 'bg-yellow-50 border border-yellow-200'}`}>
              <h4 className={`font-medium mb-2 ${mode === 'dark' ? 'text-yellow-200' : 'text-yellow-800'}`}>💡 Hints:</h4>
              <ul className={`text-sm space-y-1 ${mode === 'dark' ? 'text-yellow-300' : 'text-yellow-700'}`}>
                {currentQuestion.hints.map((hint, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="mt-0.5 text-yellow-500">•</span>
                    <span>{hint}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {type !== 'technical' && (
          <div className={`rounded-lg shadow p-6 ${mode === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-semibold ${mode === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}>Your Answer</h3>
            </div>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder={
                type === 'hr' ? 'Use the STAR method: Situation, Task, Action, Result...' :
                type === 'behavioral' ? 'Use STAR method: Situation, Task, Action, Result. Be specific with examples...' :
                type === 'technical' ? 'Explain concepts clearly with examples, pros/cons, and use cases...' :
                'Type your answer here...'
              }
              className={`w-full h-48 p-4 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                mode === 'dark' 
                  ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              }`}
            />
          
            <div className={`text-xs mt-2 ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              {answer.length} characters • {answer.split(' ').filter(word => word.length > 0).length} words
            </div>
            
            <div className="flex items-center justify-between mt-4">
              <button
                onClick={() => setIsRecording(!isRecording)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  isRecording 
                    ? 'bg-red-500 text-white hover:bg-red-600' 
                    : mode === 'dark'
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <MicrophoneIcon className="h-4 w-4" />
                <span>{isRecording ? 'Stop Recording' : 'Voice Input'}</span>
              </button>
              <button
                onClick={handleSubmitAnswer}
                disabled={isLoading || !answer.trim()}
                className={`flex items-center space-x-2 px-6 py-2 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${
                  type === 'hr' ? 'bg-blue-600 hover:bg-blue-700' :
                  type === 'technical' ? 'bg-green-600 hover:bg-green-700' :
                  type === 'behavioral' ? 'bg-purple-600 hover:bg-purple-700' : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <CheckCircleIcon className="h-4 w-4" />
                )}
                <span>{isLoading ? 'Evaluating...' : 'Submit Answer'}</span>
              </button>
            </div>
          </div>
        )}
        
        {/* Coding Interface */}
        {type === 'technical' && (
          <div className="space-y-6">
            <div className={`rounded-lg shadow p-6 ${mode === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
              <h3 className={`text-lg font-semibold mb-4 ${mode === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}>Solution</h3>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Explain your approach and solution..."
                className={`w-full h-24 p-4 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors mb-4 ${
                  mode === 'dark' 
                    ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />
              <CodeEditor
                value={codeAnswer}
                onChange={setCodeAnswer}
                language={selectedLanguage}
                testCases={currentQuestion.testCases || []}
                onRunTests={handleRunTests}
                testResults={testResults}
                isRunning={isRunningTests}
              />
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center space-x-4">
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className={`px-3 py-2 rounded-lg text-sm border ${
                      mode === 'dark' 
                        ? 'bg-gray-700 border-gray-600 text-gray-100' 
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  >
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                  </select>
                  {testResults.length > 0 && (
                    <div className="flex items-center space-x-2 text-sm">
                      <BeakerIcon className="h-4 w-4 text-gray-500" />
                      <span className={`${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                        {testResults.filter(r => r.passed).length}/{testResults.length} tests passed
                      </span>
                    </div>
                  )}
                </div>
                <button
                  onClick={handleSubmitAnswer}
                  disabled={isLoading || (!answer.trim() && !codeAnswer.trim())}
                  className="flex items-center space-x-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  ) : (
                    <CheckCircleIcon className="h-4 w-4" />
                  )}
                  <span>{isLoading ? 'Evaluating...' : 'Submit Solution'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {evaluation && (
        <div className={`rounded-lg shadow p-6 mt-6 ${mode === 'dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
          <h3 className={`text-lg font-semibold mb-6 ${mode === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}>Evaluation Results</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className={`text-4xl font-bold mb-2 ${
                evaluation.score >= 80 ? 'text-green-600' : 
                evaluation.score >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {evaluation.score}/100
              </div>
              <div className={`text-sm ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                {evaluation.score >= 80 ? 'Excellent' : evaluation.score >= 60 ? 'Good' : 'Needs Improvement'}
              </div>
            </div>
            
            <div className="md:col-span-2">
              <p className={`mb-4 leading-relaxed ${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {evaluation.feedback}
              </p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div>
              <h4 className={`font-semibold mb-3 flex items-center ${mode === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
                <CheckCircleIcon className="h-5 w-5 mr-2" />
                Strengths
              </h4>
              <ul className="space-y-2">
                {evaluation.strengths?.map((strength, index) => (
                  <li key={index} className={`flex items-start space-x-2 text-sm ${mode === 'dark' ? 'text-green-300' : 'text-green-700'}`}>
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className={`font-semibold mb-3 flex items-center ${mode === 'dark' ? 'text-orange-400' : 'text-orange-600'}`}>
                <LightBulbIcon className="h-5 w-5 mr-2" />
                Areas for Improvement
              </h4>
              <ul className="space-y-2">
                {evaluation.improvements?.map((improvement, index) => (
                  <li key={index} className={`flex items-start space-x-2 text-sm ${mode === 'dark' ? 'text-orange-300' : 'text-orange-700'}`}>
                    <span className="text-orange-500 mt-0.5">→</span>
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            {currentQuestionIndex < questions.length - 1 ? (
              <button 
                onClick={nextQuestion} 
                className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Next Question →
              </button>
            ) : (
              <button 
                onClick={finishInterview} 
                className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Finish Interview
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Interview;