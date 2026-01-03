const mongoose = require("mongoose");
const SurveySchema = new mongoose.Schema({
  college: { type: mongoose.Schema.Types.ObjectId, ref: "College", required: true },
  rating: { type: Number, required: true, min:1, max:5 },
  feedback: { type: String },
  studentName: { type: String },
  branch: { type: String },
  year: { type: String },
  city: { type: String },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // optional
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model("Survey", SurveySchema);
