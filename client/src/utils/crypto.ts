import CryptoJS from "crypto-js";

const FRONTEND_SECRET =
  import.meta.env
    .VITE_FRONTEND_SECRET;

// encrypting single field

export const encryptField = (
  value: string
): string => {
  try {
    return CryptoJS.AES.encrypt(
      value,
      FRONTEND_SECRET
    ).toString();
  } catch (error) {
    throw new Error(
      "Field encryption failed"
    );
  }
};

// decrypting single field

export const decryptField = (
  encryptedValue: string
): string => {
  try {
    const bytes =
      CryptoJS.AES.decrypt(
        encryptedValue,
        FRONTEND_SECRET
      );

    return bytes.toString(
      CryptoJS.enc.Utf8
    );
  } catch (error) {
    throw new Error(
      "Field decryption failed"
    );
  }
};