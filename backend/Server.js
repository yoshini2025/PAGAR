import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoute from "./Routes/UserRoute.js";
import cors from "cors";
import kycRoutes from "./Routes/kycRoutes.js";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();


app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:8000"], 
    credentials: true,
  })
);

app.use("/uploads", express.static("uploads")); 


app.use(express.json());


app.use("/api/kyc", kycRoutes);

app.use("/api/user", userRoute);

app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);
  res.status(500).json({ message: "Server error" });
});

const PORT = process.env.PORT || 8000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully!"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.send("Backend connected and running successfully!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
