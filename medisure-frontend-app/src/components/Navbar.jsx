import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState(null);

  // ✅ Check login state on mount
  useEffect(() => {
    const storedRole = localStorage.getItem("userRole");
    if (storedRole) setUserRole(storedRole);
  }, []);

  // ✅ Logout handler
  const handleLogout = () => {
    localStorage.removeItem("userRole");
    setUserRole(null);
    navigate("/");
  };

  return (
    <nav className="bg-gradient-to-r from-[#0f0f1a] via-[#1a1a2e] to-[#0b0b12] text-white px-6 py-4 flex justify-between items-center border-b border-white/10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
      {/* Brand Logo */}
      <h1
        onClick={() => navigate("/")}
        className="text-2xl font-bold tracking-wide text-purple-400 select-none cursor-pointer hover:text-purple-300 transition-all duration-200"
      >
        MediSure
      </h1>

      {/* Right side - Dynamic content */}
      <div className="flex items-center gap-4">
        {userRole ? (
          <>
            <span className="text-sm text-gray-300">
              Logged in as{" "}
              <span className="capitalize text-purple-400 font-medium">
                {userRole}
              </span>
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-indigo-700 hover:to-purple-700 rounded-lg transition-all duration-200 shadow-[0_0_10px_rgba(139,92,246,0.4)]"
            >
              Logout
            </button>
          </>
        ) : (
          // Empty when not logged in — simple & clean
          <div></div>
        )}
      </div>
    </nav>
  );
}