import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { HeroSection } from "../components/HeroSection";
import { FeatureCard } from "../components/FeatureCard";
import { UrlCreationModal } from "../components/UrlCreationModal";
import { urlsAPI } from "../api/urls";
import {
  Link as LinkIcon,
  BarChart3,
  QrCode,
  Clock,
  Globe,
} from "lucide-react";

export function Home() {
  const { isAuthenticated } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateUrl = async (formData) => {
    setIsLoading(true);
    try {
      const result = await urlsAPI.createUrl(
        formData.longUrl,
        formData.expirationDate
      );
      return result;
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: LinkIcon,
      title: "URL Shortening",
      description: "Create short, branded URLs in seconds",
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics",
      description: "Track every click and view detailed insights",
    },
    {
      icon: QrCode,
      title: "QR Code Generation",
      description: "Generate QR codes for your shortened links",
      badge: "Coming Soon",
    },
    {
      icon: Clock,
      title: "Expiring Links",
      description: "Set expiration dates for temporary links",
    },
    {
      icon: Globe,
      title: "Global Tracking",
      description: "Understand your audience worldwide",
      badge: "Coming Soon",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <HeroSection
        isAuthenticated={isAuthenticated}
        onCreateClick={() => setIsModalOpen(true)}
      />

      {/* URL Creation Modal */}
      {isAuthenticated && (
        <UrlCreationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreateUrl}
          isLoading={isLoading}
        />
      )}

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-slate-600">
            Everything you need to create, manage, and track your shortened
            links.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>

      {/* CTA */}
      {!isAuthenticated && (
        <section className="hero-gradient py-20 text-white">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to get started?
            </h2>

            <p className="text-lg text-white/90 mb-8">
              Join thousands of users shortening links and tracking analytics.
            </p>

            <Link
              to="/login"
              className="inline-flex items-center rounded-lg bg-white px-8 py-3 font-semibold text-indigo-600 transition hover:bg-gray-100"
            >
              Sign in with Google
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}