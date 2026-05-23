import CryptoJS from "crypto-js";

const FRONTEND_SECRET = process.env.FRONTEND_SECRET || "";
const BACKEND_SECRET = process.env.BACKEND_SECRET || "";

// decrypt data received from frontend
export const decryptFrontendData = (encryptedData: string) => {
  try {
    const bytes = CryptoJS.AES.decrypt(
      encryptedData,
      FRONTEND_SECRET
    );

    const decryptedData = bytes.toString(CryptoJS.enc.Utf8);

    return JSON.parse(decryptedData);
  } catch (error) {
    throw new Error("Frontend decryption failed");
  }
};

// encrypt data before storing in db
export const encryptBackendData = (data: unknown): string => {
  try {
    return CryptoJS.AES.encrypt(
      JSON.stringify(data),
      BACKEND_SECRET
    ).toString();
  } catch (error) {
    throw new Error("Backend encryption failed");
  }
};

// decrypt data fetched from db
export const decryptBackendData = (encryptedData: string) => {
  try {
    const bytes = CryptoJS.AES.decrypt(
      encryptedData,
      BACKEND_SECRET
    );

    const decryptedData = bytes.toString(CryptoJS.enc.Utf8);

    return JSON.parse(decryptedData);
  } catch (error) {
    throw new Error("Backend decryption failed");
  }
};

// encrypting data again before sending to frontend
export const encryptFrontendData = (data: unknown): string => {
  try {
    return CryptoJS.AES.encrypt(
      JSON.stringify(data),
      FRONTEND_SECRET
    ).toString();
  } catch (error) {
    throw new Error("Frontend encryption failed");
  }
};