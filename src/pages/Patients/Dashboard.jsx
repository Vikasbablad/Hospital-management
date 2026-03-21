import React from "react";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>
      <div className="cards">
        <div className="d-card">Appointments: 5</div>
        <div className="d-card">Records: 10</div>
        <div className="d-card">Requests: 2</div>
      </div>
    </div>
  );
}

export default Dashboard;
