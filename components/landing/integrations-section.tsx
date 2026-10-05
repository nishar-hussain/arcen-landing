"use client";

import { useEffect, useState, useRef } from "react";
import {
  NetworkEthereum,
  NetworkStellar,
  NetworkSolana,
  NetworkArc,
  NetworkOptimism,
  NetworkArbitrumOne,
  NetworkPolygon,
  NetworkAvalanche,
  NetworkBinanceSmartChainTestnet,
  NetworkScrollSepolia,
  NetworkLineaSepolia,
  NetworkBlastSepolia,
  NetworkMantleSepolia,
  NetworkModeSepolia,
  NetworkZksyncSepolia,
} from "@web3icons/react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyIcon = React.ComponentType<any>;

type ChainEntry = {
  name: string;
  Icon?: AnyIcon;
  logoSrc?: string;
  logoAlt?: string;
  iconVariant?: "branded" | "mono" | "background";
  className?: string;
};

const rowOne: ChainEntry[] = [
  { name: "Ethereum", Icon: NetworkEthereum },
  { name: "Stellar", Icon: NetworkStellar },
  { name: "BOT Chain", logoSrc: "/bot-chain-logo-hd.png" },
  { name: "Solana", Icon: NetworkSolana },
  { name: "Arc", Icon: NetworkArc },
  { name: "Optimism", Icon: NetworkOptimism },
  { name: "Arbitrum", Icon: NetworkArbitrumOne },
  { name: "Polygon", Icon: NetworkPolygon },
  { name: "Avalanche", Icon: NetworkAvalanche },
  { name: "BNB Smart Chain", Icon: NetworkBinanceSmartChainTestnet },
  { name: "Scroll", Icon: NetworkScrollSepolia },
  { name: "Linea", Icon: NetworkLineaSepolia },
  { name: "Blast", Icon: NetworkBlastSepolia },
  { name: "Mantle", Icon: NetworkMantleSepolia },
  { name: "Mode", Icon: NetworkModeSepolia },
  { name: "zkSync", Icon: NetworkZksyncSepolia },
];

const rowTwo: ChainEntry[] = [
  { name: "zkSync", Icon: NetworkZksyncSepolia },
  { name: "Mode", Icon: NetworkModeSepolia },
  { name: "Mantle", Icon: NetworkMantleSepolia },
  { name: "Blast", Icon: NetworkBlastSepolia },
  { name: "Linea", Icon: NetworkLineaSepolia },
  { name: "Scroll", Icon: NetworkScrollSepolia },
  { name: "BNB Smart Chain", Icon: NetworkBinanceSmartChainTestnet },
  { name: "Avalanche", Icon: NetworkAvalanche },
  { name: "Polygon", Icon: NetworkPolygon },
  { name: "Arbitrum", Icon: NetworkArbitrumOne },
  { name: "Optimism", Icon: NetworkOptimism },
  { name: "BOT Chain", logoSrc: "/bot-chain-logo-hd.png" },
  { name: "Stellar", Icon: NetworkStellar },
  { name: "Solana", Icon: NetworkSolana },
  { name: "Arc", Icon: NetworkArc },
  { name: "Ethereum", Icon: NetworkEthereum },
];

function ChainCard({ chain }: { chain: ChainEntry }) {
  return (
    <div className="shrink-0 flex items-center gap-3 px-5 py-3 border border-foreground/10 hover:border-foreground/20 hover:bg-foreground/[0.02] transition-all duration-300">
      {chain.Icon ? (
        <chain.Icon size={32} variant={chain.iconVariant || "branded"} className="shrink-0" />
      ) : chain.logoSrc ? (
        <img
          src={chain.logoSrc}
          alt={chain.logoAlt || `${chain.name} logo`}
          className={`shrink-0 h-7 w-auto max-w-[60px] object-contain object-left ${chain.className || ""}`}
          loading="lazy"
        />
      ) : (
        <div className="w-8 h-8 rounded-full bg-foreground/10 text-foreground flex items-center justify-center font-bold text-sm shrink-0">
          {chain.name.charAt(0)}
        </div>
      )}
      <span className="text-sm font-medium whitespace-nowrap">{chain.name}</span>
    </div>
  );
}

export function IntegrationsSection() {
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
    <section id="integrations" ref={sectionRef} className="relative py-14 lg:py-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div
          className={`text-center max-w-3xl mx-auto mb-8 lg:mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-4">
            <span className="w-8 h-px bg-foreground/30" />
            Supported Networks
            <span className="w-8 h-px bg-foreground/30" />
          </span>
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
            Live network coverage
            <br />
            for ArcenPay.
          </h2>
        </div>
      </div>

      {/* Row 1: Forward */}
      <div className="w-full mb-4 overflow-hidden">
        <div className="flex gap-3 marquee w-max hover:[animation-play-state:paused]">
          {[...Array(2)].map((_, setIndex) => (
            <div key={setIndex} className="flex gap-3 shrink-0">
              {rowOne.map((chain) => (
                <ChainCard key={`${chain.name}-${setIndex}`} chain={chain} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Reverse */}
      <div className="w-full overflow-hidden">
        <div className="flex gap-3 marquee-reverse w-max hover:[animation-play-state:paused]">
          {[...Array(2)].map((_, setIndex) => (
            <div key={setIndex} className="flex gap-3 shrink-0">
              {rowTwo.map((chain) => (
                <ChainCard key={`${chain.name}-${setIndex}`} chain={chain} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
