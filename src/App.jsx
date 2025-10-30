import React, { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Home from "./pages/Home.jsx";
import SectorPage from "./pages/SectorPage.jsx";
import ScholarshipFormPage from "./pages/ScholarshipForm.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import ScholarshipsPage from "./pages/ScholarshipsPage.jsx";
import { Navigate } from "react-router-dom";
function App() {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser"))
  );

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("currentUser"); // remove user
    setCurrentUser(null);                   // update state
    navigate("/login");                     // redirect to login page
  };

  return (
    <div>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/contact">Contact</Link>

        {currentUser ? (
          // Logout as a link
          <span
            onClick={handleLogout}
            style={{ cursor: "pointer", color: "white", textDecoration: "none", marginLeft: "15px" }}
          >
            Logout
          </span>
        ) : (
          <Link to="/login">Login/Register</Link>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sector/:sectorName" element={<SectorPage />} />
        <Route path="/apply/:scholarshipId" element={<ScholarshipFormPage currentUser={currentUser} />} />
        <Route path="/scholarshipForm/:scholarshipId" element={<ScholarshipFormPage currentUser={currentUser} />} />

        <Route path="/dashboard" element={<Dashboard currentUser={currentUser} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login setCurrentUser={setCurrentUser} />} />
        <Route path="/scholarships" element={<ScholarshipsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
