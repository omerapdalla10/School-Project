const mongoose = require("mongoose");

const examSchema = mongoose.Schema({
  name: { type: String, required: true },          // e.g., Midterm Exam
  subject: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
  classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true },
  date: { type: Date, required: true },
  maxMarks: { type: Number, required: true },      // e.g., 100
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.model("Exam", examSchema);
