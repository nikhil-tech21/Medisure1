import React from "react";
import {
  FaTruck,
  FaBoxes,
  FaShieldAlt,
  FaBarcode,
  FaClock,
  FaExchangeAlt,
} from "react-icons/fa";

export default function DistributorDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0b12] via-[#12122a] to-[#0b0b12] text-gray-100 p-8 md:p-14 animate-fadeIn">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent drop-shadow-md">
          Distributor Dashboard
        </h1>
        <p className="text-gray-400 mt-3 text-lg">
          Monitor, verify, and manage your pharmaceutical distribution securely
          with blockchain tracking.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {/* Shipments */}
        <div className="bg-[#1c1c2b]/90 p-6 rounded-2xl border border-white/10 text-center shadow-[0_0_35px_rgba(16,185,129,0.3)] hover:shadow-[0_0_45px_rgba(16,185,129,0.4)] transition-all duration-300">
          <FaTruck className="mx-auto text-4xl text-green-400 mb-3" />
          <h3 className="text-xl font-semibold text-white">Active Shipments</h3>
          <p className="text-gray-400 mt-1 text-sm">8 ongoing deliveries</p>
        </div>

        {/* Verified Batches */}
        <div className="bg-[#1c1c2b]/90 p-6 rounded-2xl border border-white/10 text-center shadow-[0_0_35px_rgba(34,197,94,0.3)] hover:shadow-[0_0_45px_rgba(34,197,94,0.4)] transition-all duration-300">
          <FaShieldAlt className="mx-auto text-4xl text-emerald-400 mb-3" />
          <h3 className="text-xl font-semibold text-white">Verified Batches</h3>
          <p className="text-gray-400 mt-1 text-sm">42 blockchain verified</p>
        </div>

        {/* Pending Transfers */}
        <div className="bg-[#1c1c2b]/90 p-6 rounded-2xl border border-white/10 text-center shadow-[0_0_35px_rgba(139,92,246,0.3)] hover:shadow-[0_0_45px_rgba(139,92,246,0.4)] transition-all duration-300">
          <FaExchangeAlt className="mx-auto text-4xl text-purple-400 mb-3" />
          <h3 className="text-xl font-semibold text-white">Pending Transfers</h3>
          <p className="text-gray-400 mt-1 text-sm">3 awaiting confirmation</p>
        </div>

        {/* Total Products */}
        <div className="bg-[#1c1c2b]/90 p-6 rounded-2xl border border-white/10 text-center shadow-[0_0_35px_rgba(79,70,229,0.3)] hover:shadow-[0_0_45px_rgba(79,70,229,0.4)] transition-all duration-300">
          <FaBoxes className="mx-auto text-4xl text-indigo-400 mb-3" />
          <h3 className="text-xl font-semibold text-white">Total Products</h3>
          <p className="text-gray-400 mt-1 text-sm">156 distributed items</p>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="max-w-6xl mx-auto mt-14 bg-[#161622]/80 border border-white/10 p-8 rounded-2xl shadow-[0_0_40px_rgba(16,185,129,0.25)] backdrop-blur-md">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
          <FaClock className="text-green-400" />
          Recent Activity
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3">
            <thead>
              <tr className="text-gray-400 text-sm">
                <th className="text-left px-4 py-2">Batch ID</th>
                <th className="text-left px-4 py-2">Product Name</th>
                <th className="text-left px-4 py-2">Retailer</th>
                <th className="text-left px-4 py-2">Status</th>
                <th className="text-left px-4 py-2">Date</th>
              </tr>
            </thead>
            <tbody className="text-gray-300 text-sm">
              {[
                {
                  id: "#BCH-9823",
                  product: "Amoxicillin 500mg",
                  retailer: "MediCare Plus",
                  status: "Delivered",
                  date: "Oct 25, 2025",
                },
                {
                  id: "#BCH-9824",
                  product: "Cough Syrup 100ml",
                  retailer: "City Pharmacy",
                  status: "In Transit",
                  date: "Oct 27, 2025",
                },
                {
                  id: "#BCH-9825",
                  product: "Vitamin D Capsules",
                  retailer: "HealthMart",
                  status: "Pending",
                  date: "Oct 29, 2025",
                },
              ].map((item, i) => (
                <tr
                  key={i}
                  className="bg-[#1c1c2b]/60 hover:bg-[#24243a]/80 transition-all rounded-xl"
                >
                  <td className="px-4 py-3 font-medium text-white">
                    {item.id}
                  </td>
                  <td className="px-4 py-3">{item.product}</td>
                  <td className="px-4 py-3">{item.retailer}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.status === "Delivered"
                          ? "bg-green-500/20 text-green-400"
                          : item.status === "In Transit"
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

      {/* Blockchain Info Section */}
      <div className="max-w-6xl mx-auto mt-14 text-center bg-[#1c1c2b]/90 border border-white/10 p-10 rounded-3xl shadow-[0_0_50px_rgba(34,197,94,0.25)]">
        <FaBarcode className="text-5xl mx-auto text-emerald-400 mb-4" />
        <h3 className="text-2xl font-semibold text-white mb-2">
          Blockchain Tracking Enabled
        </h3>
        <p className="text-gray-400 text-base max-w-2xl mx-auto">
          Each shipment is securely logged on MediSure’s blockchain ledger.
          Verify origin, authenticity, and transfer history with a single click.
        </p>
        <button className="mt-6 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-emerald-600 hover:to-green-500 px-6 py-3 rounded-xl text-white font-medium shadow-[0_0_25px_rgba(16,185,129,0.4)] transition-all duration-300">
          View Blockchain Records
        </button>
      </div>
    </div>
  );
}