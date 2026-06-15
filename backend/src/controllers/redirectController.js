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
      const result = await this.redirectService.resolveShortCode(
        validatedData.shortCode
      );

      if (!result) {
        return res.status(404).json({
          success: false,
          message: "Short URL not found",
        });
      }

      if (result.expired) {
        return res.status(410).json({
          success: false,
          message: "Link expired",
        });
      }

      return res.redirect(result.longUrl);
    }
  );
}

export default RedirectController;