const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacher.controller');
const authMiddleware = require('../middleware/auth');

router.get('/teachers', authMiddleware, teacherController.getTeachers);
router.post('/teachers', authMiddleware, teacherController.createTeacher);

module.exports = router;