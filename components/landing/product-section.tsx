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

const useCountUp = (target: number, duration: number, start: boolean) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) {
      setCount(0);
      return;
    }

    let startTime: number | null = null;
    let rafId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo for a satisfying deceleration
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration, start]);

  return count;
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

const OveragesPanel = () => {
  const [barWidth, setBarWidth] = useState(0);

  useEffect(() => {
    setBarWidth(0);
    const t = setTimeout(() => setBarWidth(134), 200);
    return () => clearTimeout(t);
  }, []);

  // 10k limit, 13.4k used → 74.6% is within limit (blue), 25.4% is overage (red)
  const limitPercent = 74.6;

  return (
    <div className="w-full max-w-[560px] rounded-xl border border-[#1f1f23] bg-black shadow-2xl relative z-10 transition-all duration-500 overflow-hidden">
      <div className="px-6 py-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#18181b] border border-[#27272a] text-[#52525b]">
            <Database className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-[22px] font-semibold text-white tracking-tight">Queries</h4>
                <p className="mt-[2px] text-[13px] text-[#71717A]">API calls of Billy.ai</p>
              </div>
              <div className="text-right">
                <div className="text-[16px] font-semibold text-white"><span className="text-[rgb(76,108,255)]">13.4k</span> queries used</div>
                <div className="text-[13px] text-[#71717a] mt-0.5">limit of 10k</div>
              </div>
            </div>
          </div>
        </div>

        {/* Blue + Red overage bar */}
        <div className="mt-5 relative">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#1a1a1f]">
            <div
              className="h-full rounded-full flex transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${barWidth}%` }}
            >
              <div className="h-full rounded-l-full bg-[rgb(76,108,255)]" style={{ width: `${limitPercent}%` }} />
              <div className="h-full rounded-r-full bg-[#ef4444]" style={{ width: `${100 - limitPercent}%` }} />
            </div>
          </div>
          <div className="mt-2 flex justify-end">
            <span className="text-[11px] font-mono text-[#71717a]">13.4k of 10k</span>
          </div>
        </div>
      </div>

      {/* Footer with overage fee */}
      <div className="border-t border-[#1f1f23] px-6 py-4 flex items-center justify-between">
        <span className="text-[13px] text-[#71717a]">Overage fee: $2.50 per 1k queries</span>
        <span className="text-[13px] font-medium"><span className="text-[#ef4444]">3,240 over limit</span> <span className="text-[#52525b]">·</span> <span className="text-[#ef4444]">$8.50</span></span>
      </div>
    </div>
  );
};

const CreditBurndownPanel = () => {
  const [drawn, setDrawn] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    setDrawn(false);
    setShowTooltip(false);
    const t1 = setTimeout(() => setDrawn(true), 300);
    const t2 = setTimeout(() => setShowTooltip(true), 1800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // SVG path for credit burndown curve
  // Starts high-left, plateau, gradual decline, then steeper drop with slight recovery
  const linePath = "M 0 45 L 30 42 L 80 40 C 100 40, 120 42, 160 55 C 190 65, 220 80, 270 100 C 300 110, 340 118, 380 125 C 400 128, 430 126, 460 120";
  const areaPath = `${linePath} L 460 180 L 0 180 Z`;
  
  // Point where tooltip appears (roughly middle of chart)
  const tooltipX = 255;
  const tooltipY = 95;

  return (
    <div className="w-full max-w-[560px] relative z-10 transition-all duration-500">
      <div className="absolute -inset-[1px] rounded-[14px] bg-gradient-to-b from-white/[0.08] via-white/[0.02] to-transparent pointer-events-none" />
      <div className="relative rounded-[14px] bg-black px-7 pt-7 pb-4 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.04)] overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <h4 className="text-[24px] font-bold text-white tracking-tight">Credits</h4>
          <div className="text-right">
            <div className="text-[16px] font-semibold text-white"><span className="text-[rgb(76,108,255)]">3,240</span> credits</div>
            <div className="text-[13px] text-[#71717a] mt-0.5">consumed across metered workflows in the last 60 days</div>
          </div>
        </div>

        {/* Chart area */}
        <div className="relative w-full h-[180px]">
          {/* Y-axis tick lines */}
          <div className="absolute left-0 top-0 h-full w-full pointer-events-none">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="absolute left-0 w-2 h-[2px] bg-[#2a2a30]"
                style={{ top: `${10 + i * 38}px` }}
              />
            ))}
          </div>

          <svg
            viewBox="0 460 180"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
            style={{ overflow: 'visible' }}
          >
            <defs>
              <linearGradient id="creditFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgb(76,108,255)" stopOpacity="0.25" />
                <stop offset="60%" stopColor="rgb(76,108,255)" stopOpacity="0.08" />
                <stop offset="100%" stopColor="rgb(76,108,255)" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgb(76,108,255)" />
                <stop offset="55%" stopColor="rgb(76,108,255)" />
                <stop offset="70%" stopColor="rgb(100,100,130)" />
                <stop offset="100%" stopColor="rgb(70,70,90)" />
              </linearGradient>
            </defs>
            
            {/* Area fill */}
            <path
              d={areaPath}
              fill="url(#creditFill)"
              className="transition-opacity duration-[1200ms]"
              style={{ opacity: drawn ? 1 : 0 }}
            />

            {/* Line */}
            <path
              d={linePath}
              fill="none"
              stroke="url(#lineGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              className="transition-all duration-[2000ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              strokeDasharray="600"
              strokeDashoffset={drawn ? 0 : 600}
            />

            {/* Dashed vertical line at tooltip point */}
            <line
              x1={tooltipX} y1={tooltipY + 8} x2={tooltipX} y2="180"
              stroke="#3a3a44"
              strokeWidth="1"
              strokeDasharray="4 4"
              className="transition-opacity duration-700"
              style={{ opacity: showTooltip ? 1 : 0 }}
            />

            {/* Dot at tooltip point */}
            <circle
              cx={tooltipX} cy={tooltipY}
              r="5"
              fill="rgb(76,108,255)"
              stroke="black"
              strokeWidth="2"
              className="transition-opacity duration-500"
              style={{ opacity: showTooltip ? 1 : 0 }}
            />
          </svg>

          {/* Tooltip */}
          <div
            className="absolute rounded-lg border border-[#2a2a30] bg-[#141416] px-4 py-2.5 shadow-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              left: `${(tooltipX / 460) * 100}%`,
              top: `${((tooltipY - 55) / 180) * 100}%`,
              transform: 'translateX(-50%)',
              opacity: showTooltip ? 1 : 0,
              pointerEvents: 'none',
            }}
          >
            <div className="flex items-center gap-2">
              <div className="h-[6px] w-[6px] rounded-full bg-[rgb(76,108,255)]" />
              <span className="text-[13px] font-semibold text-white">3,240 credits</span>
            </div>
            <div className="mt-1 text-[11px] font-mono text-[#71717a] text-center">most recent usage checkpoint</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FlatFeePanel = () => {
  const [showPro, setShowPro] = useState(false);
  const [showPremium, setShowPremium] = useState(false);
  const [countPro, setCountPro] = useState(false);
  const [countPremium, setCountPremium] = useState(false);

  // Count up starts after the card has mostly slid in
  const proPrice = useCountUp(285, 1800, countPro);
  const premiumPrice = useCountUp(400, 2000, countPremium);

  useEffect(() => {
    setShowPro(false);
    setShowPremium(false);
    setCountPro(false);
    setCountPremium(false);

    // Professional card appears first
    const t1 = setTimeout(() => setShowPro(true), 150);
    // Start counting after the pro card is mostly visible (~800ms after slide starts)
    const t3 = setTimeout(() => setCountPro(true), 900);
    // Premium card follows with a longer staggered delay
    const t2 = setTimeout(() => setShowPremium(true), 750);
    // Start counting after premium card is mostly visible
    const t4 = setTimeout(() => setCountPremium(true), 1500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <div className="w-full max-w-[640px] flex items-start gap-0 justify-center relative">
      {/* Ambient glow behind Premium card */}
      <div className="absolute right-[20px] top-[30px] w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(255,255,255,0.03),transparent_60%)] pointer-events-none" />

      {/* Professional Card — slides up first */}
      <div
        className="w-[270px] relative z-10 mt-10"
        style={{
          opacity: showPro ? 1 : 0,
          transform: showPro ? 'translateY(0px)' : 'translateY(120px)',
          transition: 'opacity 1400ms cubic-bezier(0.22, 1, 0.36, 1), transform 1400ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Subtle border */}
        <div className="absolute -inset-[1px] rounded-[12px] bg-gradient-to-b from-white/[0.06] via-white/[0.02] to-transparent" />
        <div className="relative rounded-[12px] bg-black px-6 py-7 text-left shadow-[0_16px_60px_-16px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.03)]">
          <h4 className="text-[20px] font-medium text-white/90 tracking-tight">Professional</h4>
          <p className="mt-1 text-[12px] text-[#707080] font-medium">Perfect for scaling teams</p>
          
          <div className="mt-7 flex items-baseline">
            <span className="text-[16px] font-medium text-white/50 leading-none mr-[2px]">$</span>
            <span className="text-[48px] font-medium text-white/90 leading-none tracking-[-0.04em] tabular-nums">{proPrice}</span>
            <span className="text-[12px] text-[#50506a] ml-1 font-medium">/mo</span>
          </div>

          <div className="mt-7 pt-6 border-t border-dashed border-white/[0.06]">
            <ul className="space-y-[16px]">
              {[
                { icon: Database, text: "10 Queries per month" },
                { icon: Users, text: "5 Seats" },
                { icon: Folder, text: "5 Project" },
                { icon: Hash, text: "Slack Integration" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <li key={i} className="flex items-center gap-3">
                    <Icon className="h-[14px] w-[14px] text-[#505065] shrink-0" strokeWidth={1.5} />
                    <span className="text-[12px] font-medium text-[#8a8a9a]">{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Premium Card — slides up second with delay */}
      <div
        className="w-[290px] relative z-20 -ml-1 hover:scale-[1.01]"
        style={{
          opacity: showPremium ? 1 : 0,
          transform: showPremium ? 'translateY(0px)' : 'translateY(140px)',
          transition: 'opacity 1600ms cubic-bezier(0.22, 1, 0.36, 1), transform 1600ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Glowing border effect */}
        <div className="absolute -inset-[1px] rounded-[14px] bg-gradient-to-b from-white/[0.15] via-white/[0.06] to-white/[0.02] shadow-[0_0_20px_rgba(255,255,255,0.04)]" />
        <div className="relative rounded-[14px] bg-black px-7 py-8 text-left shadow-[0_24px_80px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)]">
          <h4 className="text-[22px] font-semibold text-white tracking-tight">Premium</h4>
          <p className="mt-1.5 text-[13px] text-[#808090] font-medium">For higher-volume products with advanced billing controls</p>
          
          <div className="mt-7 flex items-baseline">
            <span className="text-[18px] font-medium text-white/60 leading-none mr-[2px]">$</span>
            <span className="text-[52px] font-medium text-white leading-none tracking-[-0.04em] drop-shadow-sm tabular-nums">{premiumPrice}</span>
            <span className="text-[13px] text-[#55556a] ml-1 font-medium">/mo</span>
          </div>

          <div className="mt-7 pt-6 border-t border-dashed border-white/[0.08]">
            <div className="mb-5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#606075] whitespace-nowrap">
              Everything in Professional, plus
            </div>
            <ul className="space-y-[16px]">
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
                    <Icon className="h-[15px] w-[15px] text-[#606075] shrink-0" strokeWidth={1.5} />
                    <span className="text-[13px] font-medium text-[#9a9aaa]">{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const models: Model[] = [
  {
    id: "flat-fee",
    title: "Flat fee subscription",
    description: "Launch recurring plans with billing cycles, renewals, entitlements, and add-ons managed from one billing layer.",
    hasLearnMore: true,
    panel: <FlatFeePanel />,
  },
  {
    id: "seat-based",
    title: "Seat-based model",
    description: "Bill for active seats, licensed users, or workspace members with automatic true-ups as teams expand or contract.",
    hasLearnMore: true,
    panel: <SeatPanel />,
  },
  {
    id: "payg",
    title: "Pay as you go",
    description: "Meter API calls, automation runs, and product events in real time, then invoice from actual usage data.",
    hasLearnMore: true,
    panel: <PaygPanel />,
  },
  {
    id: "overages",
    title: "Overages",
    description: "Bundle included usage into each plan, then apply overage pricing automatically once customers exceed their allowance.",
    hasLearnMore: true,
    panel: <OveragesPanel />,
  },
  {
    id: "credits",
    title: "Credit burndown",
    description: "Let customers prepay, fund a shared credit balance, and burn it down across APIs, automations, and agent workflows.",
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
    }, 800);
  };

  return (
    <section id="product" ref={sectionRef} className="relative overflow-hidden bg-black py-24 text-white lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,0,255,0.08),transparent_26%)]" />
      <div className="mx-auto max-w-[1380px] px-8 lg:px-16">
        <div className="mb-16 lg:mb-20">
          <h2
            className={cn(
              "max-w-[760px] text-[2.2rem] font-medium leading-[1] tracking-[-0.04em] text-[rgb(0_0_255)] md:text-[3rem] lg:text-[3.5rem] transition-all duration-700",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Flexible billing for every pricing model
          </h2>
          <p
            className={cn(
              "mt-7 max-w-3xl text-[17px] md:text-[18px] text-[#b6b6bf] transition-all duration-700 delay-100",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Run subscriptions, seats, usage pricing, overages, and prepaid credits from one billing platform built for APIs, product-led growth, and automated workflows.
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
                      <div className="flex items-center gap-[20px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                        <span
                          className={cn(
                            "block w-[4px] rounded-full transition-all duration-500",
                            active ? "bg-[rgb(76,108,255)] h-[32px] shadow-[0_0_14px_rgba(76,108,255,0.8)]" : "bg-[#23232b] h-[18px] group-hover:bg-[#3f3f4e]"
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
                      "absolute inset-8 flex items-center justify-center pointer-events-none animate-out fade-out-0 zoom-out-[0.85] duration-[600ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
                      transitionDirection > 0
                        ? "slide-out-to-top-24"
                        : "slide-out-to-bottom-24"
                    )}
                  >
                    {models[previousModel].panel}
                  </div>
                )}

                <div
                  key={activeModel}
                  className={cn(
                    "relative z-10 w-full flex justify-center animate-in fade-in-0 zoom-in-[0.85] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] delay-[75ms] fill-mode-both",
                    transitionDirection > 0 ? "slide-in-from-bottom-24" : "slide-in-from-top-24"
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
