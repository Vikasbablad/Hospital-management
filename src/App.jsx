import { useState } from "react";
import LandingPage from "./pages/landingPage/LandingPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Authentication/Login";
import Register from "./pages/Authentication/Register";
import { UserProvider } from "./context/userContext";
import Sidebar from "./pages/Patients/Sidebar";
import Navbar from "./pages/Patients/NavBar";
import Dashboard from "./pages/Patients/Dashboard";
import Profile from "./pages/Patients/Profile";
import Appointments from "./pages/Patients/Appointments";
import Records from "./pages/Patients/Records";
import { useUser } from "./context/userContext";

function App() {
  return (
    <>
      <UserProvider>
        {/* ✅ Context wraps everything */}
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Patient dashboard layout */}
            <Route
              path="/patient/*"
              element={
                <div style={{ display: "flex" }}>
                  <Sidebar />
                  <div style={{ flex: 1 }}>
                    <Navbar />
                    <div style={{ padding: "20px" }}>
                      <Routes>
                        <Route path="" element={<Dashboard />} />
                        <Route path="profile" element={<Profile />} />
                        <Route path="appointments" element={<Appointments />} />
                        <Route path="records" element={<Records />} />
                      </Routes>
                    </div>
                  </div>
                </div>
              }
            />
          </Routes>
        </BrowserRouter>
      </UserProvider>
    </>
  );
}

export default App;
