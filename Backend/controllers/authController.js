const Vendor = require("../models/vendor");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};



// Registering the vendor 
const registerVendor = async (req, res) => {
  const { name, email, password, storeName, phone, address, city, lat, lng } = req.body;

  try {
    const existing = await Vendor.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered " });
    }

    
    const hashedPassword = await bcrypt.hash(password, 10);

   
    const vendor = await Vendor.create({
      name,
      email,
      password: hashedPassword,
      storeName,
      phone,
      address,
      city,
      lat: lat || 0,
      lng: lng || 0,
    });

    res.status(201).json({
      message: "Vendor registered successfully ",
      token: generateToken(vendor._id),
      vendor: {
        id: vendor._id,
        name: vendor.name,
        storeName: vendor.storeName,
        email: vendor.email,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error ", error: err.message });
  }
};

// Login the vendor
const loginVendor = async (req, res) => {
  const { email, password } = req.body;

  try {
  
    const vendor = await Vendor.findOne({ email });
    if (!vendor) {
      return res.status(400).json({ message: "Invalid email or password " });
    }

 
    const isMatch = await bcrypt.compare(password, vendor.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password " });
    }

    res.status(200).json({
      message: "Login successful ",
      token: generateToken(vendor._id),
      vendor: {
        id: vendor._id,
        name: vendor.name,
        storeName: vendor.storeName,
        email: vendor.email,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = { registerVendor, loginVendor };