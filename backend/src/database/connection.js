import mongoose from "mongoose";
import env from "../config/env.js";
import logger from "../utils/logger.js";

const connectDatabase = async () => {
  try {
    await mongoose.connect(env.MONGODB_URI);

    logger.info("MongoDB connected successfully");
  } catch (error) {
    logger.error(`MongoDB connection failed: ${error.message}`);

    process.exit(1);
  }
};

export default connectDatabase;