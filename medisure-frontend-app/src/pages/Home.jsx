import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaIndustry,
  FaTruck,
  FaStore,
  FaUserShield,
} from "react-icons/fa";

export default function Home() {
  const navigate = useNavigate();

  const roles = [
    {
      title: "Manufacturer",
      icon: <FaIndustry className="text-4xl text-indigo-400 mb-4" />,
      desc: "Register medicines on blockchain to ensure quality and authenticity.",
      color: "from-indigo-500 to-purple-500",
      route: "/login?role=manufacturer",
    },
    {
      title: "Distributor",
      icon: <FaTruck className="text-4xl text-green-400 mb-4" />,
      desc: "Track and verify medicine batches through secure blockchain data.",
      color: "from-green-500 to-emerald-500",
      route: "/login?role=distributor",
    },
    {
      title: "Retailer",
      icon: <FaStore className="text-4xl text-blue-400 mb-4" />,
      desc: "Verify medicine authenticity before delivering to consumers.",
      color: "from-blue-500 to-cyan-500",
      route: "/login?role=retailer",
    },
    {
      title: "Consumer",
      icon: <FaUserShield className="text-4xl text-pink-400 mb-4" />,
      desc: "Scan and confirm the source of your purchased medicines.",
      color: "from-pink-500 to-purple-500",
      route: "/login?role=consumer",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0b0b12] via-[#141428] to-[#0b0b12] text-gray-100 relative overflow-hidden">
      {/* Ambient Lights */}
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-700/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-indigo-600/20 blur-3xl rounded-full"></div>

      {/* Title Section */}
      <div className="text-center mb-12 z-10">
        <h1 className="text-5xl font-extrabold text-white mb-3">
          Welcome to <span className="text-purple-400">MediSure</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          A blockchain-powered pharmaceutical ecosystem ensuring transparency,
          authenticity, and trust in every transaction.
        </p>
      </div>

      {/* Role Selection Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 z-10 px-8 max-w-6xl w-full">
        {roles.map((role, index) => (
          <div
            key={index}
            onClick={() => navigate(role.route)}
            className={`cursor-pointer p-8 rounded-2xl bg-[#1c1c2b]/90 border border-white/10 hover:shadow-[0_0_40px_rgba(139,92,246,0.4)] transform hover:-translate-y-2 transition-all duration-300 text-center backdrop-blur-xl hover:bg-gradient-to-br ${role.color}`}
          >
            {role.icon}
            <h3 className="text-2xl font-semibold mb-2 text-white">
              {role.title}
            </h3>
            <p className="text-gray-300 text-sm">{role.desc}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-16 text-gray-500 text-sm z-10">
        © {new Date().getFullYear()} <span className="text-purple-400">MediSure</span> — Trusted Blockchain Pharma Verification
      </div>
    </div>
  );
}
