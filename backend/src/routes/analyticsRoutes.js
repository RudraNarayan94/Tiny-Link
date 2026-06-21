import { Router } from "express";
import AnalyticsController from "../controllers/analyticsController.js";

const router = Router();
const analyticsController = new AnalyticsController();
router.get("/analytics/:shortCode", analyticsController.getAnalytics);
router.get("/analytics/stream/:shortCode", analyticsController.streamAnalytics);

export default router;