import React from "react";

function Dashboard({ currentUser }) {
  const applied = JSON.parse(localStorage.getItem("applied")) || [];
  const userApplied = applied.filter((a) => a.user === currentUser?.username);

  if (!currentUser) return <p>Please login to see your dashboard</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{currentUser.username}'s Dashboard</h2>
      {userApplied.length === 0 ? (
        <p>No scholarships applied yet.</p>
      ) : (
        <ul>
          {userApplied.map((a, index) => (
            <li key={index}>{a.scholarship}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
