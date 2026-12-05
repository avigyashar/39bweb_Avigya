
import {
  getAllStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent
} from "../../models/studentModel.js";

// Get all students
export async function getStudents(req, res) {
  try {
    const students = await getAllStudents();

    if (req.query.course) {
      const filtered = students.filter(
        (s) => s.course.toLowerCase() === req.query.course.toLowerCase()
      );
      return res.json(filtered);
    }

    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}

// Get student by ID
export async function getStudentsById(req, res) {
  try {
    const student = await getStudentById(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}

// Create student
export async function createStudent(req, res) {
  try {
    const { name, course } = req.body;

    if (!name || !course) {
      return res.status(400).json({
        message: "Name and course are required"
      });
    }

    const student = await addStudent(name, course);
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}

// Update student
export async function updateStudentController(req, res) {
  try {
    const { name, course } = req.body;

    if (!name || !course) {
      return res.status(400).json({
        message: "Name and course are required"
      });
    }

    const student = await updateStudent(req.params.id, name, course);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}

// Delete student
export async function deleteStudents(req, res) {
  try {
    const student = await deleteStudent(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student deleted", student });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}
