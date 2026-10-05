import type { ReactNode } from "react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

export function LegalLayout({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}) {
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
            {title}
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-4">
            Last updated: {lastUpdated}
          </p>

          <div className="max-w-3xl mt-10 space-y-10">{children}</div>
        </section>
      </div>

      <FooterSection />
    </main>
  );
}