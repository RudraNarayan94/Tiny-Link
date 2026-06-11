import { Kafka } from "kafkajs";
import env from "./env.js";

const kafka = new Kafka({
  clientId: "tinylink-app",
  brokers: [env.KAFKA_BROKER],
});

export default kafka;