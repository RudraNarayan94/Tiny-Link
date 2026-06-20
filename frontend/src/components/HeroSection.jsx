import Button from "./Button";

const HeroSection = ({ onStartClick }) => {
  return (
    <div className="relative overflow-hidden">
      {/* Decorative gradient blurs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000" />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 sm:py-28 lg:py-32">
        <div className="text-center">
          {/* Main Headline */}
          <h1 className="
            text-4xl
            sm:text-5xl
            lg:text-6xl
            font-bold
            text-gray-900
            leading-tight
            mb-6
          ">
            Short Links.{" "}
            <span className="text-primary-600">
              Powerful Analytics.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="
            text-lg
            sm:text-xl
            text-gray-600
            max-w-2xl
            mx-auto
            mb-8
          ">
            Create branded short URLs, track clicks in real time, generate QR codes, and understand your audience.
          </p>

          {/* Primary CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={onStartClick}
              className="w-full sm:w-auto"
            >
              Start Shortening
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
