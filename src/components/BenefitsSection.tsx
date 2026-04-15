import { Sparkles, Clock, Heart, Gem } from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "Natural Look",
    desc: "Subtle, customized color that enhances your lips beautifully",
  },
  {
    icon: Clock,
    title: "Long-Lasting",
    desc: "Results that last 2–3 years with minimal touch-ups needed",
  },
  {
    icon: Heart,
    title: "Painless Process",
    desc: "Numbing cream ensures a comfortable, virtually painless session",
  },
  {
    icon: Gem,
    title: "Korean Technique",
    desc: "Premium K-beauty methods for the most refined, natural finish",
  },
];

const BenefitsSection = () => (
  <section className="py-20 bg-background" id="benefits">
    <div className="container mx-auto px-4">
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
        Why Choose Our Lip Blushing
      </h2>
      <p className="text-center text-muted-foreground font-sans mb-12 max-w-xl mx-auto">
        Experience the finest Korean lip blushing technique in Delhi
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((b) => (
          <div
            key={b.title}
            className="p-6 rounded-lg bg-card border border-border text-center hover:shadow-lg transition-shadow"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <b.icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{b.title}</h3>
            <p className="text-sm text-muted-foreground font-sans">{b.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsSection;
