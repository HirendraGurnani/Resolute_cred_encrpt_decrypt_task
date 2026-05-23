import { Request, Response } from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import Student from "../models/Student";

import {
  decryptFrontendData,
  encryptBackendData,
  decryptBackendData,
  encryptFrontendData,
} from "../utils/crypto";

// method sign up the student
export const registerStudent = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { encryptedData } = req.body;

    if (!encryptedData) {
      res.status(400).json({
        success: false,
        message: "Encrypted data is required",
      });

      return;
    }

    // Decrypt data received from frontend
    const decryptedData =
      decryptFrontendData(encryptedData);

    const {
      fullName,
      email,
      phoneNumber,
      dateOfBirth,
      gender,
      address,
      courseEnrolled,
      password,
    } = decryptedData;

    // validate if all fields are present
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

    // validate email format via regex pattern
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      res.status(400).json({
        success: false,
        message: "Invalid email format",
      });

      return;
    }

    // validate password length
    if (password.length < 6) {
      res.status(400).json({
        success: false,
        message:
          "Password must be at least 6 characters",
      });

      return;
    }

    // validate phone number length and number using a regex pattern and a 
    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(phoneNumber)||phoneNumber.includes('e')) {
      res.status(400).json({
        success: false,
        message:
          "Phone number must be 10 digits",
      });

      return;
    }

    // Check email duplicacy
    const existingStudents = await Student.find();

    for (const student of existingStudents) {
      const decryptedStudent =
        decryptBackendData(student.encryptedData);

      if (decryptedStudent.email === email) {
        res.status(400).json({
          success: false,
          message: "Email already exists",
        });

        return;
      }
    }

    // password hashing
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // data encryption done for db here
    const backendEncryptedData =
      encryptBackendData({
        fullName,
        email,
        phoneNumber,
        dateOfBirth,
        gender,
        address,
        courseEnrolled,
      });

    // details of new student being saved to database
    const newStudent = new Student({
      encryptedData: backendEncryptedData,
      password: hashedPassword,
    });

    await newStudent.save();

res.status(201).json({
  success: true,
  message: "Student registered successfully",

  student: {
    _id: newStudent._id,

    encryptedData: encryptFrontendData({
      fullName,
      email,
      phoneNumber,
      dateOfBirth,
      gender,
      address,
      courseEnrolled,
    }),
  },
});
  } catch (error) {
    console.error("Register Student Error");

    if (error instanceof Error) {
      console.error(error.message);
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
  console.log("reached here");
  
};

// method for signing in the student
export const loginStudent = async (
  req: Request,
  res: Response
): Promise<void> => {
    console.log("reached login");
    
  try {
    const { encryptedData } = req.body;

    // validating encryption of received credentials
    if (!encryptedData) {
      res.status(400).json({
        success: false,
        message: "Encrypted data is required",
      });

      return;
    }

    // Decrypting received credentials
    const decryptedData =
      decryptFrontendData(encryptedData);

    const { email, password } = decryptedData;

    // validating if email or password is missing
    if (!email || !password) {
      res.status(400).json({
        success: false,
        message:
          "Email and password are required",
      });

      return;
    }

    // validation of email using regex pattern
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      res.status(400).json({
        success: false,
        message: "Invalid email format",
      });

      return;
    }

    // validating password
    if (password.length < 6) {
      res.status(400).json({
        success: false,
        message:
          "Password must be at least 6 characters",
      });

      return;
    }

    // finding if the credentials match a student in existing database
    const students = await Student.find();

    let matchedStudent = null;
    let decryptedStudentData = null;

    for (const student of students) {
      const decryptedData =
        decryptBackendData(
          student.encryptedData
        );

      if (decryptedData.email === email) {
        matchedStudent = student;
        decryptedStudentData = decryptedData;
        break;
      }
    }

    // if student doesn't exist
    if (!matchedStudent) {
      res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });

      return;
    }

    // matching the password
    const isPasswordMatched =
      await bcrypt.compare(
        password,
        matchedStudent.password
      );

    if (!isPasswordMatched) {
      res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });

      return;
    }

    // Encrypting the details of student upon successful credential match
    const frontendEncryptedData =
      encryptFrontendData({
        _id: matchedStudent._id,
        ...decryptedStudentData,
      });

    res.status(200).json({
      success: true,
      message: "Login successful",
      encryptedData: frontendEncryptedData,
    });
  } catch (error) {
    console.error("Login Error");

    if (error instanceof Error) {
      console.error(error.message);
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// method for providing all the students' details to frontend
export const getStudents = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const students = await Student.find();

    const encryptedStudents = students.map(
      (student) => {
        // decrypting data received from db
        const decryptedData =
          decryptBackendData(
            student.encryptedData
          );

        // encrypting again for frontend
        const frontendEncryptedData =
          encryptFrontendData(decryptedData);

        return {
          _id: student._id,
          encryptedData: frontendEncryptedData,
          createdAt: student.createdAt,
          updatedAt: student.updatedAt,
        };
      }
    );

    res.status(200).json({
      success: true,
      students: encryptedStudents,
    });
  } catch (error) {
    console.error("Get Students Error");

    if (error instanceof Error) {
      console.error(error.message);
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// method to update details of a student
export const updateStudent = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = req.params.id as string;

    const { encryptedData } = req.body;

    // mongo db id validation
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });

      return;
    }

    // validating requested values
    if (!encryptedData) {
      res.status(400).json({
        success: false,
        message: "Encrypted data is required",
      });

      return;
    }

    // find to match the student by id
    const existingStudent =
      await Student.findById(id);

    if (!existingStudent) {
      res.status(404).json({
        success: false,
        message: "Student not found",
      });

      return;
    }

    // Decrypting values recieved from frontend
    const decryptedData =
      decryptFrontendData(encryptedData);

    const {
      fullName,
      email,
      phoneNumber,
      dateOfBirth,
      gender,
      address,
      courseEnrolled,
    } = decryptedData;

    // validating if values are available or not
    if (
      !fullName ||
      !email ||
      !phoneNumber ||
      !dateOfBirth ||
      !gender ||
      !address ||
      !courseEnrolled
    ) {
      res.status(400).json({
        success: false,
        message: "All fields are required",
      });

      return;
    }

    // encrypting updated data
    const backendEncryptedData =
      encryptBackendData({
        fullName,
        email,
        phoneNumber,
        dateOfBirth,
        gender,
        address,
        courseEnrolled,
      });

    // updating student
    existingStudent.encryptedData =
      backendEncryptedData;

    await existingStudent.save();

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
    });
  } catch (error) {
    console.error("Update Student Error");

    if (error instanceof Error) {
      console.error(error.message);
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// method to delete details of a student
export const deleteStudent = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = req.params.id as string;

    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });

      return;
    }

    // delete student procedure
    const deletedStudent =
      await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      res.status(404).json({
        success: false,
        message: "Student not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    console.error("Delete Student Error");

    if (error instanceof Error) {
      console.error(error.message);
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};