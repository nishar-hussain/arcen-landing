"use client";

import { useEffect, useState, useRef, useMemo } from "react";

const stackLayers = [
  {
    name: "EVM Mainnets",
    role: "Settlement Layer",
    status: "Active",
    detail: "Live finality on Stellar, Ethereum, and supported chains",
  },
  {
    name: "EVM Testnets",
    role: "Pre-production",
    status: "Active",
    detail: "Isolated staging before any mainnet deployment",
  },
  {
    name: "Agent Transaction Queue",
    role: "Async Workers",
    status: "Durable",
    detail: "Reliable delivery for AI invoices, webhooks, and retries",
  },
  {
    name: "Decentralized State Indexer",
    role: "Real-Time Reads",
    status: "Primary",
    detail: "Millisecond data access for subscriptions and AI payment limits",
  },
  {
    name: "Multi-Node RPC Network",
    role: "Direct Chain",
    status: "Fallback",
    detail: "Automatic failover ensuring zero transaction downtime",
  },
  {
    name: "Global Edge Compute",
    role: "Verification Node",
    status: "Auto-scale",
    detail: "Low-latency verify & settle endpoints, globally distributed",
  },
];

export function InfrastructureSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeLocation, setActiveLocation] = useState(0);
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
    const interval = setInterval(() => {
      setActiveLocation((prev) => (prev + 1) % stackLayers.length);
    }, 3000); // 3 seconds for better viewing experience
    return () => clearInterval(interval);
  }, []);

  // Compute stats animation delays
  const stats = useMemo(() => [
    { value: "99.99%", label: "Settlement uptime" },
    { value: "<50ms", label: "x402 verification" },
    { value: "0", label: "Unresolved audit findings" },
  ], []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Infrastructure
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              Payment infra.
              <br />
              <span className="text-muted-foreground italic">Production-grade.</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              Global edge compute, durable agent transaction queues, and
              decentralized real-time indexing with highly available multi-node RPC fallback.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                  style={{ transitionDelay: `${i * 150 + 300}ms` }}
                >
                  <div className="text-4xl lg:text-5xl font-display mb-2 text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Edge Network Card */}
          <div
            className={`transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
          >
            <div className="relative group overflow-hidden border border-foreground/10 bg-background/50 backdrop-blur-md shadow-2xl rounded-sm">
              {/* Scanline Effect */}
              <div className="absolute inset-0 pointer-events-none z-20">
                <div className="absolute inset-x-0 top-0 h-[2px] bg-foreground/5 animate-[scan_4s_linear_infinite]" />
              </div>

              {/* Header */}
              <div className="px-6 py-4 border-b border-foreground/10 flex items-center justify-between relative z-10">
                <span className="text-sm font-mono text-muted-foreground tracking-widest">EDGE_NETWORK // v2.4.0</span>
                <span className="flex items-center gap-2 text-xs font-mono text-green-500">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  ALL_SYSTEMS_OPERATIONAL
                </span>
              </div>

              {/* Stack layers */}
              <div className="relative">
                {stackLayers.map((layer, index) => {
                  const isActive = activeLocation === index;
                  return (
                    <div
                      key={layer.name}
                      className={`relative px-6 py-5 border-b border-foreground/5 last:border-b-0 transition-all duration-700 ${isActive ? "bg-foreground/[0.04]" : "hover:bg-foreground/[0.02]"
                        } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                      style={{ transitionDelay: isVisible ? `${index * 100 + 400}ms` : '0ms' }}
                    >
                      {/* Active Indicator Bar */}
                      <div
                        className={`absolute left-0 top-0 bottom-0 w-[3px] bg-foreground transition-all duration-500 origin-top shadow-[0_0_15px_rgba(var(--foreground),0.5)] ${isActive ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
                          }`}
                      />

                      {/* Content */}
                      <div className="flex items-start justify-between gap-4 relative z-10">
                        <div className="flex items-start gap-4">
                          <div className="mt-1.5 relative flex items-center justify-center shrink-0">
                            {isActive && (
                              <span className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-foreground opacity-20"></span>
                            )}
                            <span
                              className={`w-2 h-2 rounded-full transition-all duration-500 ${isActive ? "bg-foreground scale-125" : "bg-foreground/20 scale-100"
                                }`}
                            />
                          </div>
                          <div className={`transition-all duration-500 ${isActive ? "translate-x-1" : "translate-x-0"}`}>
                            <div className={`font-medium transition-colors duration-500 ${isActive ? "text-foreground" : "text-foreground/70"}`}>
                              {layer.name}
                            </div>
                            <div className="text-[11px] text-muted-foreground/50 font-mono mt-1 leading-relaxed max-w-[320px] uppercase tracking-tighter">
                              {layer.detail}
                            </div>
                          </div>
                        </div>

                        {/* Status/Role with data-flow mockup */}
                        <div className={`text-right shrink-0 transition-all duration-500 ${isActive ? "-translate-x-1" : "translate-x-0"}`}>
                          <div className={`font-mono text-sm transition-colors duration-500 ${isActive ? "text-foreground" : "text-muted-foreground/60"}`}>
                            {layer.status}
                          </div>
                          <div className="text-[10px] text-muted-foreground/40 mt-1 uppercase tracking-widest">{layer.role}</div>
                        </div>
                      </div>

                      {/* Data Flow "Particles" (Active only) */}
                      {isActive && (
                        <div className="absolute inset-x-0 bottom-0 h-[1px] overflow-hidden pointer-events-none">
                          <div className="absolute inset-0 flex space-x-24 animate-[data-flow_2s_linear_infinite]">
                            {[...Array(10)].map((_, i) => (
                              <div key={i} className="h-full w-32 bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              
              {/* Footer / Info */}
              <div className="px-6 py-3 bg-foreground/[0.02] border-t border-foreground/5 flex justify-between items-center text-[10px] font-mono text-muted-foreground/30">
                <span>LATENCY // 12ms avg</span>
                <span>PACKET_LOSS // 0.00%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes scan {
          from { transform: translateY(-100%); }
          to { transform: translateY(500px); }
        }
        @keyframes data-flow {
          from { transform: translateX(-100%); }
          to { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
}
