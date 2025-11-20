import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const taskCount = JSON.parse(localStorage.getItem("tasks") || "[]").length;

  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#0d47a1",
      padding: "8px 20px",
    },
    logoContainer: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
    },
    logoImg: {
      height: "50px",
      width: "50px",
      borderRadius: "40%",
    },
    logoText: {
      color: "#fff",
      fontSize: "27px",
      fontWeight: "bold",
    },
    links: {
      listStyle: "none",
      display: "flex",
      gap: "15px",
      margin: 0,
      padding: 0,
    },
    link: {
      color: "#fff",
      textDecoration: "none",
      fontSize: "17px",
    },
    taskBadge: {
      display: "flex",
      alignItems: "center",
      background: "#4caf50",
      padding: "6px 10px",
      borderRadius: "8px",
    },
    badge: {
      background: "#fff",
      color: "#111",
      borderRadius: "12px",
      padding: "2px 8px",
      fontWeight: 700,
      marginLeft: "8px",
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logoContainer}>
        <img src="/taskmaster.png" alt="TaskMaster Logo" style={styles.logoImg} />
        <h2 style={styles.logoText}>TaskMaster</h2>
      </div>

      <ul style={styles.links}>
        <li><Link to="/" style={styles.link}>Home</Link></li>
        <li><Link to="/about" style={styles.link}>About</Link></li>
        <li><Link to="/taskmanager" style={styles.link}>Tasks</Link></li>
        {user && (
          <li><Link to="/reminder" style={styles.link}>🔔 Reminders</Link></li>
        )}
        {user?.role === "admin" && (
          <li><Link to="/reports" style={styles.link}>Admin Reports</Link></li>
        )}
        {!user && (
          <>
            <li><Link to="/login" style={styles.link}>Login</Link></li>
            <li><Link to="/signup" style={styles.link}>Signup</Link></li>
          </>
        )}
      </ul>
      <div style={styles.taskBadge}>
        <span>Tasks</span>
        <span style={styles.badge}>{taskCount}</span>
      </div>
      {user ? <div style={{ marginLeft: "16px", color: "#fff" }}>{user.email}</div> : null}
    </nav>
  );
}

export default Navbar;
