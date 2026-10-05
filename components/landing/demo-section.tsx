"use client";

import { useState } from "react";
import { Play } from "lucide-react";

const VIDEO_ID = "Y5o8oTCU_Zw";

export function DemoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="demo" className="relative py-24 lg:py-32 border-t border-foreground/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 lg:mb-16">
          <div>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Demo
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
              See ArcenPay
              <br />
              in action.
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
            A walkthrough of wallet-native subscriptions, entitlement gating,
            and autonomous agent payments — settled across BOT Chain, Stellar,
            Solana, and Arc.
          </p>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-foreground/10 bg-black shadow-sm">
          {playing ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
              title="ArcenPay demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 h-full w-full cursor-pointer"
              aria-label="Play ArcenPay demo video"
            >
              <img
                src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                onError={(e) => {
                  e.currentTarget.src = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`;
                }}
                alt="ArcenPay demo video"
                className="h-full w-full object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-background/90 backdrop-blur transition-transform duration-300 group-hover:scale-110">
                  <Play className="h-8 w-8 translate-x-0.5 fill-foreground text-foreground" />
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}