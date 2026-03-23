"use client";

import { useEffect, useState, useRef } from "react";
import {
  NetworkEthereum,
  NetworkBase,
  NetworkOptimism,
  NetworkArbitrumOne,
  NetworkPolygon,
  NetworkPolygonZkevm,
  NetworkAvalanche,
  NetworkBinanceSmartChain,
  NetworkLinea,
  NetworkZksync,
  NetworkScroll,
  NetworkCelo,
  NetworkMode,
  NetworkBlast,
  NetworkMantle,
  NetworkMonad,
  NetworkGnosis,
  NetworkFantom,
  NetworkMoonbeam,
  NetworkZora,
  NetworkBerachain,
  NetworkSonic,
  NetworkUnichain,
  NetworkFraxtal,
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
  { name: "Ethereum",     Icon: NetworkEthereum          },
  { name: "Base",         Icon: NetworkBase               },
  { name: "Optimism",     Icon: NetworkOptimism           },
  { name: "Arbitrum",     Icon: NetworkArbitrumOne        },
  { name: "Polygon",      Icon: NetworkPolygon            },
  { name: "Avalanche",    Icon: NetworkAvalanche          },
  { name: "BNB Chain",    Icon: NetworkBinanceSmartChain  },
  { name: "Linea",        Icon: NetworkLinea              },
  { name: "zkSync Era",   Icon: NetworkZksync             },
  { name: "Scroll",       Icon: NetworkScroll             },
  { name: "Polygon zkEVM",Icon: NetworkPolygonZkevm       },
  { name: "Tempo",        logoSrc: "https://images.ctfassets.net/jmknojkteiuy/3dj5lB2pslSpiPcBvCP3wv/221e66b99d74791f613797c130009938/TEMPO-full-logo.svg", logoAlt: "Tempo logo", className: "dark:invert" },
];

const rowTwo: ChainEntry[] = [
  { name: "Celo",         Icon: NetworkCelo      },
  { name: "Mode",         Icon: NetworkMode      },
  { name: "Blast",        Icon: NetworkBlast     },
  { name: "Mantle",       Icon: NetworkMantle, iconVariant: "background" },
  { name: "Monad",        Icon: NetworkMonad     },
  { name: "Gnosis",       Icon: NetworkGnosis    },
  { name: "Fantom",       Icon: NetworkFantom    },
  { name: "Moonbeam",     Icon: NetworkMoonbeam  },
  { name: "Zora",         Icon: NetworkZora      },
  { name: "Berachain",    Icon: NetworkBerachain },
  { name: "Sonic",        Icon: NetworkSonic     },
  { name: "Unichain",     Icon: NetworkUnichain  },
  { name: "Fraxtal",      Icon: NetworkFraxtal   },
  { name: "HeLa",         logoSrc: "/hela-logo.svg", logoAlt: "HeLa chain logo" },
  { name: "Arc",          logoSrc: "https://cdn.prod.website-files.com/685311a976e7c248b5dfde95/688f6e47eca8d8e359537b5f_logo-ondark.svg", logoAlt: "Arc logo", className: "invert dark:invert-0" },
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
    <section id="integrations" ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div
          className={`text-center max-w-3xl mx-auto mb-16 lg:mb-24 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            EVM Chains
            <span className="w-8 h-px bg-foreground/30" />
          </span>
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-6">
            Built on the stack
            <br />
            you already trust.
          </h2>
          <p className="text-xl text-muted-foreground">
            Deploy once, settle anywhere. ArcenPay works across every major EVM-compatible chain with cross-chain GMP via Axelar.
          </p>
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
