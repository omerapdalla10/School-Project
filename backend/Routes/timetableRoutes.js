const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { addTimetable, getTimetableByClass, deleteTimetable } = require("../Controllers/timetableController");

const router = express.Router();

// Admin & Teacher can manage timetable
router.post("/", protect, authorize("admin", "teacher"), addTimetable);
router.get("/:classId", protect, authorize("admin", "teacher", "student"), getTimetableByClass);
router.delete("/:id", protect, authorize("admin", "teacher"), deleteTimetable);

module.exports = router;
