import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => (
  <div style={{ width: '220px', background: '#333', color: 'white', minHeight: '100vh', padding: '1rem' }}>
    <h3>Dashboard</h3>
    <ul style={{ listStyle: 'none', padding: 0 }}>
      <li><Link to="/dashboard" style={{ color: 'white' }}>Home</Link></li>
      <li><Link to="/dashboard/products" style={{ color: 'white' }}>Products</Link></li>
      {/* Add more links */}
    </ul>
  </div>
);

export default Sidebar;
