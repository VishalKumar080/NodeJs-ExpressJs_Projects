import express from "express";
import {
  signup,
  login,
  getProfile,
  logout,
} from "../controllers/authController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/logout", verifyToken, logout);
router.post("/login", login);
router.get("/me", verifyToken, getProfile);
// router.post("/logout", logout);

export default router;
