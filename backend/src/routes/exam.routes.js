const express = require('express');
const router = express.Router();
const examController = require('../controllers/exam.controller');
const authMiddleware = require('../middleware/auth');

router.get('/exams', authMiddleware, examController.getExams);
router.post('/exams', authMiddleware, examController.createExam);

module.exports = router;