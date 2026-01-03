import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TopColleges from "./pages/TopColleges";
import CollegeAnalytics from "./pages/CollegeAnalytics";
import CityMap from "./pages/CityMap";

import SurveyForm from "./components/SurveyForm";
import SurveyList from "./components/SurveyList";

function Layout() {
  const location = useLocation();
  const token = localStorage.getItem("token");

  // ❌ login & register pages
  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      {/* ✅ Navbar only after login */}
      {token && !hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/top-colleges" element={<TopColleges />} />
        <Route path="/college-analytics" element={<CollegeAnalytics />} />
        <Route path="/map" element={<CityMap />} />

        <Route
          path="/survey"
          element={
            <div style={{ width: "600px", margin: "auto", paddingTop: "40px" }}>
              <h1>Survey App</h1>
              <SurveyForm />
              <SurveyList />
            </div>
          }
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
