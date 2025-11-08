import mongoose from "mongoose";

const payrollSchema = new mongoose.Schema({
  staff: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  month: { type: String, required: true }, // e.g., September 2025
  baseSalary: { type: Number, required: true },
  allowances: { type: Number, default: 0 },
  deductions: { type: Number, default: 0 },
  netSalary: { type: Number, required: true },
  paymentDate: { type: Date, default: Date.now },
  status: { type: String, enum: ["paid", "pending"], default: "pending" }
}, { timestamps: true });

const Payroll = mongoose.model("Payroll", payrollSchema);
export default Payroll;
