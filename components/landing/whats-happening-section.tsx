"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const deckSlots = [
  "left-0 w-[77%] md:w-[69%] lg:w-[66.2%] opacity-100 z-50",
  "left-[78.5%] w-[15%] md:left-[72%] md:w-[14.5%] lg:left-[67.4%] lg:w-[15.1%] opacity-100 z-40",
  "left-[95.2%] w-[8.2%] md:left-[87.8%] md:w-[8.6%] lg:left-[83.8%] lg:w-[7.6%] opacity-100 z-30",
  "hidden md:block md:left-[98.1%] md:w-[4.3%] lg:left-[92.4%] lg:w-[4.1%] opacity-95 z-20",
  "hidden lg:block lg:left-[96.9%] lg:w-[1.25%] xl:left-[96.8%] xl:w-[1.15%] opacity-90 z-10",
  "hidden lg:block lg:left-[98.55%] lg:w-[0.92%] xl:left-[98.45%] xl:w-[0.88%] opacity-85 z-[5]",
  "hidden lg:block lg:left-[99.95%] lg:w-[0.72%] xl:left-[99.85%] xl:w-[0.68%] opacity-80 z-0",
];

const items = [
  {
    id: 1,
    title: "Live on Base mainnet",
    description: "ArcenPay is bringing wallet-native recurring billing to Base so teams can launch subscription flows that settle on-chain and feel natural inside crypto products.",
    linkText: "Base deployment",
    href: "/#how-it-works",
    component: (
      <div className="absolute inset-0 min-w-[800px] w-full h-full overflow-hidden flex items-center justify-center">
        <Image
          src="/image.png"
          alt="Crypto Partnerships on Base"
          className="object-cover object-center w-full h-full"
          width={800}
          height={500}
          priority
        />
        <div className="absolute bottom-6 left-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 flex items-center gap-2 drop-shadow-md">
           <div className="w-2.5 h-2.5 rounded-full bg-[rgb(0_0_255)] shadow-[0_0_10px_rgba(0,0,255,0.8)] animate-pulse" />
           <span className="text-sm font-medium text-[rgb(0_0_255)] tracking-wide">Live on Base</span>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: "Agent payments with controls",
    description: "Let agents pay for requests programmatically with defined limits, traceable settlement, and payment logic designed for machine-driven commerce.",
    linkText: "Agent payments",
    href: "/#how-it-works",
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
    href: "/#product",
    component: (
      <div className="absolute inset-0 min-w-[800px] w-full h-full overflow-hidden">
        <Image
          src="/images/whats-happening/billing-access-travel.jpeg"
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
    href: "/#product",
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
    href: "/#product",
    component: (
      <div className="absolute inset-0 min-w-[800px] w-full h-full overflow-hidden">
        <Image
          src="/images/whats-happening/embedded-billing-cash.jpeg"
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
    id: 7,
    title: "Subscription state your team can trust",
    description: "Keep renewals, plan changes, and account status visible in one flow so support, finance, and product teams can work from the same billing state.",
    linkText: "Subscription state",
    href: "/#product",
    component: (
      <div className="absolute inset-0 min-w-[800px] w-full h-full overflow-hidden">
        <Image
          src="/images/whats-happening/subscription-state-wallet.jpeg"
          alt="Subscription pricing plans"
          className="object-cover object-center w-full h-full"
          width={800}
          height={500}
          priority
        />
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
        <div className="relative mb-6 h-[340px] w-full overflow-hidden sm:h-[380px] md:h-[450px] lg:h-[480px]">
          {items.map((item, index) => {
            const offset = (index - current + items.length) % items.length;
            const shouldRenderCardContent = offset < deckSlots.length || (direction === "next" && offset === items.length - 1);
            const isOutgoingLeft = direction === "next" && offset === items.length - 1;
            const hiddenClass =
              direction === "prev"
                ? "-left-[18%] w-[13%] opacity-0"
                : "left-[100.9%] w-[1.2%] opacity-0";

            const slotClass = isOutgoingLeft
              ? "-left-[18%] w-[13%] opacity-0 z-0"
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
                <div className="relative h-full w-full overflow-hidden rounded-[14px] bg-slate-100 shadow-sm transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                  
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
