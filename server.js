
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const logger = require("./utils/logger");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Task Manager API is running!" });
});

// API Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));

// Add endpoint to check MongoDB connection status
app.get("/db-status", (req, res) => {
  const mongoose = require("mongoose");
  const dbState = mongoose.connection.readyState;
  const states = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };

  res.json({
    status: states[dbState],
    database: mongoose.connection.name,
    host: mongoose.connection.host,
    port: mongoose.connection.port,
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  logger.error(err.message);
  res.status(500).json({ message: "Something went wrong!" });
});

logger.info("Server starting...");

app.listen(PORT, "0.0.0.0", () => {
  logger.success(`Server running on port ${PORT}`);
});
