const express = require('express');
const router = express.Router();
const subjectController = require('../controllers/subject.controller');
const authMiddleware = require('../middleware/auth');

router.get('/subjects', authMiddleware, subjectController.getSubjects);
router.post('/subjects', authMiddleware, subjectController.createSubject);

module.exports = router;