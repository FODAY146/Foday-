import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('role');
    localStorage.removeItem('name');
    navigate('/login');
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <h1>🎓 School Management System</h1>
        <ul>
          <li><Link to="/dashboard">Dashboard</Link></li>
          <li><Link to="/students">Students</Link></li>
          {(role === 'teacher' || role === 'admin') && <li><Link to="/teachers">Teachers</Link></li>}
          {(role === 'admin') && <li><Link to="/courses">Courses</Link></li>}
          <li><Link to="/grades">Grades</Link></li>
          <li><Link to="/attendance">Attendance</Link></li>
          <li><button onClick={handleLogout} className="btn btn-secondary" style={{ marginTop: '0.5rem' }}>Logout</button></li>
        </ul>
      </nav>
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
}
