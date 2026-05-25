import express from "express";

import {
  registerStudent,
  loginStudent,
  getStudents,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController";

import {
  authenticateUser,
} from "../middleware/authMiddleware";

const router = express.Router();

router.post(
  "/register",
  registerStudent
);

router.post(
  "/login",
  loginStudent
);

router.get(
  "/students",
  authenticateUser,
  getStudents
);

router.put(
  "/student/:id",
  authenticateUser,
  updateStudent
);

router.delete(
  "/student/:id",
  authenticateUser,
  deleteStudent
);

export default router;