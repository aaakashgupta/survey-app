import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/survey.css";   // <-- ADD THIS LINE

export default function SurveyForm() {
  const [colleges, setColleges] = useState([]);
  const [college, setCollege] = useState("");
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/colleges").then((res) => {
      setColleges(res.data);
    });
  }, []);

  const submitSurvey = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/surveys", {
      college,
      rating,
      feedback
    });
    alert("Survey Submitted!");
    setFeedback("");
  };

  return (
    <div className="survey-container">
      <div className="survey-box">

        <h1>Survey App</h1>
        <h2>College Survey</h2>

        <form onSubmit={submitSurvey}>

          <div className="survey-input">
            <label>College</label>
            <select value={college} onChange={(e) => setCollege(e.target.value)} required>
              <option value="">Select College</option>
              {colleges.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name} — {c.type}
                </option>
              ))}
            </select>
          </div>

          <div className="survey-input">
            <label>Rating (1–5)</label>
            <input type="number" min="1" max="5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              required
            />
          </div>

          <div className="survey-input">
            <label>Feedback</label>
            <textarea
              rows="4"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
            ></textarea>
          </div>

          <button className="survey-btn" type="submit">
            Submit Survey
          </button>

        </form>
      </div>
    </div>
  );
}
