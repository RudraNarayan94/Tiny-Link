import UrlRepository from "../repositories/urlRepository.js";

class AnalyticsService {
  constructor() {
    this.urlRepository = new UrlRepository();
  }

  async getAnalytics(shortCode) {
    return this.urlRepository.findAnalytics(
      shortCode
    );
  }
}

export default AnalyticsService;