import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { runAsync, getAsync, allAsync } from '../database.js';
import { verifyToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Get all students
router.get('/', verifyToken, async (req, res) => {
  try {
    const students = await allAsync(`
      SELECT s.*, u.name, u.email FROM students s
      JOIN users u ON s.user_id = u.id
    `);
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get student by ID
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const student = await getAsync(`
      SELECT s.*, u.name, u.email FROM students s
      JOIN users u ON s.user_id = u.id
      WHERE s.id = ?
    `, [req.params.id]);
    
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create student (admin only)
router.post('/', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    const { user_id, roll_number, class: className, date_of_birth, phone, address, parent_name, parent_phone } = req.body;

    if (!user_id || !roll_number || !className) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const studentId = uuidv4();
    await runAsync(
      `INSERT INTO students (id, user_id, roll_number, class, date_of_birth, phone, address, parent_name, parent_phone) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [studentId, user_id, roll_number, className, date_of_birth, phone, address, parent_name, parent_phone]
    );

    res.status(201).json({ id: studentId, message: 'Student created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update student
router.put('/:id', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    const { roll_number, class: className, date_of_birth, phone, address, parent_name, parent_phone } = req.body;

    await runAsync(
      `UPDATE students SET roll_number = ?, class = ?, date_of_birth = ?, phone = ?, address = ?, parent_name = ?, parent_phone = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [roll_number, className, date_of_birth, phone, address, parent_name, parent_phone, req.params.id]
    );

    res.json({ message: 'Student updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete student
router.delete('/:id', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    await runAsync('DELETE FROM students WHERE id = ?', [req.params.id]);
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
