import type { Metadata } from 'next';
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { PricingSection } from "@/components/landing/pricing-section";

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Transparent, developer-friendly pricing for ArcenPay. Start free, scale with Growth at $29/mo, or contact us for Enterprise with custom limits and SLAs.',
  alternates: { canonical: '/pricing' },
  openGraph: { url: '/pricing' },
};


export default function PricingPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay flex flex-col bg-background">
      <Navigation />
      
      <div className="flex-1 pt-28 lg:pt-36">
        <PricingSection />
      </div>

      <FooterSection />
    </main>
  );
}
