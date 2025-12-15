import mongoose from "mongoose";

const kycSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    country: { type: String, required: true },
    documentType: { type: String, required: true },
    documentId: { type: String, required: true },
    frontImage: { type: String },
    backImage: { type: String },
    selfieImage: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Kyc", kycSchema);
