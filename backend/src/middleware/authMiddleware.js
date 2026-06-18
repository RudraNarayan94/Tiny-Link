import jwt from "jsonwebtoken";
import asyncHandler from "./asyncHandler.js";
import User from "../database/models/userModel.js";
import { JWT_SECRET } from "../config/env.js";
import AppError from "../utils/appError.js";

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  token = req.cookies.token;

  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = await User.findById(decoded.userId).select("-password");
      next();
    } catch (error) {
      throw new AppError("Not authorized, token failed", 401);
    }
  } else {
    throw new AppError("Not authorized, no token", 401);
  }
});
