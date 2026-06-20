import Card from "./Card";
import { Star } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Marketing Director",
      company: "TechFlow",
      image: "SC",
      content:
        "TinyLink has completely transformed how we track our marketing campaigns. The analytics are incredible.",
      rating: 5,
    },
    {
      name: "James Mitchell",
      role: "Product Manager",
      company: "GrowthLabs",
      image: "JM",
      content:
        "The simplicity combined with powerful features makes TinyLink a no-brainer for any growth team.",
      rating: 5,
    },
    {
      name: "Elena Rodriguez",
      role: "Founder",
      company: "LinkPro",
      image: "ER",
      content:
        "Best investment in tools for our startup. Our clients love the QR code generation feature.",
      rating: 5,
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
      <div className="text-center mb-16">
        <h2 className="
          text-3xl
          sm:text-4xl
          lg:text-5xl
          font-bold
          text-gray-900
          mb-4
        ">
          Loved by teams everywhere
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          See what our users have to say about TinyLink.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="p-8 flex flex-col">
            {/* Rating */}
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className="fill-amber-400 text-amber-400"
                />
              ))}
            </div>

            {/* Content */}
            <p className="text-gray-700 mb-6 flex-grow">
              "{testimonial.content}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-3">
              <div className="
                w-10
                h-10
                rounded-full
                bg-primary-100
                text-primary-600
                font-semibold
                flex
                items-center
                justify-center
                text-sm
              ">
                {testimonial.image}
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  {testimonial.name}
                </p>
                <p className="text-sm text-gray-600">
                  {testimonial.role} at {testimonial.company}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
