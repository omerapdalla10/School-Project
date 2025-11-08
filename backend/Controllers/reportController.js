// import Result from "../Models/Result.js";
// import Attendance from "../Models/Attendance.js";
// import Fee from "../Models/Fee.js";
// import Payroll from "../Models/Payroll.js";

// // Student performance report
// export const getStudentPerformance = async (req, res) => {
//   try {
//     const { studentId } = req.params;
//     const results = await Result.find({ student: studentId }).populate("exam");
    
//     let avgScore = 0;
//     if (results.length > 0) {
//       avgScore = results.reduce((acc, r) => acc + r.score, 0) / results.length;
//     }

//     res.json({
//       studentId,
//       totalExams: results.length,
//       averageScore: avgScore.toFixed(2),
//       details: results
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
