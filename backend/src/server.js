import app from "./app.js";

import env from "./config/env.js";
import logger from "./utils/logger.js";

import connectDatabase from "./database/connection.js";

const startServer = async () => {
  await connectDatabase();

  app.listen(env.PORT, () => {
    logger.info(
      `Server running on port ${env.PORT}`
    );
  });
};

startServer();