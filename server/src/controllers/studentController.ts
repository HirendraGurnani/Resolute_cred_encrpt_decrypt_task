import type { Request, Response } from "express";

import mongoose from "mongoose";

import bcrypt from "bcryptjs";

import Student from "../models/Student";

import {
  decryptFrontendField,
  encryptFrontendField,
  encryptBackendField,
  decryptBackendField,
} from "../utils/crypto";

import { generateToken } from "../utils/jwt";

import type { AuthRequest } from "../middleware/authMiddleware";

export const registerStudent = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const {
      fullName,
      email,
      phoneNumber,
      dateOfBirth,
      gender,
      address,
      courseEnrolled,
      password,
    } = req.body;

    // Validate fields
    if (
      !fullName ||
      !email ||
      !phoneNumber ||
      !dateOfBirth ||
      !gender ||
      !address ||
      !courseEnrolled ||
      !password
    ) {
      res.status(400).json({
        success: false,
        message: "All fields are required",
      });

      return;
    }

    // Frontend decrypt
    const decryptedFullName = decryptFrontendField(fullName);

    const decryptedEmail = decryptFrontendField(email);

    const decryptedPhoneNumber = decryptFrontendField(phoneNumber);

    const decryptedDateOfBirth = decryptFrontendField(dateOfBirth);

    const decryptedGender = decryptFrontendField(gender);

    const decryptedAddress = decryptFrontendField(address);

    const decryptedCourseEnrolled = decryptFrontendField(courseEnrolled);

    const decryptedPassword = decryptFrontendField(password);

    // Duplicate email check
    const students = await Student.find();

    for (const student of students) {
      const existingEmail = decryptBackendField(student.email);

      if (existingEmail === decryptedEmail) {
        res.status(400).json({
          success: false,
          message: "Email already exists",
        });

        return;
      }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(decryptedPassword, 10);

    // Backend encrypt
    const newStudent = await Student.create({
      fullName: encryptBackendField(decryptedFullName),

      email: encryptBackendField(decryptedEmail),

      phoneNumber: encryptBackendField(decryptedPhoneNumber),

      dateOfBirth: encryptBackendField(decryptedDateOfBirth),

      gender: encryptBackendField(decryptedGender),

      address: encryptBackendField(decryptedAddress),

      courseEnrolled: encryptBackendField(decryptedCourseEnrolled),

      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      message: "Student registered successfully",
      studentId: newStudent._id,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const loginStudent = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { email, password } = req.body;

    /*
    |--------------------------------------------------------------------------
    | Validate Required Fields
    |--------------------------------------------------------------------------
    */

    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: "Email and password are required",
      });

      return;
    }

    /*
    |--------------------------------------------------------------------------
    | Frontend Decrypt
    |--------------------------------------------------------------------------
    */

    const decryptedEmail = decryptFrontendField(email);

    const decryptedPassword = decryptFrontendField(password);

    /*
    |--------------------------------------------------------------------------
    | Find Matching Student
    |--------------------------------------------------------------------------
    */

    const students = await Student.find();

    let matchedStudent = null;

    for (const student of students) {
      const studentEmail = decryptBackendField(student.email);

      if (studentEmail === decryptedEmail) {
        matchedStudent = student;

        break;
      }
    }

    /*
    |--------------------------------------------------------------------------
    | User Not Found
    |--------------------------------------------------------------------------
    */

    if (!matchedStudent) {
      res.status(401).json({
        success: false,
        message: "Login failed",
      });

      return;
    }

    /*
    |--------------------------------------------------------------------------
    | Compare Password
    |--------------------------------------------------------------------------
    */

    const isPasswordMatched = await bcrypt.compare(
      decryptedPassword,
      matchedStudent.password,
    );

    if (!isPasswordMatched) {
      res.status(401).json({
        success: false,
        message: "Login failed",
      });

      return;
    }

    /*
    |--------------------------------------------------------------------------
    | Generate JWT
    |--------------------------------------------------------------------------
    */

    const token = generateToken({
      studentId: matchedStudent._id.toString(),
    });

    /*
    |--------------------------------------------------------------------------
    | Success Response
    |--------------------------------------------------------------------------
    */

    res.status(200).json({
      success: true,

      message: "Login successful",

      token,

      studentId: matchedStudent._id,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,

      message: "Internal server error",
    });
  }
};
// 
export const getStudents = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const students = await Student.find();

    const decryptedStudents = students.map((student) => ({
      _id: student._id,

      fullName: encryptFrontendField(decryptBackendField(student.fullName)),

      email: encryptFrontendField(decryptBackendField(student.email)),

      phoneNumber: encryptFrontendField(
        decryptBackendField(student.phoneNumber),
      ),

      dateOfBirth: encryptFrontendField(
        decryptBackendField(student.dateOfBirth),
      ),

      gender: encryptFrontendField(decryptBackendField(student.gender)),

      address: encryptFrontendField(decryptBackendField(student.address)),

      courseEnrolled: encryptFrontendField(
        decryptBackendField(student.courseEnrolled),
      ),
    }));

    res.status(200).json({
      success: true,
      students: decryptedStudents,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch students",
    });
  }
};
// update student method
export const updateStudent = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const id = req.params.id as string;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });

      return;
    }

    const {
      fullName,
      email,
      phoneNumber,
      dateOfBirth,
      gender,
      address,
      courseEnrolled,
    } = req.body;

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      {
        fullName: encryptBackendField(decryptFrontendField(fullName)),

        email: encryptBackendField(decryptFrontendField(email)),

        phoneNumber: encryptBackendField(decryptFrontendField(phoneNumber)),

        dateOfBirth: encryptBackendField(decryptFrontendField(dateOfBirth)),

        gender: encryptBackendField(decryptFrontendField(gender)),

        address: encryptBackendField(decryptFrontendField(address)),

        courseEnrolled: encryptBackendField(
          decryptFrontendField(courseEnrolled),
        ),
      },
      {
        new: true,
      },
    );

    if (!updatedStudent) {
      res.status(404).json({
        success: false,
        message: "Student not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Update failed",
    });
  }
};
// delete student method
export const deleteStudent = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const id = req.params.id as string;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });

      return;
    }

    if (req.studentId !== id) {
      res.status(403).json({
        success: false,
        message: "You can delete only your own account",
      });

      return;
    }

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      res.status(404).json({
        success: false,
        message: "Student not found",
      });

      return;
    }

    // successful response

    res.status(200).json({
      success: true,
      message: "Account deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Delete failed",
    });
  }
};
