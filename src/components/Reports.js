import React, { useState, useEffect } from "react";
import '../index.css';
import axios from "axios";

const Reports = () => {
  const [activity, setActivity] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.fontFamily = "'Poppins', sans-serif";
    document.body.style.background = "linear-gradient(135deg, #74ebd5, #ACB6E5)";
    document.body.style.color = "#2d2d2d";

    // Check if user is admin
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
    }

    // Fetch login/logout activity
    axios.get("http://localhost:5001/api/activity")
      .then(res => setActivity(res.data))
      .catch(() => setActivity([]));

    // Fetch tasks/assignment details
    axios.get("http://localhost:5001/api/tasks")
      .then(res => setTasks(res.data))
      .catch(() => {
        // Fallback to localStorage if API fails
        const localTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
        setTasks(localTasks);
      });

    // Fetch users
    axios.get("http://localhost:5001/api/users")
      .then(res => setUsers(res.data))
      .catch(() => setUsers([]));
  }, []);

  // Helper function to get task status color
  const getTaskStatusColor = (task) => {
    if (task.status === 'completed') return '#4caf50'; // Green
    if (task.status === 'in-progress') return '#ff9800'; // Orange
    if (task.assigneeName) return '#2196f3'; // Blue for assigned
    return '#9e9e9e'; // Gray for unassigned
  };

  // Helper function to get task status text
  const getTaskStatus = (task) => {
    if (task.status === 'completed') return 'Completed';
    if (task.status === 'in-progress') return 'In Progress';
    if (task.assigneeName) return 'Assigned';
    return 'Unassigned';
  };

  // Check if user is admin
  if (!user || user.role !== 'admin') {
    return (
      <div style={outerContainer}>
        <div style={cardStyle}>
          <h2 style={{ color: '#d32f2f', textAlign: 'center' }}>Access Denied</h2>
          <p style={{ textAlign: 'center' }}>You need admin privileges to view reports.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={outerContainer}>
      {/* Header */}
      <div style={headerStyle}>
        <h1>📊 Admin Reports Dashboard</h1>
        <p>Welcome, {user.username}! Here's your comprehensive task overview.</p>
      </div>

      {/* Statistics Cards */}
      <div style={statsGridStyle}>
        <div style={statCardStyle}>
          <h3>Total Tasks</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1976d2' }}>
            {tasks.length}
          </p>
        </div>
        <div style={statCardStyle}>
          <h3>Assigned Tasks</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2196f3' }}>
            {tasks.filter(t => t.assigneeName).length}
          </p>
        </div>
        <div style={statCardStyle}>
          <h3>Completed Tasks</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50' }}>
            {tasks.filter(t => t.status === 'completed').length}
          </p>
        </div>
        <div style={statCardStyle}>
          <h3>Active Users</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff9800' }}>
            {users.length}
          </p>
        </div>
      </div>

      {/* All User Assigned Tasks Table */}
      <div style={{ width: "100%", maxWidth: 1200, margin: "2rem auto" }}>
        <h3 style={{ textAlign: "center", color: "#1976d2", marginBottom: "1rem" }}>
          📋 All User Assigned Tasks
        </h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "2rem", border: "2px solid #222" }}>
            <thead>
              <tr>
                <th style={thStyle}>Task ID</th>
                <th style={thStyle}>Title</th>
                <th style={thStyle}>Description</th>
                <th style={thStyle}>Assignee</th>
                <th style={thStyle}>Assignee Email</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Due Date</th>
                <th style={thStyle}>Created</th>
              </tr>
            </thead>
            <tbody>
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ ...tdStyle, textAlign: 'center', color: '#888' }}>
                    No tasks found
                  </td>
                </tr>
              ) : (
                tasks.map((t, index) => (
                  <tr key={t.id || t._id || index} style={{ 
                    backgroundColor: getTaskStatusColor(t) + '10' // Light background color
                  }}>
                    <td style={tdStyle}>#{index + 1}</td>
                    <td style={tdStyle}>{t.title || 'Untitled'}</td>
                    <td style={tdStyle}>{t.description || t.desc || '-'}</td>
                    <td style={{ ...tdStyle, fontWeight: 'bold', color: getTaskStatusColor(t) }}>
                      {t.assigneeName || 'Unassigned'}
                    </td>
                    <td style={tdStyle}>{t.assigneeEmail || '-'}</td>
                    <td style={{ ...tdStyle, fontWeight: 'bold', color: getTaskStatusColor(t) }}>
                      {getTaskStatus(t)}
                    </td>
                    <td style={tdStyle}>
                      {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '-'}
                    </td>
                    <td style={tdStyle}>
                      {t.createdAt ? new Date(t.createdAt).toLocaleDateString() : '-'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Activity Table */}
      <div style={{ width: "100%", maxWidth: 1200, margin: "2rem auto" }}>
        <h3 style={{ textAlign: "center", color: "#1976d2", marginBottom: "1rem" }}>
          👥 User Activity
        </h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", border: "2px solid #222" }}>
            <thead>
              <tr>
                <th style={thStyle}>Username</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Role</th>
                <th style={thStyle}>Login Date</th>
                <th style={thStyle}>Login Time</th>
                <th style={thStyle}>Tasks Assigned</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ ...tdStyle, textAlign: 'center', color: '#888' }}>
                    No users found
                  </td>
                </tr>
              ) : (
                users.map((u, i) => {
                  const userTasks = tasks.filter(t => t.assigneeEmail === u.email);
                  return (
                    <tr key={i} style={{ 
                      backgroundColor: u.role === 'admin' ? '#e3f2fd' : '#f5f5f5'
                    }}>
                      <td style={tdStyle}>{u.username}</td>
                      <td style={tdStyle}>{u.email}</td>
                      <td style={{ 
                        ...tdStyle, 
                        fontWeight: 'bold',
                        color: u.role === 'admin' ? '#d32f2f' : '#1976d2'
                      }}>
                        {u.role?.toUpperCase() || 'USER'}
                      </td>
                      <td style={tdStyle}>-</td>
                      <td style={tdStyle}>-</td>
                      <td style={{ ...tdStyle, fontWeight: 'bold', color: '#4caf50' }}>
                        {userTasks.length}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const outerContainer = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "80vh",
  padding: "1rem",
};

const headerStyle = {
  background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
  color: 'white',
  padding: '2rem',
  borderRadius: '10px',
  marginBottom: '2rem',
  textAlign: 'center',
  width: '100%',
  maxWidth: '1200px'
};

const statsGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '1rem',
  marginBottom: '2rem',
  width: '100%',
  maxWidth: '1200px'
};

const statCardStyle = {
  background: 'white',
  padding: '1.5rem',
  borderRadius: '10px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  textAlign: 'center',
  border: '1px solid #e0e0e0'
};

const cardStyle = {
  background: 'white',
  padding: '2rem',
  borderRadius: '10px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  marginBottom: '1rem',
  border: '1px solid #e0e0e0',
  maxWidth: '600px',
  textAlign: 'center'
};

const thStyle = {
  background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
  padding: '0.75rem 1rem',
  textAlign: 'left',
  fontWeight: 700,
  color: '#fff',
  border: '2px solid #1976d2',
};

const tdStyle = {
  padding: '0.7rem 1rem',
  border: '2px solid #ddd',
  color: '#333',
  background: '#fff',
};

export default Reports;