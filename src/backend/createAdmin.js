const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("../models/User");

async function createAdmin() {
  await mongoose.connect("mongodb://localhost:27017/signupDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  const email = "admin@example.com";
  const password = "admin123";
  const username = "admin";

  const existing = await User.findOne({ email });
  if (existing) {
    console.log("Admin user already exists.");
    process.exit(0);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const admin = new User({
    username,
    email,
    password: hashedPassword,
    role: "admin",
  });

  await admin.save();
  console.log("Default admin created:", { email, password });
  process.exit(0);
}

createAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});