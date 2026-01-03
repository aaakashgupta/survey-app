// 🎓 College-wise complaints & praises
router.get("/college/:collegeName", async (req, res) => {
  try {
    const collegeName = req.params.collegeName;

    const surveys = await Survey.find({ college: collegeName });

    const complaintsKeywords = [
      "placement", "faculty", "infrastructure", "hostel", "labs"
    ];
    const praiseKeywords = [
      "campus", "teachers", "library", "environment", "placement"
    ];

    const complaints = {};
    const praises = {};
    let totalRating = 0;

    surveys.forEach(s => {
      const text = s.feedback.toLowerCase();
      totalRating += s.rating;

      if (s.sentiment === "negative") {
        complaintsKeywords.forEach(k => {
          if (text.includes(k)) {
            complaints[k] = (complaints[k] || 0) + 1;
          }
        });
      }

      if (s.sentiment === "positive") {
        praiseKeywords.forEach(k => {
          if (text.includes(k)) {
            praises[k] = (praises[k] || 0) + 1;
          }
        });
      }
    });

    res.json({
      college: collegeName,
      avgRating: surveys.length
        ? (totalRating / surveys.length).toFixed(1)
        : 0,
      complaints,
      praises
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
