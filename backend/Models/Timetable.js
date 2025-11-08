const mongoose = require("mongoose");

const timetableSchema = mongoose.Schema({
  classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true },
  day: { type: String, required: true },          // e.g., Monday
  subject: { type: String, required: true },      // e.g., Math
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher", required: true },
  startTime: { type: String, required: true },    // e.g., "08:00"
  endTime: { type: String, required: true }       // e.g., "09:00"
}, { timestamps: true });

module.exports = mongoose.model("Timetable", timetableSchema);
