import { Button } from "@/components/ui/button";
import { MessageCircle, Calendar } from "lucide-react";

const HeroSection = () => {
  const whatsappUrl = "https://wa.me/919999999999?text=Hi%2C%20I%27m%20interested%20in%20lip%20blushing";

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full bg-accent/5 blur-3xl" />

      <div className="container mx-auto px-4 py-20 text-center relative z-10">
        <p className="text-sm font-sans uppercase tracking-[0.3em] text-muted-foreground mb-4">
          Premium Korean Technique
        </p>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
          Lip Blushing in Delhi
        </h1>
        <p className="font-sans text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Enhance your natural beauty with our signature Korean lip tint technique.
          Semi-permanent, painless, and perfectly natural looking results.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="outline" className="text-base px-8 py-6 font-sans border-primary hover:bg-primary/90 hover:text-primary-foreground" asChild>
            <a href="#lead-form">
              <Calendar className="mr-2 h-5 w-5" />
              Book Free Consultation
            </a>
          </Button>
          <Button size="lg" variant="outline" className="text-base px-8 py-6 font-sans border-primary hover:bg-primary/90 hover:text-primary-foreground" asChild>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp Us
            </a>
          </Button>
        </div>

        <div className="mt-16 flex justify-center gap-8 md:gap-16 text-center">
          {[
            { num: "500+", label: "Happy Clients" },
            { num: "5+", label: "Years Experience" },
            { num: "4.9★", label: "Google Rating" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-2xl md:text-3xl font-bold text-primary">{stat.num}</p>
              <p className="text-xs md:text-sm text-muted-foreground font-sans">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
