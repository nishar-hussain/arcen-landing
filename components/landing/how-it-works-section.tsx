"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Wallet, AppWindow, ShoppingCart, Layers, Activity, ToggleRight } from "lucide-react";
import Image from "next/image";
import logo from "@/app/bglogo.png";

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

  const pWalletHub = "M 220 300 L 340 300";
  const pHubTop = "M 400 240 L 400 132";
  const pHubBottom = "M 400 360 L 400 468";
  const pHubRight = "M 460 300 L 730 300";
  const pHubPlans = "M 460 300 L 520 300 A 20 20 0 0 0 540 280 L 540 170 A 20 20 0 0 1 560 150 L 655 150";
  const pHubMetering = "M 460 300 L 580 300 A 20 20 0 0 1 600 320 L 600 430 A 20 20 0 0 0 620 450 L 655 450";

  const allPaths = [pWalletHub, pHubTop, pHubBottom, pHubRight, pHubPlans, pHubMetering].join(" ");

  return (
    <section id="how-it-works" ref={sectionRef} className="relative py-28 lg:py-40 bg-[#0b0d14] text-white overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 lg:mb-24">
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

        <div className="relative mx-auto w-full" style={{ maxWidth: '1000px', aspectRatio: '1000 / 600' }}>
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet">
            <defs>
              <filter id="blur-sm" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" /></filter>
              <filter id="blur-md" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="8" /></filter>
              <filter id="blur-lg" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16" /></filter>
              <filter id="glow-intense" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="8" result="blur1" />
                <feGaussianBlur stdDeviation="16" result="blur2" />
                <feMerge><feMergeNode in="blur2" /><feMergeNode in="blur1" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            {/* Base Tubes */}
            <g style={{ opacity: phase >= 2 ? 1 : 0, transition: 'opacity 1s ease' }}>
              <Tube d={allPaths} />
            </g>

            {/* Liquid Flows */}
            {phase >= 3 && (
              <>
                <LiquidGlow d={pWalletHub} length={120} duration="2.5s" delay="0s" />
                <LiquidGlow d={pHubTop} length={108} duration="2s" delay="0.5s" />
                <LiquidGlow d={pHubBottom} length={108} duration="2s" delay="1s" />
                <LiquidGlow d={pHubRight} length={270} duration="3s" delay="0s" />
                <LiquidGlow d={pHubPlans} length={328} duration="3.5s" delay="0.2s" />
                <LiquidGlow d={pHubMetering} length={328} duration="3.5s" delay="0.4s" />
              </>
            )}

            {/* Floating Icons */}
            <g style={{ opacity: phase >= 2 ? 1 : 0, transition: 'opacity 1s ease' }}>
              <FloatIcon cx={280} cy={300} delay={0}><BaseIcon /></FloatIcon>
              <FloatIcon cx={400} cy={186} delay={0.3}><UsdcIcon /></FloatIcon>
              <FloatIcon cx={400} cy={414} delay={0.6}><EthIcon /></FloatIcon>
              <FloatIcon cx={660} cy={300} delay={0.9}><ReactIcon /></FloatIcon>
            </g>

            {/* Cards using foreignObject */}
            <g style={{ opacity: phase >= 1 ? 1 : 0, transition: 'opacity 1s ease' }}>
              {/* Center Hub */}
              <foreignObject x={340} y={240} width={120} height={120} className="pointer-events-auto">
                <motion.div drag dragConstraints={{ left: -10, right: 10, top: -10, bottom: 10 }} dragElastic={0.2} whileDrag={{ scale: 1.05, cursor: "grabbing" }} className="w-full h-full cursor-grab">
                  <div className="w-full h-full flex flex-col items-center justify-center rounded-[24px] bg-[#0d0f16] border border-[#2a2e40] shadow-[0_0_50px_rgba(37,99,235,0.15),inset_0_1px_0_rgba(255,255,255,0.05)] relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.15),transparent_60%)]" />
                    <div className="relative z-10 flex flex-col items-center justify-center gap-3">
                      <Image src={logo} alt="ArcenPay" width={86} height={24} className="brightness-0 invert drop-shadow-[0_2px_10px_rgba(255,255,255,0.3)]" />
                    </div>
                  </div>
                </motion.div>
              </foreignObject>

              {/* Nodes */}
              <NodeCard cx={140} cy={300} width={160} height={64} title="Wallet" icon={Wallet} color="#3b82f6" />
              <NodeCard cx={820} cy={300} width={180} height={64} title="Product app" icon={AppWindow} color="#8b5cf6" />
              <NodeCard cx={400} cy={100} width={180} height={64} title="Checkout UI" icon={ShoppingCart} color="#f43f5e" />
              <NodeCard cx={400} cy={500} width={180} height={64} title="Feature Flags" icon={ToggleRight} color="#10b981" />
              <NodeCard cx={760} cy={150} width={210} height={64} title="Plans & Entitlements" icon={Layers} color="#f59e0b" />
              <NodeCard cx={760} cy={450} width={210} height={64} title="Metering & Pricing" icon={Activity} color="#06b6d4" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}

function Tube({ d }: { d: string }) {
  return (
    <g>
      <path d={d} fill="none" stroke="rgba(0,0,0,0.6)" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" transform="translate(0, 12)" filter="url(#blur-lg)" />
      <path d={d} fill="none" stroke="#12151e" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#0b0c12" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" transform="translate(0, -6)" />
      <path d={d} fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" transform="translate(0, 10)" />
    </g>
  );
}

function LiquidGlow({ d, length, duration, delay }: { d: string; length: number; duration: string; delay: string }) {
  const dashoffsetValues = `${length + 150};0`;
  return (
    <g>
      <path d={d} fill="none" stroke="#3b82f6" strokeWidth="14" strokeLinecap="round" strokeDasharray={`150 ${length}`} opacity="0.7" filter="url(#glow-intense)">
        <animate attributeName="stroke-dashoffset" values={dashoffsetValues} dur={duration} begin={delay} repeatCount="indefinite" />
      </path>
      <path d={d} fill="none" stroke="#93c5fd" strokeWidth="6" strokeLinecap="round" strokeDasharray={`150 ${length}`} opacity="1" filter="url(#blur-sm)">
        <animate attributeName="stroke-dashoffset" values={dashoffsetValues} dur={duration} begin={delay} repeatCount="indefinite" />
      </path>
      <path d={d} fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeDasharray={`150 ${length}`} opacity="1">
        <animate attributeName="stroke-dashoffset" values={dashoffsetValues} dur={duration} begin={delay} repeatCount="indefinite" />
      </path>
    </g>
  );
}

function NodeCard({ cx, cy, width, height, title, icon: Icon, color }: any) {
  return (
    <foreignObject x={cx - width/2} y={cy - height/2} width={width} height={height} className="pointer-events-auto">
      <motion.div drag dragConstraints={{ left: -10, right: 10, top: -10, bottom: 10 }} dragElastic={0.2} whileDrag={{ scale: 1.05, cursor: "grabbing" }} className="w-full h-full cursor-grab">
        <div className="w-full h-full flex items-center gap-3 px-4 rounded-[20px] bg-[#161923] border border-white/5 shadow-[0_12px_30px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.05)] relative overflow-hidden group">
          {/* Subtle gradient hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(circle at 10% 50%, ${color}15, transparent 60%)` }} />
          
          <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-[12px] bg-[#1d202f] border border-white/5 relative z-10 shadow-inner">
            <div className="absolute inset-0 rounded-[12px] opacity-20 blur-[6px]" style={{ backgroundColor: color }} />
            <Icon className="w-[18px] h-[18px] relative z-10" style={{ color }} />
          </div>
          <span className="text-[14px] font-medium text-[#e2e8f0] tracking-wide relative z-10">{title}</span>
        </div>
      </motion.div>
    </foreignObject>
  );
}

function FloatIcon({ cx, cy, children, delay }: { cx: number; cy: number; children: React.ReactNode; delay: number }) {
  return (
    <g transform={`translate(${cx - 20}, ${cy - 20})`}>
      <motion.g animate={{ y: [-4, 4, -4] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}>
        <foreignObject x="0" y="0" width="40" height="40">
           <div className="w-10 h-10 rounded-[14px] bg-[#1d202f] border border-white/5 shadow-[0_8px_16px_rgba(0,0,0,0.4)] flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-opacity" />
             {children}
           </div>
        </foreignObject>
      </motion.g>
    </g>
  );
}

function BaseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22">
      <circle cx="12" cy="12" r="10" fill="#0052FF" />
      <circle cx="12" cy="12" r="4" fill="white" />
    </svg>
  );
}

function UsdcIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22">
      <circle cx="12" cy="12" r="10" fill="#2775CA" />
      <text x="12" y="16" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">$</text>
    </svg>
  );
}

function EthIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18">
      <path d="M12 2L6 12l6 4 6-4-6-10zm0 15.5l-6-6 6 8.5 6-8.5-6 6z" fill="#627EEA"/>
    </svg>
  );
}

function ReactIcon() {
  return (
    <svg viewBox="-11.5 -10.23174 23 20.46348" width="22" height="22">
      <circle cx="0" cy="0" r="2.05" fill="#38bdf8"/>
      <g stroke="#38bdf8" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
      </g>
    </svg>
  );
}
