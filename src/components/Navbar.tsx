import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between pointer-events-auto">
        <a href="#" className="flex items-center gap-2">
          <span className="font-playfair text-xl font-bold tracking-tight text-primary">Lip Blush Delhi</span>
        </a>
        
        <div className="hidden md:flex gap-6 items-center">
          <a href="#benefits" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Benefits</a>
          <a href="#procedure" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Procedure</a>
          <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Pricing</a>
          <a href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Testimonials</a>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="default" className="hidden sm:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
            <a href="#lead-form">Book Consultation</a>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
