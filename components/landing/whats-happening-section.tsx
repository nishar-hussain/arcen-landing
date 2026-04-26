"use client";

import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { type CarouselApi } from "@/components/ui/carousel";

const items = [
  {
    id: 1,
    title: "ArcenPay partners with major networks to enable better crypto payments.",
    description: "Learn how the partnership can help you tap into a new global customer base by letting customers pay with their crypto balance directly at checkout.",
    linkText: "View announcement",
    href: "#",
    component: (
      <div className="w-full h-full bg-gradient-to-br from-[#0c132c] via-[#09224f] to-[#040914] rounded-2xl p-8 relative overflow-hidden flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-500">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent"></div>
        {/* Placeholder for the 3D crypto box */}
        <div className="relative z-10 w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm flex items-center justify-center shadow-[0_0_80px_rgba(37,99,235,0.2)] group-hover:shadow-[0_0_120px_rgba(37,99,235,0.3)] transition-shadow duration-500 delay-100">
           <div className="flex gap-4 flex-wrap justify-center p-4">
             <div className="w-12 h-12 rounded-full bg-yellow-500 flex items-center justify-center shadow-lg transform -translate-y-2 rotate-12">₿</div>
             <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center shadow-lg transform translate-y-4 -rotate-6">◎</div>
             <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center shadow-lg transform -translate-y-4 rotate-6">Ξ</div>
           </div>
        </div>
        <div className="absolute bottom-6 left-8 font-bold text-white text-xl flex items-center gap-2">
           <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-xs">▲</div>
           ArcenPay
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: "New Developer APIs for Agentic Checkout",
    description: "Integrate autonomous agents with x402 right into your workflow with 3 lines of code.",
    linkText: "Read the docs",
    href: "#",
    component: (
      <div className="w-full h-full bg-blue-600 rounded-2xl relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    )
  },
  {
    id: 3,
    title: "Introducing Smart Billing Primitives",
    description: "Use shared ABIs, addresses, and TypeScript types across checkout, subscriptions, usage, and entitlement checks.",
    linkText: "Learn more",
    href: "#",
    component: (
      <div className="w-full h-full bg-gradient-to-tr from-purple-600 to-indigo-400 rounded-2xl group-hover:scale-[1.02] transition-transform duration-500"></div>
    )
  },
  {
    id: 4,
    title: "Wallet stack ready for modern EVM apps",
    description: "Built around wagmi v2 and viem v2, so it fits modern EVM apps without a custom wallet layer.",
    linkText: "View integration guide",
    href: "#",
    component: (
      <div className="w-full h-full bg-[#1a1a1a] rounded-2xl overflow-hidden relative group-hover:scale-[1.02] transition-transform duration-500">
        <div className="absolute w-[200%] h-[200%] top-[-50%] left-[-50%] bg-[conic-gradient(from_90deg_at_50%_50%,#000_0%,#333_50%,#000_100%)]"></div>
      </div>
    )
  }
];

export function WhatsHappeningSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback((api: CarouselApi) => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on("select", onSelect);
    api.on("reInit", onSelect);
  }, [api, onSelect]);

  const activeItem = items[current] || items[0];

  return (
    <section className="py-24 lg:py-32 overflow-hidden bg-background">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h2 className="text-3xl lg:text-5xl font-medium tracking-tight text-foreground mb-2">
              What's happening
            </h2>
            <p className="text-xl lg:text-3xl text-muted-foreground font-light">
              See the latest from ArcenPay.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => api?.scrollPrev()}
              disabled={!canScrollPrev}
              className="w-12 h-12 flex items-center justify-center rounded-[12px] bg-blue-50/50 hover:bg-blue-100 disabled:opacity-30 disabled:hover:bg-blue-50/50 text-blue-600 transition-colors border border-blue-100/50"
              aria-label="Previous slide"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => api?.scrollNext()}
              disabled={!canScrollNext}
              className="w-12 h-12 flex items-center justify-center rounded-[12px] bg-blue-50/50 hover:bg-blue-100 disabled:opacity-30 disabled:hover:bg-blue-50/50 text-blue-600 transition-colors border border-blue-100/50"
              aria-label="Next slide"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Section */}
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            containScroll: "trimSnaps",
            dragFree: true,
          }}
          className="w-full pb-8"
        >
          <CarouselContent className="-ml-4 md:-ml-6 py-4">
            {items.map((item, index) => (
              <CarouselItem
                key={item.id}
                className="pl-4 md:pl-6 basis-[85%] md:basis-[60%] lg:basis-[55%] min-w-0"
              >
                <div 
                  className="group relative cursor-pointer"
                  onClick={() => api?.scrollTo(index)}
                >
                  <div className="aspect-[16/10] w-full isolate">
                    {item.component}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Active Content Context */}
        <div className="mt-4 flex flex-col md:flex-row md:items-start justify-between gap-6 md:gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full lg:w-[55%]">
          <div className="space-y-2 flex-grow">
            <p className="text-lg lg:text-xl text-foreground font-medium pr-4">
              <span className="font-semibold">{activeItem.title.split('.')[0]}</span>. {activeItem.description}
            </p>
          </div>
          <div className="shrink-0 pt-1">
            <a 
              href={activeItem.href}
              className="inline-flex items-center gap-2 text-[#635BFF] hover:text-[#4A44D4] font-medium transition-colors border border-[#635BFF]/20 hover:border-[#635BFF]/40 rounded-full px-5 py-2 whitespace-nowrap bg-blue-50/30"
            >
              {activeItem.linkText} <span className="text-lg leading-none">›</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
