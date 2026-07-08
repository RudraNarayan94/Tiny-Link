import { BarChart3, TrendingUp, Users, Globe } from "lucide-react";
import Card from "./Card";

const DashboardPreview = () => {
  return (
    <Card className="
      relative
      overflow-hidden
      p-0
      border-2
      border-primary-200
      shadow-xl
      shadow-primary-500/10
      hover:shadow-primary-500/20
      hover:-translate-y-1
      transition-all
      duration-300
    ">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-gray-50/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 size={18} className="text-primary-600" />
            <h3 className="font-semibold text-gray-900">Analytics Preview</h3>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 space-y-6">
        {/* Total Clicks */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-600">Total Clicks</p>
            <p className="text-3xl font-bold text-gray-900">24,536</p>
          </div>
          <div className="flex items-center gap-1 text-sm font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
            <TrendingUp size={16} />
            <span>+12.5%</span>
          </div>
        </div>

        {/* Chart */}
        <div className="h-24 w-full relative">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary-50 to-white" />
          
          {/* Sparkline */}
          <svg
            className="w-full h-full"
            viewBox="0 0 300 100"
            preserveAspectRatio="none"
          >
            <path
              d="M0 80 C 30 60, 50 90, 80 70 S 120 20, 150 50 S 180 90, 210 60 S 240 30, 270 70 S 300 50, 300 50"
              fill="none"
              stroke="#7C3AED"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="flex items-center gap-2 text-gray-600 mb-1">
              <Users size={16} />
              <p>Unique Visitors</p>
            </div>
            <p className="font-bold text-gray-900">18,204</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="flex items-center gap-2 text-gray-600 mb-1">
              <Globe size={16} />
              <p>Top Location</p>
            </div>
            <p className="font-bold text-gray-900">USA</p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default DashboardPreview;