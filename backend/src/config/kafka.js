import { Kafka } from "kafkajs";
import env from "./env.js";

// const kafka = new Kafka({
//   clientId: "tinylink-app",
//   brokers: [env.KAFKA_BROKER],
// });

const kafka = new Kafka({
  clientId: "tinylink-app",
  brokers: [process.env.KAFKA_BROKER], // Just the host:port
  ssl: true,
  sasl: {
    mechanism: process.env.KAFKA_SASL_MECHANISM || 'plain',
    username: process.env.KAFKA_USERNAME,
    password: process.env.KAFKA_PASSWORD,
  },
});

export default kafka;