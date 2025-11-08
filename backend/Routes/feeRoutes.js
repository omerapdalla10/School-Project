const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { createFee, getStudentFees, getPendingFees } = require("../Controllers/feeController");

const router = express.Router();

router.post("/", protect, authorize("admin"), createFee);
router.get("/student/:studentId", protect, getStudentFees);
router.get("/pending", protect, authorize("admin"), getPendingFees);

module.exports = router;
