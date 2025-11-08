const mongoose = require("mongoose");

const teacherSchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  subject: { type: String, required: true },
  phone: { type: String },
  address: { type: String },
  salary: { type: Number, default: 0 }, // Payroll
  hireDate: { type: Date, default: Date.now },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.model("Teacher", teacherSchema);
