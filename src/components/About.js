import React, { useEffect } from "react";
import '../index.css';


const About = () => {
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.fontFamily = "'Poppins', sans-serif";
    document.body.style.backgroundColor = "#f9f9fb";
    document.body.style.color = "#2d2d2d";
  }, []);

  return (
    <>
  

      <div style={introSectionStyle}>
        <h1 style={headingStyle}>About TaskMaster</h1>
        <p style={paragraphStyle}>
          TaskMaster is a modern, intuitive task management tool designed to help individuals
          and teams plan, organize, and track their work with ease. From small projects
          to large-scale operations, TaskMaster provides the flexibility and power
          you need to boost your productivity.
        </p>
      </div>

      <section style={featuresSectionStyle}>
        <div style={cardGridStyle}>
          <div style={cardStyle}>
            <h3>Streamlined Workflow</h3>
            <p>
              Create, assign, and manage tasks effortlessly. Visual boards and smart filters
              make staying organized simple.
            </p>
          </div>
          <div style={cardStyle}>
            <h3>Team Collaboration</h3>
            <p>
              Bring your team together with shared boards, real-time updates, and
              instant notifications.
            </p>
          </div>
          <div style={cardStyle}>
            <h3>Customizable Dashboards</h3>
            <p>
              Tailor your workspace with personalized dashboards and
              productivity insights.
            </p>
          </div>
          <div style={cardStyle}>
            <h3>Secure & Reliable</h3>
            <p>
              Your data is protected with industry-standard security measures, ensuring
              your tasks and projects remain safe.
            </p>
          </div>
        </div>
      </section>

    </>
  );
};

const introSectionStyle = {
  textAlign: "center",
  maxWidth: "800px",
  margin: "4rem auto 2rem auto",
  padding: "0 1rem",
};

const headingStyle = {
  fontSize: "2.5rem",
  color: "#333",
  marginBottom: "1rem",
};

const paragraphStyle = {
  fontSize: "1.1rem",
  color: "#555",
  lineHeight: "1.6",
};

const featuresSectionStyle = {
  
  padding: "4rem 2rem",
};

const cardGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "1.5rem",
  maxWidth: "1200px",
  margin: "0 auto",
};

const cardStyle = {
  backgroundColor: "#f0f2f4ff",
  padding: "2rem",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
  transition: "transform 0.3s ease",
};

export default About;
