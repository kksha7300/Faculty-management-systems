const express = require("express");
const Designation = require("../models/Designation");
const { verifyToken, isAdmin } = require("../middleware/auth");

const router = express.Router();

// add designation
router.post("/", verifyToken, isAdmin, async (req, res) => {
  try {
    const desig = await Designation.create(req.body);
    res.status(201).json(desig);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// get all designations
router.get("/", verifyToken, async (req, res) => {
  try {
    const list = await Designation.find();
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// update designation
router.put("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const desig = await Designation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!desig) return res.status(404).json({ message: "Designation not found" });
    res.json(desig);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// delete designation
router.delete("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const desig = await Designation.findByIdAndDelete(req.params.id);
    if (!desig) return res.status(404).json({ message: "Designation not found" });
    res.json({ message: "Designation deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;