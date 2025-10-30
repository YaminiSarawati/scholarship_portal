import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { scholarships } from "./data";
import "../App.css";

function ScholarshipFormPage({ currentUser }) {
  const { scholarshipId } = useParams();
  const [scholarship, setScholarship] = useState(null);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    age: "",
    gpa: "",
    yearlyIncome: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const sch = scholarships.find((s) => s.id === parseInt(scholarshipId));
    setScholarship(sch);

    // Redirect to login if not logged in
    if (!currentUser) {
      alert("Please login to apply for scholarships!");
      navigate("/login");
    }
  }, [scholarshipId, currentUser, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCancel = () => {
    navigate(-1); // Go back to previous page
  };

  const handleSubmit = () => {
    const { fullName, email, username, password, confirmPassword, age, gpa, yearlyIncome } = form;

    if (!fullName || !email || !username || !password || !confirmPassword || !age || !gpa || !yearlyIncome) {
      return alert("Please fill all fields");
    }

    if (password !== confirmPassword) return alert("Passwords do not match");

    if (!currentUser) return alert("Please login to apply!"); // Extra safety

    if (age < scholarship.minAge || gpa < scholarship.minGPA) {
      return alert("You do not meet the eligibility criteria!");
    }

    // Save applied scholarships in localStorage
    const applied = JSON.parse(localStorage.getItem("applied")) || [];
    applied.push({
      user: currentUser.username,
      scholarship: scholarship.name,
      fullName,
      email,
      yearlyIncome,
    });
    localStorage.setItem("applied", JSON.stringify(applied));

    alert(`Applied successfully for ${scholarship.name}`);
    navigate("/dashboard");
  };

  if (!scholarship) return <p>Loading...</p>;

  return (
    <div className="form-container">
      <h2>Apply for {scholarship.name}</h2>
      <form>
        <input type="text" name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input type="text" name="username" placeholder="Username" value={form.username} onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />
        <input type="password" name="confirmPassword" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} />
        <input type="number" name="age" placeholder="Age" value={form.age} onChange={handleChange} />
        <input type="number" step="0.01" name="gpa" placeholder="GPA" value={form.gpa} onChange={handleChange} />
        <input type="number" name="yearlyIncome" placeholder="Yearly Income" value={form.yearlyIncome} onChange={handleChange} />
        <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
          <button type="button" onClick={handleSubmit}>Submit</button>
          <button type="button" onClick={handleCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default ScholarshipFormPage;
