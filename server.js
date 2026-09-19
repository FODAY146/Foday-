import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeDatabase } from './server/database.js';
import authRoutes from './server/routes/auth.js';
import studentRoutes from './server/routes/students.js';
import teacherRoutes from './server/routes/teachers.js';
import courseRoutes from './server/routes/courses.js';
import gradeRoutes from './server/routes/grades.js';
import attendanceRoutes from './server/routes/attendance.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database
initializeDatabase();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/grades', gradeRoutes);
app.use('/api/attendance', attendanceRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`School Management System running on port ${PORT}`);
});
