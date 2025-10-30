import React from "react";
import { useNavigate } from "react-router-dom";

const sectorImages = {
  student: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnOctCQtZATT2Jritsh8ixfd_q1iPoUttk6Q&s",
  institute: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk6t0EZWDz-jOf_k9Zz_tYgICPBmwrSR8Hqw&s",
  others: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhhiukaEaqolBc0nVbJbk5DhbArvEFNcWSBg&s",
};

function Home() {
  const navigate = useNavigate();
  const sectors = ["student", "institute", "others"];

  return (
    <div style={{ textAlign: "center", padding: "40px 20px" }}>
      {/* Hero Section */}
      <h1 style={{ fontSize: "2.5rem", color: "#2C3E50", marginBottom: "10px" }}>
        Welcome to the Scholarship Management Portal
      </h1>
      <p style={{ fontSize: "1.2rem", color: "#555", marginBottom: "30px" }}>
        Discover and apply for scholarships tailored to your needs.
      </p>
      <button
        onClick={() => navigate("/scholarships")}
        style={{
          backgroundColor: "#007BFF",
          color: "white",
          border: "none",
          padding: "12px 25px",
          borderRadius: "8px",
          fontSize: "1rem",
          cursor: "pointer",
          marginBottom: "40px",
        }}
      >
        Explore Scholarships
      </button>

      {/* Sector Section */}
      <h2 style={{ fontSize: "2rem", color: "#2C3E50", marginBottom: "20px" }}>
        Select Your Sector
      </h2>
      <div
        className="all-sectors"
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          flexWrap: "wrap",
        }}
      >
        {sectors.map((sector) => (
          <div
            key={sector}
            className="sector-container"
            onClick={() => navigate(`/sector/${sector}`)}
            style={{
              width: "220px",
              cursor: "pointer",
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <img
              src={sectorImages[sector]}
              alt={sector}
              className="sector-img"
              style={{ width: "100px", height: "100px", marginBottom: "10px" }}
            />
            <h3 style={{ color: "#333" }}>
              {sector.charAt(0).toUpperCase() + sector.slice(1)}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
