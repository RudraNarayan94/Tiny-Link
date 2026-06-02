import { createClient } from "redis";
import env from "./env.js";
import logger from "../utils/logger.js";

const redisClient = createClient({
  url: env.REDIS_URL,
});

// event listeners
redisClient.on("error", (error) => {
  logger.error(`Redis Error: ${error.message}`);
});

redisClient.on("connect", () => {
  logger.info("Redis client connected");
});

const connectRedis = async () => {
  try {
    // prevent duplicate connections
    if (!redisClient.isOpen) {
      await redisClient.connect();
    }

    logger.info("Redis connected successfully");
  } catch (error) {
    logger.error(
      `Redis connection failed: ${error.message}`
    );

    throw error;
  }
};

export {redisClient,connectRedis};