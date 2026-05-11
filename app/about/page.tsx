import type { Metadata } from 'next';
import { ArrowRight } from "lucide-react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

export const metadata: Metadata = {
  title: 'About',
  description:
    'ArcenPay is infrastructure for on-chain payments. We help teams verify payment intent, automate recurring billing, support AI agent transactions, and connect access logic directly to settlement.',
  alternates: { canonical: '/about' },
  openGraph: { url: '/about' },
};

const platformPillars = [
  {
    title: "Verified payments at the protocol edge",
    description:
      "ArcenPay handles x402 verification and payment-aware access so products can charge, verify, and unlock in the same flow.",
  },
  {
    title: "Recurring logic that works with wallets",
    description:
      "Subscriptions and usage-based billing should not depend on card-era checkout patterns. We build recurring payment flows for wallet-native products.",
  },
  {
    title: "Built for machines, not just checkout pages",
    description:
      "AI agents, APIs, and autonomous systems need a way to move value programmatically. ArcenPay gives them a production-ready payment layer.",
  },
];

const operatingPrinciples = [
  "Smart-contract-native architecture instead of patched-on Web2 billing logic.",
  "Automation with controls, so teams can move fast without giving up visibility.",
  "Reliability from the start, with a platform designed for real production environments.",
];

const platformUseCases = [
  "AI agent payments and machine-to-machine billing",
  "Automated subscriptions and recurring settlement",
  "Entitlement-aware product access tied to payment state",
  "Operator-friendly workflows for teams shipping in regulated environments",
];

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay flex flex-col bg-background">
      <Navigation />

      <div className="flex-1 pt-28 lg:pt-40 pb-24">
        <section className="max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24 items-end">
            <div className="max-w-4xl">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-8 uppercase tracking-[0.28em]">
                <span className="w-8 h-px bg-foreground/30" />
                About ArcenPay
              </span>

              <h1 className="text-5xl md:text-7xl lg:text-[5.75rem] font-display tracking-tight leading-[0.92] mb-8">
                The payment layer for products that move at internet speed.
              </h1>

              <p className="text-lg md:text-2xl text-muted-foreground leading-relaxed max-w-3xl">
                ArcenPay is infrastructure for on-chain payments. We help teams
                verify payment intent, automate recurring billing, support AI agent
                transactions, and connect access logic directly to settlement.
              </p>
            </div>

            <div className="relative border border-foreground/10 bg-foreground/[0.02] p-6 md:p-8">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/30 to-transparent" />
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground mb-6">
                Why We Exist
              </p>
              <p className="text-base md:text-lg leading-relaxed text-foreground/85">
                The internet became programmable. Payments mostly did not.
                Wallet-native products, agent workflows, and on-chain businesses
                still end up bending around billing systems that were designed for
                manual checkouts and platform-controlled rails. ArcenPay closes
                that gap.
              </p>
            </div>
          </div>
        </section>

        <section className="max-w-[1320px] mx-auto px-6 lg:px-12 mt-20 lg:mt-24">
          <div className="grid gap-6 md:grid-cols-3">
            {platformPillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="group border border-foreground/10 bg-background p-6 md:p-8 transition-colors hover:bg-foreground/[0.02]"
              >
                <div className="w-10 h-10 mb-6 border border-foreground/15 flex items-center justify-center text-sm font-mono text-muted-foreground">
                  0{index + 1}
                </div>
                <h2 className="text-2xl font-display mb-4 leading-tight">
                  {pillar.title}
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="max-w-[1320px] mx-auto px-6 lg:px-12 mt-24 lg:mt-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6 uppercase tracking-[0.28em]">
                <span className="w-8 h-px bg-foreground/30" />
                Our View
              </span>
              <h2 className="text-4xl md:text-5xl font-display tracking-tight mb-6">
                Crypto payments should feel like better infrastructure, not a compromise.
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                Our mission is to make on-chain payments usable in serious products.
                That means giving teams the automation, controls, and reliability
                they expect from modern finance tooling without dragging them back
                into custodial or card-native systems.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="border border-foreground/10 p-6 md:p-8">
                <p className="text-xs font-mono uppercase tracking-[0.28em] text-muted-foreground mb-5">
                  Operating Principles
                </p>
                <div className="space-y-5">
                  {operatingPrinciples.map((principle, index) => (
                    <div key={principle} className="border-t border-foreground/10 pt-5 first:border-t-0 first:pt-0">
                      <div className="text-xs font-mono text-muted-foreground mb-2">
                        0{index + 1}
                      </div>
                      <p className="text-sm md:text-base leading-relaxed text-foreground/85">
                        {principle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-foreground/10 bg-foreground/[0.02] p-6 md:p-8">
                <p className="text-xs font-mono uppercase tracking-[0.28em] text-muted-foreground mb-5">
                  Built For
                </p>
                <div className="space-y-4">
                  {platformUseCases.map((useCase) => (
                    <div
                      key={useCase}
                      className="border-b border-foreground/10 pb-4 last:border-b-0 last:pb-0"
                    >
                      <p className="text-sm md:text-base leading-relaxed text-foreground/85">
                        {useCase}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-[1320px] mx-auto px-6 lg:px-12 mt-24 lg:mt-28">
          <div className="border border-foreground/10 px-6 py-10 md:px-10 md:py-12 lg:px-14 lg:py-14 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground mb-4">
                Work With Us
              </p>
              <h2 className="text-3xl md:text-5xl font-display tracking-tight mb-4">
                Building with wallets, subscriptions, or autonomous payments?
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Talk to the team about x402 verification, billing architecture,
                agent payment flows, or how ArcenPay can fit into your product stack.
              </p>
            </div>

            <a
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm font-medium border border-foreground px-5 py-3 hover:bg-foreground hover:text-background transition-colors"
            >
              Get in touch
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </section>
      </div>

      <FooterSection />
    </main>
  );
}
