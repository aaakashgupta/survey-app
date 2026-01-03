import React, { useState } from "react";
import "../styles/Register.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();
    alert(data.msg);

    if (data.msg === "User registered successfully") {
      window.location.href = "/survey";   // Redirect
    }

  } catch (error) {
    console.error(error);
    alert("Something went wrong!");
  }
};


  return (
    <div className="reg-container">
      <div className="reg-box">
        <h2>Create Account</h2>
        <p className="reg-sub">Join our community ✨</p>

        <form onSubmit={handleSubmit}>
          <div className="reg-input">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="reg-input">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="reg-input">
            <label>Password</label>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="reg-btn">Register</button>

          <p className="reg-info">
            Already have an account? <a href="/login">Login</a>
          </p>
        </form>
      </div>
    </div>
  );
}
