"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Bot } from "lucide-react";
import { WalletMetamask, TokenUSDC, TokenUSDT, NetworkStellar, NetworkSolana, WalletPhantom } from '@web3icons/react';
import { cn } from "@/lib/utils";

interface IntegrationNode {
  id: string;
  label: string;
  x: number;
  y: number;
  type: "main" | "integration" | "dashed" | "app-grid" | "snowflake" | "container" | "animated-top-node" | "animated-bottom-row";
  width?: number;
  height?: number;
  hasLink?: boolean;
  hoverColor?: string;
}

const RANDOM_COLORS = [
  "#ec4899", "#eab308", "#10b981", "#8b5cf6", 
  "#06b6d4", "#f97316", "#3b82f6", "#a855f7", 
  "#f43f5e", "#14b8a6", "#ef4444"
];

export function HowItWorksSection() {
  const [phase, setPhase] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        setIsVisible(e.isIntersecting);
        if (e.isIntersecting && phase === 0) {
          setPhase(1);
          setTimeout(() => setPhase(2), 600);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, [phase]);

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const parentWidth = containerRef.current.parentElement?.clientWidth || window.innerWidth;
        const newScale = Math.min(1, (parentWidth - 48) / 1100);
        setScale(newScale);
      }
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const nodes: IntegrationNode[] = [
    // Top container
    { id: "top-container", label: "", x: 225, y: 40, width: 650, height: 56, type: "container" },

    // Top
    { id: "checkout", label: "Subscription UI", x: 235, y: 50, width: 130, height: 36, type: "animated-top-node", hoverColor: "#ec4899" }, // pink
    { id: "wallets", label: "Entitlements", x: 375, y: 50, width: 120, height: 36, type: "animated-top-node", hoverColor: "#eab308" }, // yellow
    { id: "subs", label: "Track Usage", x: 505, y: 50, width: 130, height: 36, type: "animated-top-node", hoverColor: "#10b981" }, // emerald
    { id: "usage", label: "Feature Flags", x: 645, y: 50, width: 120, height: 36, type: "animated-top-node", hoverColor: "#8b5cf6" }, // violet
    { id: "agents", label: "AI Agents", x: 775, y: 50, width: 90, height: 36, type: "animated-top-node", hoverColor: "#06b6d4" }, // cyan

    // Left
    { id: "sdk", label: "Arcen SDK", x: 300, y: 130, width: 90, height: 36, type: "integration", hoverColor: "#f97316" }, // orange
    { id: "app-grid", label: "", x: 40, y: 200, width: 180, height: 120, type: "app-grid" },

    // Center
    { id: "arcenpay", label: "ArcenPay", x: 480, y: 200, width: 140, height: 80, type: "main", hoverColor: "#a855f7" }, // purple

    // Right
    { id: "events", label: "Webhooks & APIs", x: 690, y: 130, width: 140, height: 36, type: "integration", hoverColor: "#f43f5e" }, // rose
    { id: "pipeline", label: "dApp Ecosystem", x: 810, y: 240, width: 140, height: 36, type: "integration", hoverColor: "#14b8a6" }, // teal
    { id: "snowflake", label: "", x: 1010, y: 230, width: 60, height: 60, type: "snowflake" },

    // Bottom
    { id: "settlement", label: "On-Chain Settlement", x: 470, y: 340, width: 160, height: 36, type: "integration", hoverColor: "#ef4444" }, // red
    { id: "animated-bottom", label: "", x: 0, y: 0, width: 0, height: 0, type: "animated-bottom-row" },
  ];

  const connectionPaths = [
    // --- Vertical Drops from Top Container ---
    "M 345 96 L 345 130", // Top to SDK
    "M 760 96 L 760 130", // Top to Webhooks

    // --- Left Side Connections to ArcenPay ---
    "M 180 258 L 480 258", // App Grid straight to ArcenPay
    "M 345 166 L 345 210 Q 345 220 355 220 L 480 220", // SDK drops and curves into top-left of ArcenPay

    // --- Right Side Connections to ArcenPay ---
    "M 810 258 L 620 258", // Pipeline straight to ArcenPay
    "M 760 166 L 760 210 Q 760 220 750 220 L 620 220", // Webhooks drops and curves into top-right of ArcenPay

    // --- Outermost Connections ---
    "M 1020 258 L 950 258", // Snowflake to Pipeline

    // --- Center to Bottom ---
    "M 550 280 L 550 340", // ArcenPay to Settlement
  ];

  return (
    <section id="how-it-works" ref={sectionRef} className="relative py-28 lg:py-40 bg-black text-white overflow-hidden">
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 lg:mb-24">
          <h2 className="text-4xl lg:text-[3.6rem] font-display tracking-tight leading-[1.1] text-white"
            style={{ opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? 'translateY(0)' : 'translateY(20px)', transition: 'all 900ms cubic-bezier(0.22,1,0.36,1)' }}>
            How it works
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-[15px] lg:text-[16px] text-slate-400 leading-relaxed"
            style={{ opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? 'translateY(0)' : 'translateY(14px)', transition: 'all 900ms cubic-bezier(0.22,1,0.36,1) 200ms' }}>
            ArcenPay separates billing logic from product code, so your team can launch subscriptions,
            usage pricing, overages, and credits without rebuilding core flows every time pricing changes.
          </p>
        </div>

        <div ref={containerRef} className="w-full relative" style={{ height: `${500 * scale}px` }}>
          <div 
            className="absolute left-1/2 top-0" 
            style={{ 
              width: '1100px', 
              height: '500px',
              transform: `translateX(-50%) scale(${scale})`,
              transformOrigin: 'top center',
            }}
          >
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1100 500" preserveAspectRatio="xMidYMid meet">
            {/* Background containers */}
            <g style={{ opacity: phase >= 1 ? 1 : 0, transition: 'opacity 0.8s ease' }}>
              {nodes.filter(n => n.type === "container").map((node, idx) => (
                <IntegrationNodeComponent key={node.id} node={node} delay={0} isVisible={isVisible} />
              ))}
            </g>

            {/* Connection lines — thin white, no dash */}
            <g style={{ opacity: phase >= 2 ? 1 : 0, transition: 'opacity 0.8s ease 0.3s' }}>
              {connectionPaths.map((path, idx) => (
                <path
                  key={idx}
                  d={path}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
              ))}
              {/* Flowing colored beam strokes along each path */}
              {connectionPaths.map((path, idx) => {
                const beamColors = [
                  { stroke: "#22d3ee", glow: "rgba(34,211,238,0.8)" },  // cyan
                  { stroke: "#a78bfa", glow: "rgba(167,139,250,0.8)" }, // violet
                  { stroke: "#34d399", glow: "rgba(52,211,153,0.8)" },  // emerald
                  { stroke: "#fb7185", glow: "rgba(251,113,133,0.8)" }, // rose
                  { stroke: "#fbbf24", glow: "rgba(251,191,36,0.8)" },  // amber
                  { stroke: "#2dd4bf", glow: "rgba(45,212,191,0.8)" },  // teal
                  { stroke: "#818cf8", glow: "rgba(129,140,248,0.8)" }, // indigo
                  { stroke: "#fb923c", glow: "rgba(251,146,60,0.8)" },  // orange
                ];
                const c = beamColors[idx % beamColors.length];
                const dur = 2.0 + idx * 0.3;
                return (
                  <path
                    key={`beam-${idx}`}
                    d={path}
                    fill="none"
                    stroke={c.stroke}
                    strokeWidth="2"
                    strokeDasharray="32 900"
                    strokeLinecap="round"
                    style={{
                      filter: `drop-shadow(0 0 4px ${c.glow}) drop-shadow(0 0 8px ${c.glow})`,
                      animation: `beam-dash ${dur}s linear infinite`,
                      animationDelay: `${idx * 0.4}s`,
                    }}
                  />
                );
              })}
            </g>

            {/* Nodes */}
            <g style={{ opacity: phase >= 1 ? 1 : 0, transition: 'opacity 0.8s ease' }}>
              {nodes.filter(n => n.type !== "container").map((node, idx) => (
                <IntegrationNodeComponent key={node.id} node={node} delay={idx * 0.05} isVisible={isVisible} />
              ))}
            </g>
          </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function FreighterIcon({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g filter="drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))">
        {/* Top Key: Loop left, shaft right, teeth pointing down */}
        <circle cx="25" cy="24" r="5" stroke="#a78bfa" strokeWidth="3.5" />
        <path d="M30 24H45" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M39 24V29.5" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
        <path d="M44 24V29.5" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />

        {/* Bottom Key: Loop right, shaft left, teeth pointing up */}
        <circle cx="39" cy="40" r="5" stroke="#a78bfa" strokeWidth="3.5" />
        <path d="M34 40H19" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M25 40V34.5" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 40V34.5" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function BoWalletIcon({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 348 348" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill="#F60" d="M24 24q40.789-.106 81.577-.155c12.628-.016 25.257-.037 37.885-.071q16.53-.046 33.057-.056c5.823-.004 11.647-.013 17.47-.035 83.39-.304 83.39-.304 104.761 20.575 13.302 16.212 14.59 36.523 14.688 56.617l.019 2.253c.104 19.562-3.535 37.624-17.602 52.075-5.549 5.264-11.611 9.495-18.029 13.611A274 274 0 0 0 273 172v1l3.297.48c14.567 2.254 26.912 5.613 36.414 17.696 14.95 22.578 13.94 56.266 8.898 81.803-3.31 15.497-9.745 28.953-22.921 38.334-26.103 15.921-59.084 14.012-88.498 14.022q-3.906.002-7.814.01-13.682.028-27.365.026c-8.45-.002-16.9.02-25.35.051q-10.963.038-21.924.036c-4.342 0-8.683.005-13.025.026q-6.123.029-12.244.005-2.225-.004-4.45.015C77.766 325.66 59.061 320.064 44 306c-11.665-11.54-19.89-26.845-20.123-43.533q-.006-2.708.003-5.414l-.003-3.022q0-5.01.01-10.019l-.001-7.185q0-8.74.01-17.48.011-10.17.01-20.343.004-18.139.019-36.277.014-17.618.02-35.236v-2.195l.005-10.9Q23.966 69.198 24 24"/>
      <path fill="#FFFEFD" d="M112 69c3.031-.307 5.859-.42 8.893-.404l2.795-.02c3.066-.02 6.132-.015 9.199-.01l6.408-.015q6.737-.014 13.475.003c5.72.011 11.44-.009 17.16-.038 4.421-.018 8.842-.018 13.263-.012q3.159 0 6.318-.019c19.663-.1 38.535 2.19 53.587 16.382 6.895 7.73 12.176 16.475 15.902 26.133l.965 2.238c4.315 11.514 3.525 27.456-.965 38.762-3.28 7.133-6.9 13.988-12 20 1.654 3.547 3.745 6.721 5.875 10 8.388 13.292 11.348 28.447 8.05 43.914-3.987 16.573-12.562 30.915-26.69 40.781-12.147 7.093-23.65 10.458-37.627 10.45l-2.771.01q-4.507.013-9.013.013l-6.278.01q-6.562.009-13.125.007c-5.617 0-11.234.014-16.851.031q-6.474.015-12.948.013-3.108 0-6.216.013c-2.887.01-5.774.007-8.661 0-.86.007-1.722.012-2.609.018-5.908-.032-5.908-.032-8.136-2.26a113 113 0 0 1-.23-8.473v-2.54q.006-2.659.024-5.318c.018-2.724.02-5.447.02-8.171q.007-2.58.018-5.158l.003-2.484c.049-5.74.049-5.74 1.165-6.856a212 212 0 0 1 8.2-.142l2.608-.01q2.814-.012 5.63-.017 4.464-.011 8.93-.041a5824 5824 0 0 1 25.405-.116c5.175-.01 10.35-.04 15.526-.081q2.95-.02 5.9-.015c16.176.51 16.176.51 30.486-5.99 4.845-5.366 5.783-10.904 5.624-17.873-.753-6.62-4.623-10.382-9.528-14.55-4.395-2.873-9.583-2.323-14.649-2.339l-2.71-.02q-2.911-.021-5.822-.036-4.6-.026-9.202-.065-13.08-.104-26.16-.182-8.002-.049-16.003-.12a1656 1656 0 0 0-6.108-.037c-2.84-.012-5.679-.036-8.518-.063l-2.566-.002c-5.815-.073-5.815-.073-8.043-2.301-.2-2.845-.28-5.591-.266-8.437l-.005-2.533q-.002-2.655.01-5.306c.011-2.713 0-5.425-.012-8.138q0-2.574.007-5.149l-.012-2.468c.048-5.74.048-5.74 2.278-7.969a120 120 0 0 1 8.729-.24l2.74-.006q2.954-.004 5.906.002c3.12.006 6.239-.003 9.358-.017 8.87-.037 17.741-.056 26.612-.044q8.134.005 16.269-.046 3.096-.012 6.193.004a680 680 0 0 0 8.688-.025l2.566.035c7.351-.114 12.224-2.877 17.314-8.1 3.284-5.179 4.541-10.458 3.625-16.563-2.163-6.65-5.922-10.86-12.124-14.115-4.01-1.234-7.775-1.177-11.949-1.172l-2.741-.02q-2.939-.02-5.877-.029a1798 1798 0 0 1-9.29-.052c-7.687-.056-15.375-.092-23.062-.128q-9.755-.045-19.509-.12a2293 2293 0 0 0-9.17-.036l-5.593-.04-2.59.002c-5.867-.062-5.867-.062-8.095-2.29-.2-2.762-.28-5.421-.266-8.184l-.005-2.458q-.002-2.576.01-5.152c.01-2.63 0-5.258-.012-7.888q0-2.5.007-5.002l-.012-2.386c.033-3.836.1-5.663 2.278-8.93"/>
      <path fill="#FFFCFB" d="m62.667 109.725 2.863-.029 3.087.003 3.18-.013q3.331-.008 6.662-.002c3.396.003 6.79-.02 10.186-.045q3.236-.004 6.472-.002l3.075-.028c3.926.026 7.202.198 10.955 1.394 2.865 3.088 2.491 6.326 2.376 10.313l-.014 2.462c-.021 2.596-.078 5.19-.134 7.784q-.025 2.628-.043 5.256c-.136 12.79-.136 12.79-1.332 15.182q-11.508.037-23.016.055-3.92.008-7.837.02-5.618.018-11.237.023l-3.564.015h-3.275l-2.9.007C56 152 56 152 55 151c-.126-2.86-.189-5.696-.203-8.559l-.017-2.604q-.014-2.733-.02-5.465c-.01-2.794-.041-5.588-.073-8.382q-.009-2.649-.015-5.299l-.038-2.544c.01-2.356.01-2.356.366-6.147 3.188-2.125 4.009-2.254 7.667-2.275"/>
      <path fill="#FFFEFD" d="m58.17 193.88 2.9.006h3.276l3.564.016 3.628.005c3.841.005 7.683.018 11.525.03l7.79.014q9.574.017 19.147.049c1.603 3.207 1.163 6.696 1.168 10.219l.01 2.465q.007 2.583.007 5.165c.002 2.64.02 5.28.04 7.92q.005 2.507.005 5.012l.022 2.402c-.023 5.588-.023 5.588-2.252 7.817-2.246.247-2.246.247-5.076.243l-3.206.01-3.472-.023h-3.549q-3.718-.006-7.437-.024c-3.81-.018-7.62-.02-11.43-.02l-7.209-.018-3.478-.003-3.196-.02-2.828-.011C56 235 56 235 55 234c-.101-2.873-.14-5.72-.133-8.594l-.003-2.611q0-2.739.006-5.478c.005-2.805 0-5.61-.007-8.415q0-2.655.004-5.308l-.006-2.56c.028-6.972.028-6.972 3.31-7.154"/>
    </svg>
  );
}

function BotChainIcon({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <img
      src="/bot-chain-icon.png"
      alt="BOT Chain"
      className={`${className} object-contain`}
    />
  );
}

function IntegrationNodeComponent({ node, delay, isVisible }: { node: IntegrationNode; delay: number; isVisible: boolean }) {
  const [hoverColor, setHoverColor] = useState(node.hoverColor || "#a855f7");
  const handleHover = () => setHoverColor(RANDOM_COLORS[Math.floor(Math.random() * RANDOM_COLORS.length)]);

  if (node.type === "container") {
    return (
      <foreignObject x={node.x} y={node.y} width={node.width} height={node.height} className="pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full rounded-lg bg-white/[0.02] border border-white/[0.06] shadow-inner"
        />
      </foreignObject>
    );
  }

  if (node.type === "app-grid") {
    const gridItems = [
      <div key="stellar-main" className="bg-[#0f1117] w-full h-full rounded-lg flex items-center justify-center border border-white/[0.08]"><NetworkStellar variant="background" size={60} /></div>,
      <div key="solana" className="bg-[#0f1117] w-full h-full rounded-lg flex items-center justify-center border border-white/[0.08]"><NetworkSolana variant="branded" size={60} /></div>,
      <div key="phantom" className="bg-[#0f1117] w-full h-full rounded-lg flex items-center justify-center border border-white/[0.08]"><WalletPhantom variant="branded" size={60} /></div>,
      <div key="usdc" className="bg-[#0f1117] w-full h-full rounded-lg flex items-center justify-center border border-white/[0.08]"><TokenUSDC variant="branded" size={64} /></div>,
      <div key="mm" className="bg-[#0f1117] w-full h-full rounded-lg flex items-center justify-center border border-white/[0.08]"><WalletMetamask variant="branded" size={64} /></div>,
      <div key="usdt" className="bg-[#0f1117] w-full h-full rounded-lg flex items-center justify-center border border-white/[0.08]"><TokenUSDT variant="branded" size={64} /></div>,
      <div key="freighter" className="bg-[#0f1117] w-full h-full rounded-lg flex items-center justify-center border border-white/[0.08]"><FreighterIcon className="w-16 h-16" /></div>,
      <div key="botchain" className="bg-[#0f1117] w-full h-full rounded-lg flex items-center justify-center border border-white/[0.08] p-2"><BotChainIcon className="w-14 h-14 drop-shadow-[0_0_10px_rgba(16,163,127,0.3)]" /></div>,
      <div key="bo-wallet" className="bg-[#0f1117] w-full h-full rounded-lg flex items-center justify-center border border-white/[0.08] p-2"><BoWalletIcon className="w-14 h-14 drop-shadow-[0_0_10px_rgba(255,102,0,0.25)]" /></div>,
    ];
    return (
      <foreignObject x={node.x} y={node.y} width={node.width} height={node.height} className="pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full rounded-xl bg-[#0a0a0f] border border-white/[0.08] p-2 grid grid-cols-3 gap-1.5 shadow-xl"
        >
          {[0,1,2,3,4,5].map(i => (
            <AnimatedGridCell key={i} startIndex={i % gridItems.length} sequenceDelay={i * 500} cycleDuration={6000} items={gridItems} isVisible={isVisible} />
          ))}
        </motion.div>
      </foreignObject>
    );
  }

  if (node.type === "snowflake") {
    return (
      <foreignObject x={node.x} y={node.y} width={node.width} height={node.height} className="pointer-events-auto">
        <AnimatedGridCell
          startIndex={0}
          isVisible={isVisible}
          items={[
            <div key="ape1" className="w-full h-full bg-black rounded-lg border border-[#334155]/50 shadow-md">
              <img src="/ape1.png" alt="Ape 1" className="w-full h-full object-cover rounded-lg" />
            </div>,
            <div key="ape2" className="w-full h-full bg-black rounded-lg border border-[#334155]/50 shadow-md">
              <img src="/ape2.png" alt="Ape 2" className="w-full h-full object-cover rounded-lg" />
            </div>,
            <div key="ape3" className="w-full h-full bg-black rounded-lg border border-[#334155]/50 shadow-md">
              <img src="/ape3.png" alt="Ape 3" className="w-full h-full object-cover rounded-lg" />
            </div>
          ]} 
        />
      </foreignObject>
    );
  }

  if (node.type === "dashed") {
    return (
      <foreignObject x={node.x} y={node.y} width={node.width} height={node.height} className="pointer-events-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full rounded-md border-2 border-dashed border-[#4f46e5]/40"
        />
      </foreignObject>
    );
  }

  if (node.type === "main") {
    return (
      <foreignObject x={node.x} y={node.y} width={node.width} height={node.height} className="pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } }}
          className="w-full h-full cursor-pointer"
        >
          <motion.div
            whileHover={{ scale: 1.05, filter: "brightness(1.15)", transition: { duration: 0.15 } }}
            transition={{ duration: 0.15 }}
            className="w-full h-full rounded-2xl flex items-center justify-center border border-white/20 transition-all duration-150 relative overflow-hidden"
            style={{
              background: "#0f1117",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.12), 0 0 40px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.08)"
            }}
          >
            {/* Subtle inner glow */}
            <div className="absolute inset-0 rounded-2xl" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.06) 0%, transparent 70%)" }} />
            <span className="relative text-[15px] font-semibold text-white tracking-wide">
              {node.label}
            </span>
          </motion.div>
        </motion.div>
      </foreignObject>
    );
  }

  if (node.type === "animated-top-node") {
    return <AnimatedTopNode node={node} delay={delay} isVisible={isVisible} />;
  }

  if (node.type === "animated-bottom-row") {
    return <AnimatedBottomRow delay={delay} isVisible={isVisible} />;
  }

  // Regular integration nodes — dark panel style
  return (
    <foreignObject x={node.x} y={node.y} width={node.width} height={node.height} className="pointer-events-auto">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] } }}
        onHoverStart={handleHover}
        whileHover={{ scale: 1.05, transition: { duration: 0.15 } }}
        transition={{ duration: 0.15 }}
        className="w-full h-full cursor-pointer rounded-lg flex items-center justify-center gap-1.5 px-3 shadow-md relative overflow-hidden group"
        style={{
          backgroundColor: "#0f1117",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)"
        }}
      >
        {/* Hover accent glow */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 rounded-lg transition-opacity duration-300"
          style={{ background: `radial-gradient(ellipse at 50% 100%, ${hoverColor}22 0%, transparent 70%)` }}
        />
        <span className="relative text-[12px] font-medium text-white/80 whitespace-nowrap">
          {node.label}
        </span>
        {node.hasLink && (
          <ExternalLink className="relative w-3 h-3 text-white/40" />
        )}
      </motion.div>
    </foreignObject>
  );
}

function AnimatedGridCell({ items, startIndex, sequenceDelay, cycleDuration, isVisible }: { items: React.ReactNode[], startIndex: number, sequenceDelay?: number, cycleDuration?: number, isVisible: boolean }) {
  const [index, setIndex] = useState(startIndex);

  useEffect(() => {
    // Pause all timers when section is off-screen
    if (!isVisible) return;

    let timeout: NodeJS.Timeout;
    let cycleInterval: NodeJS.Timeout;

    if (sequenceDelay !== undefined && cycleDuration !== undefined) {
      const scheduleCycle = () => {
        timeout = setTimeout(() => {
          setIndex((prev) => (prev + 1) % items.length);
        }, sequenceDelay);
      };
      scheduleCycle();
      cycleInterval = setInterval(scheduleCycle, cycleDuration);
      return () => {
        clearTimeout(timeout);
        clearInterval(cycleInterval);
      };
    }

    const scheduleNextFlip = () => {
      const nextDelay = 1500 + Math.random() * 4000;
      timeout = setTimeout(() => {
        setIndex((prev) => (prev + 1) % items.length);
        scheduleNextFlip();
      }, nextDelay);
    };

    const initialDelay = 500 + Math.random() * 2000;
    const initialTimeout = setTimeout(scheduleNextFlip, initialDelay);

    return () => {
      clearTimeout(timeout);
      clearTimeout(initialTimeout);
    };
  }, [items.length, sequenceDelay, cycleDuration, isVisible]);

  return (
    <div className="relative w-full h-full" style={{ perspective: "1000px" }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ rotateX: -90, filter: "brightness(0.6)" }}
          animate={{ 
            rotateX: 0, 
            filter: "brightness(1)",
            transition: { duration: 0.25, ease: "easeOut" } 
          }}
          exit={{ 
            rotateX: 90, 
            filter: "brightness(0.6)",
            transition: { duration: 0.25, ease: "easeIn" } 
          }}
          className="absolute inset-0 w-full h-full transform-gpu"
          style={{ backfaceVisibility: "hidden" }}
        >
          {items[index]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function AnimatedBottomRow({ delay, isVisible }: { delay: number; isVisible: boolean }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!isVisible) return; // pause when off-screen
    const interval = setInterval(() => {
      setPhase(p => (p + 1) % 4);
    }, 2500);
    return () => clearInterval(interval);
  }, [isVisible]);

  const sequences = [
    [],              // Phase 0: []
    [1, 2],          // Phase 1: middle two
    [0, 1, 2],       // Phase 2: left three
    [0, 1, 2, 3],    // Phase 3: all four
  ];

  const currentVisible = sequences[phase];

  const boxes = [
    { label: "Invoices", x: 290, y: 420, width: 90, height: 36, center: 335, hoverColor: "#8b5cf6" }, // violet
    { label: "X402", x: 430, y: 420, width: 70, height: 36, center: 465, hoverColor: "#06b6d4" }, // cyan
    { label: "Recurring Payment", x: 540, y: 420, width: 150, height: 36, center: 615, hoverColor: "#10b981" }, // emerald
    { label: "Billing", x: 715, y: 420, width: 90, height: 36, center: 760, hoverColor: "#eab308" }, // yellow
  ];

  return (
    <>
      {boxes.map((box, idx) => {
        const isFilled = currentVisible.includes(idx);
        const isLeft = box.center < 550;
        const offset = isLeft ? 10 : -10;

        let pathData = "";
        if (box.center === 550) {
          pathData = `M 550 376 L 550 420`;
        } else {
          pathData = `M 550 376 L 550 386 Q 550 396 ${550 - offset} 396 L ${box.center + offset} 396 Q ${box.center} 396 ${box.center} 406 L ${box.center} 420`;
        }

        return (
          <g key={`bottom-group-${idx}`}>
            {/* Faint static path */}
            <path d={pathData} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

            {/* Animated draw-in path when active */}
            <AnimatePresence>
              {isFilled && (
                <motion.path
                  d={pathData}
                  fill="none"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  exit={{ pathLength: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              )}
            </AnimatePresence>

            {/* Flowing beam stroke when active — uses box accent color */}
            {isFilled && (
              <path
                d={pathData}
                fill="none"
                stroke={box.hoverColor}
                strokeWidth="2"
                strokeDasharray="20 900"
                strokeLinecap="round"
                style={{
                  filter: `drop-shadow(0 0 4px ${box.hoverColor}) drop-shadow(0 0 8px ${box.hoverColor})`,
                  animation: `beam-dash 1.1s linear infinite`,
                }}
              />
            )}

            <AnimatedBottomBox box={box} isFilled={isFilled} />
          </g>
        );
      })}
    </>
  );
}

function AnimatedBottomBox({ box, isFilled }: { box: any; isFilled: boolean }) {
  const [hoverColor, setHoverColor] = useState(box.hoverColor || "#a855f7");
  const handleHover = () => setHoverColor(RANDOM_COLORS[Math.floor(Math.random() * RANDOM_COLORS.length)]);

  return (
    <foreignObject x={box.x} y={box.y} width={box.width} height={box.height} className="pointer-events-auto">
      <div className="relative w-full h-full overflow-hidden rounded-lg">
        <AnimatePresence mode="wait">
          {isFilled ? (
            <motion.div
              key="filled"
              onHoverStart={handleHover}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.35 } }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.35 } }}
              className="absolute inset-0 w-full h-full flex items-center justify-center px-2 rounded-lg cursor-pointer"
              style={{
                backgroundColor: "#0f1117",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.06), 0 0 12px ${hoverColor}22`
              }}
            >
              <span className="text-[11px] font-medium text-white/80 whitespace-nowrap">
                {box.label}
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 w-full h-full rounded-lg"
              style={{ border: "1px dashed rgba(255,255,255,0.08)" }}
            />
          )}
        </AnimatePresence>
      </div>
    </foreignObject>
  );
}

function AnimatedTopNode({ node, delay, isVisible }: { node: IntegrationNode; delay: number; isVisible: boolean }) {
  const [hoverColor, setHoverColor] = useState(node.hoverColor || "#a855f7");
  const [isFilled, setIsFilled] = useState(true);

  const handleHover = () => setHoverColor(RANDOM_COLORS[Math.floor(Math.random() * RANDOM_COLORS.length)]);

  useEffect(() => {
    if (!isVisible) return; // pause when off-screen
    let timeout: NodeJS.Timeout;

    setIsFilled(Math.random() > 0.4);

    const scheduleNextToggle = () => {
      const nextDelay = 2000 + Math.random() * 4000;
      timeout = setTimeout(() => {
        setIsFilled(prev => !prev);
        scheduleNextToggle();
      }, nextDelay);
    };

    const initialDelay = delay * 1000 + Math.random() * 2000;
    const initialTimeout = setTimeout(scheduleNextToggle, initialDelay);

    return () => {
      clearTimeout(timeout);
      clearTimeout(initialTimeout);
    };
  }, [delay, isVisible]);

  return (
    <foreignObject x={node.x} y={node.y} width={node.width} height={node.height} className="pointer-events-auto">
      <div className="relative w-full h-full overflow-hidden rounded-lg">
        <AnimatePresence mode="wait">
          {isFilled ? (
            <motion.div
              key="filled"
              onHoverStart={handleHover}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
              className="absolute inset-0 w-full h-full flex items-center justify-center px-3 rounded-lg cursor-pointer"
              style={{
                backgroundColor: "#0f1117",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.06), 0 0 16px ${hoverColor}18`
              }}
            >
              <span className="text-[12px] font-medium text-white/80 whitespace-nowrap">
                {node.label}
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 w-full h-full rounded-lg"
              style={{ border: "1px dashed rgba(255,255,255,0.07)" }}
            />
          )}
        </AnimatePresence>
      </div>
    </foreignObject>
  );
}
