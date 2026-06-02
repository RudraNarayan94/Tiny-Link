import { Router } from "express";
import RedirectController from "../controllers/redirectController.js";

const router = Router();
const redirectController = new RedirectController();
router.get("/:shortCode", redirectController.redirect);

export default router;