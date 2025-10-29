class CodeExecutor {
  static async executeJavaScript(code, testCases) {
    const results = [];
    
    for (const testCase of testCases) {
      try {
        // Simple eval-based execution (for demo purposes)
        let func;
        try {
          eval(code);
          
          // Try to find the main function
          if (typeof solution === 'function') func = solution;
          else if (typeof solve === 'function') func = solve;
          else if (typeof main === 'function') func = main;
          else {
            const funcMatch = code.match(/function\s+(\w+)\s*\(/);
            if (funcMatch) {
              func = eval(funcMatch[1]);
            }
          }
        } catch (e) {
          func = null;
        }
        
        if (typeof func !== 'function') {
          results.push({
            passed: false,
            input: testCase.input,
            expected: testCase.expectedOutput,
            actual: 'No function found',
            error: 'Please define a function'
          });
          continue;
        }

        // Parse input
        const input = this.parseInput(testCase.input);
        const actual = func(...input);
        const expected = this.parseExpected(testCase.expectedOutput);
        
        const passed = this.compareResults(actual, expected);
        
        results.push({
          passed,
          input: testCase.input,
          expected: testCase.expectedOutput,
          actual: JSON.stringify(actual),
          error: null
        });
        
      } catch (error) {
        results.push({
          passed: false,
          input: testCase.input,
          expected: testCase.expectedOutput,
          actual: 'Error',
          error: error.message
        });
      }
    }
    
    return results;
  }

  static parseInput(input) {
    try {
      // Handle different input formats
      if (input.startsWith('[') && input.endsWith(']')) {
        return JSON.parse(input);
      }
      if (input.includes(',')) {
        return input.split(',').map(s => {
          const trimmed = s.trim();
          if (!isNaN(trimmed)) return Number(trimmed);
          if (trimmed === 'true') return true;
          if (trimmed === 'false') return false;
          return trimmed.replace(/['"]/g, '');
        });
      }
      if (!isNaN(input)) return [Number(input)];
      return [input.replace(/['"]/g, '')];
    } catch {
      return [input];
    }
  }

  static parseExpected(expected) {
    try {
      return JSON.parse(expected);
    } catch {
      if (!isNaN(expected)) return Number(expected);
      if (expected === 'true') return true;
      if (expected === 'false') return false;
      return expected.replace(/['"]/g, '');
    }
  }

  static compareResults(actual, expected) {
    if (Array.isArray(actual) && Array.isArray(expected)) {
      return JSON.stringify(actual.sort()) === JSON.stringify(expected.sort());
    }
    return actual === expected;
  }

  static async executeCode(code, language, testCases) {
    switch (language) {
      case 'javascript':
        return this.executeJavaScript(code, testCases);
      default:
        throw new Error(`Language ${language} not supported`);
    }
  }
}

module.exports = CodeExecutor;