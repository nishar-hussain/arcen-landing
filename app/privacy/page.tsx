import type { Metadata } from 'next';
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'ArcenPay privacy policy. Learn how we collect, use, and protect your data.',
  alternates: { canonical: '/privacy' },
  openGraph: { url: '/privacy' },
};

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-4">
            Last updated: August 2025
          </p>

          <div className="prose prose-invert max-w-3xl space-y-8 mt-12">
            <section>
              <h2 className="text-2xl font-display mb-4">1. Information We Collect</h2>
              <p className="text-muted-foreground leading-relaxed">
                ArcenPay (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) collects information you provide directly when you use our services, including your name, email address, wallet addresses, and company details when you contact us or join our waitlist.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display mb-4">2. How We Use Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                We use the collected information to provide and improve our services, communicate with you about product updates, respond to inquiries, and comply with legal obligations. We do not sell your personal data.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display mb-4">3. Data Storage and Security</h2>
              <p className="text-muted-foreground leading-relaxed">
                We implement reasonable security measures to protect your information. Data is stored on secure servers and access is restricted to authorized personnel. Our platform is non-custodial — we do not hold or control your funds.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display mb-4">4. Third-Party Services</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may use third-party services for analytics, communications, and infrastructure. These providers have their own privacy policies and we encourage you to review them.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display mb-4">5. Your Rights</h2>
              <p className="text-muted-foreground leading-relaxed">
                You may request access to, correction of, or deletion of your personal data by contacting us at{' '}
                <a href="mailto:hello@arcenpay.com" className="underline hover:text-foreground transition-colors">
                  hello@arcenpay.com
                </a>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display mb-4">6. Changes to This Policy</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this privacy policy from time to time. We will notify you of significant changes by posting a notice on our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display mb-4">7. Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                For questions about this privacy policy, contact us at{' '}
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
