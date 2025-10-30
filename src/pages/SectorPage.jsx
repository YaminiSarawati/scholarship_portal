import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { scholarships } from "./data";

function SectorPage() {
  const { sectorName } = useParams();
  const navigate = useNavigate();

  const filtered = scholarships.filter(
    (sch) => sch.type.toLowerCase() === sectorName.toLowerCase()
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>{sectorName.charAt(0).toUpperCase() + sectorName.slice(1)} Scholarships</h2>
      <div className="container">
        {filtered.map((sch) => (
          <div key={sch.id} className="card">
            <h3>{sch.name}</h3>
            <p>Min Age: {sch.minAge}</p>
            <p>Min GPA: {sch.minGPA}</p>
            <button onClick={() => navigate(`/apply/${sch.id}`)}>Apply</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SectorPage;
