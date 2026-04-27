"use client";

import { ArrowUpRight, Database, Folder, Hash, Headphones, RefreshCw, Users, Monitor } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Model = {
  id: string;
  title: string;
  description: string;
  hasLearnMore?: boolean;
  panel: React.ReactNode;
};

// -- Animations --

const AnimatedProgressBar = ({ width, colorClass = "bg-[rgb(0_0_255)]", delay = 150 }: { width: string; colorClass?: string; delay?: number }) => {
  const [currentWidth, setCurrentWidth] = useState("0%");
  
  useEffect(() => {
    setCurrentWidth("0%");
    const timeout = setTimeout(() => {
      setCurrentWidth(width);
    }, delay);
    return () => clearTimeout(timeout);
  }, [width, delay]);

  return (
    <div
      className={cn("h-full rounded-full transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]", colorClass)}
      style={{ width: currentWidth }}
    />
  );
};

// -- Panels --

const SeatPanel = () => (
  <div className="w-full max-w-[540px] rounded-xl border border-[#1f1f23] bg-black p-6 shadow-2xl relative z-10 transition-all duration-500">
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#18181b] border border-[#27272a] text-[#52525b]">
        <Monitor className="h-5 w-5" />
      </div>
      <div className="flex-1">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="text-[17px] font-medium text-white tracking-tight">Seats</h4>
            <p className="mt-[2px] text-[13px] text-[#71717A]">Manage workspace access and team limits from one place.</p>
          </div>
          <div className="text-right">
            <div className="text-[14px] font-medium text-white">24 seats purchased</div>
            <div className="text-[12px] text-[#71717A]">18 active seats</div>
          </div>
        </div>
        <div className="mt-5 flex items-center gap-4">
          <div className="h-[4px] flex-1 overflow-hidden rounded-full bg-[#27272a]">
            <AnimatedProgressBar width="75%" />
          </div>
          <span className="text-[12px] font-mono text-[#71717A]">6 available</span>
          <button className="rounded-md border border-[#27272a] bg-[#18181b] px-3 py-1.5 text-[11px] font-medium text-[#71717a] transition-colors hover:bg-[#27272a] hover:text-white">
            Add Seats
          </button>
        </div>
      </div>
    </div>
  </div>
);

const PaygPanel = () => (
  <div className="w-full max-w-[520px] rounded-xl border border-[#1f1f23] bg-black p-6 shadow-2xl relative z-10 transition-all duration-500">
    <div className="flex items-center justify-between border-b border-[#1f1f23] pb-5">
      <div>
        <h4 className="text-[17px] font-medium text-white tracking-tight">Usage this cycle</h4>
        <p className="mt-[2px] text-[13px] text-[#71717a]">Live metering for the current billing period.</p>
      </div>
      <button className="rounded-md bg-[#1f1f23] hover:bg-[#27272a] px-4 py-2 text-[13px] font-medium text-white transition-colors">
        Set spend limit
      </button>
    </div>
    
    <div className="mt-6 flex flex-col gap-6">
      <div>
        <h4 className="text-[14px] font-medium text-white">API requests</h4>
        <p className="text-[13px] text-[#71717a] mt-0.5">Metered in real time and rolled into the current invoice.</p>
        <div className="mt-3 flex items-center gap-4">
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#27272a]">
            <AnimatedProgressBar width="62%" delay={200} />
          </div>
          <span className="text-[11px] font-mono text-[#a1a1aa]">$428</span>
        </div>
      </div>
      <div>
        <h4 className="text-[14px] font-medium text-white">Agent actions</h4>
        <p className="text-[13px] text-[#71717a] mt-0.5">Higher-cost automated workflows can use their own pricing rule.</p>
        <div className="mt-3 flex items-center gap-4">
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#27272a]">
            <AnimatedProgressBar width="34%" colorClass="bg-[#52525b]" delay={400} />
          </div>
          <span className="text-[11px] font-mono text-[#71717a]">$96</span>
        </div>
      </div>
    </div>
  </div>
);

const OveragesPanel = () => (
  <div className="w-full max-w-[540px] rounded-xl border border-[#1f1f23] bg-black p-6 shadow-2xl relative z-10 transition-all duration-500">
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#18181b] border border-[#27272a] text-[#52525b]">
        <Database className="h-5 w-5" />
      </div>
      <div className="flex-1">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="text-[17px] font-medium text-white tracking-tight">Included usage</h4>
            <p className="mt-[2px] text-[13px] text-[#71717A]">Base plan volume is tracked first. Overage pricing starts only after the included limit is crossed.</p>
          </div>
          <div className="text-right">
            <div className="text-[13px] font-medium text-white">82k <span className="text-[#a1a1aa] font-normal">events processed</span></div>
            <div className="text-[12px] text-[#52525b] mt-0.5">80k included, 2k overage</div>
          </div>
        </div>
        <div className="mt-5 flex items-center gap-4">
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#27272a]">
            <AnimatedProgressBar width="100%" />
          </div>
          <span className="text-[11px] font-mono text-[#52525b]">102.5%</span>
        </div>
      </div>
    </div>
  </div>
);

const CreditBurndownPanel = () => {
  const [drawOffset, setDrawOffset] = useState(600);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    setDrawOffset(600);
    setShowTooltip(false);
    
    // Start drawing the line
    const timer1 = setTimeout(() => {
      setDrawOffset(0);
    }, 500);
    
    // Show tooltip and dot after line is drawn
    const timer2 = setTimeout(() => {
      setShowTooltip(true);
    }, 4200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="w-full max-w-[500px] rounded-xl border border-[#1f1f23] bg-black p-6 shadow-2xl relative z-10 transition-all duration-500 pb-10">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h4 className="text-[17px] font-medium text-white tracking-tight">Prepaid balance</h4>
        </div>
        <div className="text-right">
          <div className="text-[13px] font-medium text-white">12,500 <span className="font-normal text-[#71717a]">credits remaining</span></div>
          <div className="text-[12px] text-[#52525b] mt-0.5">Top-up trigger below 2,000</div>
        </div>
      </div>
      
      {/* Graph Area */}
      <div className="relative h-[120px] w-full flex items-end ml-[12px] mt-6">
        {/* Y-axis ticks */}
        <div className="absolute left-[-12px] top-0 bottom-0 flex flex-col justify-between py-1">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="w-1.5 h-[1px] bg-[#27272a]" />
          ))}
        </div>
        
        {/* SVG Graph line */}
        <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute left-0 right-0 bottom-0 w-[calc(100%-12px)] h-full overflow-visible">
          <path 
            d="M 10 20 L 80 50 C 100 60, 110 80, 130 80 L 210 80" 
            fill="none" 
            stroke="url(#blue-gradient)" 
            strokeWidth="2" 
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={600}
            strokeDashoffset={drawOffset}
            className="transition-all duration-[4200ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
          />
          <path 
            d="M 210 80 C 230 80, 240 100, 260 110 L 380 110" 
            fill="none" 
            stroke="#27272a" 
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="blue-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
               <stop offset="0%" stopColor="rgb(0 0 255)" />
               <stop offset="100%" stopColor="rgb(0 0 255)" />
            </linearGradient>
          </defs>
          <circle 
            cx="210" 
            cy="80" 
            r="3" 
            fill="rgb(0 0 255)" 
            className={cn("transition-all duration-[1600ms] ease-out origin-center", showTooltip ? "opacity-100 scale-100" : "opacity-0 scale-50")}
            style={{ transformOrigin: "210px 80px" }}
          />
        </svg>

        {/* Tooltip */}
        <div className={cn(
          "absolute top-[35px] left-[150px] rounded-[6px] border border-[#27272a] bg-[#121214] px-3 py-2 shadow-2xl transition-all duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
          showTooltip ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
        )}>
           <div className="flex items-center gap-1.5 mb-1">
             <div className="w-1.5 h-1.5 rounded-full bg-[rgb(0_0_255)]" />
             <span className="text-[12px] font-medium text-white leading-none">8,400 credits used</span>
           </div>
           <div className="text-[10px] text-[#71717a] ml-3">This billing period</div>
        </div>
      </div>
    </div>
  );
};

const models: Model[] = [
  {
    id: "flat-fee",
    title: "Flat fee subscription",
    description: "Create wallet-native plans with recurring renewals, entitlement rules, add-ons, and usage allowances tied to each tier.",
    hasLearnMore: true,
    panel: (
      <div className="w-full max-w-[620px] flex items-start gap-0 justify-center relative">
        {/* Ambient glow behind primary card */}
        <div className="absolute left-[40px] top-[60px] w-[250px] h-[250px] bg-[radial-gradient(circle,rgba(255,255,255,0.025),transparent_60%)] pointer-events-none" />

        {/* Professional Card — PRIMARY FOCUS */}
        <div className="w-[280px] relative z-20 mt-12 transition-all duration-500 hover:scale-[1.01]">
          {/* Glassmorphic border glow */}
          <div className="absolute -inset-[1px] rounded-[12px] bg-gradient-to-b from-white/[0.12] via-white/[0.04] to-transparent" />
          <div className="relative rounded-[12px] bg-black/80 backdrop-blur-md px-7 py-8 text-left shadow-[0_24px_80px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)]">
            <h4 className="text-[22px] font-medium text-white tracking-tight">Professional</h4>
            <p className="mt-1.5 text-[13px] text-[#808090] font-medium">Perfect for scaling teams</p>
            
            <div className="mt-8 flex items-baseline">
              <span className="text-[18px] font-medium text-white/60 leading-none mr-[2px]">$</span>
              <span className="text-[52px] font-semibold text-white leading-none tracking-[-0.04em] drop-shadow-sm">285</span>
              <span className="text-[13px] text-[#55556a] ml-1 font-medium">/mo</span>
            </div>

            <div className="mt-8 pt-7 border-t border-dashed border-white/[0.08]">
              <ul className="space-y-[18px]">
                {[
                  { icon: Database, text: "10 Queries per month" },
                  { icon: Users, text: "5 Seats" },
                  { icon: Folder, text: "5 Project" },
                  { icon: Hash, text: "Slack Integration" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <li key={i} className="flex items-center gap-3">
                      <Icon className="h-[15px] w-[15px] text-[#606075] shrink-0" strokeWidth={1.5} />
                      <span className="text-[13px] font-medium text-[#9a9aaa]">{item.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Premium Card — DE-EMPHASIZED with fade */}
        <div className="w-[290px] relative z-10 -ml-2 mt-4" style={{ opacity: 0.35, filter: 'brightness(0.7) blur(0.5px)' }}>
          {/* Soft glassmorphic border */}
          <div className="absolute -inset-[1px] rounded-[12px] bg-gradient-to-b from-white/[0.06] via-white/[0.01] to-transparent" />
          <div className="relative rounded-[12px] bg-black/40 backdrop-blur-sm px-7 py-8 text-left shadow-[0_10px_40px_-20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.02)]">
            <h4 className="text-[22px] font-medium text-white tracking-tight">Premium</h4>
            <p className="mt-1.5 text-[13px] text-[#606070] font-medium">Get the most out of Billy</p>
            
            <div className="mt-8 flex items-baseline">
              <span className="text-[18px] font-medium text-white/50 leading-none mr-[2px]">$</span>
              <span className="text-[52px] font-semibold text-white leading-none tracking-[-0.04em]">400</span>
              <span className="text-[13px] text-[#45455a] ml-1 font-medium">/mo</span>
            </div>

            <div className="mt-8 pt-6 border-t border-dashed border-white/[0.04]">
              <div className="mb-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#505065] whitespace-nowrap">
                Everything in Professional, plus
              </div>
              <ul className="space-y-[18px]">
                {[
                  { icon: Database, text: "Unlimited Queries" },
                  { icon: Users, text: "10 Seats" },
                  { icon: Folder, text: "Unlimited Project" },
                  { icon: Headphones, text: "24/7 Support" },
                  { icon: RefreshCw, text: "Auto-syncing" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <li key={i} className="flex items-center gap-3">
                      <Icon className="h-[15px] w-[15px] text-[#45455a] shrink-0" strokeWidth={1.5} />
                      <span className="text-[13px] font-medium text-[#7a7a8a]">{item.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "seat-based",
    title: "Seat-based billing",
    description: "Charge by active seats or provisioned accounts, with upgrades and true-ups reflected in access state.",
    hasLearnMore: true,
    panel: <SeatPanel />,
  },
  {
    id: "payg",
    title: "Usage-based billing",
    description: "Meter API calls, agent actions, or product events and roll usage into the current billing period.",
    hasLearnMore: true,
    panel: <PaygPanel />,
  },
  {
    id: "overages",
    title: "Overage billing",
    description: "Set included usage per plan, then charge extra volume only after customers cross their allowance.",
    hasLearnMore: true,
    panel: <OveragesPanel />,
  },
  {
    id: "credits",
    title: "Prepaid credits",
    description: "Let customers prepay for usage and draw down credits across APIs, automation, and agent workflows.",
    hasLearnMore: false,
    panel: <CreditBurndownPanel />,
  },
];

const LayerLogo = () => (
  <svg viewBox="0 0 40 40" width="34" height="34" fill="none" strokeWidth="1" className="text-white/[0.12]">
    <path d="M20 8 L32 14 L20 20 L8 14 Z" fill="currentColor" stroke="rgba(255,255,255,0.04)" />
    <path d="M20 16 L32 22 L20 28 L8 22 Z" fill="currentColor" stroke="rgba(255,255,255,0.04)" />
    <path d="M20 24 L32 30 L20 36 L8 30 Z" fill="currentColor" stroke="rgba(255,255,255,0.04)" />
  </svg>
);

export function ProductSection() {
  const [activeModel, setActiveModel] = useState(0);
  const [previousModel, setPreviousModel] = useState<number | null>(null);
  const [transitionDirection, setTransitionDirection] = useState(1);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const transitionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    return () => {
      if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
    };
  }, []);

  const handleModelChange = (index: number) => {
    if (index === activeModel) return;

    if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);

    setPreviousModel(activeModel);
    setTransitionDirection(index > activeModel ? 1 : -1);
    setActiveModel(index);

    transitionTimeoutRef.current = setTimeout(() => {
      setPreviousModel(null);
      transitionTimeoutRef.current = null;
    }, 720);
  };

  return (
    <section id="product" ref={sectionRef} className="relative overflow-hidden bg-black py-24 text-white lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,0,255,0.08),transparent_26%)]" />
      <div className="mx-auto max-w-[1380px] px-8 lg:px-16">
        <div className="mb-16 lg:mb-20">
          <h2
            className={cn(
              "max-w-[980px] text-[3.2rem] font-medium leading-[0.94] tracking-[-0.05em] text-[rgb(76,108,255)] md:text-[4.6rem] lg:text-[5.2rem] transition-all duration-700",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Turn on any pricing model especially usage-based
          </h2>
          <p
            className={cn(
              "mt-7 max-w-3xl text-[17px] md:text-[18px] text-[#b6b6bf] transition-all duration-700 delay-100",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Launch the pricing model that works for you, then iterate without changing any code.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch gap-10 lg:gap-[88px]">
          
          {/* Left Navigation */}
          <div
            className={cn(
              "w-full lg:w-[360px] shrink-0 transition-all duration-700 delay-150 flex flex-col pt-10",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
            )}
          >
            <div className="flex flex-col gap-6 relative">
              {models.map((item, index) => {
                const active = index === activeModel;
                return (
                  <div key={item.id} className="flex flex-col relative w-full">
                    <button
                      type="button"
                      onClick={() => handleModelChange(index)}
                      className="group flex flex-col items-start text-left transition-all z-10"
                    >
                      <div className="flex items-center gap-[20px]">
                        <span
                          className={cn(
                            "block h-[24px] w-[4px] transition-colors duration-500",
                            active ? "bg-[rgb(76,108,255)]" : "bg-[#23232b]"
                          )}
                        />
                        <span
                          className={cn(
                            "text-[17px] font-medium transition-colors duration-300",
                            active ? "text-white" : "text-[#7b7b88] group-hover:text-white/70"
                          )}
                        >
                          {item.title}
                        </span>
                      </div>
                    </button>
                    {active && (
                      <div className="pl-[40px] pr-5 mt-4 z-10 animate-in fade-in slide-in-from-top-2 duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]">
                        <p className="max-w-[25ch] text-[14px] leading-[1.7] text-[#8f90a0]">
                          {item.description}
                          {item.hasLearnMore && (
                              <span className="text-[rgb(76,108,255)] ml-1 cursor-pointer hover:underline transition-colors">
                                Learn more.
                              </span>
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-14 pl-[32px] z-10">
              <button className="flex items-center gap-2 rounded-[10px] border border-[#2a2a31] bg-[#16171b] px-5 py-3 text-[14px] text-[#f3f3f5] transition-colors hover:bg-[#1d1e23]">
                View Pricing & Metering
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </button>
            </div>
          </div>

          {/* Right Schematic Container */}
          <div
            className={cn(
              "flex-1 overflow-hidden rounded-[14px] border border-white/[0.04] bg-black shadow-[0_24px_90px_-30px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.02)] transition-all duration-700 delay-200 min-h-[500px]",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
            )}
          >
            <div className="flex h-full min-h-[500px]">
              
              {/* Left Strip (Toolbar) — gradient fading lines */}
              <div className="w-[86px] shrink-0 border-r border-white/[0.02] bg-black flex flex-col items-center py-8">
                <LayerLogo />
                <div className="mt-14 flex flex-col gap-5">
                  {[0, 1, 2, 3, 4].map((i) => {
                    const fadeOpacity = [1, 0.6, 0.3, 0.15, 0.05][i];
                    return (
                      <div 
                        key={i}
                        className={cn(
                          "rounded-full transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                          activeModel === i ? "bg-white/90 h-[3px] w-9 shadow-[0_0_12px_rgba(255,255,255,0.4)]" : "bg-white/20 h-[3px] w-9"
                        )}
                        style={{ opacity: activeModel === i ? 1 : fadeOpacity }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Cards Area */}
              <div className="flex-1 relative flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.025),transparent_50%)]">
                {previousModel !== null && (
                  <div
                    key={`prev-${previousModel}`}
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-8 flex items-center justify-center pointer-events-none animate-out fade-out zoom-out-[0.985] duration-[720ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                      transitionDirection > 0
                        ? "slide-out-to-top-12"
                        : "slide-out-to-bottom-12"
                    )}
                  >
                    {models[previousModel].panel}
                  </div>
                )}

                <div
                  key={activeModel}
                  className={cn(
                    "relative z-10 w-full flex justify-center animate-in fade-in zoom-in-[0.985] duration-[720ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                    transitionDirection > 0 ? "slide-in-from-bottom-12" : "slide-in-from-top-12"
                  )}
                >
                  {models[activeModel].panel}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
