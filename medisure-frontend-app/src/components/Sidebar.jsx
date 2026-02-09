import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FaHome,
  FaBox,
  FaClipboardList,
  FaHistory,
  FaSignOutAlt,
  FaCapsules,
  FaIndustry,
  FaCheckCircle,
} from "react-icons/fa";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem("userRole") || "guest";

  const menuItems = {
    manufacturer: [
      { name: "Dashboard", icon: <FaHome />, path: "/manufacturer/dashboard" },
      { name: "Batches", icon: <FaBox />, path: "/manufacturer/batches" },
      { name: "Quality Tests", icon: <FaClipboardList />, path: "/manufacturer/tests" },
      { name: "Blockchain Records", icon: <FaCheckCircle />, path: "/manufacturer/records" },
      { name: "Dispatch", icon: <FaIndustry />, path: "/manufacturer/dispatch" },
    ],
    distributor: [
      { name: "Dashboard", icon: <FaHome />, path: "/distributor/dashboard" },
      { name: "Receive Batches", icon: <FaBox />, path: "/distributor/receive" },
      { name: "Verify & Forward", icon: <FaClipboardList />, path: "/distributor/verify" },
      { name: "History", icon: <FaHistory />, path: "/distributor/history" },
    ],
    retailer: [
      { name: "Dashboard", icon: <FaHome />, path: "/retailer/dashboard" },
      { name: "Incoming Stock", icon: <FaBox />, path: "/retailer/stock" },
      { name: "Verify Medicines", icon: <FaCheckCircle />, path: "/retailer/verify" },
      { name: "Sales History", icon: <FaHistory />, path: "/retailer/history" },
    ],
    consumer: [
      { name: "Dashboard", icon: <FaHome />, path: "/consumer/dashboard" },
      { name: "Scan Medicine", icon: <FaCapsules />, path: "/consumer/scan" },
      { name: "Verification History", icon: <FaHistory />, path: "/consumer/history" },
    ],
  };

  const activePath = location.pathname;
  const items = menuItems[role] || [];

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    navigate("/");
  };

  return (
    <aside className="w-64 min-h-screen bg-[#161622]/95 backdrop-blur-xl border-r border-white/10 p-6 flex flex-col justify-between shadow-[0_0_25px_rgba(139,92,246,0.2)]">
      <div>
        {/* Logo / Brand */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent tracking-wider">
            MediSure
          </h2>
          <p className="text-sm text-gray-400 mt-1 capitalize">
            {role} Panel
          </p>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-2">
          {items.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                activePath === item.path
                  ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-[0_0_25px_rgba(139,92,246,0.5)]"
                  : "text-gray-300 hover:bg-[#222238] hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm font-medium">{item.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Logout Button */}
      <div className="mt-10 border-t border-white/10 pt-6">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-red-400 hover:text-red-500 hover:bg-[#222238] transition-all duration-300"
        >
          <FaSignOutAlt className="text-lg" />
          <span className="text-sm font-semibold">Logout</span>
        </button>
      </div>
    </aside>
  );
}