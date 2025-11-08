const express = require("express");
const {
  addTeacher,
  getTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher
} = require("../Controllers/teacherController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Admin only
router.post("/", protect, authorize("admin"), addTeacher);
router.get("/", protect, authorize("admin"), getTeachers);
router.delete("/:id", protect, authorize("admin"), deleteTeacher);

// Admin or that Teacher
router.get("/:id", protect, authorize("admin", "teacher"), getTeacherById);
router.put("/:id", protect, authorize("admin", "teacher"), updateTeacher);

module.exports = router;
