const express = require('express');
const router = express.Router();
const schoolController = require('../controllers/school.controller');
const authMiddleware = require('../middleware/auth');

router.get('/schools', authMiddleware, schoolController.getSchools);
router.post('/schools', authMiddleware, schoolController.createSchool);

module.exports = router;