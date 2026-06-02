import app from "./app.js";
import env from "./config/env.js";
import logger from "./utils/logger.js";
import connectDatabase from "./database/connection.js";
import {connectRedis} from "./config/redis.js";

const startServer = async () => {
  await connectDatabase();
  await connectRedis();

  app.listen(env.PORT, () => {
    logger.info(
      `Server running on port ${env.PORT}`
    );
  });
};

startServer();