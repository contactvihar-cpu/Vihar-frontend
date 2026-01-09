import { Routes, Route, Navigate } from "react-router-dom";
import Planner from "./Planner";
import Map from "./Map";
import About from "./About";
import Contact from "./Contact";

export default function MainLayout({ user }) {
  return (
    <div className="app-container">

      {/* 🔽 YOUR EXISTING TOP / BOTTOM NAV STAYS SAME */}
      {/* DO NOT CHANGE YOUR UI HERE */}

      <Routes>
        <Route path="/" element={<Planner user={user} />} />
        <Route path="/planner" element={<Planner user={user} />} />
        <Route path="/map" element={<Map user={user} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

    </div>
  );
}
