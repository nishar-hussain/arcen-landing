import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { PricingSection } from "@/components/landing/pricing-section";

export default function PricingPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay flex flex-col bg-background">
      <Navigation />
      
      <div className="flex-1 pt-20">
        <PricingSection />
      </div>

      <FooterSection />
    </main>
  );
}
