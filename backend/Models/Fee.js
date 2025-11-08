import mongoose from "mongoose";

const feeSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  term: { type: String, required: true }, // e.g., Term 1, Term 2
  amount: { type: Number, required: true },
  dueDate: { type: Date, required: true },
  status: { type: String, enum: ["pending", "paid", "partial"], default: "pending" }
}, { timestamps: true });

const Fee = mongoose.model("Fee", feeSchema);
export default Fee;
