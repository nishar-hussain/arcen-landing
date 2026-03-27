import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay flex flex-col bg-background">
      <Navigation />
      
      <div className="flex-1 pt-32 lg:pt-48 pb-24">
        <div className="max-w-[1000px] mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-8 uppercase tracking-widest">
            <span className="w-8 h-px bg-foreground/30" />
            About Us
            <span className="w-8 h-px bg-foreground/30" />
          </span>
          
          <h1 className="text-5xl md:text-7xl font-display tracking-tight mb-8">
            Building the native <br className="hidden md:block" />
            payment layer for Web3.
          </h1>
          
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mb-16">
            ArcenPay is the protocol for on-chain payments. We enable x402 verification, automated subscriptions, AI agent payments, and full compliance—production-grade from day one.
          </p>

          <div className="w-full h-px bg-foreground/10 my-16 max-w-lg" />

          <div className="grid md:grid-cols-2 gap-12 text-left w-full mt-8">
            <div>
              <h2 className="text-2xl font-display mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed text-sm">
                To bridge the gap between traditional finance infrastructure and the decentralized future. We believe that paying with crypto shouldn&apos;t mean compromising on features, reliability, or user experience.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-display mb-4">For the Wallet Economy</h2>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Whether you are building infrastructure for AI agents or managing a DAO, ArcenPay provides the composable, smart-contract native tools required to move value securely and autonomously.
              </p>
            </div>
          </div>
          
          <div className="mt-24 inline-flex">
            <a href="/contact" className="group inline-flex items-center gap-2 text-sm font-medium hover:text-muted-foreground transition-colors">
              Get in touch with our team <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

        </div>
      </div>

      <FooterSection />
    </main>
  );
}
