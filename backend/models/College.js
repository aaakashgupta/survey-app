const mongoose = require("mongoose");

const CollegeSchema = new mongoose.Schema({
  name: String,
  city: String,
  category: String,
  lat: Number,
  lng: Number
});

module.exports = mongoose.model("College", CollegeSchema);

