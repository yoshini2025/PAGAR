import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import Kyc from "../Models/Kyc.js";

const router = express.Router();

// ✅ Ensure uploads folder exists
const uploadPath = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

// ✅ Configure Multer storage
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadPath);
  },
  filename(req, file, cb) {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

// ✅ Initialize multer upload
const upload = multer({ storage });

// ✅ KYC Upload Route
router.post(
  "/",
  upload.fields([
    { name: "frontImage", maxCount: 1 },
    { name: "backImage", maxCount: 1 },
    { name: "selfieImage", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      console.log("📥 Body:", req.body);
      console.log("📸 Files:", req.files);

      const { fullName, country, documentType, documentId } = req.body;

      if (!country || !documentType) {
        return res.status(400).json({
          success: false,
          message: "Country and documentType are required",
        });
      }

      const kyc = new Kyc({
        fullName,
        country,
        documentType,
        documentId,
        frontImage: req.files.frontImage?.[0]?.filename || "",
        backImage: req.files.backImage?.[0]?.filename || "",
        selfieImage: req.files.selfieImage?.[0]?.filename || "",
      });

      await kyc.save();

      res.json({
        success: true,
        message: "KYC submitted successfully!",
      });
    } catch (error) {
      console.error("❌ KYC Error:", error);
      res.status(500).json({
        success: false,
        message: "Error submitting KYC",
        error: error.message,
      });
    }
  }
);

export default router;
