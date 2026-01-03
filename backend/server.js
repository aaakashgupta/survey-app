const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ✅ IMPORT ROUTES (ye missing tha!)
const authRoutes = require("./routes/authRoutes");
const collegeRoutes = require("./routes/collegeRoutes");
const surveyRoutes = require("./routes/surveyRoutes");

// 🔥 API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/colleges", collegeRoutes);
app.use("/api/surveys", surveyRoutes);

// DATABASE CONNECT
mongoose
  .connect("mongodb://127.0.0.1:27017/surveyapp")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// START SERVER
app.listen(5000, () => console.log("Server running on port 5000"));
