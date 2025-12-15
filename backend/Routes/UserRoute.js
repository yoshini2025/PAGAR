import express from "express";
import {  Register, loginUser,verifyOtp,ForgotPassword,resetPassword} from "../Controllers/UserController.js";
import { verifyToken } from "../Middlewares/authMiddleware.js";
const router = express.Router();


router.post("/create", Register);
router.post("/login", loginUser);
router.post("/forgot-password", ForgotPassword)
router.post("/verify-otp",verifyOtp);
router.post("/reset-password",resetPassword);


router.get("/profile", verifyToken, (req, res) => {
  res.json({
    message: "Protected route accessed!",
    user: req.user.id,
  });
});

export default router;
