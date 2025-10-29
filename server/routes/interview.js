const express = require('express');
const { getQuestions, evaluateAnswer, runCode, saveInterviewResults, getUserStats } = require('../controllers/interviewController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/questions', getQuestions);
router.post('/evaluate', auth, evaluateAnswer);
router.post('/run-code', auth, runCode);
router.post('/save-results', auth, saveInterviewResults);
router.get('/user-stats', auth, getUserStats);

module.exports = router;