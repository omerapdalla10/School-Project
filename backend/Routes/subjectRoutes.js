const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const {
  addSubject,
  getSubjects,
  assignTeacher,
  assignClass
} = require("../Controllers/subjectController");

const router = express.Router();

// Admin only
router.post("/", protect, authorize("admin"), addSubject);
router.get("/", protect, authorize("admin", "teacher", "student"), getSubjects);

// Assign teacher to subject
router.put("/:id/assign-teacher", protect, authorize("admin"), assignTeacher);

// Assign subject to class
router.put("/:id/assign-class", protect, authorize("admin", "teacher"), assignClass);

module.exports = router;
