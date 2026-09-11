const express = require('express');
const { body } = require('express-validator');
const { createCheckIn, getUserCheckIns, getOrderCheckIns, getCheckInStats } = require('../controllers/checkInController');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// All check-in routes require authentication
router.use(authenticateToken);

// Create a check-in
router.post('/', [
  body('checkInType').isIn(['arrival', 'pickup', 'completed']),
  body('orderId').optional().isInt(),
  body('location').optional().trim(),
  body('notes').optional().trim()
], createCheckIn);

// Get user's check-in history
router.get('/', getUserCheckIns);

// Get statistics
router.get('/stats/summary', getCheckInStats);

// Get check-ins for a specific order
router.get('/order/:orderId', getOrderCheckIns);

module.exports = router;
