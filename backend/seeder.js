const mongoose = require("mongoose");
const College = require("./models/College");

mongoose
  .connect("mongodb://127.0.0.1:27017/surveyapp")
  .then(async () => {
    await College.deleteMany();

    await College.insertMany([
      {
        name: "IET Lucknow",
        city: "Lucknow",
        category: "Engineering",
        lat: 26.9141,
        lng: 80.9429
      },
      {
        name: "Lucknow University",
        city: "Lucknow",
        category: "Degree",
        lat: 26.8670,
        lng: 80.9480
      },
      {
        name: "BBD University",
        city: "Lucknow",
        category: "Engineering",
        lat: 26.8456,
        lng: 81.0004
      },
      {
        name: "Integral University",
        city: "Lucknow",
        category: "Engineering",
        lat: 26.9317,
        lng: 80.9996
      },
      {
        name: "Amity University Lucknow",
        city: "Lucknow",
        category: "Engineering",
        lat: 26.8566,
        lng: 81.0219
      },

      /* 🆕 GOEL GROUP */
      {
        name: "Goel Institute of Technology & Management",
        city: "Lucknow",
        category: "Engineering",
        lat: 26.9146,
        lng: 81.0129
      },
      {
        name: "Goel Institute of Pharmaceutical Sciences",
        city: "Lucknow",
        category: "Pharmacy",
        lat: 26.9152,
        lng: 81.0134
      },
      {
        name: "Goel Institute of Higher Studies (GIHS)",
        city: "Lucknow",
        category: "Management",
        lat: 26.9139,
        lng: 81.0121
      }
    ]);

    console.log("✅ Lucknow + Goel colleges seeded");
    process.exit();
  })
  .catch((err) => console.error(err));
