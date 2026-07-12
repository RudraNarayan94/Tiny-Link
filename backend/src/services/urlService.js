import UrlRepository from "../repositories/urlRepository.js";
import ShortCodeGenerator from "../generators/shortCodeGenerator.js";
import UrlCache from '../cache/urlCache.js';

class UrlService {
  constructor() {
    this.urlRepository = new UrlRepository();
    this.shortCodeGenerator = new ShortCodeGenerator();
    this.urlCache = new UrlCache();
  }

  async createShortUrl(longUrl, expiresAt = null, ownerId = null) {
    //Deduplication check for unowned links
    if (!ownerId) {
      const existingUrl = await this.urlRepository.findByLongUrl(longUrl);

      if (existingUrl && !existingUrl.ownerId) {
        return {
          shortCode: existingUrl.shortCode,
          shortUrl: `${process.env.BASE_URL}/${existingUrl.shortCode}`,
        };
      }
    }

    let expiry = null;
    if (expiresAt) {
      expiry = new Date(expiresAt);
      if (isNaN(expiry.getTime())) {
        throw new Error("Invalid expiration date");
      }
    }

    // Create Mongo document
    const createdUrl = await this.urlRepository.create(longUrl, expiresAt, ownerId);
    // Generate short code
    const shortCode = this.shortCodeGenerator.generate(createdUrl._id.toString());
    // Update document
    await this.urlRepository.updateShortCode(createdUrl._id, shortCode);
    // Add to cache
    const cacheEntry = {
      longUrl,
      expiresAt,
    };
    await this.urlCache.set(shortCode, JSON.stringify(cacheEntry));

    return {
      shortCode,
      shortUrl: `${process.env.BASE_URL}/${shortCode}`,
    };
  }

  async getUserUrls(ownerId) {
    return this.urlRepository.findByOwnerId(ownerId);
  }
}

export default UrlService;