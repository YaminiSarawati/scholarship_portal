import React, { useState } from "react";
import "../App.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    location: "",
    issues: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now just alert the data, you can extend to send to backend
    if (!form.name || !form.email || !form.location || !form.issues) {
      alert("Please fill all fields");
      return;
    }
    alert("Thank you for contacting us!\nWe will get back to you soon.");
    setForm({ name: "", email: "", location: "", issues: "" });
  };

  return (
    <div className="form-container">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
        />
        <textarea
          name="issues"
          placeholder="Describe your issues"
          value={form.issues}
          onChange={handleChange}
          rows={4}
          style={{ width: "100%", padding: "10px", marginBottom: "12px", borderRadius: "6px", border: "1px solid #ccc", boxSizing: "border-box" }}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Contact;
