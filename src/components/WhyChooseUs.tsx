import { CheckCircle, Clock, Truck, HeadphonesIcon, Leaf, Star } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: CheckCircle,
      title: "Proven Quality",
      description: "Decades of excellence in paint manufacturing with trusted formulations"
    },
    {
      icon: Clock,
      title: "Fast Delivery",
      description: "Quick and reliable delivery across Kenya for all your painting needs"
    },
    {
      icon: Truck,
      title: "Wide Distribution",
      description: "Available at stockists nationwide for easy access to our products"
    },
    {
      icon: HeadphonesIcon,
      title: "Expert Support",
      description: "Professional color consultation and technical guidance available"
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Environmentally conscious formulations with low VOC options"
    },
    {
      icon: Star,
      title: "Best Value",
      description: "Premium quality at competitive prices - excellence you can afford"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 text-center animate-fade-in">
          <h2 className="mb-4 text-4xl font-bold text-foreground lg:text-5xl">
            Why Choose Crown Paints?
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We're more than just paint - we're your partner in creating beautiful, lasting spaces
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group rounded-xl border bg-card p-6 shadow-sm transition-smooth hover:shadow-elegant animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg gradient-hero">
                <reason.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">
                {reason.title}
              </h3>
              <p className="text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
