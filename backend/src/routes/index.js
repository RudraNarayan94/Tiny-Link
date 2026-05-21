import { Router } from "express";
import UrlController from "../controllers/urlController.js";
import RedirectController from "../controllers/redirectController.js";
import AnalyticsController from "../controllers/analyticsController.js";

const router = Router();

const urlController = new UrlController();
const redirectController = new RedirectController();
const analyticsController = new AnalyticsController();

router.get("/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "TinyLink API is running",
  });
});

router.post("/urls", urlController.createShortUrl);
router.get(
  "/urls/:shortCode/analytics",
  analyticsController.getAnalytics
);
router.get("/:shortCode", redirectController.resolveShortCode);

export default router;