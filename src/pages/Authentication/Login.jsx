import React from "react";
import NavBar from "../../components/navbar/NavBar";
import Footer from "../../components/footer/Footer";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { Link } from "react-router-dom";
const Login = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="login-container">
        <div className="login-box">
          <h2>Hospital Login</h2>
          <form>
            <input
              type="text"
              name="username"
              id="username"
              placeholder="Enter your email"
              required
            />{" "}
            <br />
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter your password"
              required
            />{" "}
            <br />
            <button type="submit">Login </button>
          </form>
          <p>don't have an Account please register here?</p>
          <button onClick={() => navigate("/register")}>Register</button>
        </div>
      </div>
    </>
  );
};

export default Login;
