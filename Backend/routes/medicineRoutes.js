const express = require("express");
const router = express.Router();
const {
  searchMedicines,
  getMedicinesByStore,
  addMedicine,
  updateMedicine,
  deleteMedicine,
} = require("../controllers/medicineController");
const protect = require("../middleware/authMiddleware");

router.get("/search", searchMedicines);
router.get("/store/:vendorId", getMedicinesByStore);
router.post("/", protect, addMedicine);
router.put("/:id", protect, updateMedicine);
router.delete("/:id", protect, deleteMedicine);

module.exports = router;