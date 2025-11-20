import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Admin from './components/Admin';
import TaskManager from './components/TaskManager'; // if exists
import TaskAssign from './components/TaskAssign'; // added
import Login from './components/Login'; // if exists
import Signup from './components/Signup'; // if exists
import Reports from './components/Reports'; // added
import Reminder from './components/Reminder'; // added

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <NavBar /> 
        <div style={{ flex: '1', padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/taskmanager" element={<TaskManager />} />
            <Route path="/task/:id" element={<TaskAssign />} /> {/* added */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/reports" element={<Reports />} /> {/* added */}
            <Route path="/reminder" element={<Reminder />} /> {/* added */}
            {/* ...other routes... */}
          </Routes>
        </div>

        <Footer /> 
      </div>
    </Router>
  );
}

export default App;