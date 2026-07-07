import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());           // Allow requests from React (different port)
app.use(express.json());   // Read JSON from request body

// ─── Connect to MongoDB ───────────────────────────────────────────────────────
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB error:", err));

// ─── SIGNUP Route ─────────────────────────────────────────────────────────────
// POST /signup  →  saves a new user to MongoDB
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;  // get data sent from React

  // Check if email already used
  const existing = await User.findOne({ email });
  if (existing) {
    return res.json({ success: false, message: "Email already registered" });
  }

  // Save new user (NOTE: in real apps, always hash passwords!)
  const newUser = new User({ name, email, password });
  await newUser.save();

  res.json({ success: true, message: "Signup successful!" });
});

// ─── LOGIN Route ──────────────────────────────────────────────────────────────
// POST /login  →  checks email + password in MongoDB
app.post("/login", async (req, res) => {
  const { email, password } = req.body;  // get data sent from React

  // Find user by email AND password
  const user = await User.findOne({ email, password });

  if (user) {
    res.json({ success: true, message: `Welcome back, ${user.name}!` });
  } else {
    res.json({ success: false, message: "Wrong email or password" });
  }
});

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
