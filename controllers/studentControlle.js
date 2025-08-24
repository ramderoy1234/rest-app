import Student from "../models/Student.js";

// Create student
export const createStudent = async (req, res, next) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    next(err);
  }
};

// Get all students
export const getStudents = async (req, res, next) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    next(err);
  }
};

// Get student by ID
export const getStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    res.json(student);
  } catch (err) {
    next(err);
  }
};

// Update student
export const updateStudent = async (req, res, next) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// Delete student
export const deleteStudent = async (req, res, next) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted" });
  } catch (err) {
    next(err);
  }
};
