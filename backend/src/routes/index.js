import { Router } from "express";
import urlRoutes from "./urlRoutes.js";
import analyticsRoutes from "./analyticsRoutes.js";
import redirectRoutes from "./redirectRoutes.js";
import authRoutes from "./authRoutes.js";

const router = Router();

// health check
router.get("/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "TinyLink API is running",
  });
});

// API Routes
router.use("/api/v1", authRoutes);
router.use("/api/v1", urlRoutes);
router.use("/api/v1", analyticsRoutes);
// Redirect Route (must stay last)
router.use("/", redirectRoutes);

export default router;