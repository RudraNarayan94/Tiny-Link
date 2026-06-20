import Card from "./Card";
import { BarChart3, TrendingUp } from "lucide-react";

const AnalyticsShowcase = () => {
  return (
    <section id="analytics" className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
      <div className="text-center mb-16">
        <h2 className="
          text-3xl
          sm:text-4xl
          lg:text-5xl
          font-bold
          text-gray-900
          mb-4
        ">
          Beautiful Analytics
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Get insights into your links with our intuitive dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Analytics Card */}
        <Card className="lg:col-span-2 p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Clicks</p>
              <p className="text-4xl font-bold text-gray-900">24,536</p>
            </div>
            <div className="p-3 bg-primary-100 rounded-lg">
              <BarChart3 className="text-primary-600" size={28} />
            </div>
          </div>

          {/* Mock Chart */}
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Last 7 days</span>
                <span className="font-semibold text-gray-900">↑ 12%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-primary-600 rounded-full" style={{ width: "72%" }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Last 30 days</span>
                <span className="font-semibold text-gray-900">↑ 28%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-primary-600 rounded-full" style={{ width: "85%" }} />
              </div>
            </div>
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="space-y-6">
          <Card className="p-6">
            <p className="text-sm text-gray-600 mb-2">Created At</p>
            <p className="text-lg font-semibold text-gray-900">
              Jan 15, 2024
            </p>
          </Card>

          <Card className="p-6">
            <p className="text-sm text-gray-600 mb-2">Last Accessed</p>
            <p className="text-lg font-semibold text-gray-900">
              2 hours ago
            </p>
          </Card>

          <Card className="p-6 border-2 border-primary-600">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="text-primary-600" size={18} />
              <p className="text-sm font-semibold text-primary-600">
                Top Performer
              </p>
            </div>
            <p className="text-sm text-gray-600">
              This link is in the top 5% of all links
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsShowcase;
