const express = require('express');
const router = express.Router();
const courseController = require('../controllers/course.controller');
const authMiddleware = require('../middleware/auth');

router.get('/courses', authMiddleware, courseController.getCourses);
router.post('/courses', authMiddleware, courseController.createCourse);

module.exports = router;