const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const {
  getMonthlyReport,
  getSubjectAttendance,
  getClassSummary,
  exportMonthlyReportPDF,
} = require("../Controllers/attendanceController");

const router = express.Router();

// Enhanced Features
router.get("/student/:studentId/report", protect, authorize("admin", "teacher"), getMonthlyReport);
router.get("/student/:studentId/subject/:subjectId", protect, authorize("admin", "teacher"), getSubjectAttendance);
router.get("/summary", protect, authorize("admin", "teacher"), getClassSummary);
router.get("/student/:studentId/report/pdf", protect, authorize("admin", "teacher"), exportMonthlyReportPDF);

module.exports = router;
