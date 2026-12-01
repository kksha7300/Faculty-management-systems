const express = require("express");
const Faculty = require("../models/Faculty");
const { verifyToken, isAdmin } = require("../middleware/auth");

const router = express.Router();

// add new faculty
router.post("/", verifyToken, isAdmin, async (req, res) => {
  try {
    const faculty = await Faculty.create(req.body);
    res.status(201).json(faculty);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// get all faculty (can filter by department using ?department=id)
router.get("/", verifyToken, async (req, res) => {
  try {
    let filter = {};
    if (req.query.department) {
      filter.department = req.query.department;
    }

    const list = await Faculty.find(filter)
      .populate("department", "name")
      .populate("designation", "title")
      .populate("subjects", "name code");

    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// get one faculty
router.get("/:id", verifyToken, async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id)
      .populate("department", "name")
      .populate("designation", "title")
      .populate("subjects", "name code");

    if (!faculty) return res.status(404).json({ message: "Faculty not found" });
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// update faculty
router.put("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!faculty) return res.status(404).json({ message: "Faculty not found" });
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// assign subjects to a faculty
router.put("/:id/subjects", verifyToken, isAdmin, async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndUpdate(
      req.params.id,
      { subjects: req.body.subjects },
      { new: true }
    ).populate("subjects", "name code");

    if (!faculty) return res.status(404).json({ message: "Faculty not found" });
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// delete faculty
router.delete("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndDelete(req.params.id);
    if (!faculty) return res.status(404).json({ message: "Faculty not found" });
    res.json({ message: "Faculty deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;