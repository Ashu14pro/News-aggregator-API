const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const preferencesRoutes = require("./routes/preferencesRoutes");
const newsRoutes = require("./routes/newsRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Global middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ message: "News Aggregator API is running" });
});

// Routes
app.use(authRoutes);          // /register, /login
app.use(preferencesRoutes);   // /preferences
app.use(newsRoutes);          // /news, /news/search, etc.

// Global error handler
app.use(errorHandler);

module.exports = app;
