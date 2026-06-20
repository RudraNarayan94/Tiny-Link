import Button from "./Button";
import Card from "./Card";
import Badge from "./Badge";
import { Check } from "lucide-react";

const PricingSection = () => {
  const plans = [
    {
      name: "Starter",
      price: "$29",
      period: "/month",
      description: "Perfect for individuals",
      badge: null,
      features: [
        "Up to 10,000 links/month",
        "Basic analytics",
        "QR code generation",
        "3-month link history",
        "Email support",
      ],
      cta: "Get Started",
      featured: false,
    },
    {
      name: "Pro",
      price: "$79",
      period: "/month",
      description: "For growing teams",
      badge: "Most Popular",
      features: [
        "Unlimited links/month",
        "Advanced analytics",
        "QR code generation",
        "1-year link history",
        "Priority support",
        "Custom branding",
        "Team collaboration",
      ],
      cta: "Get Started",
      featured: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large organizations",
      badge: null,
      features: [
        "Unlimited everything",
        "Custom analytics",
        "White-label solution",
        "Unlimited link history",
        "24/7 dedicated support",
        "SSO & advanced security",
        "API access",
      ],
      cta: "Contact Sales",
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
      <div className="text-center mb-16">
        <h2 className="
          text-3xl
          sm:text-4xl
          lg:text-5xl
          font-bold
          text-gray-900
          mb-4
        ">
          Simple, transparent pricing
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Choose the plan that fits your needs. Always flexible to scale.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <Card
            key={index}
            className={`
              p-8
              flex
              flex-col
              relative
              ${plan.featured ? "border-2 border-primary-600 shadow-lg" : ""}
            `}
          >
            {/* Badge */}
            {plan.badge && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge variant="primary">{plan.badge}</Badge>
              </div>
            )}

            {/* Plan Info */}
            <div className={plan.featured ? "pt-2" : ""}>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {plan.name}
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                {plan.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-900">
                  {plan.price}
                </span>
                <span className="text-gray-600 ml-2">
                  {plan.period}
                </span>
              </div>

              {/* CTA */}
              <Button
                variant={plan.featured ? "primary" : "outline"}
                className="w-full mb-8"
              >
                {plan.cta}
              </Button>

              {/* Features */}
              <div className="space-y-3 flex-grow">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <Check className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default PricingSection;
