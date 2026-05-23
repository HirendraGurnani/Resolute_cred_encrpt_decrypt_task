import mongoose, { Document, Schema } from "mongoose";

export interface IStudent {
  encryptedData: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const StudentSchema = new Schema<IStudent>(
  {
    encryptedData: {
      type: String,
      required: true,
    },

    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true } // ensure Mongoose sets createdAt/updatedAt
);

export default mongoose.model<IStudent>("Student", StudentSchema);