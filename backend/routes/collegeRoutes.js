const express = require("express");
const router = express.Router();

const College = require("../models/College");
const Survey = require("../models/Survey");

// 🟢 GET all colleges (for dropdown)
router.get("/", async (req, res) => {
  try {
    const colleges = await College.find().sort({ name: 1 });
    res.json(colleges);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🟢 MAP DATA (Lucknow map pins)
router.get("/map", async (req, res) => {
  try {
    const colleges = await College.find(
      { city: "Lucknow" },
      { name: 1, lat: 1, lng: 1 }
    );
    res.json(colleges);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ⭐ College-wise analytics
router.get("/analytics", async (req, res) => {
  try {
    const data = await Survey.aggregate([
      {
        $group: {
          _id: "$college",
          avgRating: { $avg: "$rating" },
          totalFeedbacks: { $sum: 1 }
        }
      },
      { $sort: { avgRating: -1 } }
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
