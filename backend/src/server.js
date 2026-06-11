import app from "./app.js";
import env from "./config/env.js";
import logger from "./utils/logger.js";
import connectDatabase from "./database/connection.js";
import {connectRedis} from "./config/redis.js";
import { connectProducer } from "./kafka/producer.js";
import { startAnalyticsConsumer } from "./kafka/analyticsConsumer.js";

const startServer = async () => {
  try {
    await connectDatabase();
    await connectRedis();
    
    await connectProducer();
    await startAnalyticsConsumer();

    app.listen(env.PORT, () => {
      logger.info(`Server running on port ${env.PORT}`);
    });
  } 
  catch (error) {
    logger.error(`Startup failed: ${error.message}`);
    process.exit(1);
  }
};

startServer();