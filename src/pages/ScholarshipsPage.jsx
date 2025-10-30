import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate

function ScholarshipsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate(); // Initialize navigate

  
  const scholarships = [
    { name: "National Merit Scholarship", eligibility: "Students scoring above 85% in Class 12", award: "₹50,000 per year", daysLeft: 10 },
    { name: "Post Matric Scholarship", eligibility: "SC/ST/OBC students pursuing higher education", award: "Full tuition + ₹10,000 stipend", daysLeft: 5 },
    { name: "Inspire Scholarship", eligibility: "Top 1% students in Class 12 Science stream", award: "₹80,000 per year", daysLeft: 25 },
    { name: "AICTE Pragati Scholarship", eligibility: "Girl students in technical courses (AICTE approved)", award: "₹50,000 per year", daysLeft: 15 },
    { name: "AICTE Saksham Scholarship", eligibility: "Differently-abled students with disability >40%", award: "₹50,000 per year", daysLeft: 20 },
    { name: "Prime Minister’s Scholarship Scheme", eligibility: "Children of ex-servicemen/defence personnel", award: "₹60,000 per year", daysLeft: 8 },
    { name: "Swami Vivekananda Scholarship", eligibility: "Economically backward students with 75%+", award: "₹12,000 per year", daysLeft: 12 },
    { name: "NTSE Scholarship", eligibility: "Class 10 students who clear NTSE exam", award: "₹1,250 per month", daysLeft: 18 },
    { name: "KVPY Fellowship", eligibility: "Students in science streams aspiring for research", award: "₹7,000 per month + contingency grant", daysLeft: 9 },
    { name: "L’Oréal India For Young Women in Science", eligibility: "Girl students in science streams", award: "₹2.5 Lakh per year", daysLeft: 6 },
    { name: "Ishan Uday Scholarship", eligibility: "Students from NE Region with family income < ₹4.5L", award: "₹7,800 per month", daysLeft: 21 },
    { name: "National Means-cum-Merit Scholarship", eligibility: "Class 8 students with income < ₹3.5L", award: "₹12,000 per annum", daysLeft: 30 },
    { name: "CBSE Merit Scholarship", eligibility: "Single girl child in CBSE schools with 60%+", award: "₹500 per month for 2 years", daysLeft: 13 },
    { name: "Mahatma Gandhi Scholarship", eligibility: "Students from economically weaker sections", award: "₹25,000 per year", daysLeft: 7 },
    { name: "Siemens Scholarship Program", eligibility: "First-year engineering students (merit-based)", award: "Full tuition + mentorship", daysLeft: 19 },
    { name: "ONGC Scholarship", eligibility: "SC/ST/OBC students in professional courses", award: "₹48,000 per year", daysLeft: 11 },
    { name: "Colgate Keep India Smiling Scholarship", eligibility: "Students with strong academics & need", award: "₹75,000 per year", daysLeft: 14 },
    { name: "Tata Trust Scholarship", eligibility: "Undergraduate and postgraduate students", award: "Up to ₹1 Lakh", daysLeft: 16 },
    { name: "Reliance Foundation Scholarship", eligibility: "Top performing UG/PG students", award: "₹4 Lakh + mentorship", daysLeft: 17 },
    { name: "LIC Golden Jubilee Scholarship", eligibility: "Economically weaker section students", award: "₹20,000 per year", daysLeft: 23 },
    { name: "Aditya Birla Scholarship", eligibility: "Students from premier institutes (IITs, IIMs, etc.)", award: "₹1,80,000 per year", daysLeft: 28 },
    { name: "DRDO Scholarship", eligibility: "Girl students in aerospace/defence fields", award: "₹1,20,000 per year", daysLeft: 26 },
    { name: "Sitaram Jindal Foundation Scholarship", eligibility: "Students from Class 11 to PG", award: "₹3,000 - ₹5,000 per month", daysLeft: 22 },
    { name: "Maulana Azad National Fellowship", eligibility: "Minority students pursuing MPhil/PhD", award: "₹25,000 per month + contingency", daysLeft: 24 },
    { name: "Nabard Development Scholarship", eligibility: "Students in rural/agricultural studies", award: "₹60,000 per year", daysLeft: 27 },
  ];


  const filteredScholarships = scholarships.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

 const handleApply = (scholarship) => {
  // Redirect to ScholarshipFormPage with scholarship id in the URL
  navigate(`/scholarshipForm/${scholarship.id}`);
};


  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1 style={{ color: "#2C3E50", marginBottom: "20px" }}>Available Scholarships</h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search scholarships..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginBottom: "30px",
        }}
      />

      {/* Scholarship Cards */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        {filteredScholarships.length > 0 ? (
          filteredScholarships.map((scholarship, index) => (
            <div
              key={index}
              style={{
                width: "280px",
                backgroundColor: "#f9f9f9",
                borderRadius: "12px",
                padding: "20px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                textAlign: "left",
              }}
            >
              <h3 style={{ color: "#007BFF" }}>{scholarship.name}</h3>
              <p><strong>Eligibility:</strong> {scholarship.eligibility}</p>
              <p><strong>Award:</strong> {scholarship.award}</p>
              <p>
                <strong>Days Left:</strong>{" "}
                <span style={{ color: "red" }}>{scholarship.daysLeft} days</span>
              </p>
              {/* Apply Button */}
              <button
                onClick={() => handleApply(scholarship)}
                style={{
                  marginTop: "10px",
                  padding: "10px 15px",
                  backgroundColor: "#28a745",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Apply
              </button>
            </div>
          ))
        ) : (
          <p>No scholarships found.</p>
        )}
      </div>
    </div>
  );
}

export default ScholarshipsPage;

