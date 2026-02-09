import React, { useEffect, useState, useContext } from "react";
import { BlockchainContext } from "../../context/BlockchainContext";

export default function MedicineList() {
  const { contract } = useContext(BlockchainContext);
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      if (!contract) return;
      const count = await contract.methods.getMedicineCount().call();
      const meds = [];
      for (let i = 0; i < count; i++) {
        const med = await contract.methods.getMedicine(i).call();
        meds.push(med);
      }
      setMedicines(meds);
    };
    fetchData();
  }, [contract]);

  return (
    <div className="bg-[#1c1c2b]/90 p-6 rounded-2xl border border-white/10 mt-8">
      <h2 className="text-xl font-semibold mb-4">Registered Medicines</h2>
      <table className="min-w-full text-sm text-gray-300">
        <thead>
          <tr className="text-gray-400 border-b border-gray-700">
            <th className="py-2 px-4 text-left">Batch ID</th>
            <th className="py-2 px-4 text-left">Name</th>
            <th className="py-2 px-4 text-left">Expiry</th>
          </tr>
        </thead>
        <tbody>
          {medicines.map((m, i) => (
            <tr key={i} className="border-b border-gray-800 hover:bg-[#222238]">
              <td className="py-2 px-4">{m.batchId}</td>
              <td className="py-2 px-4">{m.name}</td>
              <td className="py-2 px-4">{m.expiry}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}