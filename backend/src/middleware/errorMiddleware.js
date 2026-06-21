import env from "../config/env.js";
import logger from "../utils/logger.js";
import { ZodError } from "zod";
import AppError from "../utils/appError.js"

const errorMiddleware = (err, req, res, next) => {
  logger.error(err.message);

  // handle Zod validation errors safely
  if (err instanceof ZodError) {
    const errors = Array.isArray(err.errors)
      ? err.errors.map((e) => ({
          field: e.path.join("."),
          message: e.message,
        }))
      : [];

    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  }

  // handle custom AppError (with statusCode)
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.errors && { errors: err.errors }),
    });
  }

  // fallback for unknown errors
  return res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
    ...(env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

export default errorMiddleware;
