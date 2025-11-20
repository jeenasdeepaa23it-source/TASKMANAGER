// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // For .env variables

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// User Schema
const userSchema = new mongoose.Schema({
  uid: String,        // Firebase UID (optional)
  name: String,
  email: { type: String, unique: true }, // prevent duplicate emails
  password: String,   // ✅ added password field
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);

// Root test route
app.get("/", (req, res) => {
  res.send("Task Manager API is running 🚀");
});

// ✅ Signup route (for your React signup.js)
app.post("/api/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists ❌" });
    }

    // Create and save new user
    const newUser = new User({ name: username, email, password });
    await newUser.save();

    res.status(201).json({ message: "Signup successful ✅" });
  } catch (err) {
    console.error("❌ Signup error:", err);
    res.status(500).json({ error: "Signup failed ❌" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "User not found ❌" });
    }

    // Check password (plain text for now; use bcrypt in production)
    if (user.password !== password) {
      return res.status(400).json({ error: "Invalid password ❌" });
    }

    res.status(200).json({ message: "Login successful ✅", user: { name: user.name, email: user.email } });
  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).json({ error: "Login failed ❌" });
  }
});

// Existing route for saving Firebase users
app.post("/users", async (req, res) => {
  try {
    const { uid, name, email } = req.body;
    const newUser = new User({ uid, name, email });
    await newUser.save();
    res.status(201).json({ message: "User saved successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to save user" });
  }
});

// Get all users
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
