const express = require('express');
const { body } = require('express-validator');
const { register, login, getCurrentUser } = require('../controllers/authController');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// Register route
router.post('/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('first_name').trim().notEmpty(),
  body('last_name').trim().notEmpty()
], register);

// Login route
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty()
], login);

// Get current user (protected route)
router.get('/me', authenticateToken, getCurrentUser);

module.exports = router;
