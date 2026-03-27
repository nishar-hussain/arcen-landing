"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const features = [
  {
    id: "subscriptions",
    title: "SUBSCRIPTIONS",
    description: "Create plans on-chain via PlanFactory. Set USDC pricing & billing intervals securely.",
  },
  {
    id: "metering",
    title: "METERING",
    description: "Monitor AI agent sessions, x402 settlements, & Groth16 proof submissions.",
  },
  {
    id: "analytics",
    title: "ANALYTICS",
    description: "Track active subscribers, MRR, and view real-time expiry timestamps.",
  },
  {
    id: "webhooks",
    title: "WEBHOOKS",
    description: "Subscribe to SubscriptionMinted and 8+ other immutable on-chain events.",
  },
];

export function ProductSection() {
  const [activeFeature, setActiveFeature] = useState(0);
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
    <section
      id="product"
      ref={sectionRef}
      className="bg-white text-[#0A0A0A] py-24 lg:py-40 relative overflow-hidden font-sans"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-20 lg:gap-32 items-center">
        {/* Left Side: Content */}
        <div
          className={cn(
            "flex-1 z-10 space-y-16 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <div className="space-y-6">
            <span className="text-[10px] tracking-widest text-[#666666] font-mono uppercase">
              Billing Pipeline
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium tracking-tight leading-[1.1] text-[#0A0A0A]">
              Event to revenue.
              <br />
              <span className="text-[#888888]">End-to-end.</span>
            </h2>
            <p className="text-lg sm:text-xl text-[#666666] max-w-xl leading-relaxed">
              Arcenpay connects directly to on-chain state via The Graph. Every number you see is read from immutable contract events, not a database.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12 lg:max-w-2xl">
            {features.map((feature, idx) => {
              const isActive = activeFeature === idx;
              return (
                <div
                  key={feature.id}
                  className={cn(
                    "cursor-pointer group flex flex-col gap-3 transition-all duration-300",
                    isActive ? "opacity-100" : "opacity-50 hover:opacity-80"
                  )}
                  onMouseEnter={() => setActiveFeature(idx)}
                >
                  <span
                    className={cn(
                      "text-xs font-mono font-medium tracking-wider uppercase transition-colors relative w-fit",
                      isActive ? "text-[#3B82F6]" : "text-[#0A0A0A] group-hover:text-[#0A0A0A]"
                    )}
                  >
                    {feature.title}
                    {isActive && (
                      <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-1 bg-[#3B82F6] rounded-full" />
                    )}
                  </span>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: 3D Stack Visualization */}
        <div
          className={cn(
            "flex-1 relative w-full h-[400px] sm:h-[500px] lg:h-[600px] transition-all duration-1000 delay-300 flex items-center justify-center lg:justify-end",
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
          )}
        >
          <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center">
            
            {/* The 3D container */}
            <div className="relative w-full h-full [transform-style:preserve-3d] [transform:rotateX(60deg)_rotateZ(-45deg)] z-10 transition-transform duration-1000">
              {features.map((feature, idx) => {
                const isActive = activeFeature === idx;
                const offsetZ = (3 - idx) * 45; 
                
                return (
                  <div
                    key={feature.id}
                    className={cn(
                      "absolute inset-0 border bg-white/80 backdrop-blur-sm rounded-2xl transition-all duration-700 ease-out cursor-pointer",
                      isActive
                        ? "border-[#3B82F6] shadow-[0_10px_40px_rgba(59,130,246,0.15)] bg-blue-50/50"
                        : "border-[#E5E5E5] hover:border-[#CCCCCC] shadow-sm"
                    )}
                    style={{
                      transform: `translateZ(${offsetZ}px) ${isActive ? "translateY(-10px) translateX(-10px)" : ""}`,
                    }}
                    onMouseEnter={() => setActiveFeature(idx)}
                  >
                    {/* Decorative dots pattern on surface (lighter theme) */}
                    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "20px 20px" }} />

                    {/* Inner mock content just to give it life when active */}
                    <div className={cn("absolute inset-0 p-6 flex flex-col gap-4 transition-all duration-500", isActive ? "opacity-100" : "opacity-0")}>
                        <div className="w-1/3 h-2 bg-[#3B82F6]/60 rounded-full" />
                        <div className="w-1/2 h-2 bg-gray-200 rounded-full" />
                        <div className="mt-8 grid grid-cols-2 gap-4">
                           <div className="h-4 bg-gray-100 rounded" />
                           <div className="h-4 bg-blue-50 rounded" />
                        </div>
                        <div className="w-full h-20 bg-white rounded-lg border border-[#3B82F6]/20 mt-auto flex items-center justify-center shadow-[0_2px_10px_rgba(59,130,246,0.1)]">
                           <span className="text-[#3B82F6] font-mono text-xs tracking-wider font-semibold">{feature.title}</span>
                        </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* The right-side text labels pointing to layers (hidden on mobile to save space) */}
            <div className="absolute -right-12 sm:-right-24 lg:-right-8 xl:-right-16 top-1/2 -translate-y-1/2 flex-col gap-[28px] hidden md:flex z-20">
               {features.map((f, idx) => (
                  <div key={`label-${idx}`} 
                     className={cn(
                        "text-[10px] sm:text-xs font-mono tracking-widest flex items-center gap-4 transition-all duration-500", 
                        activeFeature === idx 
                           ? "text-[#3B82F6] opacity-100 translate-x-0 font-medium" 
                           : "text-[#888888] opacity-60 hover:opacity-100 -translate-x-2 cursor-pointer"
                     )}
                     onMouseEnter={() => setActiveFeature(idx)}
                  >
                     <div className={cn("w-6 sm:w-16 h-[1px] transition-colors duration-500", activeFeature === idx ? "bg-[#3B82F6]" : "bg-[#E5E5E5]")} />
                     {f.title}
                  </div>
               ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
