"use client";

import { useEffect, useRef, useState } from "react";
import { Wallet, AppWindow, Box, Layers, Activity, ToggleRight } from "lucide-react";
import Image from "next/image";
import logo from "@/app/bglogo.png";

/* ─── Layout constants ────────────────────────────────────────────────
 * All positions are defined relative to the SVG viewBox (980 × 420).
 * Cards are placed with CSS that mirrors these coordinates.
 * ──────────────────────────────────────────────────────────────────── */

// Horizontal centers of the three main cards
const WALLET_CX = 140;
const ARCEN_CX  = 490;
const PRODUCT_CX = 840;

// Shared vertical center for the three main cards
const MAIN_CY = 210;

// Card half-dimensions (used for connector endpoints)
const WALLET_HW  = 77;  // half width of Wallet card (154/2)
const WALLET_HH  = 39;  // half height of Wallet card (78/2)
const ARCEN_HW   = 62;  // half width of Arcenpay card (124/2)
const ARCEN_HH   = 62;  // half height of Arcenpay card (124/2)
const PRODUCT_HW = 79;  // half width of Product app card (158/2)
const PRODUCT_HH = 49;  // half height of Product app card (98/2)

// Feature card positions (center of each card, arranged around Arcenpay)
const FEAT = {
  checkout:    { cx: 490, cy: 56  }, // above center
  plans:       { cx: 660, cy: 130 }, // upper-right
  metering:    { cx: 660, cy: 290 }, // lower-right
  flags:       { cx: 490, cy: 364 }, // below center
};

// Feature card approximate half-dimensions
const FEAT_HW = 90;
const FEAT_HH = 20;

export function HowItWorksSection() {
  const [phase, setPhase] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase(1);
          setTimeout(() => setPhase(2), 600);
          setTimeout(() => setPhase(3), 1200);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  /* ── Connector endpoints ──────────────────────────────────── */
  // Wallet → Arcenpay  (horizontal)
  const walletRight = WALLET_CX + WALLET_HW;
  const arcenLeft   = ARCEN_CX  - ARCEN_HW;

  // Arcenpay → Product  (horizontal)
  const arcenRight  = ARCEN_CX  + ARCEN_HW;
  const productLeft = PRODUCT_CX - PRODUCT_HW;

  // Arcenpay edges for feature connectors
  const arcenTop    = MAIN_CY - ARCEN_HH;
  const arcenBottom = MAIN_CY + ARCEN_HH;

  /* ── Curved paths from Arcenpay to feature cards ──────────── */
  // Checkout UI (above) — go up from top of Arcenpay card to bottom of checkout card
  const checkoutPath = `M ${ARCEN_CX} ${arcenTop} L ${ARCEN_CX} ${FEAT.checkout.cy + FEAT_HH}`;

  // Plans & Entitlements (upper-right) — exit from right side, curve up-right
  const plansPath = `M ${arcenRight} ${MAIN_CY - 26} L ${arcenRight + 14} ${MAIN_CY - 26} Q ${arcenRight + 28} ${MAIN_CY - 26} ${arcenRight + 28} ${MAIN_CY - 42} L ${arcenRight + 28} ${FEAT.plans.cy} L ${FEAT.plans.cx - FEAT_HW} ${FEAT.plans.cy}`;

  // Metering & Pricing (lower-right) — exit from right side, curve down-right
  const meteringPath = `M ${arcenRight} ${MAIN_CY + 26} L ${arcenRight + 14} ${MAIN_CY + 26} Q ${arcenRight + 28} ${MAIN_CY + 26} ${arcenRight + 28} ${MAIN_CY + 42} L ${arcenRight + 28} ${FEAT.metering.cy} L ${FEAT.metering.cx - FEAT_HW} ${FEAT.metering.cy}`;

  // Feature Flags (below) — go down from bottom of Arcenpay card to top of flags card
  const flagsPath = `M ${ARCEN_CX} ${arcenBottom} L ${ARCEN_CX} ${FEAT.flags.cy - FEAT_HH}`;

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative py-28 lg:py-40 bg-black text-white overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 40px, white 40px, white 41px)`,
        }}
      />

      <div className="relative z-10 max-w-[1100px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-20 lg:mb-28">
          <h2
            className="text-4xl lg:text-[3.6rem] font-display tracking-tight leading-[1.1]"
            style={{
              opacity: phase >= 1 ? 1 : 0,
              transform: phase >= 1 ? "translateY(0)" : "translateY(20px)",
              transition: "all 900ms cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            How it works
          </h2>
          <p
            className="mt-5 max-w-xl mx-auto text-[15px] lg:text-[16px] text-[#808090] leading-relaxed"
            style={{
              opacity: phase >= 1 ? 1 : 0,
              transform: phase >= 1 ? "translateY(0)" : "translateY(14px)",
              transition: "all 900ms cubic-bezier(0.22,1,0.36,1) 200ms",
            }}
          >
            ArcenPay separates billing logic from product code, so your team can launch subscriptions,
            usage pricing, overages, and credits without rebuilding core flows every time pricing changes.
          </p>
        </div>

        {/* ── Diagram container ─────────────────────────────── */}
        <div className="relative mx-auto w-full" style={{ maxWidth: "980px", aspectRatio: "980 / 420" }}>

          {/* ── SVG connector lines ─────────────────────────── */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 980 420"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Subtle guideline */}
            <line
              x1="0" y1={MAIN_CY} x2="980" y2={MAIN_CY}
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="1"
              style={{ opacity: phase >= 1 ? 1 : 0, transition: "opacity 700ms ease" }}
            />

            {/* ─── Static (dark) lines ──────────────────────── */}
            {/* Wallet → Arcenpay */}
            <line
              x1={walletRight} y1={MAIN_CY} x2={arcenLeft} y2={MAIN_CY}
              stroke="#1e1e24" strokeWidth="1"
              style={{ opacity: phase >= 2 ? 1 : 0, transition: "opacity 700ms ease" }}
            />
            {/* Arcenpay → Product */}
            <line
              x1={arcenRight} y1={MAIN_CY} x2={productLeft} y2={MAIN_CY}
              stroke="#1e1e24" strokeWidth="1"
              style={{ opacity: phase >= 2 ? 1 : 0, transition: "opacity 700ms ease 200ms" }}
            />

            {/* Feature connector base lines (dark) */}
            <path d={checkoutPath} stroke="#1e1e24" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"
              style={{ opacity: phase >= 3 ? 1 : 0, transition: "opacity 500ms ease 100ms" }} />
            <path d={plansPath} stroke="#1e1e24" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"
              style={{ opacity: phase >= 3 ? 1 : 0, transition: "opacity 500ms ease 220ms" }} />
            <path d={meteringPath} stroke="#1e1e24" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"
              style={{ opacity: phase >= 3 ? 1 : 0, transition: "opacity 500ms ease 340ms" }} />
            <path d={flagsPath} stroke="#1e1e24" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"
              style={{ opacity: phase >= 3 ? 1 : 0, transition: "opacity 500ms ease 460ms" }} />

            {/* ─── Animated (blue) lines ────────────────────── */}
            {/* Wallet → Arcenpay animated pulse */}
            <line
              x1={walletRight} y1={MAIN_CY} x2={arcenLeft} y2={MAIN_CY}
              stroke="rgb(0 0 255)" strokeWidth="1.2" strokeLinecap="round"
              pathLength="100" strokeDasharray="24 76"
              strokeDashoffset={phase >= 2 ? 0 : 100}
              style={{ opacity: phase >= 2 ? 0.95 : 0, transition: "opacity 300ms ease 250ms" }}
            />
            {phase >= 2 && (
              <line
                x1={walletRight} y1={MAIN_CY} x2={arcenLeft} y2={MAIN_CY}
                stroke="rgb(0 0 255)" strokeWidth="1.2" strokeLinecap="round"
                pathLength="100" strokeDasharray="24 76"
              >
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.4s" repeatCount="indefinite" />
              </line>
            )}

            {/* Arcenpay → Product animated pulse */}
            <line
              x1={arcenRight} y1={MAIN_CY} x2={productLeft} y2={MAIN_CY}
              stroke="rgb(0 0 255)" strokeWidth="1.2" strokeLinecap="round"
              pathLength="100" strokeDasharray="28 72"
              strokeDashoffset={phase >= 3 ? 0 : 100}
              style={{ opacity: phase >= 3 ? 0.95 : 0, transition: "opacity 300ms ease 860ms" }}
            />
            {phase >= 3 && (
              <line
                x1={arcenRight} y1={MAIN_CY} x2={productLeft} y2={MAIN_CY}
                stroke="rgb(0 0 255)" strokeWidth="1.2" strokeLinecap="round"
                pathLength="100" strokeDasharray="28 72"
              >
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.55s" begin="0.62s" repeatCount="indefinite" />
              </line>
            )}

            {/* Checkout UI connector animated */}
            <path d={checkoutPath} stroke="rgb(0 0 255)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"
              pathLength="100" strokeDasharray="22 78" strokeDashoffset={phase >= 3 ? 0 : 100}
              style={{ opacity: phase >= 3 ? 0.95 : 0, transition: "opacity 300ms ease 150ms" }}
            />
            {phase >= 3 && (
              <path d={checkoutPath} stroke="rgb(0 0 255)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"
                pathLength="100" strokeDasharray="22 78"
              >
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.35s" begin="0.05s" repeatCount="indefinite" />
              </path>
            )}

            {/* Plans & Entitlements connector animated */}
            <path d={plansPath} stroke="rgb(0 0 255)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"
              pathLength="100" strokeDasharray="18 82" strokeDashoffset={phase >= 3 ? 0 : 100}
              style={{ opacity: phase >= 3 ? 0.95 : 0, transition: "opacity 300ms ease 320ms" }}
            />
            {phase >= 3 && (
              <path d={plansPath} stroke="rgb(0 0 255)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"
                pathLength="100" strokeDasharray="18 82"
              >
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.15s" begin="0.18s" repeatCount="indefinite" />
              </path>
            )}

            {/* Metering & Pricing connector animated */}
            <path d={meteringPath} stroke="rgb(0 0 255)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"
              pathLength="100" strokeDasharray="18 82" strokeDashoffset={phase >= 3 ? 0 : 100}
              style={{ opacity: phase >= 3 ? 0.95 : 0, transition: "opacity 300ms ease 490ms" }}
            />
            {phase >= 3 && (
              <path d={meteringPath} stroke="rgb(0 0 255)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"
                pathLength="100" strokeDasharray="18 82"
              >
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.15s" begin="0.32s" repeatCount="indefinite" />
              </path>
            )}

            {/* Feature Flags connector animated */}
            <path d={flagsPath} stroke="rgb(0 0 255)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"
              pathLength="100" strokeDasharray="20 80" strokeDashoffset={phase >= 3 ? 0 : 100}
              style={{ opacity: phase >= 3 ? 0.95 : 0, transition: "opacity 300ms ease 660ms" }}
            />
            {phase >= 3 && (
              <path d={flagsPath} stroke="rgb(0 0 255)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"
                pathLength="100" strokeDasharray="20 80"
              >
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.3s" begin="0.48s" repeatCount="indefinite" />
              </path>
            )}
          </svg>

          {/* ── Card layer (HTML positioned with %) ─────────── */}
          {/* All cards use absolute positioning with percentage-based
              left/top derived from the viewBox constants above.
              transform: translate(-50%, -50%) centers each card on its anchor. */}

          {/* ── Wallet card (left) ──────────────────────────── */}
          <div
            className="absolute"
            style={{
              left: `${(WALLET_CX / 980) * 100}%`,
              top: `${(MAIN_CY / 420) * 100}%`,
              transform: `translate(-50%, -50%)${phase >= 2 ? "" : " translateX(-20px)"}`,
              opacity: phase >= 2 ? 1 : 0,
              transition: "all 800ms cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <div className="flex h-[78px] w-[154px] items-center justify-center gap-2.5 rounded-xl border border-[#1e1e24] bg-[#121217] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <Wallet className="h-4 w-4 text-[#6a6a78]" strokeWidth={1.7} />
              <span className="text-[15px] font-medium text-white/90">Wallet</span>
            </div>
          </div>

          {/* ── Arcenpay card (center) ──────────────────────── */}
          <div
            className="absolute"
            style={{
              left: `${(ARCEN_CX / 980) * 100}%`,
              top: `${(MAIN_CY / 420) * 100}%`,
              transform: `translate(-50%, -50%) ${phase >= 1 ? "scale(1)" : "scale(0.6)"}`,
              opacity: phase >= 1 ? 1 : 0,
              transition: "all 900ms cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <div className="relative flex h-[124px] w-[124px] items-center justify-center overflow-hidden rounded-[20px] border border-[#1f1f27] bg-[#14141a] shadow-[inset_0_1px_0_rgba(255,255,255,0.035)]">
              <div className="relative z-10 flex items-center justify-center">
                <Image src={logo} alt="ArcenPay" width={94} height={25} className="brightness-0 invert" />
              </div>
            </div>
          </div>

          {/* ── Product app card (right) ────────────────────── */}
          <div
            className="absolute"
            style={{
              left: `${(PRODUCT_CX / 980) * 100}%`,
              top: `${(MAIN_CY / 420) * 100}%`,
              transform: `translate(-50%, -50%)${phase >= 2 ? "" : " translateX(20px)"}`,
              opacity: phase >= 2 ? 1 : 0,
              transition: "all 800ms cubic-bezier(0.22,1,0.36,1) 300ms",
            }}
          >
            <div className="flex h-[98px] w-[158px] flex-col items-center justify-center gap-3 rounded-xl border border-[#1e1e24] bg-[#17171d] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <AppWindow className="h-4 w-4 text-[#7a7a86]" strokeWidth={1.6} />
              <span className="text-[15px] font-medium text-white/92">Product app</span>
            </div>
          </div>

          {/* ── Feature cards ───────────────────────────────── */}
          {/* Checkout UI — above center */}
          <div
            className="absolute"
            style={{
              left: `${(FEAT.checkout.cx / 980) * 100}%`,
              top: `${(FEAT.checkout.cy / 420) * 100}%`,
              transform: `translate(-50%, -50%)${phase >= 3 ? "" : " translateY(10px)"}`,
              opacity: phase >= 3 ? 1 : 0,
              transition: "all 600ms cubic-bezier(0.22,1,0.36,1) 100ms",
            }}
          >
            <FeatureCard icon={Box} label="Checkout UI" dotColor="#f472b6" />
          </div>

          {/* Plans & Entitlements — upper-right */}
          <div
            className="absolute"
            style={{
              left: `${(FEAT.plans.cx / 980) * 100}%`,
              top: `${(FEAT.plans.cy / 420) * 100}%`,
              transform: `translate(-50%, -50%)${phase >= 3 ? "" : " translateY(10px)"}`,
              opacity: phase >= 3 ? 1 : 0,
              transition: "all 600ms cubic-bezier(0.22,1,0.36,1) 220ms",
            }}
          >
            <FeatureCard icon={Layers} label="Plans & Entitlements" dotColor="#86efac" />
          </div>

          {/* Metering & Pricing — lower-right */}
          <div
            className="absolute"
            style={{
              left: `${(FEAT.metering.cx / 980) * 100}%`,
              top: `${(FEAT.metering.cy / 420) * 100}%`,
              transform: `translate(-50%, -50%)${phase >= 3 ? "" : " translateY(10px)"}`,
              opacity: phase >= 3 ? 1 : 0,
              transition: "all 600ms cubic-bezier(0.22,1,0.36,1) 340ms",
            }}
          >
            <FeatureCard icon={Activity} label="Metering & Pricing" dotColor="rgb(0 0 255)" />
          </div>

          {/* Feature Flags — below center */}
          <div
            className="absolute"
            style={{
              left: `${(FEAT.flags.cx / 980) * 100}%`,
              top: `${(FEAT.flags.cy / 420) * 100}%`,
              transform: `translate(-50%, -50%)${phase >= 3 ? "" : " translateY(10px)"}`,
              opacity: phase >= 3 ? 1 : 0,
              transition: "all 600ms cubic-bezier(0.22,1,0.36,1) 460ms",
            }}
          >
            <FeatureCard icon={ToggleRight} label="Feature Flags" dotColor="#d4d4d8" />
          </div>

        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, label, dotColor }: { icon: React.ComponentType<{ className?: string; strokeWidth?: number }>; label: string; dotColor: string }) {
  return (
    <div className="relative flex items-center gap-2.5 rounded-xl border border-[#23232b] bg-[#17171d] py-3 pl-4 pr-10 whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.025)]">
      <Icon className="h-3.5 w-3.5 text-[#686876]" strokeWidth={1.6} />
      <span className="text-[15px] font-medium text-[#9a9aa7]">{label}</span>
      <span
        className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: dotColor }}
      />
    </div>
  );
}
