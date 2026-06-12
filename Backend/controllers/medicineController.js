const Medicine = require("../models/Medicine");


const searchMedicines = async (req, res) => {
  const { name } = req.query;

  try {
    const medicines = await Medicine.find({
      name: { $regex: name, $options: "i" },
      inStock: true,
    }).populate("vendorId", "storeName phone address city lat lng");

    if (medicines.length === 0) {
      return res.status(404).json({ message: "No stores found with this medicine " });
    }

    res.status(200).json(medicines);
  } catch (err) {
    res.status(500).json({ message: "Server error ", error: err.message });
  }
};


const getMedicinesByStore = async (req, res) => {
  try {
    const medicines = await Medicine.find({ vendorId: req.params.vendorId });
    res.status(200).json(medicines);
  } catch (err) {
    res.status(500).json({ message: "Server error ", error: err.message });
  }
};


const addMedicine = async (req, res) => {
  const { name, category, price, inStock } = req.body;

  try {
    const medicine = await Medicine.create({
      name,
      category,
      price,
      inStock,
      vendorId: req.vendor.id,
    });

    res.status(201).json({ message: "Medicine added ", medicine });
  } catch (err) {
    res.status(500).json({ message: "Server error ", error: err.message });
  }
};


const updateMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findOne({
      _id: req.params.id,
      vendorId: req.vendor.id,
    });

    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found or unauthorized " });
    }

    const updated = await Medicine.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true }
    );

    res.status(200).json({ message: "Medicine updated ", medicine: updated });
  } catch (err) {
    res.status(500).json({ message: "Server error ", error: err.message });
  }
};


const deleteMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findOne({
      _id: req.params.id,
      vendorId: req.vendor.id,
    });

    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found or unauthorized " });
    }

    await Medicine.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Medicine deleted " });
  } catch (err) {
    res.status(500).json({ message: "Server error ", error: err.message });
  }
};

module.exports = {
  searchMedicines,
  getMedicinesByStore,
  addMedicine,
  updateMedicine,
  deleteMedicine,
};