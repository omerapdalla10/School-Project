const Exam = require("../Models/Exam");
// Create exam
const createExam = async (req, res) => {
  try {
    const exam = await Exam.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(exam);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all exams for a class
const getExamsByClass = async (req, res) => {
  try {
    const exams = await Exam.find({ classId: req.params.classId })
      .populate("subject classId");
    res.json(exams);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createExam, getExamsByClass };
