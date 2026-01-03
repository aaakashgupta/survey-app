import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/topColleges.css";

export default function TopColleges() {
  const [colleges, setColleges] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/colleges/analytics")
      .then((res) => setColleges(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="ranking-container">
      <h1 className="ranking-title">🏆 Top Colleges Ranking (Lucknow)</h1>
      <p className="ranking-sub">Based on student ratings & feedback</p>

      <div className="ranking-list">
        {colleges.map((c, index) => (
          <div className="ranking-card" key={index}>
            <div className="rank-badge">#{index + 1}</div>

            <div className="college-info">
              <h2>{c.collegeName}</h2>
              <p>⭐ Average Rating: <b>{c.avgRating}</b></p>
              <p>📝 Total Feedbacks: {c.totalFeedbacks}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
