const express = require('express');
const router = express.Router();
const questionController = require('../controllers/question.controller');
const authMiddleware = require('../middleware/auth');

router.get('/questions', authMiddleware, questionController.getQuestions);
router.post('/questions', authMiddleware, questionController.createQuestion);

module.exports = router;