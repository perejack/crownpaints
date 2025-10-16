import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/heronew.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[70vh] sm:min-h-[80vh] lg:min-h-[90vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Beautiful painted building with Crown Paints"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30 sm:from-black/60 sm:via-black/40 sm:to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative mx-auto px-4 py-12 sm:py-16 lg:py-32">
        <div className="max-w-2xl animate-fade-in">
          <h1 className="mb-4 sm:mb-6 text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold leading-tight text-white">
            Transform Your
            <span className="block text-accent mt-1 sm:mt-2">Space with Color</span>
          </h1>
          <p className="mb-6 sm:mb-8 text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed">
            Premium quality paints for every surface. From vibrant interiors to durable exteriors, 
            Crown Paints brings your vision to life with unmatched quality and lasting beauty.
          </p>
          <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row">
            <Button
              size="lg"
              className="group gradient-hero text-base sm:text-lg shadow-elegant hover:shadow-glow w-full sm:w-auto"
              onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore Products
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-smooth group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base sm:text-lg border-white text-white hover:bg-white hover:text-black w-full sm:w-auto"
              onClick={() => window.open("https://wa.me/254752539250", "_blank")}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
