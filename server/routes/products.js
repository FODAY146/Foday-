const express = require('express');
const { getAllProducts, getProductById, getProductsByCategory } = require('../controllers/productController');

const router = express.Router();

// Get all products
router.get('/', getAllProducts);

// Get products by category
router.get('/category/:category', getProductsByCategory);

// Get specific product
router.get('/:id', getProductById);

module.exports = router;
