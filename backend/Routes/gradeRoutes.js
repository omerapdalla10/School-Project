const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { addGrade, getGradesByStudent, getGradesByExam } = require("../Controllers/gradeController");

const router = express.Router();

// Teacher/Admin can add grades
router.post("/", protect, authorize("admin", "teacher"), addGrade);

// Student/Parent can view student grades
router.get("/student/:studentId", protect, authorize("admin", "teacher", "student", "parent"), getGradesByStudent);

// Admin/Teacher can view grades for an exam
router.get("/exam/:examId", protect, authorize("admin", "teacher"), getGradesByExam);

module.exports = router;
