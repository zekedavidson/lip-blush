import { MapPin, Phone, Mail, Instagram } from "lucide-react";

const FooterSection = () => (
  <footer className="py-12 bg-foreground text-background">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <h3 className="font-serif text-xl font-bold mb-4">Lip Blushing Delhi</h3>
          <p className="text-sm opacity-70 font-sans leading-relaxed">
            Premium Korean lip blushing treatments in the heart of Delhi. Enhancing natural beauty since 2019.
          </p>
        </div>
        <div>
          <h4 className="font-sans font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-70 font-sans">
            <li><a href="#results" className="hover:opacity-100 transition-opacity">Results</a></li>
            <li><a href="#benefits" className="hover:opacity-100 transition-opacity">Benefits</a></li>
            <li><a href="#procedure" className="hover:opacity-100 transition-opacity">Procedure</a></li>
            <li><a href="#pricing" className="hover:opacity-100 transition-opacity">Pricing</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-sans font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm opacity-70 font-sans">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" />
              South Delhi, New Delhi, India
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              <a href="tel:+919999999999" className="hover:opacity-100 transition-opacity">+91 99999 99999</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0" />
              <a href="mailto:hello@lipblushingdelhi.com" className="hover:opacity-100 transition-opacity">hello@lipblushingdelhi.com</a>
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="h-4 w-4 shrink-0" />
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">@lipblushingdelhi</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/20 pt-6 text-center text-xs opacity-50 font-sans">
        © {new Date().getFullYear()} Lip Blushing Delhi. All rights reserved.
      </div>
    </div>
  </footer>
);

export default FooterSection;
