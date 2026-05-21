import UrlRepository from "../repositories/urlRepository.js";

class RedirectService {
  constructor() {
    this.urlRepository = new UrlRepository();
  }

  async resolveShortCode(shortCode) {
    const urlDocument =
      await this.urlRepository.findByShortCode(
        shortCode
      );

    if (!urlDocument) {
      return null;
    }

    // Fire-and-forget analytics update
    this.urlRepository
      .incrementClicks(shortCode)
      .catch(console.error);

    return urlDocument.longUrl;
  }
}

export default RedirectService;