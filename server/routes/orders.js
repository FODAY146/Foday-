const express = require('express');
const { body } = require('express-validator');
const { createOrder, getUserOrders, getOrderDetails, updateOrderStatus } = require('../controllers/orderController');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// All order routes require authentication
router.use(authenticateToken);

// Create new order
router.post('/', [
  body('items').isArray().notEmpty().withMessage('Items must be a non-empty array'),
  body('notes').optional().trim()
], createOrder);

// Get all user orders
router.get('/', getUserOrders);

// Get order details
router.get('/:orderId', getOrderDetails);

// Update order status
router.patch('/:orderId/status', [
  body('status').notEmpty().isIn(['pending', 'confirmed', 'in_preparation', 'ready', 'completed', 'cancelled'])
], updateOrderStatus);

module.exports = router;
