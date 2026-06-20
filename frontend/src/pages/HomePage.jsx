import { useRef } from "react";
import HeroSection from "../components/HeroSection";
import FeatureGrid from "../components/FeatureGrid";
import AnalyticsShowcase from "../components/AnalyticsShowcase";
import TestimonialsSection from "../components/TestimonialsSection";
import PricingSection from "../components/PricingSection";
import UrlForm from "../components/UrlForm";
import Card from "../components/Card";

const HomePage = () => {
  const urlFormRef = useRef(null);

  const handleStartClick = () => {
    urlFormRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <HeroSection onStartClick={handleStartClick} />

      {/* URL Shortening Card */}
      <section className="max-w-3xl mx-auto px-6 py-16 lg:py-20">
        <Card className="p-8 shadow-lg" ref={urlFormRef}>
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
            Create a short URL
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Paste your long URL below to get started
          </p>
          <UrlForm />
        </Card>
      </section>

      {/* Feature Grid */}
      <FeatureGrid />

      {/* Analytics Showcase */}
      <AnalyticsShowcase />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Pricing */}
      <PricingSection />
    </div>
  );
};

export default HomePage;