const Teacher = require("../Models/Teacher");

// Add new teacher (Admin only)
const addTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(teacher);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all teachers (Admin only)
const getTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find();
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get teacher by ID (Admin & that Teacher)
const getTeacherById = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });

    // Teacher can only view their own profile
    if (req.user.role === "teacher" && req.user.email !== teacher.email) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(teacher);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update teacher (Admin or that Teacher)
const updateTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });

    if (req.user.role === "teacher" && req.user.email !== teacher.email) {
      return res.status(403).json({ message: "You can only update your own profile" });
    }

    Object.assign(teacher, req.body);
    await teacher.save();
    res.json(teacher);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete teacher (Admin only)
const deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndDelete(req.params.id);
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });
    res.json({ message: "Teacher deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addTeacher,
  getTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher
};
