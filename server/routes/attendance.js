import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { runAsync, getAsync, allAsync } from '../database.js';
import { verifyToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Get all attendance
router.get('/', verifyToken, async (req, res) => {
  try {
    const attendance = await allAsync(`
      SELECT a.*, s.roll_number, u.name as student_name, c.name as course_name
      FROM attendance a
      JOIN students s ON a.student_id = s.id
      JOIN users u ON s.user_id = u.id
      JOIN courses c ON a.course_id = c.id
      ORDER BY a.attendance_date DESC
    `);
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get attendance for a student
router.get('/student/:studentId', verifyToken, async (req, res) => {
  try {
    const attendance = await allAsync(`
      SELECT a.*, c.name as course_name, c.code
      FROM attendance a
      JOIN courses c ON a.course_id = c.id
      WHERE a.student_id = ?
      ORDER BY a.attendance_date DESC
    `, [req.params.studentId]);
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get attendance for a course
router.get('/course/:courseId', verifyToken, async (req, res) => {
  try {
    const attendance = await allAsync(`
      SELECT a.*, s.roll_number, u.name as student_name
      FROM attendance a
      JOIN students s ON a.student_id = s.id
      JOIN users u ON s.user_id = u.id
      WHERE a.course_id = ?
      ORDER BY a.attendance_date DESC
    `, [req.params.courseId]);
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Record attendance (teachers/admin)
router.post('/', verifyToken, authorizeRole('teacher', 'admin'), async (req, res) => {
  try {
    const { student_id, course_id, attendance_date, status, remarks } = req.body;

    if (!student_id || !course_id || !attendance_date || !status) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!['present', 'absent', 'late'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const attendanceId = uuidv4();
    await runAsync(
      `INSERT INTO attendance (id, student_id, course_id, attendance_date, status, remarks) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [attendanceId, student_id, course_id, attendance_date, status, remarks]
    );

    res.status(201).json({ id: attendanceId, message: 'Attendance recorded successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update attendance
router.put('/:id', verifyToken, authorizeRole('teacher', 'admin'), async (req, res) => {
  try {
    const { status, remarks } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    await runAsync(
      `UPDATE attendance SET status = ?, remarks = ? WHERE id = ?`,
      [status, remarks, req.params.id]
    );

    res.json({ message: 'Attendance updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete attendance
router.delete('/:id', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    await runAsync('DELETE FROM attendance WHERE id = ?', [req.params.id]);
    res.json({ message: 'Attendance deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
