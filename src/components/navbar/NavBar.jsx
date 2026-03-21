import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";
const NavBar = () => {
  const navigate = useNavigate();
  return (
    <div>
      <nav className="navbar1">
        <h2>HMS</h2>
        <ul className="nav-links">
          <li
            onClick={() => {
              document
                .getElementById("hero")
                .scrollIntoView({ behavior: "smooth" });
            }}
          >
            Home
          </li>
          <li
            onClick={() => {
              document
                .getElementById("service")
                .scrollIntoView({ behavior: "smooth" });
            }}
          >
            Services
          </li>
          <li
            onClick={() => {
              document
                .getElementById("about")
                .scrollIntoView({ behavior: "smooth" });
            }}
          >
            About
          </li>
          <li
            onClick={() => {
              document
                .getElementById("contact")
                .scrollIntoView({ behavior: "smooth" });
            }}
          >
            Contact
          </li>
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
        </ul>
      </nav>
    </div>
  );
};

export default NavBar;
