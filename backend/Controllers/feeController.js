const Fee = require("../Models/Fee");

// Assign fee to a student
const createFee = async (req, res) => {
  try {
    const fee = await Fee.create(req.body);
    res.status(201).json(fee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all fees for a student
const getStudentFees = async (req, res) => {
  try {
    const fees = await Fee.find({ student: req.params.studentId });
    res.json(fees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all pending fees
const getPendingFees = async (req, res) => {
  try {
    const fees = await Fee.find({ status: { $ne: "paid" } }).populate("student", "firstName lastName");
    res.json(fees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createFee, getStudentFees, getPendingFees };
