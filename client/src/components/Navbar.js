import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav>
      <h1>☕ Coffee Shop</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/orders">My Orders</Link></li>
        <li><Link to="/check-in">Check In</Link></li>
        <li><span>{user && `Welcome, ${user.first_name}`}</span></li>
        <li><button onClick={handleLogout}>Logout</button></li>
      </ul>
    </nav>
  );
}

export default Navbar;
