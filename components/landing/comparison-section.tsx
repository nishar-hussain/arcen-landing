"use client";

import { useEffect, useRef, useState } from "react";
import { Link2 } from "lucide-react";

const comparisons = [
  {
    category: "Crypto payments",
    stripe: "USDC only — redirects to crypto.stripe.com",
    arcenpay: "Multi-asset on-chain, no redirect",
  },
  {
    category: "Who can use it",
    stripe: "US merchants only, approval required",
    arcenpay: "Global, permissionless",
  },
  {
    category: "How funds settle",
    stripe: "Converted to USD in your Stripe balance",
    arcenpay: "Native crypto, on-chain finality",
  },
  {
    category: "Custody",
    stripe: "Stripe holds and moves your funds",
    arcenpay: "Non-custodial — you hold the keys",
  },
  {
    category: "Chargebacks",
    stripe: "Yes — disputes, holds, reversals",
    arcenpay: "None — cryptographically final",
  },
  {
    category: "AI agent payments",
    stripe: "Not supported",
    arcenpay: "Native x402 — agents pay autonomously",
  },
  {
    category: "Subscriptions",
    stripe: "Card-on-file, database records",
    arcenpay: "On-chain autopay, nullifier-protected",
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 bg-background flex flex-col items-center">
      <div className="max-w-[1000px] w-full mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <h2
            className={`text-4xl md:text-5xl lg:text-5xl font-display font-medium tracking-tight text-foreground transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Better subscription<br/>
            management, no extra cost
          </h2>
          <p
            className={`mt-6 text-sm text-muted-foreground max-w-xl mx-auto transition-all duration-700 delay-100 flex items-center justify-center gap-1 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Costs the same as <span className="underline underline-offset-4 cursor-pointer text-muted-foreground hover:text-foreground transition-colors">Stripe billing</span>. See how we compare with other providers:
          </p>
        </div>

        {/* Table Container */}
        <div
          className={`relative transition-all duration-700 delay-200 w-full overflow-hidden ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Header Row */}
          <div className="grid grid-cols-2 border-b border-foreground/10 border-dashed relative">
            <div className="flex items-center justify-center p-8 lg:p-12 border-r border-foreground/10 border-dashed">
              <span className="text-3xl font-bold tracking-tighter lowercase text-foreground">stripe</span>
            </div>
            <div className="flex items-center justify-center p-8 lg:p-12">
              <span className="text-3xl font-bold tracking-tighter lowercase text-foreground">arcenpay</span>
            </div>
          </div>

          {/* Rows */}
          <div className="flex flex-col">
            {comparisons.map((item, index) => {
              const isLast = index === comparisons.length - 1;
              const isHighlighted = isLast; // Glowing last row

              return (
                <div
                  key={item.category}
                  className={`grid grid-cols-2 relative group ${
                    !isLast ? "border-b border-foreground/10 border-dashed" : ""
                  }`}
                >
                  {isHighlighted && (
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-teal-500/20 opacity-100 pointer-events-none" />
                  )}

                  {/* Stripe Cell */}
                  <div className={`flex flex-col items-center justify-center text-center p-8 lg:p-10 border-r border-foreground/10 border-dashed relative z-10`}>
                    <div className="flex items-center justify-center gap-1.5 mb-4 opacity-60">
                      <span className="text-xs font-mono text-muted-foreground">{item.category}</span>
                      <Link2 className="w-3 h-3 text-muted-foreground" />
                    </div>
                    <span className={`text-base lg:text-lg font-medium tracking-tight ${isHighlighted ? 'text-white' : 'text-foreground/80'}`}>
                      {item.stripe}
                    </span>
                  </div>

                  {/* ArcenPay Cell */}
                  <div className={`flex flex-col items-center justify-center text-center p-8 lg:p-10 relative z-10`}>
                    <div className="flex items-center justify-center gap-1.5 mb-4 opacity-60">
                      <span className="text-xs font-mono text-muted-foreground">{item.category}</span>
                    </div>
                    <span className={`text-base lg:text-lg font-medium tracking-tight ${isHighlighted ? 'text-white' : 'text-foreground'}`}>
                      {item.arcenpay}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        <p className="mt-12 text-xs text-muted-foreground/40 text-center font-mono uppercase tracking-widest">
          Example above is for standard integration comparisons.
        </p>

      </div>
    </section>
  );
}
