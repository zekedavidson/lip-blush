import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const StickyCTA = () => {
  const whatsappUrl = "https://wa.me/919999999999?text=Hi%2C%20I%27m%20interested%20in%20lip%20blushing";

  return (
    <>
      {/* Mobile sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-card/95 backdrop-blur border-t border-border p-3 flex gap-3">
        <Button className="flex-1 py-5 font-sans text-sm" asChild>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="mr-2 h-4 w-4" />
            WhatsApp
          </a>
        </Button>
        <Button variant="outline" className="flex-1 py-5 font-sans text-sm border-primary/30" asChild>
          <a href="tel:+919999999999">
            <Phone className="mr-2 h-4 w-4" />
            Call Now
          </a>
        </Button>
      </div>

      {/* Desktop floating WhatsApp button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground items-center justify-center shadow-lg hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  );
};

export default StickyCTA;
