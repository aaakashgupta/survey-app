import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";
import "../styles/CollegeAnalytics.css";

export default function CollegeAnalytics() {
  const [college, setCollege] = useState("");
  const [data, setData] = useState(null);
  const [colleges, setColleges] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/colleges")
      .then(res => setColleges(res.data));
  }, []);

  const loadAnalytics = async (name) => {
    setCollege(name);
    const res = await axios.get(
      `http://localhost:5000/api/analytics/college/${name}`
    );
    setData(res.data);
  };

  const toChartData = (obj) =>
    Object.entries(obj).map(([k, v]) => ({ name: k, count: v }));

  return (
    <div className="ca-container">
      <h1>🎓 College-wise Analytics</h1>

      <select onChange={(e) => loadAnalytics(e.target.value)}>
        <option>Select College</option>
        {colleges.map(c => (
          <option key={c._id} value={c.name}>{c.name}</option>
        ))}
      </select>

      {data && (
        <>
          <h2>{data.college}</h2>
          <p>⭐ Average Rating: {data.avgRating}</p>

          <div className="chart-box">
            <h3>🔴 Complaints</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={toChartData(data.complaints)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#ff4d4d" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-box">
            <h3>🟢 Praises</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={toChartData(data.praises)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#00c853" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}
