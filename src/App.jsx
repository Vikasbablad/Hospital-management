import { useState } from "react";
import LandingPage from "./pages/landingPage/LandingPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Authentication/Login";
import Register from "./pages/Authentication/Register";
import { UserProvider } from "./context/userContext";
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
          </Routes>
        </BrowserRouter>
      </UserProvider>
    </>
  );
}

export default App;
