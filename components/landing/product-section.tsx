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
  <div className="w-full max-w-[540px] rounded-xl border border-[#1f1f23] bg-[#0c0c0e] p-6 shadow-2xl relative z-10 transition-all duration-500">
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
  <div className="w-full max-w-[520px] rounded-xl border border-[#1f1f23] bg-[#0a0a0c] p-6 shadow-2xl relative z-10 transition-all duration-500">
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
  <div className="w-full max-w-[540px] rounded-xl border border-[#1f1f23] bg-[#0c0c0e] p-6 shadow-2xl relative z-10 transition-all duration-500">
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
    <div className="w-full max-w-[500px] rounded-xl border border-[#1f1f23] bg-[#0c0c0e] p-6 shadow-2xl relative z-10 transition-all duration-500 pb-10">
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
    title: "Subscriptions",
    description: "Launch monthly or annual plans with wallet-native renewal flows, plan entitlements, add-ons, and clear packaging for each tier.",
    hasLearnMore: true,
    panel: (
      <div className="w-full max-w-[580px] flex items-center gap-6 justify-center">
        {/* Professional Card */}
        <div className="w-[260px] rounded-xl border border-[#1f1f23] bg-[#0c0c0e] p-6 text-left mt-6 shadow-2xl">
          <h4 className="text-[17px] font-medium text-white tracking-tight">Professional</h4>
          <p className="mt-[2px] text-[13px] text-[#71717A]">For teams launching production billing</p>
          
          <div className="mt-6 flex items-baseline gap-[2px]">
            <span className="text-[32px] font-medium text-white leading-none">$285</span>
            <span className="text-[12px] text-[#71717A] ml-1">/mo</span>
          </div>

          <div className="mt-6 border-t border-dashed border-[#27272a] pt-6">
            <ul className="space-y-[14px]">
              {[
                { icon: Database, text: "50k metered requests included" },
                { icon: Users, text: "Up to 10 active seats" },
                { icon: Folder, text: "3 billing workspaces" },
                { icon: Hash, text: "Webhook alerts" },
                { icon: RefreshCw, text: "Usage and invoice history" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <li key={i} className="flex items-center gap-3">
                    <Icon className="h-3.5 w-3.5 text-[#52525b]" strokeWidth={2} />
                    <span className="text-[13px] text-[#A1A1AA]">{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Premium Card */}
        <div className="w-[280px] rounded-xl border border-[#27272a] bg-[#121214] p-6 text-left mb-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] relative z-10 transition-transform hover:-translate-y-1 duration-500">
          <h4 className="text-[17px] font-medium text-white tracking-tight">Premium</h4>
          <p className="mt-[2px] text-[13px] text-[#71717A]">For higher-volume products</p>
          
          <div className="mt-6 flex items-baseline gap-[2px]">
            <span className="text-[32px] font-medium text-white leading-none">$400</span>
            <span className="text-[12px] text-[#71717A] ml-1">/mo</span>
          </div>

          <div className="mt-6 border-t border-dashed border-[#27272a] pt-5">
            <div className="mb-4 text-[9px] font-mono uppercase tracking-[0.15em] text-[#52525b]">
              Everything in Professional, plus
            </div>
            <ul className="space-y-[14px]">
              {[
                { icon: Database, text: "Custom usage tiers" },
                { icon: Users, text: "Priority onboarding" },
                { icon: Folder, text: "Unlimited workspaces" },
                { icon: Headphones, text: "Dedicated support channel" },
                { icon: RefreshCw, text: "Automated reconciliation" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <li key={i} className="flex items-center gap-3">
                    <Icon className="h-3.5 w-3.5 text-[#52525b]" strokeWidth={2} />
                    <span className="text-[13px] text-[#A1A1AA]">{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "seat-based",
    title: "Seat-based billing",
    description: "Bill by active seats, workspace members, provisioned accounts, or team access. Keep upgrades, limits, and entitlement changes tied to the same billing state.",
    hasLearnMore: true,
    panel: <SeatPanel />,
  },
  {
    id: "payg",
    title: "Usage-based billing",
    description: "Meter what customers actually use, apply pricing rules during the billing period, and give teams visibility before the invoice closes.",
    hasLearnMore: true,
    panel: <PaygPanel />,
  },
  {
    id: "overages",
    title: "Overage billing",
    description: "Include usage in the base plan, then automatically bill extra volume once the allowance is used.",
    hasLearnMore: true,
    panel: <OveragesPanel />,
  },
  {
    id: "credits",
    title: "Prepaid credits",
    description: "Let customers fund usage upfront and draw down a balance across API calls, automation, or agent activity.",
    hasLearnMore: false,
    panel: <CreditBurndownPanel />,
  },
];

const LayerLogo = () => (
  <svg viewBox="0 0 40 40" width="32" height="32" fill="none" strokeWidth="1" className="text-white/10">
    <path d="M20 8 L32 14 L20 20 L8 14 Z" fill="currentColor" stroke="rgba(255,255,255,0.05)" />
    <path d="M20 16 L32 22 L20 28 L8 22 Z" fill="currentColor" stroke="rgba(255,255,255,0.05)" />
    <path d="M20 24 L32 30 L20 36 L8 30 Z" fill="currentColor" stroke="rgba(255,255,255,0.05)" />
  </svg>
);

export function ProductSection() {
  const [activeModel, setActiveModel] = useState(0);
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
    <section id="product" ref={sectionRef} className="relative bg-[#050506] py-24 text-white lg:py-32">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
        <div className="mb-20">
          <h2
            className={cn(
              "text-[2rem] md:text-[2.8rem] lg:text-[3.2rem] font-medium leading-[1.1] tracking-tight text-[rgb(0_0_255)] transition-all duration-700",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Billing models that grow with your product
            <br />
            from subscriptions to usage-based billing
          </h2>
          <p
            className={cn(
              "mt-5 max-w-2xl text-[15px] md:text-[16px] text-[#A1A1AA] transition-all duration-700 delay-100",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Subscriptions, credits, metered usage, and overages should not live in separate systems. ArcenPay gives teams one place to define plans, track usage, manage balances, and connect billing state to product access.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch gap-10 lg:gap-[70px]">
          
          {/* Left Navigation */}
          <div
            className={cn(
              "w-full lg:w-[300px] shrink-0 transition-all duration-700 delay-150 flex flex-col pt-8",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
            )}
          >
            <div className="flex flex-col gap-6 relative">
              {/* Highlight background box matching Image 2, 3 active states */}
              <div 
                className="absolute left-[-16px] right-[-16px] rounded-lg border border-white/10 bg-white/[0.02] transition-all duration-500 ease-in-out pointer-events-none hidden md:block"
                style={{
                  top: `${activeModel * 68}px`, // approximate height step
                  height: activeModel === 0 ? '60px' : activeModel === 3 ? '100px' : '90px', // adapts based on content, but tricky to perfectly sync without refs. We'll use a CSS based approach per-item instead below.
                  opacity: 0, 
                }}
              />

              {models.map((item, index) => {
                const active = index === activeModel;
                return (
                  <div key={item.id} className="flex flex-col relative w-full">
                    {active && (
                       <div className="absolute inset-[-12px] -right-4 rounded-lg border border-white/10 bg-white/[0.02] pointer-events-none animate-in fade-in zoom-in-[0.98] duration-[600ms] ease-out" />
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveModel(index)}
                      className="group flex flex-col items-start text-left transition-all z-10"
                    >
                      <div className="flex items-center gap-[18px]">
                        <span
                          className={cn(
                            "block w-[2px] h-[18px] transition-colors duration-500",
                            active ? "bg-[rgb(0_0_255)]" : "bg-[#27272a]"
                          )}
                        />
                        <span
                          className={cn(
                            "text-[15px] font-medium transition-colors duration-300",
                            active ? "text-white" : "text-[#71717A] group-hover:text-white/70"
                          )}
                        >
                          {item.title}
                        </span>
                      </div>
                    </button>
                    {active && (
                      <div className="pl-[36px] pr-4 mt-2 z-10 animate-in fade-in slide-in-from-top-2 duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]">
                        <p className="text-[13px] leading-[1.6] text-[#A1A1AA]">
                          {item.description}
                          {item.hasLearnMore && (
                              <span className="text-[rgb(0_0_255)] ml-1 cursor-pointer hover:underline transition-colors">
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

            <div className="mt-14 pl-[36px] z-10">
              <button className="flex items-center gap-2 rounded-md bg-[#18181A] px-4 py-2 border border-white/5 text-[13px] text-white hover:bg-[#27272A] transition-colors">
                See pricing and metering
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </button>
            </div>
          </div>

          {/* Right Schematic Container */}
          <div
            className={cn(
              "flex-1 overflow-hidden rounded-xl border border-[#1f1f23] bg-[#0A0A0A] shadow-2xl transition-all duration-700 delay-200 min-h-[500px]",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
            )}
          >
            <div className="flex h-full min-h-[500px]">
              
              {/* Left Strip (Toolbar) */}
              <div className="w-[72px] shrink-0 border-r border-[#1f1f23] bg-[#0c0c0c] flex flex-col items-center py-6">
                <LayerLogo />
                <div className="mt-14 flex flex-col gap-3">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div 
                      key={i}
                      className={cn(
                        "h-[3px] rounded-full transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                        activeModel === i ? "bg-[rgb(0_0_255)] w-9" : "bg-[#1f1f23] hover:bg-[#3f3f46] w-7"
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* Cards Area */}
              <div className="flex-1 relative flex items-center justify-center p-8 bg-[#09090b]">
                 {/* Re-mount component trick to trigger animations on tab switch */}
                 <div key={activeModel} className="w-full flex justify-center animate-in fade-in slide-in-from-bottom-[8px] zoom-in-[0.98] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)]">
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
