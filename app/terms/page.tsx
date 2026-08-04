import type { Metadata } from 'next';
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'ArcenPay terms of service. Review the terms and conditions for using our platform and services.',
  alternates: { canonical: '/terms' },
  openGraph: { url: '/terms' },
};

export default function TermsPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay flex flex-col bg-background">
      <Navigation />

      <div className="flex-1 pt-28 lg:pt-40 pb-24">
        <section className="max-w-[1320px] mx-auto px-6 lg:px-12">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-8 uppercase tracking-[0.28em]">
            <span className="w-8 h-px bg-foreground/30" />
            Legal
          </span>

          <h1 className="text-5xl md:text-7xl lg:text-[5.75rem] font-display tracking-tight leading-[0.92] mb-8">
            Terms of Service
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-4">
            Last updated: August 2025
          </p>

          <div className="prose prose-invert max-w-3xl space-y-8 mt-12">
            <section>
              <h2 className="text-2xl font-display mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing or using ArcenPay (&ldquo;the Service&rdquo;), you agree to be bound by these Terms of Service. If you do not agree, do not use the Service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display mb-4">2. Description of Service</h2>
              <p className="text-muted-foreground leading-relaxed">
                ArcenPay provides infrastructure for on-chain payment processing, including subscription billing, usage-based payments, and agent commerce. The Service is non-custodial — we do not hold, control, or manage user funds.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display mb-4">3. User Responsibilities</h2>
              <p className="text-muted-foreground leading-relaxed">
                You are responsible for maintaining the security of your wallet and private keys, complying with applicable laws, and using the Service in a lawful manner. You agree not to misuse or interfere with the Service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display mb-4">4. No Financial Advice</h2>
              <p className="text-muted-foreground leading-relaxed">
                ArcenPay does not provide financial, investment, or legal advice. The Service is a technology platform only. You should consult qualified professionals for financial decisions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display mb-4">5. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                ArcenPay is provided &ldquo;as is&rdquo; without warranties of any kind. We are not liable for any damages arising from your use of the Service, including loss of funds due to smart contract vulnerabilities, network issues, or user error.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display mb-4">6. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed">
                All content, trademarks, and intellectual property on the ArcenPay platform are owned by ArcenPay or its licensors. You may not reproduce or distribute them without our permission.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display mb-4">7. Changes to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may modify these Terms at any time. Continued use of the Service after changes constitutes acceptance of the revised Terms. We will notify users of material changes via our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display mb-4">8. Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                For questions about these Terms, contact us at{' '}
                <a href="mailto:hello@arcenpay.com" className="underline hover:text-foreground transition-colors">
                  hello@arcenpay.com
                </a>.
              </p>
            </section>
          </div>
        </section>
      </div>

      <FooterSection />
    </main>
  );
}
