"use client";

import { useEffect, useRef, useState } from "react";
import { Wallet, AppWindow, Box, Layers, Activity, ToggleRight } from "lucide-react";
import Image from "next/image";
import logo from "@/app/bglogo.png";
import { motion } from "framer-motion";

/* ─── Layout constants (viewBox 980 × 420) ─────────────────────── */
const WALLET_CX = 140, ARCEN_CX = 490, PRODUCT_CX = 840, MAIN_CY = 210;
const WALLET_HW = 77, ARCEN_HW = 62, ARCEN_HH = 62, PRODUCT_HW = 79;
const FEAT = {
  checkout: { cx: 490, cy: 56 },
  plans:    { cx: 660, cy: 130 },
  metering: { cx: 660, cy: 290 },
  flags:    { cx: 490, cy: 364 },
};
const FEAT_HH = 20;

export function HowItWorksSection() {
  const [phase, setPhase] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setPhase(1); setTimeout(() => setPhase(2), 600); setTimeout(() => setPhase(3), 1200); }},
      { threshold: 0.2 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const wR = WALLET_CX + WALLET_HW, aL = ARCEN_CX - ARCEN_HW;
  const aR = ARCEN_CX + ARCEN_HW, pL = PRODUCT_CX - PRODUCT_HW;
  const aT = MAIN_CY - ARCEN_HH, aB = MAIN_CY + ARCEN_HH;

  const checkoutPath = `M ${ARCEN_CX} ${aT} L ${ARCEN_CX} ${FEAT.checkout.cy + FEAT_HH}`;
  const plansPath = `M ${aR} ${MAIN_CY - 26} L ${aR + 14} ${MAIN_CY - 26} Q ${aR + 28} ${MAIN_CY - 26} ${aR + 28} ${MAIN_CY - 42} L ${aR + 28} ${FEAT.plans.cy} L ${FEAT.plans.cx - 90} ${FEAT.plans.cy}`;
  const meteringPath = `M ${aR} ${MAIN_CY + 26} L ${aR + 14} ${MAIN_CY + 26} Q ${aR + 28} ${MAIN_CY + 26} ${aR + 28} ${MAIN_CY + 42} L ${aR + 28} ${FEAT.metering.cy} L ${FEAT.metering.cx - 90} ${FEAT.metering.cy}`;
  const flagsPath = `M ${ARCEN_CX} ${aB} L ${ARCEN_CX} ${FEAT.flags.cy - FEAT_HH}`;

  const pct = (v: number, max: number) => `${(v / max) * 100}%`;

  /* Connector node positions for glowing dots */
  const nodes = [
    { x: wR, y: MAIN_CY }, { x: aL, y: MAIN_CY }, { x: aR, y: MAIN_CY }, { x: pL, y: MAIN_CY },
    { x: ARCEN_CX, y: aT }, { x: ARCEN_CX, y: aB },
    { x: FEAT.plans.cx - 90, y: FEAT.plans.cy }, { x: FEAT.metering.cx - 90, y: FEAT.metering.cy },
  ];

  return (
    <section id="how-it-works" ref={sectionRef} className="relative py-28 lg:py-40 bg-black text-white overflow-hidden">
      {/* Diagonal hatch */}
      <div className="absolute inset-0 opacity-[0.018] pointer-events-none"
        style={{ backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 40px, white 40px, white 41px)` }} />

      {/* Ambient glow behind center */}
      <div className="absolute pointer-events-none" style={{
        left: '50%', top: '55%', transform: 'translate(-50%, -50%)',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(0,0,255,0.06) 0%, rgba(0,0,255,0.02) 35%, transparent 70%)',
        opacity: phase >= 1 ? 1 : 0, transition: 'opacity 1.5s ease',
      }} />

      <div className="relative z-10 max-w-[1100px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-20 lg:mb-28">
          <h2 className="text-4xl lg:text-[3.6rem] font-display tracking-tight leading-[1.1]"
            style={{ opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? 'translateY(0)' : 'translateY(20px)', transition: 'all 900ms cubic-bezier(0.22,1,0.36,1)' }}>
            How it works
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-[15px] lg:text-[16px] text-[#808090] leading-relaxed"
            style={{ opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? 'translateY(0)' : 'translateY(14px)', transition: 'all 900ms cubic-bezier(0.22,1,0.36,1) 200ms' }}>
            ArcenPay separates billing logic from product code, so your team can launch subscriptions,
            usage pricing, overages, and credits without rebuilding core flows every time pricing changes.
          </p>
        </div>

        {/* ── Diagram ──────────────────────────────────────── */}
        <div className="relative mx-auto w-full" style={{ maxWidth: '980px', aspectRatio: '980 / 420' }}>

          {/* Dot grid background */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 980 420" preserveAspectRatio="xMidYMid meet">
            <defs>
              <pattern id="dotgrid" width="28" height="28" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="0.6" fill="rgba(255,255,255,0.06)" />
              </pattern>
            </defs>
            <rect width="980" height="420" fill="url(#dotgrid)" style={{ opacity: phase >= 1 ? 1 : 0, transition: 'opacity 1.2s ease 400ms' }} />
          </svg>

          {/* SVG connectors */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 980 420" fill="none" preserveAspectRatio="xMidYMid meet">
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="glowSoft">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            {/* Subtle center line */}
            <line x1="0" y1={MAIN_CY} x2="980" y2={MAIN_CY} stroke="rgba(255,255,255,0.025)" strokeWidth="1"
              style={{ opacity: phase >= 1 ? 1 : 0, transition: 'opacity 700ms ease' }} />

            {/* ── Dark base lines ─── */}
            <line x1={wR} y1={MAIN_CY} x2={aL} y2={MAIN_CY} stroke="#1e1e24" strokeWidth="1"
              style={{ opacity: phase >= 2 ? 1 : 0, transition: 'opacity 700ms ease' }} />
            <line x1={aR} y1={MAIN_CY} x2={pL} y2={MAIN_CY} stroke="#1e1e24" strokeWidth="1"
              style={{ opacity: phase >= 2 ? 1 : 0, transition: 'opacity 700ms ease 200ms' }} />
            {[checkoutPath, plansPath, meteringPath, flagsPath].map((d, i) => (
              <path key={`base-${i}`} d={d} stroke="#1e1e24" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"
                style={{ opacity: phase >= 3 ? 1 : 0, transition: `opacity 500ms ease ${100 + i * 120}ms` }} />
            ))}

            {/* ── Animated blue lines with glow ─── */}
            {/* Wallet → Arcenpay */}
            {phase >= 2 && (
              <line x1={wR} y1={MAIN_CY} x2={aL} y2={MAIN_CY} stroke="rgb(0,0,255)" strokeWidth="1.4" strokeLinecap="round"
                pathLength="100" strokeDasharray="24 76" filter="url(#glow)" opacity="0.9">
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.4s" repeatCount="indefinite" />
              </line>
            )}
            {/* Arcenpay → Product */}
            {phase >= 3 && (
              <line x1={aR} y1={MAIN_CY} x2={pL} y2={MAIN_CY} stroke="rgb(0,0,255)" strokeWidth="1.4" strokeLinecap="round"
                pathLength="100" strokeDasharray="28 72" filter="url(#glow)" opacity="0.9">
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.55s" begin="0.62s" repeatCount="indefinite" />
              </line>
            )}

            {/* Feature connectors animated */}
            {phase >= 3 && [
              { d: checkoutPath, da: '22 78', dur: '1.35s', begin: '0.05s' },
              { d: plansPath,    da: '18 82', dur: '1.15s', begin: '0.18s' },
              { d: meteringPath, da: '18 82', dur: '1.15s', begin: '0.32s' },
              { d: flagsPath,    da: '20 80', dur: '1.3s',  begin: '0.48s' },
            ].map((l, i) => (
              <path key={`anim-${i}`} d={l.d} stroke="rgb(0,0,255)" strokeWidth="1.4" fill="none"
                strokeLinecap="round" strokeLinejoin="round" pathLength="100" strokeDasharray={l.da}
                filter="url(#glow)" opacity="0.9">
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur={l.dur} begin={l.begin} repeatCount="indefinite" />
              </path>
            ))}

            {/* ── Glowing connection nodes ─── */}
            {nodes.map((n, i) => (
              <g key={`node-${i}`} style={{ opacity: phase >= 2 ? 1 : 0, transition: `opacity 600ms ease ${200 + i * 80}ms` }}>
                <circle cx={n.x} cy={n.y} r="6" fill="rgba(0,0,255,0.15)" filter="url(#glowSoft)">
                  <animate attributeName="r" values="4;7;4" dur="2.5s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.6;1;0.6" dur="2.5s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
                </circle>
                <circle cx={n.x} cy={n.y} r="2" fill="rgb(0,0,255)" opacity="0.95" />
              </g>
            ))}
          </svg>

          {/* ── Cards ──────────────────────────────────────── */}

          {/* Wallet */}
          <div className="absolute z-40" style={{
            left: pct(WALLET_CX, 980), top: pct(MAIN_CY, 420),
            transform: `translate(-50%, -50%)${phase >= 2 ? '' : ' translateX(-20px)'}`,
            opacity: phase >= 2 ? 1 : 0, transition: 'all 800ms cubic-bezier(0.22,1,0.36,1)',
          }}>
            <motion.div drag dragConstraints={{ left: -40, right: 40, top: -40, bottom: 40 }} dragElastic={0.3} dragSnapToOrigin whileDrag={{ scale: 1.05, cursor: "grabbing" }} style={{ cursor: "grab" }}>
              <MainCard>
                <Wallet className="h-4 w-4 text-[#7a7a8a]" strokeWidth={1.7} />
                <span className="text-[15px] font-medium text-white/90">Wallet</span>
              </MainCard>
            </motion.div>
          </div>

          {/* Arcenpay (hero center) */}
          <div className="absolute z-40" style={{
            left: pct(ARCEN_CX, 980), top: pct(MAIN_CY, 420),
            transform: `translate(-50%, -50%) ${phase >= 1 ? 'scale(1)' : 'scale(0.6)'}`,
            opacity: phase >= 1 ? 1 : 0, transition: 'all 900ms cubic-bezier(0.22,1,0.36,1)',
          }}>
            <motion.div drag dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }} dragElastic={0.3} dragSnapToOrigin whileDrag={{ scale: 1.05, cursor: "grabbing" }} style={{ cursor: "grab" }}>
              {/* Outer glow ring */}
              <div className="absolute -inset-[1px] rounded-[21px] opacity-60 pointer-events-none" style={{
                background: 'conic-gradient(from 0deg, rgba(0,0,255,0.3), rgba(0,0,255,0.05) 25%, transparent 50%, rgba(0,0,255,0.05) 75%, rgba(0,0,255,0.3))',
                animation: 'hiw-spin 8s linear infinite',
              }} />
              {/* Card */}
              <div className="relative flex h-[124px] w-[124px] items-center justify-center overflow-hidden rounded-[20px] border border-[#2a2a36] bg-[#0e0e14]"
                style={{ boxShadow: '0 0 40px rgba(0,0,255,0.08), 0 0 80px rgba(0,0,255,0.04), inset 0 1px 0 rgba(255,255,255,0.05)' }}>
                {/* Inner ambient glow */}
                <div className="absolute inset-0 rounded-[20px] pointer-events-none" style={{
                  background: 'radial-gradient(circle at 50% 30%, rgba(0,0,255,0.08) 0%, transparent 60%)',
                }} />
                <div className="relative z-10 flex items-center justify-center pointer-events-none">
                  <Image src={logo} alt="ArcenPay" width={94} height={25} className="brightness-0 invert" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Product app */}
          <div className="absolute z-40" style={{
            left: pct(PRODUCT_CX, 980), top: pct(MAIN_CY, 420),
            transform: `translate(-50%, -50%)${phase >= 2 ? '' : ' translateX(20px)'}`,
            opacity: phase >= 2 ? 1 : 0, transition: 'all 800ms cubic-bezier(0.22,1,0.36,1) 300ms',
          }}>
            <motion.div drag dragConstraints={{ left: -40, right: 40, top: -40, bottom: 40 }} dragElastic={0.3} dragSnapToOrigin whileDrag={{ scale: 1.05, cursor: "grabbing" }} style={{ cursor: "grab" }}>
              <MainCard col>
                <AppWindow className="h-4 w-4 text-[#7a7a8a]" strokeWidth={1.6} />
                <span className="text-[15px] font-medium text-white/90">Product app</span>
              </MainCard>
            </motion.div>
          </div>

          {/* Feature cards */}
          {([
            { feat: FEAT.checkout, icon: Box,          label: 'Checkout UI',          dot: '#f472b6', delay: 100,  idx: 0 },
            { feat: FEAT.plans,    icon: Layers,       label: 'Plans & Entitlements', dot: '#86efac', delay: 220,  idx: 1 },
            { feat: FEAT.metering, icon: Activity,     label: 'Metering & Pricing',   dot: 'rgb(0,0,255)', delay: 340, idx: 2 },
            { feat: FEAT.flags,    icon: ToggleRight,  label: 'Feature Flags',        dot: '#d4d4d8', delay: 460,  idx: 3 },
          ] as const).map((f) => (
            <div key={f.label} className="absolute z-30" style={{
              left: pct(f.feat.cx, 980), top: pct(f.feat.cy, 420),
              transform: `translate(-50%, -50%)${phase >= 3 ? '' : ' translateY(10px)'}`,
              opacity: phase >= 3 ? 1 : 0,
              transition: `all 600ms cubic-bezier(0.22,1,0.36,1) ${f.delay}ms`,
            }}>
              <motion.div drag dragConstraints={{ left: -30, right: 30, top: -30, bottom: 30 }} dragElastic={0.3} dragSnapToOrigin whileDrag={{ scale: 1.05, cursor: "grabbing" }} style={{ cursor: "grab" }}>
                <FeatureCard icon={f.icon} label={f.label} dotColor={f.dot} idx={f.idx} />
              </motion.div>
            </div>
          ))}
        </div>
      </div>


    </section>
  );
}

/* ── Shared card components ─────────────────────────────────────── */

function MainCard({ children, col }: { children: React.ReactNode; col?: boolean }) {
  return (
    <div className="group relative">
      {/* Gradient border glow */}
      <div className="absolute -inset-[0.5px] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'linear-gradient(135deg, rgba(0,0,255,0.25), rgba(0,0,255,0.05), rgba(0,0,255,0.15))' }} />
      <div className={`relative flex ${col ? 'h-[98px] w-[158px] flex-col gap-3' : 'h-[78px] w-[154px] gap-2.5'} items-center justify-center rounded-xl border border-[#1e1e28] bg-[#0f0f15] backdrop-blur-sm`}
        style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04), 0 4px 24px rgba(0,0,0,0.3)' }}>
        {/* Shine sweep */}
        <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
            style={{ background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.03) 45%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.03) 55%, transparent 60%)', animation: 'hiw-shimmer 3s ease-in-out infinite' }} />
        </div>
        {children}
      </div>
    </div>
  );
}

function FeatureCard({ icon: Icon, label, dotColor, idx }: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  dotColor: string;
  idx: number;
}) {
  const floatDurs = ['4.5s', '5s', '4.8s', '5.2s'];
  return (
    <div className="group relative" style={{ animation: `hiw-float${idx} ${floatDurs[idx]} ease-in-out infinite` }}>
      {/* Hover glow border */}
      <div className="absolute -inset-[0.5px] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(135deg, ${dotColor}33, transparent 60%, ${dotColor}22)` }} />
      <div className="relative flex items-center gap-2.5 rounded-xl border border-[#1e1e28] bg-[#0f0f15]/90 backdrop-blur-sm py-3 pl-4 pr-10 whitespace-nowrap"
        style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.03), 0 4px 20px rgba(0,0,0,0.25)' }}>
        <Icon className="h-3.5 w-3.5 text-[#686876]" strokeWidth={1.6} />
        <span className="text-[13px] font-medium tracking-wide text-[#9a9aaa]">{label}</span>
        {/* Status dot with glow */}
        <span className="absolute right-3 top-3 flex items-center justify-center">
          <span className="absolute h-4 w-4 rounded-full opacity-30 animate-ping" style={{ backgroundColor: dotColor }} />
          <span className="relative h-2 w-2 rounded-full" style={{ backgroundColor: dotColor, boxShadow: `0 0 6px ${dotColor}88` }} />
        </span>
      </div>
    </div>
  );
}
