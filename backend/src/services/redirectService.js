import UrlRepository from "../repositories/urlRepository.js";
import UrlCache from "../cache/urlCache.js";
import { publishEvent } from "../kafka/producer.js";
import { KAFKA_TOPICS } from "../kafka/kafkaTopics.js";
import logger from "../utils/logger.js";

class RedirectService {
  constructor() {
    this.urlRepository = new UrlRepository();
    this.urlCache = new UrlCache();
  }

  async resolveShortCode(shortCode) {
    // Check Redis cache
    const cachedData = await this.urlCache.get(shortCode);

    if (cachedData) {
      const { longUrl, expiresAt } = JSON.parse(cachedData);

      if (expiresAt && new Date(expiresAt) < new Date()) {
        return { expired: true };
      }

      // Fire-and-forget background analytics event
      publishEvent({
        topic: KAFKA_TOPICS.ANALYTICS_CLICK,
        message: { shortCode, clickedAt: new Date() },
      }).catch((err) => logger.error(err));

      return { longUrl };
    }

    // Fallback to MongoDB
    const urlDocument = await this.urlRepository.findByShortCode(shortCode);
    if (!urlDocument) return null;

    if (urlDocument.expiresAt && urlDocument.expiresAt < new Date()) {
      return { expired: true };
    }

    // Warm Redis cache
    const cacheEntry = {
      longUrl: urlDocument.longUrl,
      expiresAt: urlDocument.expiresAt,
    };
    await this.urlCache.set(shortCode, JSON.stringify(cacheEntry));

    // Fire-and-forget background analytics event
    publishEvent({
      topic: KAFKA_TOPICS.ANALYTICS_CLICK,
      message: { shortCode, clickedAt: new Date() },
    }).catch((err) => logger.error(err));

    return { longUrl: urlDocument.longUrl };
  }
}

export default RedirectService;