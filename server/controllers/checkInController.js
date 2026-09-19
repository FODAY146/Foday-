const pool = require('../db');

// Create a check-in record
const createCheckIn = async (req, res) => {
  const { orderId, checkInType, location, notes } = req.body;
  const userId = req.user.id;

  const validTypes = ['arrival', 'pickup', 'completed'];
  if (!validTypes.includes(checkInType)) {
    return res.status(400).json({ error: 'Invalid check-in type' });
  }

  try {
    // If orderId is provided, verify it belongs to the user
    if (orderId) {
      const orderCheck = await pool.query(
        'SELECT * FROM orders WHERE id = $1 AND user_id = $2',
        [orderId, userId]
      );
      if (orderCheck.rows.length === 0) {
        return res.status(404).json({ error: 'Order not found' });
      }
    }

    const result = await pool.query(
      'INSERT INTO check_ins (user_id, order_id, check_in_type, location, notes) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [userId, orderId || null, checkInType, location || null, notes || null]
    );

    res.status(201).json({
      message: 'Check-in recorded successfully',
      checkIn: result.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error creating check-in' });
  }
};

// Get user's check-in history
const getUserCheckIns = async (req, res) => {
  const userId = req.user.id;

  try {
    const result = await pool.query(
      `SELECT ci.*, o.status as order_status, o.total_price
       FROM check_ins ci
       LEFT JOIN orders o ON ci.order_id = o.id
       WHERE ci.user_id = $1
       ORDER BY ci.check_in_time DESC`,
      [userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching check-ins' });
  }
};

// Get check-ins for a specific order
const getOrderCheckIns = async (req, res) => {
  const { orderId } = req.params;
  const userId = req.user.id;

  try {
    // Verify order belongs to user
    const orderCheck = await pool.query(
      'SELECT * FROM orders WHERE id = $1 AND user_id = $2',
      [orderId, userId]
    );

    if (orderCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const result = await pool.query(
      'SELECT * FROM check_ins WHERE order_id = $1 ORDER BY check_in_time DESC',
      [orderId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching check-ins' });
  }
};

// Get check-in statistics
const getCheckInStats = async (req, res) => {
  const userId = req.user.id;

  try {
    const result = await pool.query(
      `SELECT 
        check_in_type,
        COUNT(*) as count
       FROM check_ins
       WHERE user_id = $1
       GROUP BY check_in_type`,
      [userId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching statistics' });
  }
};

module.exports = { createCheckIn, getUserCheckIns, getOrderCheckIns, getCheckInStats };
