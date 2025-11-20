import React, { useState, useEffect } from "react";
import '../index.css';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const sampleTasks = [
  { id: '1', title: 'Developing UI using ReactJS', desc: 'Convert figma designs to Frontend Code using reactjs.', img: 'https://picsum.photos/300/180?1', deadline: '15 days', assigneeEmail: '' },
  { id: '2', title: 'Organize webinar on IMPACT', desc: 'Organize and host webinar for stakeholders.', img: 'https://picsum.photos/300/180?2', deadline: '17 days', assigneeEmail: '' },
  { id: '3', title: 'Provide work updates to the client', desc: 'Regular updates and demos to client.', img: 'https://picsum.photos/300/180?3', deadline: '20 days', assigneeEmail: '' },
  { id: '4', title: 'Check application responsiveness', desc: 'Test responsiveness across devices.', img: 'https://picsum.photos/300/180?4', deadline: '23 days', assigneeEmail: '' },
];

const TaskManager = () => {
  const navigate = useNavigate();
  const [task, setTask] = useState({
    title: "",
    description: "",
    assigneeName: "",
    assigneeEmail: "",
    dueDate: "",
  });

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5001/api/tasks")
      .then(res => setTasks(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!task.title || !task.assigneeEmail || !task.dueDate) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5001/api/tasks", task);
      setTasks((prev) => [res.data, ...prev]);
      setTask({
        title: "",
        description: "",
        assigneeName: "",
        assigneeEmail: "",
        dueDate: "",
      });
    } catch (err) {
      alert("Failed to add task");
    }
  };

  const handleAssign = (id) => {
    navigate(`/task/${id}`);
  };

  return (
    <>
      <style>{`
        
        .page-background {
          min-height: 130vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }
        .task-card-container {
          width: 100%;
          max-width: 490px;
          background-color: #fff;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.15);
          text-align: center;
        }
        .task-card-container h2 {
          margin-bottom: 1.2rem;
          color: #484747ff;
          font-size: 1.6rem;
        }
        .task-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .task-form label {
          text-align: left;
          font-weight: 500;
          font-size: 1.1rem;
        }
        .task-form input,
        .task-form textarea {
          padding: 0.75rem;
          border: 1.5px solid #ccc;
          border-radius: 8px;
          font-size: 1rem;
          outline: none;
          transition: border 0.2s ease;
        }
        .task-form input:focus,
        .task-form textarea:focus {
          border-color: #0f1112ff;
        }
        .task-form button {
          background-color: #05ab16ff;
          color: white;
          padding: 0.8rem;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        .task-form button:hover {
          background-color: #048609e5;
        }
        .task-list {
          margin-top: 2rem;
          text-align: left;
        }
        .task-item {
          background-color: #f9f9f9;
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 1rem;
          margin-bottom: 1rem;
          box-shadow: 0 2px 6px rgba(0,0,0,0.05);
        }
        .task-item h3 {
          margin: 0 0 0.5rem;
          color: #0078D4;
        }
        .empty-msg {
          color: #666;
          font-size: 0.95rem;
          text-align: center;
          margin-top: 1rem;
        }
      `}</style>

      <div className="page-background">
        <div className="task-card-container">
          <h2>📋 Task Manager</h2><br />

          <form onSubmit={handleSubmit} className="task-form">
            <label htmlFor="title">Task Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={task.title}
              onChange={handleChange}
              required
            />

            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={task.description}
              onChange={handleChange}
              rows="3"
            />

            <label htmlFor="assigneeName">Assignee Name</label>
            <input
              type="text"
              id="assigneeName"
              name="assigneeName"
              value={task.assigneeName}
              onChange={handleChange}
            />

            <label htmlFor="assigneeEmail">Assignee Email</label>
            <input
              type="email"
              id="assigneeEmail"
              name="assigneeEmail"
              value={task.assigneeEmail}
              onChange={handleChange}
              required
            />

            <label htmlFor="dueDate">Due Date</label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              value={task.dueDate}
              onChange={handleChange}
              required
            />

            <button type="submit">+ Add Task</button>
          </form>

          <div className="task-list">
            {tasks.length === 0 ? (
              <p className="empty-msg">✨ No tasks yet. Add one above...</p>
            ) : (
              tasks.map((t, index) => (
                <div key={t._id || index} className="task-item">
                  <p><strong>Task: </strong> {t.title}</p>
                  <p><strong>Description: </strong> {t.description}</p>
                  <p>
                    <strong>Assignee:</strong> {t.assigneeName || "N/A"} ({t.assigneeEmail})
                  </p>
                  <p>
                    <strong>Due:</strong> {t.dueDate}
                  </p>
                  <div style={{marginTop:10}}>
                    <button onClick={() => handleAssign(t.id)} style={{padding:'8px 12px', borderRadius:6, border:'1px solid #ccc', background:'#fff', cursor:'pointer'}}>Assign Task</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default TaskManager;