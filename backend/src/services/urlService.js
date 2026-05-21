import UrlRepository from "../repositories/urlRepository.js";

import ShortCodeGenerator from "../generators/shortCodeGenerator.js";

class UrlService {
  constructor() {
    this.urlRepository = new UrlRepository();

    this.shortCodeGenerator =
      new ShortCodeGenerator();
  }

  async createShortUrl(longUrl) {
    // Step 1: Deduplication check
    const existingUrl =
      await this.urlRepository.findByLongUrl(
        longUrl
      );

    if (existingUrl) {
      return {
        shortCode: existingUrl.shortCode,

        shortUrl:
          `${process.env.BASE_URL}/${existingUrl.shortCode}`,
      };
    }

    // Step 2: Create Mongo document
    const createdUrl =
      await this.urlRepository.create(longUrl);

    // Step 3: Generate short code
    const shortCode =
      this.shortCodeGenerator.generate(
        createdUrl._id.toString()
      );

    // Step 4: Update document
    await this.urlRepository.updateShortCode(
      createdUrl._id,
      shortCode
    );

    // Step 5: Return response
    return {
      shortCode,

      shortUrl:
        `${process.env.BASE_URL}/${shortCode}`,
    };
  }
}

export default UrlService;