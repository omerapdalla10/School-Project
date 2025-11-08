const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const {
  addClass, getClasses, getClassById, updateClass, deleteClass
} = require("../Controllers/classController");

const router = express.Router();

// Admin only
router.post("/", protect, authorize("admin"), addClass);
router.get("/", protect, authorize("admin", "teacher"), getClasses);
router.get("/:id", protect, authorize("admin", "teacher"), getClassById);
router.put("/:id", protect, authorize("admin"), updateClass);
router.delete("/:id", protect, authorize("admin"), deleteClass);

module.exports = router;
