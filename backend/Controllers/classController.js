const ClassModel = require("../Models/Class");

// Add class
const addClass = async (req, res) => {
  try {
    const newClass = await ClassModel.create(req.body);
    res.status(201).json(newClass);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all classes
const getClasses = async (req, res) => {
  try {
    const classes = await ClassModel.find().populate("teacher students");
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single class
const getClassById = async (req, res) => {
  try {
    const classData = await ClassModel.findById(req.params.id).populate("teacher students");
    if (!classData) return res.status(404).json({ message: "Class not found" });
    res.json(classData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update class
const updateClass = async (req, res) => {
  try {
    const updatedClass = await ClassModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedClass);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete class
const deleteClass = async (req, res) => {
  try {
    await ClassModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Class deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addClass, getClasses, getClassById, updateClass, deleteClass };
