const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const menuRouter = require("./routes/menu");
const ordersRouter = require("./routes/orders");
const adminRouter = require("./routes/admin");

const app = express();

// Middleware
app.use(cors({ origin: ["http://localhost:3000", "https://shakti-fast-food.vercel.app"] }));
app.use(express.json());

// DB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/shakti-fastfood");
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ MongoDB Connection Failed:", err.message);
    console.log("⚠️  Running without DB (in-memory mode)");
  }
};

connectDB();

// Routes
app.use("/api/menu", menuRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/admin", adminRouter);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Shakti Fast Food API is running 🚀", timestamp: new Date().toISOString() });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Shakti Fast Food API running on http://localhost:${PORT}`);
  console.log(`📊 Admin: POST /api/admin/login (admin / shakti123)`);
});
