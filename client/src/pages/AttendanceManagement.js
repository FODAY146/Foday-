import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AttendanceManagement() {
  const [attendance, setAttendance] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    student_id: '',
    course_id: '',
    attendance_date: '',
    status: 'present',
    remarks: ''
  });
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  useEffect(() => {
    fetchAttendance();
    if (role === 'teacher' || role === 'admin') {
      fetchStudents();
      fetchCourses();
    }
  }, []);

  const fetchAttendance = async () => {
    try {
      const response = await axios.get('/api/attendance', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAttendance(response.data);
    } catch (err) {
      setError('Failed to load attendance');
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
      await axios.post('/api/attendance', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Attendance recorded successfully');
      setFormData({ student_id: '', course_id: '', attendance_date: '', status: 'present', remarks: '' });
      fetchAttendance();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to record attendance');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`/api/attendance/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSuccess('Attendance deleted successfully');
        fetchAttendance();
      } catch (err) {
        setError('Failed to delete attendance');
      }
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Attendance Management</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      
      {(role === 'teacher' || role === 'admin') && (
        <div className="card">
          <h3>Record Attendance</h3>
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
              <label>Date</label>
              <input type="date" name="attendance_date" value={formData.attendance_date} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="present">Present</option>
                <option value="absent">Absent</option>
                <option value="late">Late</option>
              </select>
            </div>
            <div className="form-group">
              <label>Remarks</label>
              <textarea name="remarks" value={formData.remarks} onChange={handleChange}></textarea>
            </div>
            <button type="submit" className="btn btn-success">Record Attendance</button>
          </form>
        </div>
      )}
      
      <h3 style={{ marginTop: '2rem' }}>Attendance Records</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Course</th>
            <th>Date</th>
            <th>Status</th>
            <th>Remarks</th>
            {role === 'admin' && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {attendance.map(record => (
            <tr key={record.id}>
              <td>{record.student_name}</td>
              <td>{record.course_name}</td>
              <td>{record.attendance_date}</td>
              <td><span style={{ 
                padding: '4px 8px', 
                borderRadius: '4px',
                backgroundColor: record.status === 'present' ? '#d4edda' : record.status === 'absent' ? '#f8d7da' : '#fff3cd',
                color: record.status === 'present' ? '#155724' : record.status === 'absent' ? '#721c24' : '#856404'
              }}>{record.status.toUpperCase()}</span></td>
              <td>{record.remarks || 'N/A'}</td>
              {role === 'admin' && (
                <td>
                  <button 
                    onClick={() => handleDelete(record.id)}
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
