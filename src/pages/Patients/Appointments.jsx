import React from "react";
import "./Appointment.css";

function Appointments() {
  return (
    <div className="appointments-page">
      <h2>Appointments</h2>
      <div className="appointments-list">
        <div className="appointment-card">Dr. John - 12 Mar 2026 - Pending</div>
        <div className="appointment-card">
          Dr. Smith - 15 Mar 2026 - Confirmed
        </div>
        <div className="appointment-card">
          Dr. Alice - 20 Mar 2026 - Completed
        </div>
      </div>
    </div>
  );
}

export default Appointments;
