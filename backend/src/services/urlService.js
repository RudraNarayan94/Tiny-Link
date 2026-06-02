import UrlRepository from "../repositories/urlRepository.js";
import ShortCodeGenerator from "../generators/shortCodeGenerator.js";
import UrlCache from '../cache/urlCache.js';

class UrlService {
  constructor() {
    this.urlRepository = new UrlRepository();
    this.shortCodeGenerator = new ShortCodeGenerator();
    this.urlCache = new UrlCache();
  }

  async createShortUrl(longUrl) {
    //Deduplication check
    const existingUrl = await this.urlRepository.findByLongUrl(longUrl);

    if (existingUrl) {
      return {
        shortCode: existingUrl.shortCode,
        shortUrl:`${process.env.BASE_URL}/${existingUrl.shortCode}`,
      };
    }

    // Create Mongo document
    const createdUrl = await this.urlRepository.create(longUrl);
    // Generate short code
    const shortCode = this.shortCodeGenerator.generate(createdUrl._id.toString());
    // Update document
    await this.urlRepository.updateShortCode(createdUrl._id, shortCode);
    // Add to cache 
    await this.urlCache.set(shortCode,longUrl);

    return {
      shortCode,
      shortUrl:`${process.env.BASE_URL}/${shortCode}`,
    };
  }
}

export default UrlService;