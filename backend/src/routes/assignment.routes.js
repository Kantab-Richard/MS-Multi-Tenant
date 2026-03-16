const express = require('express');
const router = express.Router();
const assignmentController = require('../controllers/assignment.controller');
const authMiddleware = require('../middleware/auth');

router.get('/assignments', authMiddleware, assignmentController.getAssignments);
router.post('/assignments', authMiddleware, assignmentController.createAssignment);

module.exports = router;