import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { runAsync, getAsync, allAsync } from '../database.js';
import { verifyToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Get all teachers
router.get('/', verifyToken, async (req, res) => {
  try {
    const teachers = await allAsync(`
      SELECT t.*, u.name, u.email FROM teachers t
      JOIN users u ON t.user_id = u.id
    `);
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get teacher by ID
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const teacher = await getAsync(`
      SELECT t.*, u.name, u.email FROM teachers t
      JOIN users u ON t.user_id = u.id
      WHERE t.id = ?
    `, [req.params.id]);
    
    if (!teacher) return res.status(404).json({ error: 'Teacher not found' });
    res.json(teacher);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create teacher (admin only)
router.post('/', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    const { user_id, employee_id, specialization, qualification, phone, address, hire_date } = req.body;

    if (!user_id || !employee_id) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const teacherId = uuidv4();
    await runAsync(
      `INSERT INTO teachers (id, user_id, employee_id, specialization, qualification, phone, address, hire_date) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [teacherId, user_id, employee_id, specialization, qualification, phone, address, hire_date]
    );

    res.status(201).json({ id: teacherId, message: 'Teacher created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update teacher
router.put('/:id', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    const { specialization, qualification, phone, address } = req.body;

    await runAsync(
      `UPDATE teachers SET specialization = ?, qualification = ?, phone = ?, address = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [specialization, qualification, phone, address, req.params.id]
    );

    res.json({ message: 'Teacher updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete teacher
router.delete('/:id', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    await runAsync('DELETE FROM teachers WHERE id = ?', [req.params.id]);
    res.json({ message: 'Teacher deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
