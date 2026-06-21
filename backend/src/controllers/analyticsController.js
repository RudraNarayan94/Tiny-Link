import AnalyticsService from "../services/analyticsService.js";
import asyncHandler from "../middleware/asyncHandler.js";
import {successResponse} from "../utils/response.js";
import {shortCodeSchema} from "../dto/shortCodeDto.js"
import analyticsSSEManager from "../sse/analyticsSSEManager.js";

class AnalyticsController {
  constructor() {
    this.analyticsService = new AnalyticsService();
  }

  getAnalytics = asyncHandler(
    async (req, res) => {
      // validate request param
      const validatedData = shortCodeSchema.parse(req.params);
      const analytics = await this.analyticsService.getAnalytics(validatedData.shortCode);

      return successResponse({
        res,
        data: analytics,
        message: "Analytics fetched successfully",
      });
    }
  );
  streamAnalytics = (req, res) => {
    // validate request param
    const validatedData = shortCodeSchema.parse(req.params);
    const { shortCode } = validatedData;

    res.setHeader("Content-Type","text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");
    res.flushHeaders();

    analyticsSSEManager.addClient(shortCode, res);
    // optional initial event
    res.write(`data: ${JSON.stringify({type: "CONNECTED",})}\n\n`);

    const keepAlive = setInterval(() => {
      res.write(": keepalive\n\n");
    }, 30000);

    req.on("close", () => {
      clearInterval(keepAlive);
      analyticsSSEManager.removeClient(shortCode, res);
      res.end();
    });
  }
}

export default AnalyticsController;