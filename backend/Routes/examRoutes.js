const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { createExam, getExamsByClass } = require("../Controllers/examController");

const router = express.Router();

// Admin & Teacher can create exams
router.post("/", protect, authorize("admin", "teacher"), createExam);

// Get exams by class
router.get("/:classId", protect, authorize("admin", "teacher", "student"), getExamsByClass);

module.exports = router;
