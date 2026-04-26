"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  {
    id: 1,
    title: "Crypto Partnerships",
    description: "Tap into a new global customer base with seamless crypto checkout integration.",
    linkText: "View announcement",
    href: "#",
    image: "/images/whats-happening/card1.png"
  },
  {
    id: 2,
    title: "Agentic APIs",
    description: "Integrate autonomous AI agents effortlessly into your sophisticated payment workflows.",
    linkText: "Read the docs",
    href: "#",
    image: "/images/whats-happening/card2.png"
  },
  {
    id: 3,
    title: "Smart Primitives",
    description: "Use shared ABIs and TypeScript types across automated smart entitlement checks.",
    linkText: "Learn more",
    href: "#",
    image: "/images/whats-happening/card3.png"
  },
  {
    id: 4,
    title: "EVM Ready Wallet Stack",
    description: "Built strictly around modern EVM tooling so it fits any app without complex custom layers.",
    linkText: "View integration",
    href: "#",
    image: "/images/whats-happening/card4.png"
  },
  {
    id: 5,
    title: "Instant Global Payouts",
    description: "Route funds to creators and sellers globally securely with instant finality.",
    linkText: "Explore routing",
    href: "#",
    image: "/images/whats-happening/card5.png"
  }
];

const NUM_COPIES = 20;
const extendedItems = Array(NUM_COPIES).fill(items).flat().map((item, index) => ({
  ...item,
  extendedId: `${item.id}-${index}`
}));

export function WhatsHappeningSection() {
  const START_INDEX = Math.floor(NUM_COPIES / 2) * items.length;
  const [current, setCurrent] = useState(START_INDEX);

  const handlePrev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  const handleNext = () => {
    if (current < extendedItems.length - 1) setCurrent(current + 1);
  };

  const activeItem = extendedItems[current] || items[0];

  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            <h2 className="text-[28px] lg:text-[32px] font-semibold tracking-tight text-slate-900 mb-1">
              What's happening
            </h2>
            <p className="text-[20px] lg:text-[24px] text-slate-500">
              See the latest from ArcenPay.
            </p>
          </div>
          <div className="flex items-center gap-2 pb-2 scale-90 md:scale-100 origin-right">
            <button
              onClick={handlePrev}
              disabled={current === 0}
              className="w-10 h-10 flex items-center justify-center rounded bg-[#F6F8FA] hover:bg-[#EAEFF5] disabled:opacity-40 disabled:hover:bg-[#F6F8FA] text-[#635BFF] transition-colors"
              aria-label="Previous"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={current === extendedItems.length - 1}
              className="w-10 h-10 flex items-center justify-center rounded bg-[#F6F8FA] hover:bg-[#EAEFF5] disabled:opacity-40 disabled:hover:bg-[#F6F8FA] text-[#635BFF] transition-colors"
              aria-label="Next"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* The True Deck/Sliver Carousel */}
        <div className="flex w-full h-[380px] md:h-[500px] mb-6">
          {extendedItems.map((item, index) => {
            const diff = index - current;
            
            // Logically determine widths to match Stripe deck exactly
            let widthClass = "w-[0px]";
            let opacity = 1;
            let paddingRight = "pr-3 md:pr-4"; // native gap implementation using padding

            if (diff < 0) {
              widthClass = "w-[0px]";
              opacity = 0;
              paddingRight = "pr-0";
            } else if (diff === 0) {
              widthClass = "w-[72%] lg:w-[66%]"; // Main active block (wide)
            } else if (diff === 1) {
              widthClass = "w-[12%] lg:w-[15%]";
            } else if (diff === 2) {
              widthClass = "w-[8%] lg:w-[9%]";
            } else if (diff === 3) {
              widthClass = "w-[5%] lg:w-[5%]";
            } else if (diff === 4) {
              widthClass = "w-[2.5%] lg:w-[3%]";
            } else if (diff === 5) {
              widthClass = "w-[0.5%] lg:w-[2%]";
              paddingRight = "pr-0"; 
            } else {
              widthClass = "w-[0px]";
              opacity = 0;
              paddingRight = "pr-0";
            }

            return (
              <div
                key={item.extendedId}
                onClick={() => {
                  if (diff > 0) setCurrent(index);
                }}
                className={cn(
                  "shrink-0 transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] relative h-full group",
                  widthClass,
                  paddingRight,
                  diff > 0 ? "cursor-pointer" : ""
                )}
                style={{ 
                  opacity, 
                  transform: diff < 0 ? "translateX(-20px)" : diff > 5 ? "translateX(20px)" : "translateX(0)"
                }}
              >
                {/* The card container */}
                <div className="w-full h-full rounded-xl overflow-hidden relative shadow-sm transition-transform duration-500 ease-out group-hover:scale-[1.015] bg-slate-100">
                  
                  {/* Object cover image behaves perfectly inside dynamic widths */}
                  <img 
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  
                  {/* Overlay for inactive cards to make them slightly darker */}
                  {diff > 0 && (
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                  )}

                  {/* For diff === 0, we can also add a nice subtle gradient at the bottom if needed, 
                      but since text is outside the image below the carousel, it's not strictly necessary. */}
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
