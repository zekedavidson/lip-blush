import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const LeadFormSection = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || trimmedPhone.length < 10) {
      toast({ title: "Please enter your name and a valid phone number.", variant: "destructive" });
      return;
    }

    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      toast({ title: "Thank you! We'll call you shortly to confirm your consultation." });
      setName("");
      setPhone("");
      setLoading(false);
    }, 1000);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-accent/10" id="lead-form">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto bg-card border border-border rounded-xl p-8 shadow-lg">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-center text-foreground mb-2">
            Book Free Consultation
          </h2>
          <p className="text-center text-muted-foreground font-sans text-sm mb-8">
            Get a personalised consultation with our expert
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
              className="py-6 font-sans"
              required
            />
            <Input
              placeholder="Phone Number"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/[^0-9+]/g, ""))}
              maxLength={15}
              className="py-6 font-sans"
              required
            />
            <Button type="submit" className="w-full py-6 text-base font-sans" disabled={loading}>
              {loading ? "Submitting…" : "Book Now — It's Free"}
            </Button>
          </form>

          <p className="text-xs text-muted-foreground text-center mt-4 font-sans">
            We respect your privacy. No spam, ever.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LeadFormSection;
