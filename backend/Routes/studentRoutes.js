const express = require("express");
const {
  addStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent
} = require("../Controllers/studentController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Admin only
router.post("/", protect, authorize("admin"), addStudent);
router.put("/:id", protect, authorize("admin"), updateStudent);
router.delete("/:id", protect, authorize("admin"), deleteStudent);

// Admin & Teacher
router.get("/", protect, authorize("admin", "teacher"), getStudents);

// Admin, Teacher, or that Student
router.get("/:id", protect, authorize("admin", "teacher", "student"), getStudentById);

module.exports = router;
