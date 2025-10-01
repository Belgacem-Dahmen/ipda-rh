import { Router } from "express";
import { register, login, verify } from "../controllers/authController";
import { auth } from "../middleware/auth";

const authRoutes = Router();

authRoutes.post("/register", register);
authRoutes.post("/login", login);
authRoutes.get("/verify", auth, verify);

export default authRoutes;
