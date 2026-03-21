import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Patient Dashboard</h2>
      <nav>
        <NavLink to="/patient" className="sidebar-link" end>
          🏠 Dashboard
        </NavLink>
        <NavLink to="/patient/profile" className="sidebar-link">
          👤 Profile
        </NavLink>
        <NavLink to="/patient/appointments" className="sidebar-link">
          📅 Appointments
        </NavLink>
        <NavLink to="/patient/records" className="sidebar-link">
          📄 Records
        </NavLink>
        <NavLink to="/patient/requests" className="sidebar-link">
          🔐 Requests
        </NavLink>
        <NavLink to="/patient/settings" className="sidebar-link">
          ⚙️ Settings
        </NavLink>
      </nav>
    </div>
  );
}

export default Sidebar;
