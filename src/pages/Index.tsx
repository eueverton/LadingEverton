import { HeroSection } from "@/components/HeroSection";
import { StorytellingSection } from "@/components/StorytellingSection";
import { PainSolutionSection } from "@/components/PainSolutionSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { FAQSection } from "@/components/FAQSection";
import { FinalCTASection } from "@/components/FinalCTASection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <StorytellingSection />
      <PainSolutionSection />
      <ServicesSection />
      <TestimonialsSection />
      <PortfolioSection />
      <FAQSection />
      <FinalCTASection />
    </div>
  );
};

export default Index;
