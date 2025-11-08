const mongoose = require("mongoose");

const gradeSchema = mongoose.Schema({
  exam: { type: mongoose.Schema.Types.ObjectId, ref: "Exam", required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  marksObtained: { type: Number, required: true },
  grade: { type: String }, // A, B, C, D, F
  remarks: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Grade", gradeSchema);
