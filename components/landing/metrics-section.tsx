"use client";

import { useEffect, useState, useRef } from "react";

const commitments = [
  {
    value: "99.99%",
    label: "Settlement uptime SLA",
    note: "Guaranteed across supported EVM mainnets",
  },
  {
    value: "<50ms",
    label: "x402 verification",
    note: "Facilitator response target",
  },
  {
    value: "0",
    label: "Unresolved critical findings",
    note: "GA gate — external security audit",
  },
  {
    value: "7",
    label: "Deployed contracts",
    note: "Live on Sepolia — PlanFactory, SessionVault, SubscriptionRegistry & more",
  },
];

export function MetricsSection() {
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
    <section id="studio" ref={sectionRef} className="relative py-24 lg:py-32 border-y border-foreground/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-24">
          <div>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Commitments
            </span>
            <h2
              className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Payments you
              <br />
              can measure.
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            Production targets
          </div>
        </div>

        {/* Commitments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-foreground/10">
          {commitments.map((item, index) => (
            <div
              key={item.label}
              className={`bg-background p-8 lg:p-12 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-6xl lg:text-8xl font-display tracking-tight mb-4">
                {item.value}
              </div>
              <div className="text-lg text-muted-foreground mb-1">{item.label}</div>
              <div className="text-sm text-muted-foreground/60 font-mono">{item.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
