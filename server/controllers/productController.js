const pool = require('../db');

// Get all coffee products
const getAllProducts = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM coffee_products WHERE available = true ORDER BY category, name');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching products' });
  }
};

// Get product by ID
const getProductById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('SELECT * FROM coffee_products WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching product' });
  }
};

// Get products by category
const getProductsByCategory = async (req, res) => {
  const { category } = req.params;

  try {
    const result = await pool.query(
      'SELECT * FROM coffee_products WHERE category = $1 AND available = true ORDER BY name',
      [category]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching products' });
  }
};

module.exports = { getAllProducts, getProductById, getProductsByCategory };
