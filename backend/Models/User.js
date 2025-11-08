const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["admin", "teacher", "student", "parent", "accountant"],
    default: "student"
  }
}, { timestamps: true });

module.exports = mongoose.models.User || mongoose.model("User", userSchema);
