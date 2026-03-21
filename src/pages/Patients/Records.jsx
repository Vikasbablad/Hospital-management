import React from "react";
import "./Records.css";

function Records() {
  return (
    <div className="records-page">
      <h2>Medical Records</h2>
      <div className="records-list">
        <div className="record-card">Blood Test - 10 Mar 2026</div>
        <div className="record-card">X-Ray - 12 Mar 2026</div>
        <div className="record-card">MRI Scan - 15 Mar 2026</div>
      </div>
    </div>
  );
}

export default Records;
