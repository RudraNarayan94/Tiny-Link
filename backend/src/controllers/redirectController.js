import RedirectService from "../services/redirectService.js";
import asyncHandler from "../middleware/asyncHandler.js";
import {shortCodeSchema} from "../dto/shortCodeDto.js"

class RedirectController {
  constructor() {
    this.redirectService = new RedirectService();
  }

  redirect = asyncHandler(
    async (req, res) => {
      // validate request param
      const validatedData = shortCodeSchema.parse(req.params);
      const longUrl = await this.redirectService.resolveShortCode(validatedData.shortCode);

      if (!longUrl) {
        return res.status(404).json({
          success: false,
          message: "Short URL not found",
        });
      }
      
      return res.redirect(longUrl);
    }
  );
}

export default RedirectController;