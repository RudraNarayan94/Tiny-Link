import { Router } from "express";
import urlRoutes from "./urlRoutes.js";
import analyticsRoutes from "./analyticsRoutes.js";
import redirectRoutes from "./redirectRoutes.js";
import authRoutes from "./authRoutes.js";
import { protect } from "../middleware/authMiddleware.js";
import UrlController from "../controllers/urlController.js";

const router = Router();
const urlController = new UrlController();

router.post("/", protect, urlController.createShortUrl);
router.get("/my", protect, urlController.getUserUrls);

export default router;