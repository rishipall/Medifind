const express = require("express");
const router = express.Router();
const { getVendorById} = require("../controllers/vendorController");

router.get("/:id", getVendorById);


module.exports = router;