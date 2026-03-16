const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const authMiddleware = require('../middleware/auth');

router.post('/login', userController.login);
router.get('/users', authMiddleware, userController.getUsers);
router.post('/users', authMiddleware, userController.createUser);
router.get('/users/:id', authMiddleware, userController.getUserById);

module.exports = router;