const Grade = require("../Models/Grade");

// Add grade
const addGrade = async (req, res) => {
  try {
    const grade = await Grade.create(req.body);
    res.status(201).json(grade);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get grades for a student
const getGradesByStudent = async (req, res) => {
  try {
    const grades = await Grade.find({ student: req.params.studentId })
      .populate("exam student");
    res.json(grades);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get grades for an exam (whole class)
const getGradesByExam = async (req, res) => {
  try {
    const grades = await Grade.find({ exam: req.params.examId })
      .populate("exam student");
    res.json(grades);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addGrade, getGradesByStudent, getGradesByExam };
