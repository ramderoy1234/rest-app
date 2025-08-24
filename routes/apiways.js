import express from "express";
import {
  createStudent,
  getStudents,
  getStudent,
  updateStudent,
  deleteStudent
} from "../controllers/studentControlle.js";

const router = express.Router();

router.post("/students", createStudent);
router.get("/students", getStudents);
router.get("/students/:id", getStudent);
router.put("/students/:id", updateStudent);
router.delete("/students/:id", deleteStudent);

export default router;
