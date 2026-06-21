import kafka from "../config/kafka.js";
import { KAFKA_TOPICS } from "./kafkaTopics.js";
import UrlRepository from "../repositories/urlRepository.js";
import logger from "../utils/logger.js"
import analyticsSSEManager from "../sse/analyticsSSEManager.js";

const consumer = kafka.consumer({ groupId: "analytics-group" });
const urlRepository = new UrlRepository();

export const startAnalyticsConsumer = async () => {
  await consumer.connect();
  logger.info("Analytics Consumer Connected");

  await consumer.subscribe({
    topic: KAFKA_TOPICS.ANALYTICS_CLICK,
    fromBeginning: false,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      try {
        const parsedMessage = JSON.parse(message.value.toString());
        const { shortCode } = parsedMessage;

        // Execute DB write completely out of the critical redirect path
        const analytics = await urlRepository.incrementClicks(shortCode);
        // send real-time analytics using SSE
        analyticsSSEManager.broadcast(shortCode, {
          shortCode: analytics.shortCode,
          clickCount: analytics.clickCount,
          lastAccessedAt: analytics.lastAccessedAt,
        });
        logger.info(`Analytics updated for ${shortCode}`);
      } catch (error) {
        // Critical: Consumer errors must not crash the streaming application loop
        logger.error("Consumer processing failed:", error.message);
      }
    },
  });
};