import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  fee: { type: mongoose.Schema.Types.ObjectId, ref: "Fee", required: true },
  amountPaid: { type: Number, required: true },
  paymentDate: { type: Date, default: Date.now },
  method: { type: String, enum: ["cash", "bank", "mobile"], default: "cash" },
  receivedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" } // cashier/admin
}, { timestamps: true });

const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
