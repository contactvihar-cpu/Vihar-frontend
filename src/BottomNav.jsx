import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./BottomNav.css";

export default function BottomNav({ user }) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="bottom-nav">
      <button
        className={`nav-btn ${isActive("/") ? "active" : ""}`}
        onClick={() => navigate("/")}
      >
        🏠
        <span>Home</span>
      </button>

      <button
        className={`nav-btn ${isActive("/planner") ? "active" : ""}`}
        onClick={() => navigate(user ? "/planner" : "/")}
      >
        ✈️
        <span>Planner</span>
      </button>

      <button
        className={`nav-btn ${isActive("/map") ? "active" : ""}`}
        onClick={() => navigate(user ? "/map" : "/")}
      >
        🗺
        <span>Map</span>
      </button>
        <button
  className={`nav-btn ${isActive("/about") ? "active" : ""}`}
  onClick={() => navigate("/about")}
>
  ℹ️
  <span>About</span>
</button>

      <button
        className={`nav-btn ${isActive("/contact") ? "active" : ""}`}
        onClick={() => navigate("/contact")}
      >
        📞
        <span>Contact</span>
      </button>
    </div>
  );
}
