const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();
const { sequelize, connectDB } = require("./src/config/db");

// Initialize DB and sync models
connectDB().then(async () => {
  try {
    // Load all models to register them
    require("./src/models/User");
    require("./src/models/Opportunity");
    require("./src/models/Application");
    require("./src/models/Blog");
    require("./src/models/CommunityPost");
    require("./src/models/Resume");
    require("./src/models/Roadmap");

    await sequelize.sync({ alter: true });
    console.log("Database models synchronized successfully.");
  } catch (error) {
    console.error("Database synchronization failed:", error);
  }
});

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
const authRoutes = require("./src/routes/authRoutes");
const opportunityRoutes = require("./src/routes/opportunityRoutes");
const applicationRoutes = require("./src/routes/applicationRoutes");
const blogRoutes = require("./src/routes/blogRoutes");
const communityRoutes = require("./src/routes/communityRoutes");
const profileRoutes = require("./src/routes/profileRoutes");
const resumeRoutes = require("./src/routes/resumeRoutes");
const roadmapRoutes = require("./src/routes/roadmapRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/opportunities", opportunityRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/community", communityRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/roadmaps", roadmapRoutes);

app.get("/", (req, res) => {
  res.send("Student Opportunity Finder API is running...");
});

// Error handling middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});