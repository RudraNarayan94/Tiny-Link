import kafka from "../config/kafka.js";
import logger from "../utils/logger.js"

const producer = kafka.producer();

const connectProducer = async () => {
  await producer.connect();
  logger.info("Kafka Producer Connected");
};

const publishEvent = async ({ topic, message }) => {
  await producer.send({
    topic,
    messages: [
      {
        value: JSON.stringify(message),
      },
    ],
  });
};

export {connectProducer, publishEvent};