const express = require("express");
const mongoose = require("mongoose");
const Survey = require("../models/Survey");
const College = require("../models/College");

const router = express.Router();

// 🟢 Submit survey
router.post("/", async (req, res) => {
  try {
    const payload = req.body;

    const college = await College.findById(payload.college);
    if (!college) {
      return res.status(400).json({ msg: "College not found" });
    }

    const survey = new Survey(payload);
    await survey.save();

    res.json({ msg: "Survey submitted", survey });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🟢 Get all surveys (optional filter by college)
router.get("/", async (req, res) => {
  const { collegeId } = req.query;
  const filter = collegeId ? { college: collegeId } : {};

  const surveys = await Survey.find(filter)
    .populate("college")
    .sort({ createdAt: -1 });

  res.json(surveys);
});

// ⭐ College-wise analytics
router.get("/analytics/college-stats", async (req, res) => {
  const stats = await Survey.aggregate([
    {
      $group: {
        _id: "$college",
        avgRating: { $avg: "$rating" },
        total: { $sum: 1 }
      }
    },
    {
      $lookup: {
        from: "colleges",
        localField: "_id",
        foreignField: "_id",
        as: "college"
      }
    },
    { $unwind: "$college" },
    {
      $project: {
        collegeId: "$_id",
        collegeName: "$college.name",
        avgRating: { $round: ["$avgRating", 2] },
        totalResponses: "$total"
      }
    },
    { $sort: { avgRating: -1 } }
  ]);

  res.json(stats);
});

// 🔥 Compare two colleges
router.get("/analytics/compare", async (req, res) => {
  const { a, b } = req.query;

  const ids = [a, b]
    .filter(Boolean)
    .map(id => new mongoose.Types.ObjectId(id));

  const stats = await Survey.aggregate([
    { $match: { college: { $in: ids } } },
    {
      $group: {
        _id: "$college",
        avgRating: { $avg: "$rating" },
        total: { $sum: 1 }
      }
    },
    {
      $lookup: {
        from: "colleges",
        localField: "_id",
        foreignField: "_id",
        as: "college"
      }
    },
    { $unwind: "$college" },
    {
      $project: {
        collegeName: "$college.name",
        avgRating: { $round: ["$avgRating", 2] },
        totalResponses: "$total"
      }
    }
  ]);

  res.json(stats);
});

module.exports = router;
