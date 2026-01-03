import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";   // 👈 yahin rehna chahiye

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">Survey App</h2>

      <div className="nav-links nav-bar-actions">
        <Link to="/survey">Survey</Link>
        <Link to="/college-analytics">Analytics</Link>
        <Link to="/top-colleges">Top Colleges</Link>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
}
