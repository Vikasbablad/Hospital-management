import React from "react";
import "./Navbarp.css";

function Navbar() {
  const username = "Hasna";

  return (
    <div className="navbar">
      <div className="navbar-left">Welcome,{username}👋</div>
      <div className="navbar-right">
        🔔 Notifications | <button>Logout</button>
      </div>
    </div>
  );
}

export default Navbar;
