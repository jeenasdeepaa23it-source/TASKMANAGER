import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Admin = () => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalTasks: 0,
    assignedTasks: 0,
    completedTasks: 0
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Get task statistics
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    setStats({
      totalTasks: tasks.length,
      assignedTasks: tasks.filter(t => t.assigneeName).length,
      completedTasks: tasks.filter(t => t.status === 'completed').length
    });
  }, []);

  const containerStyle = {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    fontFamily: "'Poppins', sans-serif"
  };

  const headerStyle = {
    background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
    color: 'white',
    padding: '2rem',
    borderRadius: '10px',
    marginBottom: '2rem',
    textAlign: 'center'
  };

  const cardStyle = {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    marginBottom: '1rem',
    border: '1px solid #e0e0e0'
  };

  const buttonStyle = {
    background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
    color: 'white',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    textDecoration: 'none',
    display: 'inline-block',
    margin: '0.5rem'
  };

  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem'
  };

  const statCardStyle = {
    ...cardStyle,
    textAlign: 'center',
    background: 'linear-gradient(135deg, #f5f5f5, #e8e8e8)'
  };

  if (!user || user.role !== 'admin') {
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <h2>Access Denied</h2>
          <p>You need admin privileges to access this page.</p>
          <Link to="/login" style={buttonStyle}>Login as Admin</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1>Admin Dashboard</h1>
        <p>Welcome back, {user.username}!</p>
      </div>

      <div style={statsGridStyle}>
        <div style={statCardStyle}>
          <h3>Total Tasks</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1976d2' }}>
            {stats.totalTasks}
          </p>
        </div>
        <div style={statCardStyle}>
          <h3>Assigned Tasks</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50' }}>
            {stats.assignedTasks}
          </p>
        </div>
        <div style={statCardStyle}>
          <h3>Completed Tasks</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff9800' }}>
            {stats.completedTasks}
          </p>
        </div>
      </div>

      <div style={cardStyle}>
        <h2>Admin Actions</h2>
        <div>
          <Link to="/reports" style={buttonStyle}>
            📊 View Reports
          </Link>
          <Link to="/taskmanager" style={buttonStyle}>
            📝 Manage Tasks
          </Link>
          <Link to="/" style={buttonStyle}>
            🏠 Go Home
          </Link>
        </div>
      </div>

      <div style={cardStyle}>
        <h2>Quick Stats</h2>
        <p><strong>Completion Rate:</strong> {stats.totalTasks > 0 ? Math.round((stats.completedTasks / stats.totalTasks) * 100) : 0}%</p>
        <p><strong>Assignment Rate:</strong> {stats.totalTasks > 0 ? Math.round((stats.assignedTasks / stats.totalTasks) * 100) : 0}%</p>
      </div>
    </div>
  );
};

export default Admin;
