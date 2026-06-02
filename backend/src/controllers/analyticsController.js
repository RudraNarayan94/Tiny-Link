import AnalyticsService from "../services/analyticsService.js";
import asyncHandler from "../middleware/asyncHandler.js";
import {successResponse} from "../utils/response.js";
import {shortCodeSchema} from "../dto/shortCodeDto.js"

class AnalyticsController {
  constructor() {
    this.analyticsService = new AnalyticsService();
  }

  getAnalytics = asyncHandler(
    async (req, res) => {
      // validate request param
      const validatedData = shortCodeSchema.parse(req.param);
      const analytics = await this.analyticsService.getAnalytics(validatedData.shortCode);

      return successResponse({
        res,
        data: analytics,
        message: "Analytics fetched successfully",
      });
    }
  );
}

export default AnalyticsController;