const Payment = require("../Models/Payment");
const Fee = require("../Models/Fee");

// Record a payment
const recordPayment = async (req, res) => {
  try {
    const { student, fee, amountPaid, method } = req.body;

    const payment = await Payment.create({
      student,
      fee,
      amountPaid,
      method,
      receivedBy: req.user._id
    });

    // Update fee status
    const feeRecord = await Fee.findById(fee);
    if (!feeRecord) return res.status(404).json({ message: "Fee record not found" });

    if (amountPaid >= feeRecord.amount) {
      feeRecord.status = "paid";
    } else {
      feeRecord.status = "partial";
    }
    await feeRecord.save();

    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get payments for a student
const getPaymentsByStudent = async (req, res) => {
  try {
    const payments = await Payment.find({ student: req.params.studentId }).populate("fee");
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { recordPayment, getPaymentsByStudent };
