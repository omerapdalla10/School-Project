const mongoose = require("mongoose");

const studentSchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true },
  className: { type: String, required: true },
  parentName: { type: String },
  parentPhone: { type: String },
  address: { type: String },
  dob: { type: Date },
  attendance: [
    {
      date: { type: Date, default: Date.now },
      status: { type: String, enum: ["Present", "Absent"], default: "Present" }
    }
  ],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
