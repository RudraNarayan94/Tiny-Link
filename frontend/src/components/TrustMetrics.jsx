import { CheckCircle, TrendingUp, Zap } from "lucide-react";

const TrustMetrics = () => {
  const metrics = [
    {
      icon: <TrendingUp size={20} className="text-primary-600" />,
      value: "1.2M+",
      label: "Links Created",
    },
    {
      icon: <Zap size={20} className="text-primary-600" />,
      value: "50M+",
      label: "Clicks Tracked",
    },
    {
      icon: <CheckCircle size={20} className="text-green-600" />,
      value: "99.9%",
      label: "Uptime",
    },
  ];

  return (
    <div className="mt-12">
      <div className="grid grid-cols-3 gap-6 text-center">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col items-center">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-100 mb-2">
              {metric.icon}
            </div>
            <p className="text-xl font-bold text-gray-900">{metric.value}</p>
            <p className="text-sm text-gray-600">{metric.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustMetrics;