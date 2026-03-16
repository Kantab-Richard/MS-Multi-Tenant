const express = require('express');
const router = express.Router();
const studentController = require('../controllers/student.controller');
const authMiddleware = require('../middleware/auth');

router.get('/students', authMiddleware, studentController.getStudents);
router.post('/students', authMiddleware, studentController.createStudent);

module.exports = router;