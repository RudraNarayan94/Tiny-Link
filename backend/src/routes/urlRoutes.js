import { Router } from "express";
import UrlController from "../controllers/urlController.js";

const router = Router();
const urlController = new UrlController();

router.post("/urls", urlController.createShortUrl);

export default router;