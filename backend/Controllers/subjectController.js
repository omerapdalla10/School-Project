const Subject = require("../Models/Subject");
const ClassModel = require("../Models/Class");

// Add subject
const addSubject = async (req, res) => {
  try {
    const subject = await Subject.create(req.body);
    res.status(201).json(subject);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all subjects
const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find().populate("teacher classes");
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Assign subject to a teacher
const assignTeacher = async (req, res) => {
  try {
    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      { teacher: req.body.teacherId },
      { new: true }
    ).populate("teacher");
    res.json(subject);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Assign subject to a class
const assignClass = async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);
    if (!subject) return res.status(404).json({ message: "Subject not found" });

    subject.classes.push(req.body.classId);
    await subject.save();

    // Also push subject name into class model for reference
    await ClassModel.findByIdAndUpdate(req.body.classId, {
      $push: { subjects: subject.name }
    });

    res.json(subject);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addSubject, getSubjects, assignTeacher, assignClass };
