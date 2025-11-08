const Payroll = require("../Models/Payroll");

// Create payroll entry
const createPayroll = async (req, res) => {
  try {
    const payroll = await Payroll.create(req.body);
    res.status(201).json(payroll);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get payroll for staff
const getPayrollByStaff = async (req, res) => {
  try {
    const payroll = await Payroll.find({ staff: req.params.staffId });
    res.json(payroll);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get payroll summary for a month
const getPayrollByMonth = async (req, res) => {
  try {
    const payrolls = await Payroll.find({ month: req.query.month }).populate("staff", "name role");
    res.json(payrolls);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createPayroll, getPayrollByStaff, getPayrollByMonth };
