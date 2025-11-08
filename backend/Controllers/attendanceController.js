const Attendance = require("../Models/Attendance");
const PDFDocument = require("pdfkit");
const mongoose = require("mongoose");

// ✅ Monthly report for a student
const getMonthlyReport = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { month, year } = req.query; // e.g. ?month=9&year=2025

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    const records = await Attendance.find({
      student: studentId,
      date: { $gte: startDate, $lte: endDate },
    });

    const totalDays = records.length;
    const presentDays = records.filter(r => r.status === "present").length;
    const absentDays = records.filter(r => r.status === "absent").length;
    const lateDays = records.filter(r => r.status === "late").length;

    res.json({
      totalDays,
      presentDays,
      absentDays,
      lateDays,
      percentage: totalDays ? ((presentDays / totalDays) * 100).toFixed(2) : 0,
      records,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching monthly report", error: error.message });
  }
};

// ✅ Attendance percentage per subject
const getSubjectAttendance = async (req, res) => {
  try {
    const { studentId, subjectId } = req.params;

    const records = await Attendance.find({ student: studentId, subject: subjectId });

    const totalClasses = records.length;
    const present = records.filter(r => r.status === "present").length;

    res.json({
      subjectId,
      totalClasses,
      present,
      percentage: totalClasses ? ((present / totalClasses) * 100).toFixed(2) : 0,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching subject attendance", error: error.message });
  }
};

// ✅ Class daily summary
const getClassSummary = async (req, res) => {
  try {
    const { date } = req.query; // e.g. ?date=2025-09-26
    const selectedDate = new Date(date);

    const records = await Attendance.find({ date: selectedDate })
      .populate("student", "firstName lastName")
      .populate("subject", "name");

    const totalStudents = records.length;
    const present = records.filter(r => r.status === "present").length;
    const absent = records.filter(r => r.status === "absent").length;
    const late = records.filter(r => r.status === "late").length;

    res.json({
      date,
      totalStudents,
      present,
      absent,
      late,
      records,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching class summary", error: error.message });
  }
};

const exportMonthlyReportPDF = async (req, res) => {
    try {
      const { studentId } = req.params;
      const { month, year } = req.query;
  
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0);
  
      const records = await Attendance.find({
        student: studentId,
        date: { $gte: startDate, $lte: endDate },
      }).populate("subject", "name").populate("student", "name");
  
      const student = records[0]?.student;
  
      const doc = new PDFDocument({ margin: 30, size: "A4" });
  
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader(
        "Content-Disposition",
        `attachment; filename=${student.name}_attendance_${month}-${year}.pdf`
      );
  
      doc.fontSize(18).text(`Attendance Report - ${student.name}`, { align: "center" });
      doc.moveDown();
  
      doc.fontSize(12);
      records.forEach((r, index) => {
        doc.text(
          `${index + 1}. Date: ${r.date.toISOString().split("T")[0]}, Subject: ${r.subject ? r.subject.name : "N/A"}, Status: ${r.status}`
        );
      });
  
      doc.pipe(res);
      doc.end();
    } catch (error) {
      res.status(500).json({ message: "Error exporting PDF", error: error.message });
    }
  };

module.exports = {
  getMonthlyReport,
  getSubjectAttendance,
  getClassSummary,
  exportMonthlyReportPDF,
};
