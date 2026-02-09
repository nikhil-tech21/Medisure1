import React, { useState, useContext } from "react";
import { BlockchainContext } from "../../context/BlockchainContext";
import Loader from "../../components/Loader";

export default function MedicineForm() {
  const { contract, account } = useContext(BlockchainContext);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    batchId: "",
    expiry: "",
    description: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!contract) return alert("Blockchain not connected!");
    setLoading(true);
    try {
      await contract.methods
        .registerMedicine(form.batchId, form.name, form.expiry, form.description)
        .send({ from: account });
      alert("✅ Medicine registered on blockchain!");
    } catch (error) {
      console.error(error);
      alert("❌ Error registering medicine.");
    }
    setLoading(false);
  };

  if (loading) return <Loader text="Registering on blockchain..." />;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-[#1c1c2b]/80 p-8 rounded-2xl border border-white/10">
      <input name="batchId" placeholder="Batch ID" value={form.batchId} onChange={handleChange} className="input" />
      <input name="name" placeholder="Medicine Name" value={form.name} onChange={handleChange} className="input" />
      <input name="expiry" placeholder="Expiry Date" value={form.expiry} onChange={handleChange} className="input" />
      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} className="input"></textarea>
      <button type="submit" className="btn-primary">Register Medicine</button>
    </form>
  );
}