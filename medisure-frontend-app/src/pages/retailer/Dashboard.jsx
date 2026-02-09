import React from "react";
import {
  FaStore,
  FaCheckCircle,
  FaClipboardList,
  FaShoppingCart,
  FaBarcode,
  FaShieldAlt,
} from "react-icons/fa";

export default function RetailerDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0b12] via-[#111130] to-[#0b0b12] text-gray-100 p-8 md:p-14 animate-fadeIn">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-md">
          Retailer Dashboard
        </h1>
        <p className="text-gray-400 mt-3 text-lg">
          Verify, manage, and sell blockchain-verified medicines with trust and transparency.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {/* Verified Medicines */}
        <div className="bg-[#1c1c2b]/90 p-6 rounded-2xl text-center border border-white/10 shadow-[0_0_35px_rgba(56,189,248,0.3)] hover:shadow-[0_0_50px_rgba(56,189,248,0.4)] transition-all duration-300">
          <FaCheckCircle className="mx-auto text-4xl text-cyan-400 mb-3" />
          <h3 className="text-xl font-semibold text-white">Verified Medicines</h3>
          <p className="text-gray-400 mt-1 text-sm">245 verified by blockchain</p>
        </div>

        {/* Total Sales */}
        <div className="bg-[#1c1c2b]/90 p-6 rounded-2xl text-center border border-white/10 shadow-[0_0_35px_rgba(96,165,250,0.3)] hover:shadow-[0_0_50px_rgba(96,165,250,0.4)] transition-all duration-300">
          <FaShoppingCart className="mx-auto text-4xl text-blue-400 mb-3" />
          <h3 className="text-xl font-semibold text-white">Total Sales</h3>
          <p className="text-gray-400 mt-1 text-sm">1,824 medicines sold</p>
        </div>

        {/* Pending Verification */}
        <div className="bg-[#1c1c2b]/90 p-6 rounded-2xl text-center border border-white/10 shadow-[0_0_35px_rgba(139,92,246,0.3)] hover:shadow-[0_0_50px_rgba(139,92,246,0.4)] transition-all duration-300">
          <FaShieldAlt className="mx-auto text-4xl text-purple-400 mb-3" />
          <h3 className="text-xl font-semibold text-white">Pending Verification</h3>
          <p className="text-gray-400 mt-1 text-sm">6 awaiting blockchain check</p>
        </div>

        {/* Inventory */}
        <div className="bg-[#1c1c2b]/90 p-6 rounded-2xl text-center border border-white/10 shadow-[0_0_35px_rgba(59,130,246,0.3)] hover:shadow-[0_0_50px_rgba(59,130,246,0.4)] transition-all duration-300">
          <FaStore className="mx-auto text-4xl text-indigo-400 mb-3" />
          <h3 className="text-xl font-semibold text-white">Inventory</h3>
          <p className="text-gray-400 mt-1 text-sm">512 medicines in stock</p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="max-w-6xl mx-auto mt-14 bg-[#161622]/80 border border-white/10 p-8 rounded-2xl shadow-[0_0_40px_rgba(59,130,246,0.25)] backdrop-blur-md">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
          <FaClipboardList className="text-blue-400" />
          Recent Medicine Sales
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3">
            <thead>
              <tr className="text-gray-400 text-sm">
                <th className="text-left px-4 py-2">Transaction ID</th>
                <th className="text-left px-4 py-2">Medicine</th>
                <th className="text-left px-4 py-2">Consumer</th>
                <th className="text-left px-4 py-2">Status</th>
                <th className="text-left px-4 py-2">Date</th>
              </tr>
            </thead>
            <tbody className="text-gray-300 text-sm">
              {[
                {
                  id: "#TXN-5012",
                  name: "Paracetamol 500mg",
                  consumer: "Rahul Verma",
                  status: "Delivered",
                  date: "Oct 27, 2025",
                },
                {
                  id: "#TXN-5013",
                  name: "Cetrizine 10mg",
                  consumer: "Sneha Kapoor",
                  status: "Pending Verification",
                  date: "Oct 28, 2025",
                },
                {
                  id: "#TXN-5014",
                  name: "Vitamin C Tablets",
                  consumer: "MediCare Pharmacy",
                  status: "In Progress",
                  date: "Oct 30, 2025",
                },
              ].map((item, i) => (
                <tr
                  key={i}
                  className="bg-[#1c1c2b]/60 hover:bg-[#24243a]/80 transition-all rounded-xl"
                >
                  <td className="px-4 py-3 font-medium text-white">{item.id}</td>
                  <td className="px-4 py-3">{item.name}</td>
                  <td className="px-4 py-3">{item.consumer}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.status === "Delivered"
                          ? "bg-green-500/20 text-green-400"
                          : item.status === "In Progress"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-purple-500/20 text-purple-400"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400">{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Verification Section */}
      <div className="max-w-6xl mx-auto mt-14 text-center bg-[#1c1c2b]/90 border border-white/10 p-10 rounded-3xl shadow-[0_0_50px_rgba(59,130,246,0.3)]">
        <FaBarcode className="text-5xl mx-auto text-blue-400 mb-4" />
        <h3 className="text-2xl font-semibold text-white mb-2">
          Verify Medicine Authenticity
        </h3>
        <p className="text-gray-400 text-base max-w-2xl mx-auto mb-6">
          Scan the blockchain-registered QR code to verify medicine authenticity
          before selling it to consumers.
        </p>
        <button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-cyan-500 hover:to-blue-600 px-8 py-3 rounded-xl text-white font-medium shadow-[0_0_25px_rgba(59,130,246,0.4)] transition-all duration-300">
          Start Verification
        </button>
      </div>
    </div>
  );
}