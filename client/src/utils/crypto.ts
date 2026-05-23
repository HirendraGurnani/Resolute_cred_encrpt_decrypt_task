import CryptoJS from "crypto-js";

const FRONTEND_SECRET =
  import.meta.env
    .VITE_FRONTEND_SECRET;

// Encrypting values before sending to backend
export const encryptData = (
  data: unknown
): string => {
  try {
    return CryptoJS.AES.encrypt(
      JSON.stringify(data),
      FRONTEND_SECRET
    ).toString();
  } catch (error) {
    throw new Error(
      "Frontend encryption failed"
    );
  }
};

// Decrypting backend response values
export const decryptData = <T>(
  encryptedData: string
): T => {
  try {
    const bytes = CryptoJS.AES.decrypt(
      encryptedData,
      FRONTEND_SECRET
    );

    const decryptedData =
      bytes.toString(CryptoJS.enc.Utf8);

    return JSON.parse(
      decryptedData
    ) as T;
  } catch (error) {
    throw new Error(
      "Frontend decryption failed"
    );
  }
};