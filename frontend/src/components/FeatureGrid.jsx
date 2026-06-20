import { LinkIcon, BarChart3, QrCode, Clock, Globe } from "lucide-react";

const FeatureGrid = () => {
  const features = [
    {
      icon: LinkIcon,
      title: "URL Shortening",
      description: "Convert long URLs into concise, shareable links instantly.",
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics",
      description: "Track clicks, sources, and user behavior as it happens.",
    },
    {
      icon: QrCode,
      title: "QR Code Generation",
      description: "Auto-generate QR codes for every shortened link.",
    },
    {
      icon: Clock,
      title: "Expiring Links",
      description: "Set expiration dates for time-sensitive URLs.",
    },
    {
      icon: Globe,
      title: "Global Tracking",
      description: "Monitor link performance across all geographies and devices.",
    },
  ];

  return (
    <section id="features" className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
      <div className="text-center mb-16">
        <h2 className="
          text-3xl
          sm:text-4xl
          lg:text-5xl
          font-bold
          text-gray-900
          mb-4
        ">
          Everything you need
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          All the tools to shorten links and understand your audience, in one place.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="
                bg-white
                rounded-xl
                p-6
                border
                border-gray-200
                hover:shadow-md
                hover:border-gray-300
                transition-all
                duration-200
                text-center
              "
            >
              <div className="
                inline-flex
                items-center
                justify-center
                w-12
                h-12
                rounded-lg
                bg-primary-100
                text-primary-600
                mb-4
              ">
                <Icon size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FeatureGrid;
