const pool = require('../db');

// Create new order
const createOrder = async (req, res) => {
  const { items, notes } = req.body;
  const userId = req.user.id;

  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain at least one item' });
  }

  try {
    // Start a transaction
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      let totalPrice = 0;

      // Get prices for items and calculate total
      for (const item of items) {
        const productResult = await client.query(
          'SELECT price FROM coffee_products WHERE id = $1',
          [item.coffee_product_id]
        );

        if (productResult.rows.length === 0) {
          throw new Error(`Product ${item.coffee_product_id} not found`);
        }

        const price = productResult.rows[0].price;
        totalPrice += price * (item.quantity || 1);
      }

      // Create order
      const orderResult = await client.query(
        'INSERT INTO orders (user_id, total_price, notes, status) VALUES ($1, $2, $3, $4) RETURNING *',
        [userId, totalPrice, notes || null, 'pending']
      );

      const orderId = orderResult.rows[0].id;

      // Add order items
      for (const item of items) {
        const productResult = await client.query(
          'SELECT price FROM coffee_products WHERE id = $1',
          [item.coffee_product_id]
        );

        await client.query(
          'INSERT INTO order_items (order_id, coffee_product_id, quantity, price, customization) VALUES ($1, $2, $3, $4, $5)',
          [orderId, item.coffee_product_id, item.quantity || 1, productResult.rows[0].price, item.customization || null]
        );
      }

      await client.query('COMMIT');

      res.status(201).json({
        message: 'Order created successfully',
        order: orderResult.rows[0]
      });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error creating order' });
  }
};

// Get user's orders
const getUserOrders = async (req, res) => {
  const userId = req.user.id;

  try {
    const result = await pool.query(
      'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching orders' });
  }
};

// Get order details with items
const getOrderDetails = async (req, res) => {
  const { orderId } = req.params;
  const userId = req.user.id;

  try {
    // Verify order belongs to user
    const orderResult = await pool.query(
      'SELECT * FROM orders WHERE id = $1 AND user_id = $2',
      [orderId, userId]
    );

    if (orderResult.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Get order items
    const itemsResult = await pool.query(
      `SELECT oi.*, cp.name, cp.category FROM order_items oi
       JOIN coffee_products cp ON oi.coffee_product_id = cp.id
       WHERE oi.order_id = $1`,
      [orderId]
    );

    res.json({
      order: orderResult.rows[0],
      items: itemsResult.rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching order details' });
  }
};

// Update order status
const updateOrderStatus = async (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;
  const userId = req.user.id;

  const validStatuses = ['pending', 'confirmed', 'in_preparation', 'ready', 'completed', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  try {
    // Verify order belongs to user
    const checkResult = await pool.query(
      'SELECT * FROM orders WHERE id = $1 AND user_id = $2',
      [orderId, userId]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const result = await pool.query(
      'UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [status, orderId]
    );

    res.json({
      message: 'Order status updated',
      order: result.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error updating order' });
  }
};

module.exports = { createOrder, getUserOrders, getOrderDetails, updateOrderStatus };
