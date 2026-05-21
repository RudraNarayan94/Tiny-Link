import UrlService from "../services/urlService.js";

class UrlController {
  constructor() {
    this.urlService = new UrlService();
  }

  createShortUrl = async (req, res) => {
    const { longUrl } = req.body ?? req.query ?? {};

    if (!longUrl) {
      return res.status(400).json({
        success: false,
        message: "longUrl is required",
      });
    }

    const result = await this.urlService.createShortUrl(longUrl);

    return res.status(201).json({
      success: true,
      message: "Short URL created successfully",
      data: result,
    });
  };
}

export default UrlController;