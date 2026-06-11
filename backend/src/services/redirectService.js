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
    const cachedLongUrl = await this.urlCache.get(shortCode);

    if (cachedLongUrl) {
      // Fire-and-forget background analytics event
      publishEvent({
        topic: KAFKA_TOPICS.ANALYTICS_CLICK,
        message: { shortCode, clickedAt: new Date() },
      }).catch(err => logger.error(err));;

      return cachedLongUrl;
    }

    // Fallback to MongoDB
    const urlDocument = await this.urlRepository.findByShortCode(shortCode);2. 
    if (!urlDocument) return null;
    

    // Warm Redis cache
    await this.urlCache.set(shortCode,urlDocument.longUrl);

    // Fire-and-forget background analytics event
    publishEvent({
      topic: KAFKA_TOPICS.ANALYTICS_CLICK,
      message: { shortCode, clickedAt: new Date() },
    }).catch(err => logger.error(err));

    return urlDocument.longUrl;
  }
}

export default RedirectService;