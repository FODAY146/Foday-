import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { runAsync, getAsync, allAsync } from '../database.js';
import { verifyToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

function calculateGrade(marks, total) {
  const percentage = (marks / total) * 100;
  if (percentage >= 90) return 'A+';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B';
  if (percentage >= 60) return 'C';
  if (percentage >= 50) return 'D';
  return 'F';
}

// Get all grades
router.get('/', verifyToken, async (req, res) => {
  try {
    const grades = await allAsync(`
      SELECT g.*, s.roll_number, u.name as student_name, c.name as course_name
      FROM grades g
      JOIN students s ON g.student_id = s.id
      JOIN users u ON s.user_id = u.id
      JOIN courses c ON g.course_id = c.id
    `);
    res.json(grades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get grades for a student
router.get('/student/:studentId', verifyToken, async (req, res) => {
  try {
    const grades = await allAsync(`
      SELECT g.*, c.name as course_name, c.code
      FROM grades g
      JOIN courses c ON g.course_id = c.id
      WHERE g.student_id = ?
      ORDER BY g.semester DESC
    `, [req.params.studentId]);
    res.json(grades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get grades for a course
router.get('/course/:courseId', verifyToken, async (req, res) => {
  try {
    const grades = await allAsync(`
      SELECT g.*, s.roll_number, u.name as student_name
      FROM grades g
      JOIN students s ON g.student_id = s.id
      JOIN users u ON s.user_id = u.id
      WHERE g.course_id = ?
      ORDER BY u.name
    `, [req.params.courseId]);
    res.json(grades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add or update grade (teachers/admin)
router.post('/', verifyToken, authorizeRole('teacher', 'admin'), async (req, res) => {
  try {
    const { student_id, course_id, semester, marks_obtained, total_marks } = req.body;

    if (!student_id || !course_id || marks_obtained === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const grade = calculateGrade(marks_obtained, total_marks || 100);
    const gradeId = uuidv4();

    try {
      await runAsync(
        `INSERT INTO grades (id, student_id, course_id, semester, marks_obtained, total_marks, grade) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [gradeId, student_id, course_id, semester || 1, marks_obtained, total_marks || 100, grade]
      );
      res.status(201).json({ id: gradeId, grade, message: 'Grade recorded successfully' });
    } catch (error) {
      if (error.message.includes('UNIQUE')) {
        await runAsync(
          `UPDATE grades SET marks_obtained = ?, grade = ?, updated_at = CURRENT_TIMESTAMP
           WHERE student_id = ? AND course_id = ? AND semester = ?`,
          [marks_obtained, grade, student_id, course_id, semester || 1]
        );
        res.json({ grade, message: 'Grade updated successfully' });
      } else {
        throw error;
      }
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete grade
router.delete('/:id', verifyToken, authorizeRole('admin'), async (req, res) => {
  try {
    await runAsync('DELETE FROM grades WHERE id = ?', [req.params.id]);
    res.json({ message: 'Grade deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
