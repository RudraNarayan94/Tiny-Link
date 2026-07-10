import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import routes from "./routes/index.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import notFoundMiddleware from "./middleware/notFoundMiddleware.js";
import cookieParser from "cookie-parser";
import passport from "passport";
import "./auth/googleStrategy.js";
import env from "../src/config/env.js";

const app = express();

app.set("trust proxy", 1);

// Security headers
app.use(helmet());

// Enable CORS
app.use(cors({
  origin: env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));

// JSON & URL-encoded parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(passport.initialize());

// Request logging
app.use(morgan("dev"));

// Rate-limiting (100 requests per 15 minutes per IP)
const limiter = rateLimit({
  windowMs: 15 * 60000, // 60000ms = 1 Min
  max: 100,
});
app.use(limiter);

// Routes
app.use("/", routes);

// 404 handler (for unknown routes)
app.use(notFoundMiddleware);

// Global error handler
app.use(errorMiddleware);

export default app;
