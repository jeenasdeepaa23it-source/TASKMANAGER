import React, { useState, useEffect } from "react";
import '../index.css';
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.fontFamily = "'Poppins', sans-serif";
    document.body.style.background = "linear-gradient(135deg, #74ebd5, #ACB6E5)";
    document.body.style.color = "#2d2d2d";
  }, []);

 const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("http://localhost:5001/api/users/login", {
      email,
      password,
    });

    // 🔐 Save user info locally
    localStorage.setItem("user", JSON.stringify(res.data.user));

    setMessage("✅ Login successful!");
    
    // Redirect based on user role
    if (res.data.user.role === "admin") {
      setTimeout(() => navigate("/admin"), 1500);
    } else {
      setTimeout(() => navigate("/"), 1500);
    }
  } catch (err) {
    setMessage(err.response?.data?.error || "Invalid email or password ❌");
  }
};


  return (
    <div style={outerContainer}>
      <form style={formStyle} onSubmit={handleLogin}>
        <h2 style={titleStyle}>Login</h2><br></br>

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

        <br></br><button style={buttonStyle} type="submit">
          Login
        </button>

        {message && (
          <p
            style={{
              ...messageStyle,
              color: message.includes("✅") ? "green" : "red",
            }}
          >
            {message}
          </p>
        )}

        <br></br><p style={{ marginTop: "1rem" }}>
          Don’t have an account?{" "}
          <Link
            to="/signup"
            style={{ color: "#1976d2", textDecoration: "none" }}
          >
            Sign Up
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
  minHeight: "80vh",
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

export default Login;
