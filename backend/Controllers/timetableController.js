const Timetable = require("../Models/Timetable");

// Add timetable entry
const addTimetable = async (req, res) => {
  try {
    const entry = await Timetable.create(req.body);
    res.status(201).json(entry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get timetable by class
const getTimetableByClass = async (req, res) => {
  try {
    const timetable = await Timetable.find({ classId: req.params.classId })
      .populate("teacher classId");
    res.json(timetable);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete timetable entry
const deleteTimetable = async (req, res) => {
  try {
    await Timetable.findByIdAndDelete(req.params.id);
    res.json({ message: "Timetable entry deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addTimetable, getTimetableByClass, deleteTimetable };
