
import pool from "../config/db.js";

// Create students table
export async function createStudentsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS students (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      course VARCHAR(100) NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);
}

// Get all students
export async function getAllStudents() {
  const result = await pool.query(
    "SELECT * FROM students ORDER BY id"
  );
  return result.rows;
}

// Get student by ID
export async function getStudentById(id) {
  const result = await pool.query(
    "SELECT * FROM students WHERE id = $1",
    [id]
  );
  return result.rows[0];
}

// Add student
export async function addStudent(name, course) {
  const result = await pool.query(
    "INSERT INTO students (name, course) VALUES ($1, $2) RETURNING *",
    [name, course]
  );
  return result.rows[0];
}

// Update student
export async function updateStudent(id, name, course) {
  const result = await pool.query(
    "UPDATE students SET name = $1, course = $2 WHERE id = $3 RETURNING *",
    [name, course, id]
  );
  return result.rows[0];
}

// Delete student
export async function deleteStudent(id) {
  const result = await pool.query(
    "DELETE FROM students WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
}
