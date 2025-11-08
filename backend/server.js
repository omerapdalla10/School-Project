const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./Routes/authRoutes");
const studentRoutes = require("./Routes/studentRoutes");
const teacherRoutes = require("./Routes/teacherRoutes");
const classRoutes = require("./Routes/classRoutes");
const timetableRoutes = require("./Routes/timetableRoutes");
const subjectRoutes = require("./Routes/subjectRoutes");
const examRoutes = require("./Routes/examRoutes");
const gradeRoutes = require("./Routes/gradeRoutes");
const attendanceRoutes = require("./Routes/attendanceRoutes");
const feeRoutes = require("./Routes/feeRoutes");
const paymentRoutes = require("./Routes/paymentRoutes");
const payrollRoutes = require("./Routes/payrollRoutes");
const morgan = require("morgan");
const cors = require("cors");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/timetables", timetableRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/exams", examRoutes);
app.use("/api/grades", gradeRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/fees", feeRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/payroll", payrollRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("School Management Backend Running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
