import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  addMedicine,
  getAllMedicines,
} from "../controllers/medicineController.js";

const router = express.Router();

router.post("/", protect, addMedicine);
router.get("/", protect, getAllMedicines);

export default router;