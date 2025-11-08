const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { createPayroll, getPayrollByStaff, getPayrollByMonth } = require("../Controllers/payrollController");

const router = express.Router();

router.post("/", protect, authorize("admin"), createPayroll);
router.get("/staff/:staffId", protect, getPayrollByStaff);
router.get("/", protect, authorize("admin"), getPayrollByMonth);

module.exports = router;
