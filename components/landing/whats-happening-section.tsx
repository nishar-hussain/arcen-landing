"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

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
  }
];

export function WhatsHappeningSection() {
  const [current, setCurrent] = useState(0);

  const getWrappedIndex = (index: number) => (index + items.length) % items.length;

  const handlePrev = () => {
    setCurrent((prev) => getWrappedIndex(prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => getWrappedIndex(prev + 1));
  };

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
        <div className="flex w-full h-[380px] md:h-[500px] mb-6">
          {items.map((_, offset) => {
            const itemIndex = getWrappedIndex(current + offset);
            const item = items[itemIndex];
            const shouldRenderCardContent = offset <= 4;
            
            // Logically determine widths to match Stripe deck exactly
            let widthClass = "w-[0px]";
            let opacity = 1;
            let paddingRight = "pr-3 md:pr-4"; // native gap implementation using padding

            if (offset === 0) {
              widthClass = "w-[72%] lg:w-[66%]"; // Main active block (wide)
            } else if (offset === 1) {
              widthClass = "w-[12%] lg:w-[15%]";
            } else if (offset === 2) {
              widthClass = "w-[8%] lg:w-[9%]";
            } else if (offset === 3) {
              widthClass = "w-[5%] lg:w-[5%]";
            } else if (offset === 4) {
              widthClass = "w-[2.5%] lg:w-[3%]";
            } else {
              widthClass = "w-[0px]";
              opacity = 0;
              paddingRight = "pr-0";
            }

            return (
              <div
                key={`${item.id}-${offset}`}
                onClick={() => {
                  if (offset > 0) setCurrent(itemIndex);
                }}
                className={cn(
                  "shrink-0 transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] relative h-full group",
                  widthClass,
                  paddingRight,
                  offset > 0 ? "cursor-pointer" : ""
                )}
                aria-hidden={offset !== 0}
                style={{ opacity }}
              >
                {/* The card container */}
                <div className="w-full h-full rounded-xl overflow-hidden relative shadow-sm transition-transform duration-500 ease-out group-hover:scale-[1.015] bg-slate-100">
                  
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
