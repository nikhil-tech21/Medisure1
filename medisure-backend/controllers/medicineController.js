import Medicine from "../models/Medicine.js";

// Add a new medicine
export const addMedicine = async (req, res) => {
  try {
    const { batchId, name, manufactureDate, expiryDate } = req.body;

    const existing = await Medicine.findOne({ batchId });
    if (existing)
      return res.status(400).json({ message: "Batch already exists" });

    const medicine = await Medicine.create({
      batchId,
      name,
      manufactureDate,
      expiryDate,
      manufacturer: req.user.id,
    });

    res.status(201).json({ message: "✅ Medicine registered", medicine });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all medicines
export const getAllMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find()
      .populate("manufacturer", "username email role")
      .sort({ createdAt: -1 });
    res.status(200).json(medicines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};