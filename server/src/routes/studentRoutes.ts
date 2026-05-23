import express from "express";

import {
  registerStudent,
  loginStudent,
  getStudents,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController";
const router = express.Router();

// sign up the student
router.post("/register", registerStudent);

// sign in the student
router.post("/login", loginStudent)

// provide all the students' details to frontend
router.get("/students", getStudents);

// update details of a student
router.put("/student/:id", updateStudent);

// delete details of a student
router.delete("/student/:id", deleteStudent);

export default router;