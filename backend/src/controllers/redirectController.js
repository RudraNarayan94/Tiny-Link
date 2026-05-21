import RedirectService from "../services/redirectService.js";

class RedirectController {
  constructor() {
    this.redirectService = new RedirectService();
  }

  resolveShortCode = async (req, res) => {
    const { shortCode } = req.params;
    const longUrl = await this.redirectService.resolveShortCode(shortCode);

    if (!longUrl) {
      return res.status(404).json({
        success: false,
        message: "Short URL not found",
      });
    }

    return res.redirect(302, longUrl);
  };
}

export default RedirectController;