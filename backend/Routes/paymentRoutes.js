const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");
const { recordPayment, getPaymentsByStudent } = require("../Controllers/paymentController");

const router = express.Router();

router.post("/", protect, authorize("admin"), recordPayment);
router.get("/student/:studentId", protect, getPaymentsByStudent);

module.exports = router;
