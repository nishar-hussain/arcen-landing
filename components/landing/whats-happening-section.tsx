"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const deckSlots = [
  "left-0 w-[78%] md:w-[72%] lg:w-[66%] opacity-100 z-50",
  "left-[80%] w-[16%] md:left-[74%] md:w-[14%] lg:left-[69%] lg:w-[15%] opacity-100 z-40",
  "left-[98%] w-[6%] md:left-[89%] md:w-[8%] lg:left-[86%] lg:w-[9%] opacity-90 z-30",
  "hidden md:block md:left-[98.5%] md:w-[4%] lg:left-[96.5%] lg:w-[5%] opacity-75 z-20",
  "hidden lg:block lg:left-[102%] lg:w-[3%] xl:left-[101.5%] xl:w-[2%] opacity-55 z-10",
];

const items = [
  {
    id: 1,
    title: "Live on Base mainnet",
    description: "ArcenPay is bringing wallet-native recurring billing to Base so teams can launch subscription flows that settle on-chain and feel natural inside crypto products.",
    linkText: "Base deployment",
    href: "#",
    component: (
      <div className="absolute inset-0 min-w-[800px] w-full h-full overflow-hidden flex items-center justify-center">
        <Image
          src="/images/base/base-logo.png"
          alt="Crypto Partnerships on Base"
          className="object-cover object-center w-full h-full"
          width={800}
          height={500}
          priority
        />
        <div className="absolute bottom-6 left-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 flex items-center gap-2 drop-shadow-md">
           <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)] animate-pulse" />
           <span className="text-sm font-medium text-white tracking-wide">Live on Base</span>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: "Agent payments with controls",
    description: "Let agents pay for requests programmatically with defined limits, traceable settlement, and payment logic designed for machine-driven commerce.",
    linkText: "Agent payments",
    href: "#",
    component: (
      <div className="absolute inset-0 min-w-[800px] w-full h-full overflow-hidden">
        <Image
          src="/images/whats-happening/agentic-computer.png"
          alt="Agentic APIs"
          className="object-cover object-center w-full h-full"
          width={800}
          height={500}
          priority
        />
      </div>
    )
  },
  {
    id: 3,
    title: "Billing tied to product access",
    description: "Map plans, usage rules, and entitlements to the features customers can actually use so access changes automatically when payment state changes.",
    linkText: "Access model",
    href: "#",
    component: (
      <div className="absolute inset-0 min-w-[800px] w-full h-full overflow-hidden">
        <Image
          src="/images/whats-happening/mobile-access-mockup.jpeg"
          alt="Mobile product access and billing interface"
          className="object-cover object-center w-full h-full"
          width={800}
          height={500}
          priority
        />
      </div>
    )
  },
  {
    id: 4,
    title: "Usage-based monetization",
    description: "Charge for API calls, compute, or metered product activity with programmable payment authorization and on-chain settlement patterns.",
    linkText: "Usage billing",
    href: "#",
    component: (
      <div className="absolute inset-0 min-w-[800px] w-full h-full overflow-hidden">
        <video
          className="object-cover object-center w-full h-full"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Usage-based monetization"
        >
          <source src="/ef276f98d492aab4a2df1920c5e1c652_720w.mp4" type="video/mp4" />
        </video>
      </div>
    )
  },
  {
    id: 5,
    title: "Embedded billing for your product",
    description: "Use ArcenPay to bring pricing, checkout, and subscription flows directly into your app, so billing feels like part of the product instead of a separate system.",
    linkText: "Embedded billing",
    href: "#",
    component: (
      <div className="absolute inset-0 min-w-[800px] w-full h-full overflow-hidden">
        <Image
          src="/images/whats-happening/embedded-billing-pricing.jpeg"
          alt="Embedded billing pricing plans"
          className="object-cover object-center w-full h-full"
          width={800}
          height={500}
          priority
        />
      </div>
    )
  },
  {
    id: 6,
    title: "Usage rules teams can actually operate",
    description: "Define plans, limits, and billing states in a way product and operations teams can manage without rebuilding the checkout flow every time pricing changes.",
    linkText: "Usage rules",
    href: "#",
    component: (
      <div className="absolute inset-0 min-w-[800px] w-full h-full overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_34%),linear-gradient(135deg,#0f172a_0%,#1d4ed8_55%,#38bdf8_100%)]">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:44px_44px]" />
        <div className="absolute left-[10%] top-[18%] w-[32%] rounded-[28px] border border-white/20 bg-white/12 p-5 backdrop-blur-xl">
          <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-white/65">Metering</p>
          <div className="mt-6 space-y-3">
            <div className="h-3 rounded-full bg-white/20">
              <div className="h-full w-[72%] rounded-full bg-white" />
            </div>
            <div className="h-3 rounded-full bg-white/15">
              <div className="h-full w-[46%] rounded-full bg-cyan-200" />
            </div>
            <div className="h-3 rounded-full bg-white/15">
              <div className="h-full w-[88%] rounded-full bg-sky-300" />
            </div>
          </div>
        </div>
        <div className="absolute bottom-[14%] right-[12%] w-[34%] rounded-[30px] border border-white/20 bg-white/10 p-6 backdrop-blur-xl">
          <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-white/65">Plan logic</p>
          <div className="mt-4 space-y-3">
            {["Base plan", "Usage threshold", "Overage enabled"].map((label) => (
              <div key={label} className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">
                <span>{label}</span>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.9)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  },
  {
    id: 7,
    title: "Subscription state your team can trust",
    description: "Keep renewals, plan changes, and account status visible in one flow so support, finance, and product teams can work from the same billing state.",
    linkText: "Subscription state",
    href: "#",
    component: (
      <div className="absolute inset-0 min-w-[800px] w-full h-full overflow-hidden bg-[linear-gradient(140deg,#f8fafc_0%,#e2e8f0_28%,#dbeafe_100%)]">
        <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_1px_1px,rgba(37,99,235,0.12)_1px,transparent_0)] [background-size:24px_24px]" />
        <div className="absolute left-[11%] top-[16%] w-[30%] rounded-[32px] border border-slate-200 bg-white/90 p-5 shadow-[0_24px_80px_rgba(15,23,42,0.12)]">
          <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-slate-400">Subscriptions</p>
          <div className="mt-5 space-y-4">
            {[
              { label: "Active", color: "bg-emerald-500", width: "w-[82%]" },
              { label: "Renewing", color: "bg-blue-500", width: "w-[61%]" },
              { label: "Upgrade pending", color: "bg-violet-500", width: "w-[44%]" },
            ].map((row) => (
              <div key={row.label}>
                <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
                  <span>{row.label}</span>
                  <span className={cn("h-2.5 w-2.5 rounded-full", row.color)} />
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div className={cn("h-full rounded-full", row.color, row.width)} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-[12%] right-[10%] w-[36%] rounded-[30px] border border-blue-100 bg-white/85 p-6 shadow-[0_24px_80px_rgba(37,99,235,0.14)]">
          <div className="flex items-center justify-between text-sm text-slate-500">
            <span>Plan status</span>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-600">Updated</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-slate-700">
            {["Renewal date", "Seats", "Usage cap", "Invoices"].map((label) => (
              <div key={label} className="rounded-2xl bg-slate-50 px-4 py-4 text-sm">
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
];

export function WhatsHappeningSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev" | null>(null);

  const getWrappedIndex = (index: number) => (index + items.length) % items.length;

  const handlePrev = () => {
    if (direction) return;
    setDirection("prev");
    setCurrent((prev) => getWrappedIndex(prev - 1));
  };

  const handleNext = () => {
    if (direction) return;
    setDirection("next");
    setCurrent((prev) => getWrappedIndex(prev + 1));
  };

  useEffect(() => {
    if (!direction) return;

    const timeout = window.setTimeout(() => {
      setDirection(null);
    }, 820);

    return () => window.clearTimeout(timeout);
  }, [direction]);

  const activeItem = items[current] || items[0];

  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            <h2 className="text-[28px] lg:text-[32px] font-semibold tracking-tight text-slate-900 mb-1">
              What teams can build
            </h2>
            <p className="text-[20px] lg:text-[24px] text-slate-500">
              Explore the wallet-native billing and access flows ArcenPay is designed to power.
            </p>
          </div>
          <div className="flex items-center gap-2 pb-2 scale-90 md:scale-100 origin-right">
            <button
              onClick={handlePrev}
              className="w-10 h-10 flex items-center justify-center rounded bg-[#F6F8FA] hover:bg-[#EAEFF5] text-[#635BFF] transition-colors"
              aria-label="Previous"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 flex items-center justify-center rounded bg-[#F6F8FA] hover:bg-[#EAEFF5] text-[#635BFF] transition-colors"
              aria-label="Next"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* The True Deck/Sliver Carousel */}
        <div className="relative mb-6 h-[340px] w-full overflow-hidden sm:h-[380px] md:h-[460px] lg:h-[500px]">
          {items.map((item, index) => {
            const offset = (index - current + items.length) % items.length;
            const shouldRenderCardContent = offset < deckSlots.length || (direction === "next" && offset === items.length - 1);
            const isOutgoingLeft = direction === "next" && offset === items.length - 1;
            const hiddenClass =
              direction === "prev"
                ? "-left-[18%] w-[14%] opacity-0"
                : "left-[104%] w-[4%] opacity-0";

            const slotClass = isOutgoingLeft
              ? "-left-[18%] w-[14%] opacity-0 z-0"
              : offset < deckSlots.length
                ? deckSlots[offset]
                : hiddenClass;

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (offset > 0 && !direction) {
                    setDirection("next");
                    setCurrent(index);
                  }
                }}
                className={cn(
                  "absolute top-0 h-full transition-[left,width,opacity,transform] duration-[820ms] ease-[cubic-bezier(0.16,1,0.3,1)] group",
                  slotClass,
                  offset > 0 ? "cursor-pointer" : ""
                )}
                aria-hidden={offset !== 0}
              >
                {/* The card container */}
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-slate-100 shadow-sm transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                  
                  {/* Clean pure CSS React DOM mounts as component interior bypassing static images! */}
                  {shouldRenderCardContent ? item.component : null}
                  
                  {/* Overlay for inactive cards to make them slightly darker */}
                  {offset > 0 && (
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none"></div>
                  )}

                </div>
              </div>
            );
          })}
        </div>

        {/* Active Content Context (Below the images) */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-12 animate-in fade-in duration-500 w-full lg:w-[65%] xl:w-[66%]">
          <div className="space-y-1 flex-grow">
            <p className="text-[16px] md:text-[17px] text-slate-800 leading-relaxed pr-4">
              <span className="font-semibold text-slate-900">{activeItem.title}.</span> {activeItem.description}
            </p>
          </div>
          <div className="shrink-0 pt-1">
            <a 
              href={activeItem.href}
              className="inline-flex items-center gap-1.5 text-[#635BFF] hover:text-[#0A2540] text-sm font-medium transition-colors border border-slate-200 hover:border-slate-300 rounded-full px-4 py-1.5 whitespace-nowrap bg-white shadow-sm"
            >
              {activeItem.linkText} <span className="text-[16px] leading-none pb-[2px]">›</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
