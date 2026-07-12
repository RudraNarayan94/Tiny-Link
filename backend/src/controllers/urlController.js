import UrlService from "../services/urlService.js";
import asyncHandler from "../middleware/asyncHandler.js";
import { createUrlSchema } from "../dto/createUrlDto.js";
import {successResponse} from "../utils/response.js";
import { protect }from "../middleware/authMiddleware.js";

class UrlController {
  constructor() {
    this.urlService = new UrlService();
  }

  createShortUrl = [
    protect,
    asyncHandler(async (req, res) => {
      // validate request body
      const validatedData = createUrlSchema.parse(req.body);
      const { longUrl, expiresAt } = validatedData;
      const result = await this.urlService.createShortUrl(
        longUrl,
        expiresAt,
        req.user._id
      );

      return successResponse({
        res,
        data: result,
        message: "Short URL created successfully",
        statusCode: 201,
      });
    }),
  ];

  getUserUrls = [
    protect,
    asyncHandler(async (req, res) => {
      const urls = await this.urlService.getUserUrls(req.user._id);
      return successResponse({
        res,
        data: urls,
        message: "User URLs fetched successfully",
      });
    }),
  ];
}

export default UrlController;