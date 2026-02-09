import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// ✅ Import all components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// ✅ Import all pages
import Home from "./pages/Home"; // 👈 New Role Selection Page
import Login from "./pages/Login";
import Register from "./pages/Register";
import ManufacturerDashboard from "./pages/manufacturer/Dashboard";
import DistributorDashboard from "./pages/distributor/Dashboard";
import RetailerDashboard from "./pages/retailer/Dashboard";
import ConsumerDashboard from "./pages/consumer/Dashboard";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0f0f1a] via-[#1a1a2e] to-[#0b0b12] text-gray-100">
        {/* 🌐 Navbar */}
        <Navbar />

        {/* 🧭 Main Section */}
        <main className="flex-grow flex flex-col items-center justify-center px-4 animate-fadeIn">
          <Routes>
            {/* 🔓 Public Routes */}
            <Route path="/" element={<Home />} /> {/* 👈 Default Landing */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* 🔐 Protected Dashboards */}
            <Route
              path="/manufacturer/dashboard"
              element={
                <ProtectedRoute role="manufacturer">
                  <ManufacturerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/distributor/dashboard"
              element={
                <ProtectedRoute role="distributor">
                  <DistributorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/retailer/dashboard"
              element={
                <ProtectedRoute role="retailer">
                  <RetailerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/consumer/dashboard"
              element={
                <ProtectedRoute role="consumer">
                  <ConsumerDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        {/* ⚓ Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;