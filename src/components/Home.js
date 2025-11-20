import React, { useEffect, useState } from 'react';
import '../index.css';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  // 🔹 Hover handlers for cards
  const handleCardHover = (e, isHover) => {
    e.currentTarget.style.transform = isHover ? "translateY(-8px) scale(1.02)" : "translateY(0) scale(1)";
    e.currentTarget.style.boxShadow = isHover
      ? "0 8px 20px rgba(0,0,0,0.15)"
      : "0 3px 8px rgba(0,0,0,0.05)";
  };

  // 🔹 Hover handlers for buttons
  const handleButtonHover = (e, isHover) => {
    e.currentTarget.style.backgroundColor = isHover ? "#1565c0" : "#1976d2";
    e.currentTarget.style.transform = isHover ? "translateY(-4px)" : "translateY(0)";
    e.currentTarget.style.boxShadow = isHover
      ? "0 6px 15px rgba(0,0,0,0.2)"
      : "none";
  };

  return (
    <div style={wrapperStyle}>
      {/* 🔹 Intro Section */}
      <section style={introGridStyle}>
        <div style={introTextStyle}>
          <h1 style={headingStyle}>Organize Your Work, Boost Your Productivity</h1>
          <p style={paragraphStyle}>
            Welcome to TaskMaster – your smart task manager. Whether you're planning daily goals, managing team workflows,
            or handling personal projects, our app helps you stay organized and efficient.
          </p>
          <p style={paragraphStyle}>
            Prioritize tasks, track progress, and collaborate with your team — all in one clean and intuitive dashboard.
          </p>

          <div style={{ marginTop: '2rem', fontSize: '1.2rem' }}>
            {user ? (
              <>
                <span style={{ color: '#1565c0' }}>
                  Welcome, <strong>{user.email}</strong>
                </span>
                <div style={buttonGroupStyle}>
                  {/* 🔹 Logout Button */}
                  <button
                    onClick={handleLogout}
                    style={buttonStyle}
                    onMouseEnter={(e) => handleButtonHover(e, true)}
                    onMouseLeave={(e) => handleButtonHover(e, false)}
                  >
                    Logout
                  </button>

                  {/* 🔹 Go to Task Manager */}
                  <Link
                    to="/taskmanager"
                    style={buttonStyle}
                    onMouseEnter={(e) => handleButtonHover(e, true)}
                    onMouseLeave={(e) => handleButtonHover(e, false)}
                  >
                    Go to Task Master
                  </Link>

                  {/* 🔹 Admin Reports Button — only for admins */}
                  {user?.role === "admin" && (
                    <Link
                      to="/reports"
                      style={buttonStyle}
                      onMouseEnter={(e) => handleButtonHover(e, true)}
                      onMouseLeave={(e) => handleButtonHover(e, false)}
                    >
                      Admin Reports
                    </Link>
                  )}
                </div>
              </>
            ) : (
              <div>
                <p style={{ color: '#e53935' }}>No user is logged in.</p>
                <div style={buttonGroupStyle}>
                  <Link
                    to="/login"
                    style={buttonStyle}
                    onMouseEnter={(e) => handleButtonHover(e, true)}
                    onMouseLeave={(e) => handleButtonHover(e, false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    style={buttonStyle}
                    onMouseEnter={(e) => handleButtonHover(e, true)}
                    onMouseLeave={(e) => handleButtonHover(e, false)}
                  >
                    Signup
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        <img
          src="https://img.freepik.com/free-vector/project-management-concept-illustration_114360-5921.jpg"
          alt="Task Management"
          style={imageStyle}
        />
      </section>

      {/* 🔹 Features Section */}
      <section style={featureContainerStyle}>
        <h2 style={featureHeadingStyle}>Key Features</h2>
        <div style={cardGridStyle}>
          {features.map((f, i) => (
            <div
              key={i}
              style={cardStyle}
              onMouseEnter={(e) => handleCardHover(e, true)}
              onMouseLeave={(e) => handleCardHover(e, false)}
            >
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// 🔹 Data for features
const features = [
  { title: "Smart Task Tracking", desc: "Create, assign, and update tasks with real-time progress tracking and reminders." },
  { title: "Collaborative Workspaces", desc: "Invite teammates, share boards, and comment directly on tasks for better collaboration." },
  { title: "Custom Dashboards", desc: "Visualize your workflow with priority tags and productivity insights." },
  { title: "Cross-Platform Access", desc: "Access your tasks on mobile, desktop, or web anytime, anywhere — synced automatically." }
];

// 🔹 Styles
const wrapperStyle = {
  fontFamily: "'Poppins', sans-serif",
  color: '#2d2d2d',
  margin: 0,
  paddingTop: '5rem',
  minHeight: '100vh',
};

const introGridStyle = {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '3rem 2rem',
  maxWidth: '1000px',
  margin: '0 auto 4rem auto',
  flexWrap: 'wrap',
  backgroundColor: '#ffffff',
  borderRadius: '12px',
  boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
};

const introTextStyle = {
  flex: 1,
  minWidth: '300px',
  paddingRight: '2rem',
};

const headingStyle = {
  fontSize: '2.2rem',
  marginBottom: '1rem',
  color: '#1e293b',
};

const paragraphStyle = {
  fontSize: '1rem',
  lineHeight: '1.6',
  marginBottom: '1rem',
  color: '#4b5563',
};

const imageStyle = {
  flex: 1,
  maxWidth: '400px',
  width: '100%',
  borderRadius: '12px',
  boxShadow: '0 6px 16px rgba(0, 0, 0, 0.1)',
};

const featureContainerStyle = {
  maxWidth: '1000px',
  margin: '0 auto 4rem auto',
  backgroundColor: '#ffffff',
  padding: '3rem 2rem',
  borderRadius: '12px',
  boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
};

const featureHeadingStyle = {
  fontSize: '2rem',
  textAlign: 'center',
  marginBottom: '2rem',
  color: '#1e293b',
};

const cardGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '1.5rem',
};

const cardStyle = {
  backgroundColor: '#e3f2fd',
  padding: '1.2rem',
  borderRadius: '10px',
  boxShadow: '0 3px 8px rgba(0, 0, 0, 0.05)',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
};

const buttonGroupStyle = {
  display: 'flex',
  gap: '1rem',
  marginTop: '1rem',
};

const buttonStyle = {
  textDecoration: 'none',
  padding: '0.6rem 1.2rem',
  backgroundColor: '#1976d2',
  color: 'white',
  borderRadius: '8px',
  fontWeight: 'bold',
  border: 'none',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
};

export default Home;