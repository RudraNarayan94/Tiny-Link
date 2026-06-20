import Card from "./Card";
import { Calendar, BarChart3 } from "lucide-react";

const AnalyticsCard = ({ analytics }) => {
  return (
    <div className="space-y-6">
      {/* Main Analytics Card */}
      <Card className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">
              Short Code
            </p>
            <p className="text-3xl font-bold text-gray-900">
              {analytics.shortCode}
            </p>
          </div>
          <div className="p-4 bg-primary-100 rounded-lg">
            <BarChart3 className="text-primary-600" size={32} />
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8">
          <p className="text-sm font-medium text-gray-600 mb-2">
            Total Clicks
          </p>
          <p className="text-5xl font-bold text-primary-600">
            {analytics.clickCount || 0}
          </p>
        </div>
      </Card>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="text-gray-400" size={24} />
            <div>
              <p className="text-sm font-medium text-gray-600">Created At</p>
            </div>
          </div>
          <p className="text-lg font-semibold text-gray-900">
            {analytics.createdAt
              ? new Date(analytics.createdAt).toLocaleDateString()
              : "N/A"}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="text-gray-400" size={24} />
            <div>
              <p className="text-sm font-medium text-gray-600">Last Accessed</p>
            </div>
          </div>
          <p className="text-lg font-semibold text-gray-900">
            {analytics.lastAccessedAt
              ? new Date(analytics.lastAccessedAt).toLocaleDateString()
              : "Not yet"}
          </p>
        </Card>
      </div>
    </div>
  );
};

export default AnalyticsCard;