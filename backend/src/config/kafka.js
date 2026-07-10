import { Kafka } from "kafkajs";
import env from "./env.js";

// const kafka = new Kafka({
//   clientId: "tinylink-app",
//   brokers: [env.KAFKA_BROKER],
// });

const kafka = new Kafka({
  clientId: "tinylink-app",
  brokers: [process.env.KAFKA_BROKER],
  ssl: {
    rejectUnauthorized: true,
    ca: [process.env.KAFKA_CA_CERT],
  },
  sasl: {
    mechanism: 'plain',
    username: process.env.KAFKA_USERNAME,
    password: process.env.KAFKA_PASSWORD,
  },
});

export default kafka;