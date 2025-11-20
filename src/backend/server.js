const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("../Routes/auth"); 
const taskRoutes = require("../Routes/taskRouter"); // <-- Fix import name

const app = express(); // <-- Move this above app.use

const PORT = 5001;

const corsOptions = {
  origin: ["http://localhost:3000", "http://localhost:5000"], 
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/signupDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

app.use("/api/users", authRoutes);
app.use("/api/tasks", taskRoutes); // <-- Move this below app initialization

// Activity endpoint for reports
app.get("/api/activity", async (req, res) => {
  try {
    // For now, return empty array since we don't have activity tracking yet
    // In a real app, you'd track login/logout events in a separate collection
    res.json([]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Users endpoint for reports
app.get("/api/users", async (req, res) => {
  try {
    const User = require("../models/User");
    const users = await User.find().select('-password'); // Exclude passwords
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Reminder endpoint
app.post("/api/reminders/send", async (req, res) => {
  try {
    const { tasks, user, settings } = req.body;
    
    // Simulate email sending (in real app, use nodemailer or similar)
    console.log("📧 Sending reminders:");
    console.log("User:", user.email);
    console.log("Tasks:", tasks.length);
    console.log("Settings:", settings);
    
    // For demo purposes, we'll just log the reminder details
    tasks.forEach(task => {
      console.log(`\n🔔 Reminder for: ${task.title}`);
      console.log(`   Due: ${task.dueDate}`);
      console.log(`   Priority: ${task.priority || 'Not set'}`);
      console.log(`   Assignee: ${task.assigneeName || 'Unassigned'}`);
      console.log(`   Email: ${task.assigneeEmail || user.email}`);
    });
    
    // In a real application, you would:
    // 1. Use nodemailer to send actual emails
    // 2. Schedule reminders using cron jobs or similar
    // 3. Store reminder history in database
    
    res.json({ 
      message: "Reminders sent successfully!", 
      count: tasks.length,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error("❌ Reminder error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});