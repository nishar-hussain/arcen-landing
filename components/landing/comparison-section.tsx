"use client";

import { useEffect, useRef, useState } from "react";
import { CometCard } from "@/components/ui/comet-card";

const pillars = [
  {
    title: "Wallet-native checkout",
    description:
      "ArcenPay is designed for products that want billing to feel native to wallets instead of being adapted from a card-first checkout model.",
  },
  {
    title: "Non-custodial settlement",
    description:
      "Teams can build around open contracts and a settlement model that keeps payment logic closer to their own wallets, contracts, and treasury design.",
  },
  {
    title: "Billing tied to product access",
    description:
      "Plans, usage rules, and entitlements can shape the product experience directly, so billing state is not disconnected from what customers can actually use.",
  },
  {
    title: "Agent and machine payments",
    description:
      "ArcenPay is a stronger fit when products need programmable payment flows for agents, API usage, and machine-driven commerce.",
  },
];

export function ComparisonSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 bg-background">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="mb-16 grid items-end gap-12 lg:grid-cols-[minmax(0,1.12fr)_360px]">
          <div className="max-w-3xl">
            <span
              className={`inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <span className="w-8 h-px bg-foreground/30" />
              Why ArcenPay
            </span>
            <h2
              className={`text-4xl md:text-5xl lg:text-6xl font-display font-medium tracking-tight text-foreground transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Why teams choose ArcenPay
            </h2>
            <p
              className={`mt-6 text-base lg:text-lg text-muted-foreground max-w-2xl leading-8 transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              ArcenPay is built for teams that want billing to work natively with wallets,
              on-chain payment state, and programmable product access. Instead of adapting a
              fiat-first payments stack, teams can design subscriptions, usage billing, and
              agent payments around how crypto products actually operate.
            </p>
          </div>

          <div
            className={`transition-all duration-700 delay-150 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <CometCard className="w-full">
              <div className="relative overflow-hidden rounded-[18px] border border-[#1c1c24] bg-black px-5 py-4 text-white shadow-[0_24px_70px_-28px_rgba(0,0,0,0.9)]">
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.025),transparent_28%),radial-gradient(circle_at_top_right,rgba(0,0,255,0.12),transparent_24%)]" />
                <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_31px,rgba(255,255,255,0.028)_32px)] opacity-40" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-5 border-b border-white/8 pb-4">
                    <div className="max-w-[220px]">
                      <p className="text-[11px] font-mono uppercase tracking-[0.26em] text-white/42">
                        Access state
                      </p>
                      <h3 className="mt-3 text-[22px] font-medium leading-[1.08] tracking-[-0.04em] text-white">
                        Billing state controls what the customer can use.
                      </h3>
                      <p className="mt-2.5 text-[12px] leading-5 text-white/56">
                        Plans, renewals, and usage rules stay tied to the product without manual access changes.
                      </p>
                    </div>
                    <div className="shrink-0 border border-[rgba(0,0,255,0.3)] bg-[rgba(0,0,255,0.08)] px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[rgb(0_0_255)]">
                      Base
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-2">
                    {[
                      ["Payment authorization", "Verified"],
                      ["Subscription status", "Growth annual"],
                      ["Enabled access", "API + agent workflows"],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="grid grid-cols-[1fr_auto] items-center border border-white/8 bg-[#0d0d12] px-3.5 py-2.5"
                      >
                        <span className="text-[12px] font-medium text-white/48">{label}</span>
                        <span className="text-[12px] font-medium text-white">{value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3.5 border-t border-white/8 pt-3">
                    <div className="mb-1.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">
                      <span>Sync state</span>
                      <span>Live</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-[5px] flex-1 overflow-hidden bg-white/10">
                        <div className="h-full w-[78%] bg-[rgb(0_0_255)] shadow-[0_0_18px_rgba(0,0,255,0.45)]" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/42">stable</span>
                    </div>
                  </div>
                </div>
              </div>
            </CometCard>
          </div>
        </div>

        <div className="grid gap-px bg-foreground/10 md:grid-cols-2">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.title}
              className={`bg-background p-8 lg:p-10 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${index * 90 + 120}ms` }}
            >
              <span className="mb-5 block text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-2xl lg:text-3xl font-display tracking-tight text-foreground mb-4">
                {pillar.title}
              </h3>
              <p className="text-sm lg:text-base leading-7 text-muted-foreground">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
