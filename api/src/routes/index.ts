import { Router } from "express";
import authRoutes from "./authRoutes";
// import userRoutes from "./user";
// import projectRoutes from "./project";

const router = Router();

// Prefix all routes here
router.use("/auth", authRoutes);
// router.use("/users", userRoutes);
// router.use("/projects", projectRoutes);

export default router;
