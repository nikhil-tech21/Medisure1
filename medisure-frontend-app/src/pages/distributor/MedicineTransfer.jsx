import React, { useState, useContext } from "react";
import { BlockchainContext } from "../../context/BlockchainContext";

export default function MedicineTransfer() {
  const { contract, account } = useContext(BlockchainContext);
  const [batchId, setBatchId] = useState("");
  const [receiver, setReceiver] = useState("");

  const handleTransfer = async () => {
    if (!contract) return alert("Blockchain not connected!");
    try {
      await contract.methods.transferMedicine(batchId, receiver).send({ from: account });
      alert("✅ Medicine transferred successfully!");
    } catch (err) {
      alert("❌ Transfer failed");
    }
  };

  return (
    <div className="bg-[#1c1c2b]/80 p-8 rounded-2xl border border-white/10 max-w-lg mx-auto mt-8">
      <h2 className="text-2xl font-semibold text-white mb-4">Transfer Medicine</h2>
      <input value={batchId} onChange={(e) => setBatchId(e.target.value)} placeholder="Batch ID" className="input" />
      <input value={receiver} onChange={(e) => setReceiver(e.target.value)} placeholder="Receiver Address" className="input" />
      <button onClick={handleTransfer} className="btn-primary mt-4">Transfer</button>
    </div>
  );
}