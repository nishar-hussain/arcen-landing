import type { Metadata } from 'next';
import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";


import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { DemoSection } from "@/components/landing/demo-section";
import { ComparisonSection } from "@/components/landing/comparison-section";
import { SecuritySection } from "@/components/landing/security-section";
import { WhatsHappeningSection } from "@/components/landing/whats-happening-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { CtaSection } from "@/components/landing/cta-section";
import { FooterSection } from "@/components/landing/footer-section";

export const metadata: Metadata = {
  title: 'ArcenPay — The Protocol for On-Chain Subscriptions',
  description:
    'ArcenPay gives wallet-native products a premium, non-custodial billing stack for subscriptions, usage-based payments, and agent commerce. Live on BOT Chain, Stellar, Solana, and Arc.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <ComparisonSection />


      <HowItWorksSection />
      <DemoSection />
      <SecuritySection />
      <WhatsHappeningSection />
      <TestimonialsSection />
      <CtaSection />
      <FooterSection />
    </main>
  );
}
