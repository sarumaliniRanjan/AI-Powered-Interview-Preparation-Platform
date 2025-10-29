const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const evaluateAnswer = async (question, answer, category, questionType, codeResults) => {
  try {
    const prompt = createEvaluationPrompt(question, answer, category, questionType, codeResults);
    
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // Using GPT-3.5-turbo for better compatibility
      messages: [
        {
          role: "system",
          content: "You are a senior interview expert and evaluator. Provide detailed, constructive, and actionable feedback. Always respond with valid JSON format."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.2, // Lower temperature for more consistent evaluation
      max_tokens: 1200, // More tokens for detailed feedback
    });

    return parseAIResponse(completion.choices[0].message.content);
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('AI evaluation failed');
  }
};

const createEvaluationPrompt = (question, answer, category, questionType, codeResults) => {
  const hasCode = answer.includes('```') || answer.includes('function') || answer.includes('class');
  const isCodingQuestion = questionType === 'coding';
  const wordCount = answer.split(' ').filter(w => w.length > 0).length;
  
  let prompt = `You are a senior ${category} interview expert with 15+ years of experience. First check if the answer is relevant to the question.

**QUESTION:** "${question}"
**CANDIDATE'S ANSWER:** "${answer}"
**ANSWER LENGTH:** ${wordCount} words

**CRITICAL - RELEVANCE CHECK:**
If the answer is completely irrelevant, off-topic, or doesn't address the question at all, respond with:
{
  "score": 0,
  "feedback": "Your answer does not address the question asked. Please read the question carefully and provide a relevant response.",
  "strengths": [],
  "improvements": ["Read the question carefully", "Focus on the specific topic asked", "Provide relevant information"]
}

Only if the answer is relevant (even if partially), proceed with detailed evaluation.
`;

  if (isCodingQuestion && codeResults) {
    const passedTests = codeResults.filter(r => r.passed).length;
    const totalTests = codeResults.length;
    const passRate = ((passedTests / totalTests) * 100).toFixed(1);
    prompt += `
**CODE EXECUTION RESULTS:**
- Tests Passed: ${passedTests}/${totalTests} (${passRate}%)
- Detailed Results: ${JSON.stringify(codeResults, null, 2)}
`;
  }

  prompt += `
**EVALUATION INSTRUCTIONS:**
Analyze the answer against these specific criteria and provide detailed, actionable feedback.

**SCORING RUBRIC:**
${getDetailedScoringRubric(category, questionType)}

**REQUIRED JSON OUTPUT:**
{
  "score": [integer 0-100 based on rubric],
  "feedback": "[3-4 sentences with specific observations and overall assessment]",
  "strengths": ["specific strength 1", "specific strength 2", "specific strength 3"],
  "improvements": ["actionable improvement 1", "actionable improvement 2", "actionable improvement 3"]
}

**EVALUATION FOCUS:**
${getEvaluationFocus(category, questionType, hasCode, wordCount)}

**IMPORTANT:** Be specific, constructive, and provide actionable feedback. Avoid generic responses.`;

  return prompt;
};

const getDetailedScoringRubric = (category, questionType) => {
  if (questionType === 'coding') {
    return `**CODING EVALUATION (100 points total):**
- Correctness & Test Results (35 points): All tests pass = 35, Most pass = 25, Some pass = 15, None pass = 5
- Algorithm Efficiency (20 points): Optimal solution = 20, Good solution = 15, Acceptable = 10, Inefficient = 5
- Code Quality (15 points): Clean, readable, well-structured = 15, Good = 10, Acceptable = 7, Poor = 3
- Problem-Solving Approach (15 points): Clear methodology, good explanation = 15, Decent = 10, Basic = 5
- Edge Cases & Error Handling (10 points): Comprehensive = 10, Some consideration = 6, Minimal = 3, None = 0
- Communication (5 points): Clear explanation of solution = 5, Adequate = 3, Poor = 1`;
  }
  
  switch (category.toLowerCase()) {
    case 'technical':
      return `**TECHNICAL EVALUATION (100 points total):**
- Technical Accuracy (30 points): Completely correct = 30, Mostly correct = 22, Some errors = 15, Major errors = 8
- Depth of Knowledge (25 points): Expert level = 25, Strong = 18, Good = 12, Basic = 6
- Practical Examples (20 points): Excellent examples = 20, Good examples = 14, Some examples = 8, No examples = 2
- Problem-Solving (15 points): Systematic approach = 15, Good approach = 10, Basic = 6, Poor = 2
- Communication Clarity (10 points): Very clear = 10, Clear = 7, Adequate = 4, Unclear = 1`;
    
    case 'behavioral':
      return `**BEHAVIORAL EVALUATION (100 points total):**
- STAR Method Usage (25 points): Complete STAR = 25, Most elements = 18, Some elements = 10, No structure = 3
- Specific Examples (25 points): Detailed, relevant examples = 25, Good examples = 18, Vague examples = 10, No examples = 2
- Personal Impact (20 points): Clear personal contribution = 20, Good contribution = 14, Some contribution = 8, Unclear = 3
- Learning & Growth (15 points): Clear learning demonstrated = 15, Some learning = 10, Minimal = 5, None = 1
- Professional Maturity (15 points): High maturity = 15, Good = 10, Adequate = 6, Concerning = 2`;
    
    case 'hr':
      return `**HR EVALUATION (100 points total):**
- Relevance to Role (25 points): Highly relevant = 25, Relevant = 18, Somewhat relevant = 10, Not relevant = 3
- Self-Awareness (25 points): High self-awareness = 25, Good = 18, Some = 10, Low = 4
- Authenticity (20 points): Genuine and honest = 20, Mostly genuine = 14, Somewhat genuine = 8, Rehearsed = 3
- Communication Skills (15 points): Excellent communication = 15, Good = 10, Adequate = 6, Poor = 2
- Cultural Fit (15 points): Strong alignment = 15, Good fit = 10, Some fit = 6, Poor fit = 2`;
    
    default:
      return `**GENERAL EVALUATION (100 points total):**
- Content Quality (40 points): Excellent = 40, Good = 28, Adequate = 16, Poor = 6
- Structure & Clarity (30 points): Well-structured = 30, Good = 20, Adequate = 12, Poor = 4
- Relevance (20 points): Highly relevant = 20, Relevant = 14, Somewhat = 8, Not relevant = 2
- Communication (10 points): Excellent = 10, Good = 7, Adequate = 4, Poor = 1`;
  }
};

const getEvaluationFocus = (category, questionType, hasCode, wordCount) => {
  let focus = [];
  
  if (questionType === 'coding') {
    focus.push('Prioritize code correctness and test results');
    focus.push('Evaluate algorithm efficiency and time/space complexity');
    focus.push('Assess code readability and best practices');
    focus.push('Check for edge case handling');
  } else {
    if (wordCount < 30) {
      focus.push('CRITICAL: Answer is too brief - significant points deduction needed');
    } else if (wordCount < 60) {
      focus.push('Answer lacks sufficient detail - moderate deduction');
    }
    
    switch (category.toLowerCase()) {
      case 'technical':
        focus.push('Look for specific technical details and examples');
        focus.push('Evaluate depth of understanding vs surface-level knowledge');
        focus.push('Check for practical application and real-world context');
        if (hasCode) focus.push('Assess code quality and technical implementation');
        break;
      case 'behavioral':
        focus.push('Verify STAR method usage (Situation, Task, Action, Result)');
        focus.push('Look for specific, quantifiable examples and outcomes');
        focus.push('Assess personal accountability and learning mindset');
        break;
      case 'hr':
        focus.push('Evaluate authenticity and self-awareness');
        focus.push('Check alignment with professional values and goals');
        focus.push('Assess communication style and cultural fit indicators');
        break;
    }
  }
  
  return focus.join('\n- ');
};

const parseAIResponse = (response) => {
  try {
    // Try to extract JSON from response
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      
      // Validate required fields
      if (!parsed.score || !parsed.feedback || !parsed.strengths || !parsed.improvements) {
        throw new Error('Missing required fields');
      }
      
      // Ensure score is within valid range
      parsed.score = Math.max(0, Math.min(100, parseInt(parsed.score)));
      
      // Ensure arrays have content
      if (!Array.isArray(parsed.strengths) || parsed.strengths.length === 0) {
        parsed.strengths = ['Response provided', 'Attempted to answer question'];
      }
      
      if (!Array.isArray(parsed.improvements) || parsed.improvements.length === 0) {
        parsed.improvements = ['Provide more specific details', 'Include concrete examples'];
      }
      
      return parsed;
    }
    throw new Error('No JSON found in response');
  } catch (error) {
    console.error('AI response parsing error:', error);
    return {
      score: 65,
      feedback: "Response received but could not be properly evaluated due to formatting issues. Please ensure your answer is complete and well-structured.",
      strengths: ["Provided a response", "Attempted to address the question"],
      improvements: ["Provide more detailed explanations", "Include specific examples", "Structure your response more clearly"]
    };
  }
};

module.exports = { evaluateAnswer };