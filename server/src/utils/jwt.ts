import jwt from "jsonwebtoken";

const JWT_SECRET =
  process.env.JWT_SECRET || "";

interface TokenPayload {
  studentId: string;
}

// generating token

export const generateToken = (
  payload: TokenPayload
): string => {
  return jwt.sign(
    payload,
    JWT_SECRET,
    {
      expiresIn: "1h",
    }
  );
};

// verifying jwt

export const verifyToken = (
  token: string
): TokenPayload => {
  return jwt.verify(
    token,
    JWT_SECRET
  ) as TokenPayload;
};