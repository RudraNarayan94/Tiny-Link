import mongoose from "mongoose";
import env from "../config/env.js";
import logger from "../utils/logger.js";

const connectDatabase = async () => {
  try {
    const uri = env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI is not defined in .env");
    }
    await mongoose.connect(uri);

    logger.info("MongoDB connected successfully");
  } catch (error) {
    logger.error(`MongoDB connection failed: ${error.message}`);

    process.exit(1);
  }
};

export default connectDatabase;