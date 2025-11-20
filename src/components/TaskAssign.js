import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const TaskAssign = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [assigneeName, setAssigneeName] = useState('');
  const [assigneeEmail, setAssigneeEmail] = useState('');

  useEffect(() => {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const t = tasks.find(x => x.id === id) || null;
    setTask(t);
    if (!t) {
      // if not found, redirect back to list
      setTimeout(() => navigate('/taskmanager'), 800);
    }
  }, [id, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const idx = tasks.findIndex(x => x.id === id);
    if (idx !== -1) {
      tasks[idx] = { ...tasks[idx], assigneeName, assigneeEmail };
      localStorage.setItem('tasks', JSON.stringify(tasks));
    } else {
      // if tasks not used yet, create one in storage
      tasks.push({ id, title: task?.title || 'Untitled', desc: task?.desc || '', assigneeName, assigneeEmail });
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    navigate('/admin'); // after assign go to admin or list as desired
  };

  if (!task) return <div style={{paddingTop:'6rem', textAlign:'center'}}>Loading or task not found…</div>;

  return (
    <div style={{paddingTop:'5rem', minHeight:'80vh', background:'#f3f6f9'}}>
      <div style={{maxWidth:900, margin:'0 auto', padding:20}}>
        <h2>Assign Task</h2>
        <div style={{background:'#fff', padding:16, borderRadius:8, boxShadow:'0 6px 18px rgba(0,0,0,0.04)'}}>
          <h3>{task.title}</h3>
          <p style={{color:'#555'}}>{task.desc}</p>
          <form onSubmit={handleSubmit} style={{marginTop:12, display:'flex', flexDirection:'column', gap:10}}>
            <input required placeholder="Assignee name" value={assigneeName} onChange={e=>setAssigneeName(e.target.value)} style={inputStyle} />
            <input required placeholder="Assignee email" value={assigneeEmail} onChange={e=>setAssigneeEmail(e.target.value)} style={inputStyle} />
            <div style={{display:'flex', gap:8}}>
              <button type="submit" style={primaryBtn}>Assign</button>
              <button type="button" onClick={()=>navigate('/taskmanager')} style={secondaryBtn}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const inputStyle = { padding:10, borderRadius:6, border:'1px solid #d1d5db', fontSize:14 };
const primaryBtn = { padding:'8px 12px', background:'#1976d2', color:'#fff', border:'none', borderRadius:6, cursor:'pointer' };
const secondaryBtn = { padding:'8px 12px', background:'#fff', color:'#333', border:'1px solid #d1d5db', borderRadius:6, cursor:'pointer' };

export default TaskAssign;
