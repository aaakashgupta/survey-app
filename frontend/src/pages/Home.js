import React from "react";
import "../styles/home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-box">
        <h1 className="home-title">Survey App</h1>
        <p className="home-sub">
          Collect feedback, understand users, grow smarter 🚀
        </p>

        <div className="home-buttons">
          <Link to="/login">
            <button className="home-btn login-btn">Login</button>
          </Link>

          <Link to="/register">
  <button className="home-btn register-btn big-register">
    Register
  </button>
</Link>
        </div>
      </div>
    </div>
  );
}
