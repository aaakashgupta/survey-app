import React, { useEffect, useState } from "react";
import "../styles/dashboard.css";
import axios from "axios";
import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalSurveys: 0,
    avgRating: 0,
    positivePercent: 0,
    weeklyResponses: 0
  });
  const [trendData, setTrendData] = useState([]);
  const [ratingBreakdown, setRatingBreakdown] = useState([]);
  const [recentFeedbacks, setRecentFeedbacks] = useState([]);

  // colors for pie / feedback cards
  const COLORS = ["#00C49F", "#0088FE", "#FFBB28", "#FF8042", "#FF4D6D"];
  const FEED_COLORS = [
    ["linear-gradient(135deg,#ff9a9e,#fecfef)","#3a0ca3"],
    ["linear-gradient(135deg,#a1c4fd,#c2e9fb)","#03045e"],
    ["linear-gradient(135deg,#f6d365,#fda085)","#6a040f"],
    ["linear-gradient(135deg,#84fab0,#8fd3f4)","#005f73"],
    ["linear-gradient(135deg,#fbc2eb,#a18cd1)","#5a189a"]
  ];

  useEffect(() => {
    // load overview + analytics
    const load = async () => {
      try {
        // 1) quick stats: we can compute client-side or call endpoints (replace endpoints if you created)
        // For simplicity, fetch surveys and compute some values
        const s = await axios.get("http://localhost:5000/api/surveys");
        const surveys = s.data || [];

        const total = surveys.length;
        const avg = total ? (surveys.reduce((a,b)=>a + (b.rating||0),0)/total).toFixed(2) : 0;
        const positive = total ? Math.round((surveys.filter(x=>x.rating>=4).length/total)*100) : 0;

        // weekly trend (last 7 days) - naive grouping by day name
        const last7 = {};
       // const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
        for (let i=6;i>=0;i--){
          const d = new Date();
          d.setDate(d.getDate()-i);
          last7[d.toDateString()] = 0;
        }
        surveys.forEach(sv=>{
          const dt = new Date(sv.createdAt || sv.date || sv.createdAt);
          const key = dt.toDateString();
          if (key in last7) last7[key] += 1;
        });
        const trend = Object.keys(last7).map(k=>({ name: k.split(" ")[0], feedback: last7[k] }));

        // rating breakdown
        const breakdown = [
  { name: "5 Stars", value: surveys.filter(x => x.rating === 5).length },
  { name: "4 Stars", value: surveys.filter(x => x.rating === 4).length },
  { name: "3 Stars", value: surveys.filter(x => x.rating === 3).length },
  { name: "2 Stars", value: surveys.filter(x => x.rating === 2).length },
  { name: "1 Star",  value: surveys.filter(x => x.rating === 1).length }
];


        // recent feedbacks (last 6)
        const recents = surveys
          .slice()
          .sort((a,b)=> new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date))
          .slice(0,6);

        setStats({
          totalSurveys: total,
          avgRating: avg,
          positivePercent: positive,
          weeklyResponses: trend.reduce((a,b)=>a+b.feedback,0)
        });
        setTrendData(trend);
        setRatingBreakdown(breakdown);
        setRecentFeedbacks(recents);
      } catch (err) {
        console.error("Dashboard load error:", err);
      }
    };

    load();
  }, []);

  return (
    <div className="dash-container">
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Survey Analytics</h1>
          <p className="dash-sub">College-wise insights & recent feedback</p>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="dash-cards">
        <div className="dash-card">
          <h2>{stats.totalSurveys}</h2>
          <p>Total Surveys</p>
        </div>

        <div className="dash-card">
          <h2>{stats.avgRating} ⭐</h2>
          <p>Average Rating</p>
        </div>

        <div className="dash-card">
          <h2>{stats.positivePercent}%</h2>
          <p>Positive Feedback</p>
        </div>

        <div className="dash-card">
          <h2>{stats.weeklyResponses}</h2>
          <p>Weekly Responses</p>
        </div>
      </div>

      {/* Charts + Feedback panel */}
      <div className="dash-grid">
        <div className="chart-box">
          <h3>Weekly Feedback Trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={trendData}>
              <CartesianGrid stroke="#ffffff22" strokeDasharray="5 5" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="feedback" stroke="#ff6a88" strokeWidth={3} dot={{ r:4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Ratings Breakdown</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={ratingBreakdown} dataKey="value" cx="50%" cy="50%" outerRadius={80} label>
                {ratingBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="feedback-panel">
          <h3>Recent Feedback</h3>
          <div className="feedback-list">
            {recentFeedbacks.length === 0 && <p className="muted">No feedback yet</p>}
            {recentFeedbacks.map((f, idx) => {
              const colors = FEED_COLORS[idx % FEED_COLORS.length];
              return (
                <div
                  key={f._id || idx}
                  className="feedback-card"
                  style={{ background: colors[0], color: "white", borderLeft: `6px solid ${colors[1]}` }}
                >
                  <div className="fb-top">
                    <strong className="fb-college">{f.college?.name || (f.college || "Unknown College")}</strong>
                    <span className="fb-rating">{f.rating}/5</span>
                  </div>
                  <p className="fb-text">{f.feedback || "— No feedback text —"}</p>
                  <div className="fb-meta">
                    <small>{f.studentName ? f.studentName : "Anonymous"}</small>
                    <small>{new Date(f.createdAt || f.date || Date.now()).toLocaleString()}</small>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
