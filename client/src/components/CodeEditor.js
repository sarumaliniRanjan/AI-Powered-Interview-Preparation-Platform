import React, { useState, useEffect } from 'react';
import { PlayIcon, CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/outline';

const CodeEditor = ({ 
  value, 
  onChange, 
  language = 'javascript', 
  testCases = [], 
  onRunTests,
  testResults = [],
  isRunning = false 
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeTab, setActiveTab] = useState('code');
  const [fontSize, setFontSize] = useState(14);

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newValue = value.substring(0, start) + '  ' + value.substring(end);
      onChange(newValue);
      setTimeout(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 2;
      }, 0);
    }
    if (e.ctrlKey && e.key === 'Enter') {
      e.preventDefault();
      onRunTests && onRunTests();
    }
  };

  const getLanguageExtension = (lang) => {
    const extensions = {
      javascript: 'js',
      python: 'py',
      java: 'java',
      cpp: 'cpp',
      c: 'c'
    };
    return extensions[lang] || 'js';
  };

  return (
    <div className={`${isFullscreen ? 'fixed inset-0 z-50 bg-gray-900' : 'relative'} border border-gray-700 rounded-lg overflow-hidden`}>
      {/* Header */}
      <div className="flex items-center justify-between bg-gray-800 px-4 py-2 text-white text-sm border-b border-gray-700">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-green-400">●</span>
            <span>main.{getLanguageExtension(language)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setFontSize(Math.max(10, fontSize - 1))}
              className="text-gray-400 hover:text-white px-1"
            >
              A-
            </button>
            <span className="text-xs text-gray-500">{fontSize}px</span>
            <button
              onClick={() => setFontSize(Math.min(20, fontSize + 1))}
              className="text-gray-400 hover:text-white px-1"
            >
              A+
            </button>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {onRunTests && (
            <button
              onClick={onRunTests}
              disabled={isRunning}
              className="flex items-center space-x-1 px-3 py-1 bg-green-600 hover:bg-green-700 disabled:opacity-50 rounded text-xs"
            >
              {isRunning ? (
                <ClockIcon className="h-3 w-3 animate-spin" />
              ) : (
                <PlayIcon className="h-3 w-3" />
              )}
              <span>Run Tests</span>
            </button>
          )}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="text-gray-400 hover:text-white"
          >
            {isFullscreen ? '⤓' : '⤢'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-800 border-b border-gray-700">
        <button
          onClick={() => setActiveTab('code')}
          className={`px-4 py-2 text-sm ${activeTab === 'code' ? 'bg-gray-900 text-white' : 'text-gray-400 hover:text-white'}`}
        >
          Code
        </button>
        {testCases.length > 0 && (
          <button
            onClick={() => setActiveTab('tests')}
            className={`px-4 py-2 text-sm ${activeTab === 'tests' ? 'bg-gray-900 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Test Cases ({testCases.length})
          </button>
        )}
        {testResults.length > 0 && (
          <button
            onClick={() => setActiveTab('results')}
            className={`px-4 py-2 text-sm flex items-center space-x-1 ${activeTab === 'results' ? 'bg-gray-900 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            <span>Results</span>
            {testResults.some(r => r.passed) && <CheckCircleIcon className="h-3 w-3 text-green-400" />}
            {testResults.some(r => !r.passed) && <XCircleIcon className="h-3 w-3 text-red-400" />}
          </button>
        )}
      </div>

      {/* Content */}
      <div className={`${isFullscreen ? 'h-screen' : 'h-80'} overflow-hidden`}>
        {activeTab === 'code' && (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full h-full bg-gray-900 text-green-400 font-mono p-4 resize-none focus:outline-none"
            style={{ fontSize: `${fontSize}px` }}
            placeholder={`// Write your ${language} code here...\n// Press Ctrl+Enter to run tests`}
            spellCheck={false}
          />
        )}
        
        {activeTab === 'tests' && (
          <div className="h-full bg-gray-900 p-4 overflow-y-auto">
            <h3 className="text-white font-semibold mb-3">Test Cases</h3>
            {testCases.map((test, index) => (
              <div key={index} className="mb-4 p-3 bg-gray-800 rounded border border-gray-700">
                <div className="text-sm text-gray-300 mb-2">{test.description}</div>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="text-gray-400 mb-1">Input:</div>
                    <code className="text-blue-400 bg-gray-700 p-2 rounded block">{test.input}</code>
                  </div>
                  <div>
                    <div className="text-gray-400 mb-1">Expected Output:</div>
                    <code className="text-green-400 bg-gray-700 p-2 rounded block">{test.expectedOutput}</code>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {activeTab === 'results' && (
          <div className="h-full bg-gray-900 p-4 overflow-y-auto">
            <h3 className="text-white font-semibold mb-3">Test Results</h3>
            {testResults.map((result, index) => (
              <div key={index} className={`mb-4 p-3 rounded border ${
                result.passed 
                  ? 'bg-green-900/20 border-green-700' 
                  : 'bg-red-900/20 border-red-700'
              }`}>
                <div className="flex items-center space-x-2 mb-2">
                  {result.passed ? (
                    <CheckCircleIcon className="h-4 w-4 text-green-400" />
                  ) : (
                    <XCircleIcon className="h-4 w-4 text-red-400" />
                  )}
                  <span className={`text-sm font-medium ${
                    result.passed ? 'text-green-400' : 'text-red-400'
                  }`}>
                    Test {index + 1}: {result.passed ? 'PASSED' : 'FAILED'}
                  </span>
                </div>
                <div className="text-xs text-gray-300 space-y-1">
                  <div>Input: <code className="text-blue-400">{result.input}</code></div>
                  <div>Expected: <code className="text-green-400">{result.expected}</code></div>
                  <div>Got: <code className={result.passed ? 'text-green-400' : 'text-red-400'}>{result.actual}</code></div>
                  {result.error && (
                    <div className="text-red-400 mt-2">Error: {result.error}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CodeEditor;