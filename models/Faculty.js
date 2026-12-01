const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  qualification: { type: String },
  joiningDate: { type: Date, default: Date.now },
  department: { type: mongoose.Schema.Types.ObjectId, ref: "Department", required: true },
  designation: { type: mongoose.Schema.Types.ObjectId, ref: "Designation", required: true },
  subjects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Subject" }],
});

module.exports = mongoose.model("Faculty", facultySchema);