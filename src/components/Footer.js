// src/components/Footer.js
import React from "react";
import '../index.css';

const footerStyle = {
  backgroundColor: "#202428",
  color: "#cbd5e1",
  padding: "2rem 1rem",
  marginTop: 40,
};

const containerStyle = {
  maxWidth: 1100,
  margin: "0 auto",
  display: "flex",
  justifyContent: "space-between",
  gap: 24,
  flexWrap: "wrap",
};

const Footer = () => {
  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div>
          <h3 style={{ color: "#fff" }}>Hack To Enable</h3>
          <div style={{ fontSize: 13 }}>
            Hack To Enable © {new Date().getFullYear()}
          </div>
        </div>
        <div style={{ fontSize: 13 }}>
          <div>552 East Market Street</div>
          <div>(502) 203-1125</div>
          <div>innovativeDev@company.com</div>
        </div>
        <div style={{ fontSize: 13 }}>
          <div>Home | Blog | Pricing | About | FAQ | Contact</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;