import React, { useState, useEffect } from "react";
import '../index.css';
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.fontFamily = "'Poppins', sans-serif";
    document.body.style.background = "linear-gradient(135deg, #74ebd5, #ACB6E5)";
    document.body.style.color = "#2d2d2d";
  }, []);

  const handleSignup = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage("Passwords do not match ❌");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5001/api/users/signup", {
        
        username,
        email,
        password,
      });
      setMessage(res.data.message);
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMessage(err.response?.data?.error || "Signup failed ❌");
    }
  };

  return (
    <div style={outerContainer}>
      <form style={formStyle} onSubmit={handleSignup}>
        <h2 style={titleStyle}>Create Account</h2><br />

        <input
          style={inputStyle}
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          style={inputStyle}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          style={inputStyle}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          style={inputStyle}
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        /><br></br>

        <button style={buttonStyle} type="submit">Sign Up</button><br></br>

        {message && (
          <p style={{ ...messageStyle, color: message.includes("✅") ? "red" : "green" }}>
            {message}
          </p>
        )}

        <p style={{ marginTop: "1rem" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#1976d2", textDecoration: "none" }}>
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

const outerContainer = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "90vh",
  padding: "1rem",
};

const formStyle = {
  backgroundColor: "#fff",
  padding: "2.5rem",
  borderRadius: "15px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  width: "100%",
  maxWidth: "400px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const titleStyle = {
  fontSize: "2rem",
  marginBottom: "1.5rem",
  color: "#333",
};

const inputStyle = {
  width: "90%",
  padding: "0.9rem",
  marginBottom: "1rem",
  border: "1px solid #ccc",
  borderRadius: "8px",
  fontSize: "1rem",
  outline: "none",
};

const buttonStyle = {
  padding: "0.9rem",
  background: "linear-gradient(135deg, #1976d2, #42a5f5)",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "1rem",
  fontWeight: "bold",
  cursor: "pointer",
  width: "40%",
  transition: "0.3s ease",
};

const messageStyle = {
  fontSize: "0.9rem",
  marginTop: "0.5rem",
};

export default Signup;
