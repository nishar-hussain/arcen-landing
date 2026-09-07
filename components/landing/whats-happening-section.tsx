"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { motion } from "motion/react";

// Flex-grow values per rank slot (rank 0 = active/big … rank 6 = thinnest sliver)
const FLEX_GROW =       [5, 1.7, 0.85, 0.38, 0.22, 0.14, 0.08];
const FLEX_GROW_HOVER = [5, 2.1, 1.1,  0.52, 0.30, 0.20, 0.12];

const getFlexGrow = (rank: number, isHovered: boolean) => {
  const arr = isHovered ? FLEX_GROW_HOVER : FLEX_GROW;
  return arr[rank] ?? arr[arr.length - 1];
};

const items = [
  {
    id: "stellar",
    title: "Live on Stellar testnet",
    description:
      "ArcenPay is bringing wallet-native recurring billing to Stellar so teams can launch subscription flows that settle on-chain and feel natural inside crypto products. We are also live on BOT Chain.",
    linkText: "Stellar deployment",
    href: "/#how-it-works",
    component: (
      <div className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center bg-white p-12 sm:p-16">
        <Image
          src="/stellar-xlm-logo-full.svg"
          alt="Crypto Partnerships on Stellar"
          className="object-contain w-full h-auto max-w-[280px] sm:max-w-[360px] md:max-w-[420px]"
          width={600}
          height={150}
          priority
        />
        <div className="absolute bottom-6 left-8 bg-black/5 backdrop-blur-md border border-black/10 rounded-full px-4 py-2 flex items-center gap-2 drop-shadow-sm">
          <div className="w-2.5 h-2.5 rounded-full bg-black shadow-[0_0_10px_rgba(0,0,0,0.2)] animate-pulse" />
          <span className="text-sm font-medium text-slate-900 tracking-wide">
            Live on Stellar
          </span>
        </div>
      </div>
    ),
  },
  {
    id: "bot-chain",
    title: "Live on BOT Chain",
    description:
      "ArcenPay is live on BOT Chain, bringing wallet-native recurring billing, autonomous agent payments, and seamless on-chain subscription infrastructure to the BOT Chain ecosystem.",
    linkText: "BOT Chain deployment",
    href: "/#how-it-works",
    component: (
      <div className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center bg-black p-12 sm:p-16 select-none">
        <Image
          src="/bot-chain-logo-transparent-hd.png"
          alt="ArcenPay live on BOT Chain"
          className="object-contain w-full h-auto max-w-[280px] sm:max-w-[360px] md:max-w-[420px]"
          width={1185}
          height={297}
          priority
        />
        <div className="absolute bottom-6 left-8 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-2 flex items-center gap-2 drop-shadow-sm z-20">
          <div className="w-2.5 h-2.5 rounded-full bg-[#10a37f] shadow-[0_0_10px_#10a37f] animate-pulse" />
          <span className="text-sm font-medium text-white tracking-wide">
            Live on BOT Chain
          </span>
        </div>
      </div>
    ),
  },
  {
    id: "agent-payments",
    title: "Agent payments with controls",
    description:
      "Let agents pay for requests programmatically with defined limits, traceable settlement, and payment logic designed for machine-driven commerce.",
    linkText: "Agent payments",
    href: "/#how-it-works",
    component: (
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <Image
          src="/images/whats-happening/agentic-computer.png"
          alt="Agentic APIs"
          className="object-cover object-center w-full h-full"
          width={800}
          height={500}
          priority
        />
      </div>
    ),
  },
  {
    id: "billing-access",
    title: "Billing tied to product access",
    description:
      "Map plans, usage rules, and entitlements to the features customers can actually use so access changes automatically when payment state changes.",
    linkText: "Access model",
    href: "/#product",
    component: (
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <Image
          src="/images/whats-happening/billing-access-travel.jpeg"
          alt="Mobile product access and billing interface"
          className="object-cover object-center w-full h-full"
          width={800}
          height={500}
          priority
        />
      </div>
    ),
  },
  {
    id: "usage-monetization",
    title: "Usage-based monetization",
    description:
      "Charge for API calls, compute, or metered product activity with programmable payment authorization and on-chain settlement patterns.",
    linkText: "Usage billing",
    href: "/#product",
    component: (
      <div className="absolute inset-0 w-full h-full overflow-hidden">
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
    ),
  },
  {
    id: "embedded-billing",
    title: "Embedded billing for your product",
    description:
      "Use ArcenPay to bring pricing, checkout, and subscription flows directly into your app, so billing feels like part of the product instead of a separate system.",
    linkText: "Embedded billing",
    href: "/#product",
    component: (
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <Image
          src="/images/whats-happening/embedded-billing-cash.jpeg"
          alt="Embedded billing pricing plans"
          className="object-cover object-center w-full h-full"
          width={800}
          height={500}
          priority
        />
      </div>
    ),
  },
  {
    id: "subscription-state",
    title: "Subscription state your team can trust",
    description:
      "Keep renewals, plan changes, and account status visible in one flow so support, finance, and product teams can work from the same billing state.",
    linkText: "Subscription state",
    href: "/#product",
    component: (
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <Image
          src="/images/whats-happening/subscription-state-wallet.jpeg"
          alt="Subscription pricing plans"
          className="object-cover object-center w-full h-full"
          width={800}
          height={500}
          priority
        />
      </div>
    ),
  },
];

const N = items.length;

export function WhatsHappeningSection() {
  // `order` = display order left→right. order[0] is always active (big card).
  const [order, setOrder] = useState<number[]>(() => items.map((_, i) => i));
  const [hovered, setHovered] = useState<number | null>(null);

  // Rotate left by 1: old first wraps to last → infinite next loop
  const handleNext = () =>
    setOrder((o) => [...o.slice(1), o[0]]);

  // Rotate right by 1: old last wraps to first → infinite prev loop
  const handlePrev = () =>
    setOrder((o) => [o[N - 1], ...o.slice(0, N - 1)]);

  // Click card at rank p → rotate left by p.
  // Clicked card becomes first; old first ALWAYS goes to last.
  const handleCardClick = (rank: number) => {
    if (rank === 0) return;
    setOrder((o) => [...o.slice(rank), ...o.slice(0, rank)]);
  };

  const activeItem = items[order[0]];

  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            <h2 className="text-[28px] lg:text-[32px] font-semibold tracking-tight text-slate-900 mb-1">
              What teams can build
            </h2>
            <p className="text-[20px] lg:text-[24px] text-slate-500">
              Explore the wallet-native billing and access flows ArcenPay is designed to power across Stellar, BOT Chain, and beyond.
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

        {/*
          Stripe-style infinite accordion gallery.
          - All cards always in DOM, rendered in `order` sequence.
          - DOM position = rank → only flexGrow changes, never DOM moves.
          - Inline style flexGrow gives browser exact numeric value to transition.
          - Clicking rank p rotates order left by p → old first always → last.
        */}
        <div
          className="flex gap-[6px] h-[340px] sm:h-[380px] md:h-[450px] lg:h-[480px] w-full"
          onMouseLeave={() => setHovered(null)}
        >
          {/*
            Items stay in FIXED DOM order so React never moves nodes.
            Visual order comes from CSS `order` property.
            Motion `layout` FLIP-animates both position + size → silky smooth.
          */}
          {items.map((item, idx) => {
            const rank = order.indexOf(idx); // visual rank: 0=active/big
            const isActive = rank === 0;
            const isHovered = hovered === idx && !isActive;
            const fg = getFlexGrow(rank, isHovered);

            return (
              <motion.div
                key={item.id}
                layout
                transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => handleCardClick(rank)}
                onMouseEnter={() => setHovered(idx)}
                className={cn(
                  "relative overflow-hidden rounded-[14px] bg-slate-100 shadow-sm",
                  isActive ? "cursor-default" : "cursor-pointer"
                )}
                style={{
                  flexGrow: fg,
                  flexShrink: 1,
                  flexBasis: 0,
                  order: rank,
                }}
                aria-current={isActive ? "true" : undefined}
              >
                {/* Media — subtle scale on hover */}
                <div
                  className={cn(
                    "absolute inset-0 transition-transform duration-[520ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                    isHovered ? "scale-[1.05]" : "scale-100"
                  )}
                >
                  {item.component}
                </div>

                {/* Dark tint on inactive, lifts on hover */}
                {!isActive && (
                  <div
                    className={cn(
                      "absolute inset-0 pointer-events-none z-10 transition-colors duration-300",
                      isHovered ? "bg-black/5" : "bg-black/20"
                    )}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Active content below — fades in on change */}
        <div className="mt-6 flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-12 w-full lg:w-[65%] xl:w-[66%]">
          <div
            key={order[0]}
            className="space-y-1 flex-grow animate-in fade-in slide-in-from-bottom-2 duration-500"
          >
            <p className="text-[16px] md:text-[17px] text-slate-800 leading-relaxed pr-4">
              <span className="font-semibold text-slate-900">{activeItem.title}.</span>{" "}
              {activeItem.description}
            </p>
          </div>
          <div className="shrink-0 pt-1">
            <a
              href={activeItem.href}
              className="inline-flex items-center gap-1.5 text-[#635BFF] hover:text-[#0A2540] text-sm font-medium transition-colors border border-slate-200 hover:border-slate-300 rounded-full px-4 py-1.5 whitespace-nowrap bg-white shadow-sm"
            >
              {activeItem.linkText}{" "}
              <span className="text-[16px] leading-none pb-[2px]">›</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
