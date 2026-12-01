const express = require("express");
const Subject = require("../models/Subject");
const { verifyToken, isAdmin } = require("../middleware/auth");

const router = express.Router();

// add subject
router.post("/", verifyToken, isAdmin, async (req, res) => {
  try {
    const subject = await Subject.create(req.body);
    res.status(201).json(subject);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// get all subjects
router.get("/", verifyToken, async (req, res) => {
  try {
    const subjects = await Subject.find().populate("department", "name");
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// update subject
router.put("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const subject = await Subject.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!subject) return res.status(404).json({ message: "Subject not found" });
    res.json(subject);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// delete subject
router.delete("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const subject = await Subject.findByIdAndDelete(req.params.id);
    if (!subject) return res.status(404).json({ message: "Subject not found" });
    res.json({ message: "Subject deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;