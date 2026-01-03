import React, { useEffect, useState } from "react";
import axios from "axios";

export default function SurveyList() {
  const [surveys, setSurveys] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/surveys");
        setSurveys(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const gradients = [
    "linear-gradient(135deg,#ff9a9e,#fecfef)",
    "linear-gradient(135deg,#a1c4fd,#c2e9fb)",
    "linear-gradient(135deg,#f6d365,#fda085)",
    "linear-gradient(135deg,#84fab0,#8fd3f4)",
    "linear-gradient(135deg,#fbc2eb,#a18cd1)"
  ];

  return (
    <div>
      <h2>All Surveys</h2>
      {surveys.map((s, i) => (
        <div key={s._id} style={{
          padding: "12px",
          borderRadius: "12px",
          marginBottom: "12px",
          background: gradients[i % gradients.length],
          boxShadow: "0 8px 18px rgba(0,0,0,0.15)",
          color: "#0b0b0b"
        }}>
          <div style={{display:"flex", justifyContent:"space-between", marginBottom:6}}>
            <strong>{s.college?.name || "Unknown College"}</strong>
            <span style={{fontWeight:700}}>{s.rating}/5</span>
          </div>
          <div style={{marginBottom:8}}>{s.feedback}</div>
          <small style={{opacity:0.7}}>{new Date(s.createdAt || s.date).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
}
