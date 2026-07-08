import { useRef } from "react";
import HeroSection from "../components/HeroSection";
import FeatureGrid from "../components/FeatureGrid";
import AnalyticsShowcase from "../components/AnalyticsShowcase";
import TestimonialsSection from "../components/TestimonialsSection";
import PricingSection from "../components/PricingSection";

const HomePage = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <HeroSection />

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