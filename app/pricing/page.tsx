import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Pricing',
  description:
    'Transparent, developer-friendly pricing for ArcenPay. Start free, scale with Growth at $29/mo, or contact us for Enterprise with custom limits and SLAs.',
  path: '/pricing',
});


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
