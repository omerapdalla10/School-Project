const mongoose = require("mongoose");

const subjectSchema = mongoose.Schema({
  name: { type: String, required: true, unique: true }, // e.g., Mathematics
  code: { type: String, unique: true },                 // e.g., MATH101
  description: { type: String },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" }, // Main teacher
  classes: [{ type: mongoose.Schema.Types.ObjectId, ref: "Class" }]  // Assigned classes
}, { timestamps: true });

module.exports = mongoose.model("Subject", subjectSchema);
