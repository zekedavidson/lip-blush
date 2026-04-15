import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const includes = [
  "Free Consultation & Patch Test",
  "Premium Korean Pigments",
  "Numbing for Comfort",
  "Aftercare Kit Included",
  "One Free Touch-Up Session",
];

const PricingSection = () => (
  <section className="py-20 bg-background" id="pricing">
    <div className="container mx-auto px-4">
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
        Investment in Your Beauty
      </h2>
      <p className="text-center text-muted-foreground font-sans mb-12 max-w-xl mx-auto">
        Transparent pricing with everything included
      </p>

      <div className="max-w-md mx-auto bg-card border border-border rounded-xl p-8 text-center shadow-lg">
        <p className="text-sm text-muted-foreground font-sans uppercase tracking-wider mb-2">Lip Blushing</p>
        <div className="mb-6">
          <span className="text-sm text-muted-foreground font-sans">Starting from</span>
          <p className="font-serif text-5xl font-bold text-foreground">₹12,999</p>
        </div>

        <ul className="text-left space-y-3 mb-8">
          {includes.map((item) => (
            <li key={item} className="flex items-center gap-3 font-sans text-sm text-foreground">
              <Check className="h-4 w-4 text-primary shrink-0" />
              {item}
            </li>
          ))}
        </ul>

        <Button className="w-full py-6 text-base font-sans" asChild>
          <a href="#lead-form">Book Your Session</a>
        </Button>
      </div>
    </div>
  </section>
);

export default PricingSection;
