import React, { useState } from "react";
import { useUser } from "../../context/userContext";
import { useNavigate } from "react-router-dom";
import "./Register.css";
const Register = () => {
  const navigate = useNavigate();
  const { registerUser } = useUser();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Password does not match");
      return;
    }

    registerUser(form);
    alert("Registration is successfull");
  };
  return (
    <div className="register-container">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Patient Registration form</h2>
        <input
          name="name"
          value={form.name}
          placeholder="Full Name"
          onChange={handleChange}
          required
        />
        <input
          name="email"
          value={form.email}
          type="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          value={form.phone}
          placeholder="Phone Number"
          onChange={handleChange}
          required
        />
        <input
          name="password"
          value={form.password}
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <input
          name="confirmPassword"
          value={form.confirmPassword}
          type="password"
          placeholder="Confirm Password"
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>
      </form>
      <p>Already have an account?</p>
      <button onClick={() => navigate("/login")}>Login</button>
    </div>
  );
};

export default Register;
