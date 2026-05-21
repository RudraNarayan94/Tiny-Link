import AnalyticsService from "../services/analyticsService.js";

class AnalyticsController {
  constructor() {
    this.analyticsService = new AnalyticsService();
  }

  getAnalytics = async (req, res) => {
    const { shortCode } = req.params;
    const analytics = await this.analyticsService.getAnalytics(shortCode);

    if (!analytics) {
      return res.status(404).json({
        success: false,
        message: "Analytics not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Analytics fetched successfully",
      data: analytics,
    });
  };
}

export default AnalyticsController;