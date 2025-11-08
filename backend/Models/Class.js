const mongoose = require("mongoose");

const classSchema = mongoose.Schema({
  name: { type: String, required: true },       // e.g., Grade 8A
  grade: { type: String, required: true },      // e.g., Grade 8
  section: { type: String },                    // e.g., Section A
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" }, // Class teacher
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
  subjects: [{ type: String }],                 // e.g., ["Math", "Science"]
}, { timestamps: true });

module.exports = mongoose.model("Class", classSchema);
