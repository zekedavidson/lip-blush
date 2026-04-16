import { Star } from "lucide-react";

const testimonials = [
  { name: "Priya S.", text: "Absolutely love my new lips! The Korean technique gives such a natural look. Best decision ever!", rating: 5 },
  { name: "Ananya M.", text: "I was nervous but the process was so comfortable. My lips look like I'm wearing the perfect lipstick 24/7.", rating: 5 },
  { name: "Riya K.", text: "The colour match was perfect for my skin tone. People can't tell it's a treatment — they think it's natural!", rating: 5 },
  { name: "Simran D.", text: "Professional, hygienic, and the results exceeded my expectations. Highly recommend to everyone!", rating: 5 },
];

const TestimonialsSection = () => (
  <section className="py-20 bg-background" id="testimonials">
    <div className="container mx-auto px-4">
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
        What Our Clients Say
      </h2>
      <p className="text-center text-muted-foreground font-sans mb-12 max-w-xl mx-auto">
        Real reviews from our happy clients in Delhi
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {testimonials.map((t) => (
          <div key={t.name} className="bg-background border border-border rounded-lg p-6">
            <div className="flex gap-1 mb-3">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-sm text-foreground font-sans leading-relaxed mb-4">"{t.text}"</p>
            <p className="font-sans text-sm font-semibold text-muted-foreground">— {t.name}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
