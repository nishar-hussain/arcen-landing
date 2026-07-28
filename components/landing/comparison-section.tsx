"use client";

import { useEffect, useRef, useState } from "react";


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
        <div className="mb-16 max-w-3xl">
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
