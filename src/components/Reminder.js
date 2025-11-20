import React, { useState, useEffect } from "react";
import '../index.css';
import axios from "axios";

const Reminder = () => {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const [selectedTasks, setSelectedTasks] = useState([]);
  const [activeView, setActiveView] = useState('today');
  const [reminderSettings, setReminderSettings] = useState({
    emailReminder: true,
    daysBefore: 1,
    priority: 'medium'
  });
  const [message, setMessage] = useState("");
  const [newTask, setNewTask] = useState({ title: '', description: '', dueDate: '', priority: 'medium' });

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.fontFamily = "'Inter', 'Segoe UI', sans-serif";
    document.body.style.background = "#f8f9fa";
    document.body.style.color = "#2d2d2d";

    // Get user info
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Get tasks from localStorage
    const localTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    setTasks(localTasks);
  }, []);

  const handleTaskSelect = (taskId) => {
    setSelectedTasks(prev => 
      prev.includes(taskId) 
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  };

  const handlePriorityChange = (taskId, priority) => {
    const updatedTasks = tasks.map(task => 
      task.id === taskId ? { ...task, priority } : task
    );
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const addNewTask = () => {
    if (!newTask.title.trim()) return;
    
    const task = {
      id: Date.now(),
      title: newTask.title,
      description: newTask.description,
      dueDate: newTask.dueDate,
      priority: newTask.priority,
      assigneeName: user?.username || 'Unassigned',
      assigneeEmail: user?.email || '',
      createdAt: new Date().toISOString()
    };
    
    const updatedTasks = [...tasks, task];
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    
    setNewTask({ title: '', description: '', dueDate: '', priority: 'medium' });
  };

  const sendReminders = async () => {
    if (selectedTasks.length === 0) {
      setMessage("Please select at least one task to send reminders for.");
      return;
    }

    try {
      const selectedTaskData = tasks.filter(task => selectedTasks.includes(task.id));
      
      const response = await axios.post("http://localhost:5001/api/reminders/send", {
        tasks: selectedTaskData,
        user: user,
        settings: reminderSettings
      });

      setMessage("✅ Reminders sent successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage("❌ Failed to send reminders. Please try again.");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#e74c3c';
      case 'medium': return '#f39c12';
      case 'low': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  const isTaskDueToday = (dueDate) => {
    if (!dueDate) return false;
    const due = new Date(dueDate);
    const today = new Date();
    return due.toDateString() === today.toDateString();
  };

  const isTaskDueSoon = (dueDate) => {
    if (!dueDate) return false;
    const due = new Date(dueDate);
    const now = new Date();
    const diffDays = Math.ceil((due - now) / (1000 * 60 * 60 * 24));
    return diffDays <= reminderSettings.daysBefore && diffDays >= 0;
  };

  const getFilteredTasks = () => {
    switch (activeView) {
      case 'today':
        return tasks.filter(task => isTaskDueToday(task.dueDate));
      case 'upcoming':
        return tasks.filter(task => isTaskDueSoon(task.dueDate) && !isTaskDueToday(task.dueDate));
      case 'all':
        return tasks;
      default:
        return tasks;
    }
  };

  const containerStyle = {
    display: 'flex',
    minHeight: '100vh',
    background: '#f8f9fa'
  };

  const sidebarStyle = {
    width: '280px',
    background: 'white',
    borderRight: '1px solid #e1e5e9',
    padding: '24px 0',
    display: 'flex',
    flexDirection: 'column'
  };

  const mainContentStyle = {
    flex: 1,
    padding: '24px',
    background: '#f8f9fa'
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
    padding: '0 24px'
  };

  const addTaskButtonStyle = {
    background: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    padding: '12px 24px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    margin: '0 24px 24px 24px'
  };

  const navItemStyle = (isActive) => ({
    display: 'flex',
    alignItems: 'center',
    padding: '12px 24px',
    color: isActive ? '#e74c3c' : '#5e6c84',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: isActive ? '600' : '400',
    background: isActive ? '#fdf2f2' : 'transparent',
    borderRight: isActive ? '3px solid #e74c3c' : '3px solid transparent',
    cursor: 'pointer'
  });

  const taskItemStyle = {
    background: 'white',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '8px',
    border: '1px solid #e1e5e9',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  };

  const selectedTaskStyle = {
    ...taskItemStyle,
    border: '1px solid #e74c3c',
    background: '#fdf2f2'
  };

  const priorityDotStyle = (priority) => ({
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: getPriorityColor(priority),
    flexShrink: 0
  });

  const taskInputStyle = {
    width: '100%',
    padding: '12px 16px',
    border: '1px solid #e1e5e9',
    borderRadius: '6px',
    fontSize: '14px',
    outline: 'none',
    background: 'white'
  };

  const sectionStyle = {
    background: 'white',
    borderRadius: '8px',
    padding: '24px',
    marginBottom: '24px',
    border: '1px solid #e1e5e9'
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div style={containerStyle}>
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <div style={headerStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#e74c3c', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
              {user?.username?.charAt(0) || 'U'}
            </div>
            <span style={{ fontWeight: '600', color: '#2c3e50' }}>{user?.username || 'User'}</span>
          </div>
        </div>

        <button style={addTaskButtonStyle}>
          <span>+</span> Add task
        </button>

        <div style={{ flex: 1 }}>
          <div style={{ padding: '0 24px', marginBottom: '16px' }}>
            <div style={{ fontSize: '12px', fontWeight: '600', color: '#5e6c84', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Navigation
            </div>
          </div>
          
          <div style={navItemStyle(activeView === 'search')} onClick={() => setActiveView('search')}>
            <span style={{ marginRight: '12px' }}>🔍</span>
            Search
          </div>
          
          <div style={navItemStyle(activeView === 'inbox')} onClick={() => setActiveView('inbox')}>
            <span style={{ marginRight: '12px' }}>📥</span>
            Inbox
          </div>
          
          <div style={navItemStyle(activeView === 'today')} onClick={() => setActiveView('today')}>
            <span style={{ marginRight: '12px' }}>📅</span>
            Today
          </div>
          
          <div style={navItemStyle(activeView === 'upcoming')} onClick={() => setActiveView('upcoming')}>
            <span style={{ marginRight: '12px' }}>⏰</span>
            Upcoming
          </div>
          
          <div style={navItemStyle(activeView === 'filters')} onClick={() => setActiveView('filters')}>
            <span style={{ marginRight: '12px' }}>🏷️</span>
            Filters & Labels
          </div>

          <div style={{ padding: '0 24px', marginTop: '32px', marginBottom: '16px' }}>
            <div style={{ fontSize: '12px', fontWeight: '600', color: '#5e6c84', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Reminder Settings
            </div>
          </div>

          <div style={{ padding: '0 24px' }}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#5e6c84', marginBottom: '8px' }}>
                Days Before Due Date
              </label>
              <select 
                style={taskInputStyle}
                value={reminderSettings.daysBefore}
                onChange={(e) => setReminderSettings(prev => ({
                  ...prev,
                  daysBefore: parseInt(e.target.value)
                }))}
              >
                <option value={1}>1 Day</option>
                <option value={2}>2 Days</option>
                <option value={3}>3 Days</option>
                <option value={7}>1 Week</option>
              </select>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#5e6c84', marginBottom: '8px' }}>
                Email Reminders
              </label>
              <select 
                style={taskInputStyle}
                value={reminderSettings.emailReminder}
                onChange={(e) => setReminderSettings(prev => ({
                  ...prev,
                  emailReminder: e.target.value === 'true'
                }))}
              >
                <option value="true">Enabled</option>
                <option value="false">Disabled</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={mainContentStyle}>
        <div style={headerStyle}>
          <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#2c3e50', margin: 0 }}>
            {activeView === 'today' ? 'Today' : 
             activeView === 'upcoming' ? 'Upcoming' : 
             activeView === 'inbox' ? 'Inbox' : 
             activeView === 'search' ? 'Search' : 
             activeView === 'filters' ? 'Filters & Labels' : 'Tasks'}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button style={{ padding: '8px 16px', border: '1px solid #e1e5e9', borderRadius: '6px', background: 'white', cursor: 'pointer', fontSize: '14px' }}>
              View
            </button>
          </div>
        </div>

        {/* Add New Task */}
        <div style={sectionStyle}>
          <h3 style={{ marginBottom: '16px', color: '#2c3e50' }}>Add New Task</h3>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
            <input
              style={taskInputStyle}
              placeholder="Task title..."
              value={newTask.title}
              onChange={(e) => setNewTask(prev => ({ ...prev, title: e.target.value }))}
            />
            <input
              style={taskInputStyle}
              placeholder="Due date (YYYY-MM-DD)"
              value={newTask.dueDate}
              onChange={(e) => setNewTask(prev => ({ ...prev, dueDate: e.target.value }))}
            />
            <select
              style={taskInputStyle}
              value={newTask.priority}
              onChange={(e) => setNewTask(prev => ({ ...prev, priority: e.target.value }))}
            >
              <option value="low">🟢 Low</option>
              <option value="medium">🟡 Medium</option>
              <option value="high">🔴 High</option>
            </select>
            <button 
              style={{ ...addTaskButtonStyle, margin: 0, padding: '12px 24px' }}
              onClick={addNewTask}
            >
              Add
            </button>
          </div>
          <input
            style={taskInputStyle}
            placeholder="Description (optional)..."
            value={newTask.description}
            onChange={(e) => setNewTask(prev => ({ ...prev, description: e.target.value }))}
          />
        </div>

        {/* Tasks List */}
        <div style={sectionStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0, color: '#2c3e50' }}>
              {activeView === 'today' ? 'Today\'s Tasks' : 
               activeView === 'upcoming' ? 'Upcoming Tasks' : 
               'All Tasks'} ({filteredTasks.length})
            </h3>
            {selectedTasks.length > 0 && (
              <button 
                style={{ ...addTaskButtonStyle, margin: 0, padding: '8px 16px', fontSize: '12px' }}
                onClick={sendReminders}
              >
                📧 Send Reminders ({selectedTasks.length})
              </button>
            )}
          </div>
          
          {filteredTasks.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 24px', color: '#5e6c84' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📝</div>
              <p style={{ margin: 0, fontSize: '16px' }}>
                {activeView === 'today' ? 'No tasks due today. Great job!' : 
                 activeView === 'upcoming' ? 'No upcoming tasks.' : 
                 'No tasks found. Create your first task!'}
              </p>
            </div>
          ) : (
            <div>
              {filteredTasks.map((task, index) => {
                const isSelected = selectedTasks.includes(task.id);
                const isDueToday = isTaskDueToday(task.dueDate);
                const isDueSoon = isTaskDueSoon(task.dueDate);
                
                return (
                  <div 
                    key={task.id || index}
                    style={isSelected ? selectedTaskStyle : taskItemStyle}
                    onClick={() => handleTaskSelect(task.id || index)}
                  >
                    <input 
                      type="checkbox" 
                      checked={isSelected}
                      onChange={() => handleTaskSelect(task.id || index)}
                      style={{ marginRight: '12px' }}
                    />
                    
                    <div style={priorityDotStyle(task.priority)} />
                    
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ fontWeight: '500', color: '#2c3e50' }}>
                          {task.title || 'Untitled Task'}
                        </span>
                        {isDueToday && (
                          <span style={{ fontSize: '12px', color: '#e74c3c', fontWeight: '600' }}>
                            Today
                          </span>
                        )}
                        {isDueSoon && !isDueToday && (
                          <span style={{ fontSize: '12px', color: '#f39c12', fontWeight: '600' }}>
                            Due Soon
                          </span>
                        )}
                      </div>
                      
                      {task.description && (
                        <div style={{ fontSize: '14px', color: '#5e6c84', marginBottom: '4px' }}>
                          {task.description}
                        </div>
                      )}
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '12px', color: '#5e6c84' }}>
                        {task.dueDate && (
                          <span>📅 {new Date(task.dueDate).toLocaleDateString()}</span>
                        )}
                        {task.assigneeName && (
                          <span>👤 {task.assigneeName}</span>
                        )}
                        <span style={{ 
                          padding: '2px 8px', 
                          borderRadius: '12px', 
                          background: getPriorityColor(task.priority) + '20',
                          color: getPriorityColor(task.priority),
                          fontWeight: '600'
                        }}>
                          {task.priority || 'Not Set'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Message */}
        {message && (
          <div style={{ 
            padding: '16px', 
            borderRadius: '8px',
            background: message.includes('✅') ? '#d4edda' : '#f8d7da',
            color: message.includes('✅') ? '#155724' : '#721c24',
            fontWeight: '500',
            marginTop: '16px'
          }}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reminder;
