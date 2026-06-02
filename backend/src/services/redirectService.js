import UrlRepository from "../repositories/urlRepository.js";
import UrlCache from "../cache/urlCache.js";

class RedirectService {
  constructor() {
    this.urlRepository = new UrlRepository();
    this.urlCache = new UrlCache();
  }

  async resolveShortCode(shortCode) {
    // Check Redis cache
    const cachedLongUrl = await this.urlCache.get(shortCode);

    if (cachedLongUrl) {
      this.urlRepository
        .incrementClicks(shortCode)
        .catch(console.error);
      return cachedLongUrl;
    }

    // Fallback to MongoDB
    const urlDocument = await this.urlRepository.findByShortCode(shortCode);

    if (!urlDocument) {
      return null;
    }

    // Warm Redis cache
    await this.urlCache.set(shortCode,urlDocument.longUrl);

    // Async analytics
    this.urlRepository
      .incrementClicks(shortCode)
      .catch(console.error);

    return urlDocument.longUrl;
  }
}

export default RedirectService;