import express from "express";
import protect from "../middlewares/authMiddleware.js";
import {
  registerUser,
  loginUser,
  getUserData,
} from "../controllers/userController.js";
import { authLimiter } from "../middlewares/rateLimit.js";
import { listResumes } from "../controllers/resumeController.js";

const userRouter = express.Router();

userRouter.post("/register", authLimiter, registerUser);
userRouter.post("/login", authLimiter, loginUser);
userRouter.get("/data", protect, getUserData);
userRouter.get("/resumes", protect, listResumes);

export default userRouter;
