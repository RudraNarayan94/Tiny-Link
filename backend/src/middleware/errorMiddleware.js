import env from "../config/env.js";
import logger from "../utils/logger.js";

const errorMiddleware = (err, req, res, next) => {
  logger.error(err.message);

  return res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",

    // show stack only in development
    ...
    (env.NODE_ENV === "development" && {
      stack: err.stack,
    }),
  });
};

export default errorMiddleware;