import express from "express";
import passport from "passport";
import { generateToken } from "../auth/jwt.js";
import { protect } from "../middleware/authMiddleware.js";
import { successResponse } from "../utils/response.js";

const router = express.Router();

router.get("/auth/google", passport.authenticate("google", { scope: ["profile", "email"] }));

router.get("/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/login", session: false }),
  (req, res) => {
    generateToken(res, req.user._id);
    res.redirect(process.env.CLIENT_URL || "/");
  }
);

router.get("/auth/me", 
  protect, (req, res) => {
    successResponse({
      res,
      data: req.user,
      message: "User data fetched successfully",
    });
  }
);

router.post("/auth/logout", (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production"
      ? "none"
      : "lax",
    expires: new Date(0),
  });
  successResponse({
    res,
    message: "Logged out successfully",
  });
});

export default router;
