import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function GradeManagement() {
  const [grades, setGrades] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    student_id: '',
    course_id: '',
    marks_obtained: '',
    total_marks: '100',
    semester: '1'
  });
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  useEffect(() => {
    fetchGrades();
    if (role === 'teacher' || role === 'admin') {
      fetchStudents();
      fetchCourses();
    }
  }, []);

  const fetchGrades = async () => {
    try {
      const response = await axios.get('/api/grades', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setGrades(response.data);
    } catch (err) {
      setError('Failed to load grades');
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await axios.get('/api/students', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStudents(response.data);
    } catch (err) {
      console.error('Failed to load students');
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await axios.get('/api/courses', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCourses(response.data);
    } catch (err) {
      console.error('Failed to load courses');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/grades', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Grade recorded successfully');
      setFormData({ student_id: '', course_id: '', marks_obtained: '', total_marks: '100', semester: '1' });
      fetchGrades();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to record grade');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`/api/grades/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSuccess('Grade deleted successfully');
        fetchGrades();
      } catch (err) {
        setError('Failed to delete grade');
      }
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Grade Management</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      
      {(role === 'teacher' || role === 'admin') && (
        <div className="card">
          <h3>Record Grade</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Student</label>
              <select name="student_id" value={formData.student_id} onChange={handleChange} required>
                <option value="">Select a student</option>
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} - {s.roll_number}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Course</label>
              <select name="course_id" value={formData.course_id} onChange={handleChange} required>
                <option value="">Select a course</option>
                {courses.map(c => (
                  <option key={c.id} value={c.id}>{c.name} - {c.code}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Marks Obtained</label>
              <input type="number" name="marks_obtained" value={formData.marks_obtained} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Total Marks</label>
              <input type="number" name="total_marks" value={formData.total_marks} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Semester</label>
              <select name="semester" value={formData.semester} onChange={handleChange}>
                <option value="1">1</option>
                <option value="2">2</option>
              </select>
            </div>
            <button type="submit" className="btn btn-success">Record Grade</button>
          </form>
        </div>
      )}
      
      <h3 style={{ marginTop: '2rem' }}>All Grades</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Course</th>
            <th>Semester</th>
            <th>Marks</th>
            <th>Grade</th>
            {role === 'admin' && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {grades.map(grade => (
            <tr key={grade.id}>
              <td>{grade.student_name}</td>
              <td>{grade.course_name}</td>
              <td>{grade.semester}</td>
              <td>{grade.marks_obtained}/{grade.total_marks}</td>
              <td><strong>{grade.grade}</strong></td>
              {role === 'admin' && (
                <td>
                  <button 
                    onClick={() => handleDelete(grade.id)}
                    className="btn btn-danger"
                    style={{ padding: '5px 10px', fontSize: '12px' }}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
