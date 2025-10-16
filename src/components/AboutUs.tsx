import { Palette, Award, Shield, Users } from "lucide-react";
import aboutImage from "@/assets/about-us.jpg";

const AboutUs = () => {
  const features = [
    {
      icon: Palette,
      title: "Wide Range",
      description: "Extensive color palette and product range for every need"
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Industry-leading standards in paint manufacturing"
    },
    {
      icon: Shield,
      title: "Durability",
      description: "Long-lasting protection for all surfaces"
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Professional guidance for your painting projects"
    }
  ];

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text Content */}
          <div className="flex flex-col justify-center animate-fade-in-left">
            <h2 className="mb-4 sm:mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              About Crown Paints
            </h2>
            <p className="mb-4 sm:mb-6 text-base sm:text-lg text-muted-foreground">
              For decades, Crown Paints has been at the forefront of paint innovation in Kenya 
              and East Africa. We're committed to providing premium quality paints that transform 
              spaces and exceed expectations.
            </p>
            <p className="mb-8 text-lg text-muted-foreground">
              Our comprehensive range of products caters to every need - from vibrant interior 
              emulsions to durable exterior coatings, specialized wood finishes to protective 
              roof paints. Every product is crafted with care, ensuring superior coverage, 
              lasting beauty, and exceptional value.
            </p>

            {/* Features Grid */}
            <div className="grid gap-6 sm:grid-cols-2">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex gap-3 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-fade-in-right">
            <div className="overflow-hidden rounded-2xl shadow-elegant">
              <img
                src={aboutImage}
                alt="Crown Paints expertise and service"
                className="h-full w-full object-cover transition-smooth hover:scale-105"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-2xl bg-primary/10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
