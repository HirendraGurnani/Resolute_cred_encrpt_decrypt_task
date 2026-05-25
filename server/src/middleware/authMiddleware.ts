import type {
  Request,
  Response,
  NextFunction,
} from "express";

import Student from "../models/Student";

import { verifyToken } from "../utils/jwt";

// extending express request

export interface AuthRequest
  extends Request {
  studentId?: string;
}

// auth middleware

export const authenticateUser =
  async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
// fetch auth header

      const authHeader =
        req.headers.authorization;

      if (
        !authHeader ||
        !authHeader.startsWith(
          "Bearer "
        )
      ) {
        res.status(401).json({
          success: false,
          message:
            "Access denied. No token provided.",
        });

        return;
      }

// getting token

      const token =
        authHeader.split(" ")[1];

// verifying token

      const decoded =
        verifyToken(token);

// verifying if user exists

      const student =
        await Student.findById(
          decoded.studentId
        );

      // User deleted
      if (!student) {
        res.status(401).json({
          success: false,
          message:
            "Session expired. User no longer exists.",
        });

        return;
      }

// joining user to request

      req.studentId =
        decoded.studentId;

      next();
    } catch (error) {
      console.error(error);

      res.status(401).json({
        success: false,
        message:
          "Invalid or expired token",
      });

      return;
    }
  };