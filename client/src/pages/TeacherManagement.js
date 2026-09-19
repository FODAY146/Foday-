import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function TeacherManagement() {
  const [teachers, setTeachers] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const response = await axios.get('/api/teachers', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTeachers(response.data);
    } catch (err) {
      setError('Failed to load teachers');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`/api/teachers/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSuccess('Teacher deleted successfully');
        fetchTeachers();
      } catch (err) {
        setError('Failed to delete teacher');
      }
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Teacher Management</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      
      <table className="table">
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Specialization</th>
            <th>Qualification</th>
            {role === 'admin' && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {teachers.map(teacher => (
            <tr key={teacher.id}>
              <td>{teacher.employee_id}</td>
              <td>{teacher.name}</td>
              <td>{teacher.email}</td>
              <td>{teacher.specialization || 'N/A'}</td>
              <td>{teacher.qualification || 'N/A'}</td>
              {role === 'admin' && (
                <td>
                  <button 
                    onClick={() => handleDelete(teacher.id)}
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
