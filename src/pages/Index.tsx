import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import BenefitsSection from "@/components/BenefitsSection";
import ProcedureSection from "@/components/ProcedureSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import LeadFormSection from "@/components/LeadFormSection";
import FooterSection from "@/components/FooterSection";
import StickyCTA from "@/components/StickyCTA";

const Index = () => (
  <>
    <Navbar />
    <HeroSection />
    <BeforeAfterSection />
    <BenefitsSection />
    <ProcedureSection />
    <PricingSection />
    <TestimonialsSection />
    <LeadFormSection />
    <FooterSection />
    <StickyCTA />
    {/* Extra bottom padding on mobile for sticky CTA */}
    <div className="h-20 md:h-0" />
  </>
);

export default Index;
