import UrlService from "../services/urlService.js";
import asyncHandler from "../middleware/asyncHandler.js";
import { createUrlSchema } from "../dto/createUrlDto.js";
import {successResponse} from "../utils/response.js";

class UrlController {
  constructor() {
    this.urlService = new UrlService();
  }

  createShortUrl = asyncHandler(
    async (req, res) => {
      // validate request body
      const validatedData = createUrlSchema.parse(req.body);
      const result = await this.urlService.createShortUrl(validatedData.longUrl);

      return successResponse({
        res,
        data: result,
        message: "Short URL created successfully",
        statusCode: 201,
      });
    }
  );
}

export default UrlController;