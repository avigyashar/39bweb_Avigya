
import { Router } from "express";

import {
  getStudents,
  getStudentsById,
  createStudent,
  updateStudentController,
  deleteStudents
} from "../controllers/studentController.js";

const router = Router();

router.get("/", getStudents);
router.get("/:id", getStudentsById);
router.post("/", createStudent);
router.put("/:id", updateStudentController);
router.delete("/:id", deleteStudents);

export default router;
