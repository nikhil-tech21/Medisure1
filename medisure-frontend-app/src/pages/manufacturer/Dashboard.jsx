import React, { useState, useEffect } from "react";
import {
  FaCapsules,
  FaClipboardList,
  FaIndustry,
  FaFlask,
  FaCheckCircle,
  FaTimesCircle,
  FaPlus,
} from "react-icons/fa";

export default function ManufacturerDashboard() {
  const [batches, setBatches] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    batchId: "",
    medicineName: "",
    mdate: "",
    expiry: "",
    status: "Pending Verification",
  });

  // 🧩 Load saved batches from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("manufacturerBatches") || "[]");
    setBatches(saved);
  }, []);

  // 💾 Add new batch
  const handleAddBatch = (e) => {
    e.preventDefault();
    const newBatch = { ...formData, id: Date.now() };
    const updated = [...batches, newBatch];
    setBatches(updated);
    localStorage.setItem("manufacturerBatches", JSON.stringify(updated));
    setIsModalOpen(false);
    setFormData({ batchId: "", medicineName: "", mdate: "", expiry: "", status: "Pending Verification" });
  };

  // 🗑 Delete batch
  const handleDelete = (id) => {
    const updated = batches.filter((b) => b.id !== id);
    setBatches(updated);
    localStorage.setItem("manufacturerBatches", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0b12] via-[#14142b] to-[#0b0b12] text-gray-100 p-8 md:p-14 animate-fadeIn relative">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent drop-shadow-md">
          Manufacturer Dashboard
        </h1>
        <p className="text-gray-400 mt-3 text-lg">
          Register new medicine batches, track quality tests, and record them on blockchain.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        <SummaryCard
          icon={<FaCapsules />}
          title="Total Batches"
          color="indigo"
          value={batches.length}
          desc="Registered"
        />
        <SummaryCard
          icon={<FaFlask />}
          title="Quality Tests"
          color="purple"
          value="92"
          desc="Passed, 3 pending"
        />
        <SummaryCard
          icon={<FaCheckCircle />}
          title="Blockchain Verified"
          color="green"
          value="115"
          desc="Certified entries"
        />
        <SummaryCard
          icon={<FaIndustry />}
          title="Dispatched"
          color="blue"
          value="54"
          desc="Batches delivered"
        />
      </div>

      {/* Batch Table */}
      <div className="max-w-6xl mx-auto mt-14 bg-[#161622]/80 border border-white/10 p-8 rounded-2xl shadow-[0_0_40px_rgba(79,70,229,0.25)] backdrop-blur-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-3 text-white">
            <FaClipboardList className="text-indigo-400" />
            Recent Batch Registrations
          </h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-purple-600 hover:to-indigo-500 px-5 py-2 rounded-lg text-white font-medium shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all duration-300"
          >
            <FaPlus /> Add Batch
          </button>
        </div>

        {/* Table Display */}
        {batches.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No batches registered yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-3">
              <thead>
                <tr className="text-gray-400 text-sm">
                  <th className="text-left px-4 py-2">Batch ID</th>
                  <th className="text-left px-4 py-2">Medicine</th>
                  <th className="text-left px-4 py-2">Manufacture Date</th>
                  <th className="text-left px-4 py-2">Expiry</th>
                  <th className="text-left px-4 py-2">Status</th>
                  <th className="text-left px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody className="text-gray-300 text-sm">
                {batches.map((batch) => (
                  <tr
                    key={batch.id}
                    className="bg-[#1c1c2b]/60 hover:bg-[#24243a]/80 transition-all rounded-xl"
                  >
                    <td className="px-4 py-3 font-medium text-white">{batch.batchId}</td>
                    <td className="px-4 py-3">{batch.medicineName}</td>
                    <td className="px-4 py-3 text-gray-400">{batch.mdate}</td>
                    <td className="px-4 py-3 text-gray-400">{batch.expiry}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          batch.status === "Verified"
                            ? "bg-green-500/20 text-green-400"
                            : batch.status === "Under Testing"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-purple-500/20 text-purple-400"
                        }`}
                      >
                        {batch.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleDelete(batch.id)}
                        className="text-red-400 hover:text-red-500 transition-all"
                      >
                        <FaTimesCircle />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Batch Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 animate-fadeIn">
          <div className="bg-[#1c1c2b] p-8 rounded-2xl shadow-lg w-[90%] max-w-lg border border-white/10 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-all"
            >
              <FaTimesCircle size={20} />
            </button>
            <h3 className="text-2xl font-semibold mb-6 text-white text-center">
              Register New Batch
            </h3>
            <form onSubmit={handleAddBatch} className="space-y-4">
              <input
                type="text"
                placeholder="Batch ID (e.g. MFG-1050)"
                value={formData.batchId}
                onChange={(e) => setFormData({ ...formData, batchId: e.target.value })}
                required
                className="w-full bg-[#222238] p-3 rounded-lg border border-gray-600/50 focus:ring-2 focus:ring-purple-500 outline-none text-gray-100"
              />
              <input
                type="text"
                placeholder="Medicine Name"
                value={formData.medicineName}
                onChange={(e) => setFormData({ ...formData, medicineName: e.target.value })}
                required
                className="w-full bg-[#222238] p-3 rounded-lg border border-gray-600/50 focus:ring-2 focus:ring-purple-500 outline-none text-gray-100"
              />
              <input
                type="date"
                value={formData.mdate}
                onChange={(e) => setFormData({ ...formData, mdate: e.target.value })}
                required
                className="w-full bg-[#222238] p-3 rounded-lg border border-gray-600/50 focus:ring-2 focus:ring-purple-500 outline-none text-gray-100"
              />
              <input
                type="date"
                value={formData.expiry}
                onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                required
                className="w-full bg-[#222238] p-3 rounded-lg border border-gray-600/50 focus:ring-2 focus:ring-purple-500 outline-none text-gray-100"
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-purple-600 hover:to-indigo-500 py-3 rounded-lg text-white font-medium transition-all"
              >
                Add Batch
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* 🌟 Reusable SummaryCard Component */
function SummaryCard({ icon, title, color, value, desc }) {
  const colorMap = {
    indigo: "text-indigo-400 shadow-[0_0_40px_rgba(99,102,241,0.3)]",
    purple: "text-purple-400 shadow-[0_0_40px_rgba(139,92,246,0.3)]",
    green: "text-green-400 shadow-[0_0_40px_rgba(16,185,129,0.3)]",
    blue: "text-blue-400 shadow-[0_0_40px_rgba(79,70,229,0.3)]",
  };
  return (
    <div
      className={`bg-[#1c1c2b]/90 p-6 rounded-2xl border border-white/10 text-center hover:shadow-[0_0_55px_rgba(255,255,255,0.1)] transition-all duration-300`}
    >
      <div className={`${colorMap[color]} text-4xl mx-auto mb-3`}>{icon}</div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="text-gray-400 mt-1 text-sm">
        {value} {desc}
      </p>
    </div>
  );
}