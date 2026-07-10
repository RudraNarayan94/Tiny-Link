import jwt from "jsonwebtoken";
import asyncHandler from "./asyncHandler.js";
import User from "../database/models/userModel.js";
import env from "../config/env.js";
import AppError from "../utils/appError.js";

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  token = req.cookies?.token || req.headers.authorization?.replace("Bearer ", "");

  if (token) {
    try {
      const decoded = jwt.verify(token, env.JWT_SECRET);
      req.user = await User.findById(decoded.userId).select("-password");
      next();
    } catch (error) {
      throw new AppError(401, "Not authorized, token failed");
    }
  } else {
    throw new AppError(401, "Not authorized, no token");
  }
});
