const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  assigneeName: String,
  assigneeEmail: String,
  dueDate: String,
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);