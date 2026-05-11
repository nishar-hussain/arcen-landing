import type { Metadata } from 'next';
import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";

import { ProductSection } from "@/components/landing/product-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { ComparisonSection } from "@/components/landing/comparison-section";
import { SecuritySection } from "@/components/landing/security-section";
import { WhatsHappeningSection } from "@/components/landing/whats-happening-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { CtaSection } from "@/components/landing/cta-section";
import { FooterSection } from "@/components/landing/footer-section";

export const metadata: Metadata = {
  title: 'ArcenPay — The Protocol for On-Chain Payments',
  description:
    'ArcenPay gives wallet-native products a premium, non-custodial billing stack for subscriptions, usage-based payments, and agent commerce. Built on Base.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <ComparisonSection />

      <ProductSection />
      <HowItWorksSection />
      <SecuritySection />
      <WhatsHappeningSection />
      <TestimonialsSection />
      <PricingSection />
      <CtaSection />
      <FooterSection />
    </main>
  );
}
