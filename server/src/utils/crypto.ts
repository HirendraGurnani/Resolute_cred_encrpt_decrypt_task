import CryptoJS from "crypto-js";

const BACKEND_SECRET =
  process.env.BACKEND_SECRET || "";

const FRONTEND_SECRET =
  process.env.FRONTEND_SECRET || "";

// frontend field values encryption

// Encrypt single field for frontend transport
export const encryptFrontendField = (
  value: string
): string => {
  return CryptoJS.AES.encrypt(
    value,
    FRONTEND_SECRET
  ).toString();
};

// Decrypt frontend encrypted field
export const decryptFrontendField = (
  encryptedValue: string
): string => {
  const bytes =
    CryptoJS.AES.decrypt(
      encryptedValue,
      FRONTEND_SECRET
    );

  return bytes.toString(
    CryptoJS.enc.Utf8
  );
};

// backend field value encryption

// Encrypt field before MongoDB storage
export const encryptBackendField = (
  value: string
): string => {
  return CryptoJS.AES.encrypt(
    value,
    BACKEND_SECRET
  ).toString();
};

// Decrypt MongoDB field
export const decryptBackendField = (
  encryptedValue: string
): string => {
  const bytes =
    CryptoJS.AES.decrypt(
      encryptedValue,
      BACKEND_SECRET
    );

  return bytes.toString(
    CryptoJS.enc.Utf8
  );
};