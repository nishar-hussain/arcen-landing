"use client";

import { useEffect, useState, useRef } from "react";
import { Blocks, GripVertical, MousePointer2, Sparkles } from "lucide-react";

const sdkFeatures = [
  {
    icon: Blocks,
    title: "CheckoutModal & PricingTable",
    description: "Drop in wallet-native subscription checkout and plan comparison with one @arcenpay/react import.",
  },
  {
    icon: MousePointer2,
    title: "Visual Component Builder",
    description: "Reorder and configure subscription UI blocks in the dashboard — publish without hand-tuning layout code.",
  },
  {
    icon: Sparkles,
    title: "ArcenEmbed for iframeless embeds",
    description: "Embed pricing pages and checkout flows in any host app using ArcenEmbed with design token support.",
  },
];

const sdkTags = ["React", "Next.js", "wagmi v2", "Tailwind", "TypeScript"];

const pricingCards = [
  { name: "Developer", price: "Free", copy: "Testnet & Sepolia" },
  { name: "Growth", price: "Waitlist", copy: "Full SDK + webhooks" },
  { name: "Enterprise", price: "Custom", copy: "SLA + compliance" },
];

const dragTargets = [
  { left: "19%", top: "35%" },
  { left: "50%", top: "30%" },
  { left: "81%", top: "36%" },
];

export function SecuritySection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activePlan, setActivePlan] = useState(1);
  const [activeFeature, setActiveFeature] = useState(0);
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

  useEffect(() => {
    if (!isVisible) return;

    const planInterval = window.setInterval(() => {
      setActivePlan((current) => (current + 1) % pricingCards.length);
    }, 1900);

    const featureInterval = window.setInterval(() => {
      setActiveFeature((current) => (current + 1) % sdkFeatures.length);
    }, 2200);

    return () => {
      window.clearInterval(planInterval);
      window.clearInterval(featureInterval);
    };
  }, [isVisible]);

  return (
    <section id="security" ref={sectionRef} className="relative py-24 lg:py-32 bg-foreground/[0.02] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Components
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              Component builder
              <br />
              for subscription UX.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              Build subscription pricing pages with @arcenpay/react components. Configure
              layouts visually in the dashboard, then embed anywhere with ArcenEmbed — no
              iframes, full design token control.
            </p>

            {/* SDK Tags */}
            <div className="flex flex-wrap gap-3">
              {sdkTags.map((tag, index) => (
                <span
                  key={tag}
                  className={`px-4 py-2 border border-foreground/10 text-sm font-mono transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${index * 50 + 200}ms` }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Animated SDK Showcase */}
          <div
            className={`relative border border-foreground/10 bg-background/70 p-6 lg:p-8 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div
              className="absolute w-48 h-48 rounded-full bg-foreground/5 blur-3xl transition-all duration-700 pointer-events-none"
              style={{ left: dragTargets[activePlan].left, top: dragTargets[activePlan].top }}
            />

            <div className="relative z-10 grid lg:grid-cols-[260px,1fr] gap-6">
              <div className="grid gap-4">
                {sdkFeatures.map((feature, index) => (
                  <div
                    key={feature.title}
                    className={`p-4 border transition-all duration-500 ${
                      activeFeature === index
                        ? "border-foreground/35 bg-foreground/[0.03]"
                        : "border-foreground/10 bg-background/70"
                    } ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}`}
                    style={{ transitionDelay: `${index * 90}ms` }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 w-9 h-9 flex items-center justify-center border border-foreground/15 bg-background">
                        <feature.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-medium mb-1">{feature.title}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className={`relative border border-foreground/10 p-4 lg:p-5 bg-background/80 transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs font-mono text-muted-foreground">Subscription Canvas</p>
                  <span className="text-[11px] px-2 py-1 border border-foreground/15 text-muted-foreground">
                    drag and drop
                  </span>
                </div>

                <div className="grid md:grid-cols-3 gap-3 min-h-[190px]">
                  {pricingCards.map((plan, index) => (
                    <div
                      key={plan.name}
                      className={`border p-4 transition-all duration-500 ${
                        activePlan === index
                          ? "border-foreground/40 bg-foreground/[0.04] md:-translate-y-2"
                          : "border-foreground/10 bg-background/80"
                      }`}
                    >
                      <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">{plan.name}</p>
                      <p className="text-2xl font-display leading-none mb-3">{plan.price}</p>
                      <p className="text-xs text-muted-foreground">{plan.copy}</p>
                    </div>
                  ))}
                </div>

                <div
                  className="hidden md:flex absolute z-20 items-center gap-2 px-3 py-2 border border-foreground/20 bg-background/95 shadow-sm transition-all duration-700 ease-out"
                  style={{
                    left: dragTargets[activePlan].left,
                    top: dragTargets[activePlan].top,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <GripVertical className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-[11px] font-mono">checkout-modal.tsx</span>
                </div>

                <div className="mt-5 border border-foreground/10 bg-background/60 p-3">
                  <p className="text-[11px] font-mono text-muted-foreground mb-2">checkout-block.tsx</p>
                  <div className="space-y-2">
                    {pricingCards.map((plan, index) => (
                      <div key={plan.name} className="h-2 bg-foreground/8 overflow-hidden">
                        <div
                          className="h-full bg-foreground/30 transition-all duration-700"
                          style={{ width: `${activePlan === index ? 92 : 58 + index * 10}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
