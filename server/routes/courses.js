import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { runAsync, getAsync, allAsync } from '../database.js';
import { verifyToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Get all courses
router.get('/', verifyToken, async (req, res) => {
  try {
    const courses = await allAsync(`
      SELECT c.*, u.name as teacher_name FROM courses c
      LEFT JOIN teachers t ON c.teacher_id = t.id
      LEFT JOIN users u ON t.user_id = u.id
    `);
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get courses by class
router.get('/class/:className', verifyToken, async (req, res) => {
  try {
    const courses = await allAsync(`
      SELECT c.*, u.name as teacher_name FROM courses c
      LEFT JOIN teachers t ON c.teacher_id = t.id
      LEFT JOIN users u ON t.user_id = u.id
      WHERE c.class = ?
    `, [req.params.className]);
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get course by ID
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const course = await getAsync(`
      SELECT c.*, u.name as teacher_name FROM courses c
      LEFT JOIN teachers t ON c.teacher_id = t.id
      LEFT JOIN users u ON t.user_id = u.id
      WHERE c.id = ?
    `, [req.params.id]);
    
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create course (admin only)
router.post('/', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    const { code, name, description, class: className, teacher_id, credits } = req.body;

    if (!code || !name || !className) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const courseId = uuidv4();
    await runAsync(
      `INSERT INTO courses (id, code, name, description, class, teacher_id, credits) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [courseId, code, name, description, className, teacher_id, credits || 1]
    );

    res.status(201).json({ id: courseId, message: 'Course created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update course
router.put('/:id', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    const { name, description, teacher_id, credits } = req.body;

    await runAsync(
      `UPDATE courses SET name = ?, description = ?, teacher_id = ?, credits = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [name, description, teacher_id, credits, req.params.id]
    );

    res.json({ message: 'Course updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete course
router.delete('/:id', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    await runAsync('DELETE FROM courses WHERE id = ?', [req.params.id]);
    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
