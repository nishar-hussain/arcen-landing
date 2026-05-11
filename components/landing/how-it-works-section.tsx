"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Bot } from "lucide-react";
import { NetworkArc, WalletMetamask, TokenUSDC, TokenUSDT, TokenUNI } from '@web3icons/react';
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
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { 
        if (e.isIntersecting) { 
          setPhase(1); 
          setTimeout(() => setPhase(2), 600); 
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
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
    { id: "app-grid", label: "", x: 40, y: 210, width: 140, height: 96, type: "app-grid" },

    // Center
    { id: "arcenpay", label: "ArcenPay", x: 480, y: 200, width: 140, height: 80, type: "main", hoverColor: "#a855f7" }, // purple

    // Right
    { id: "events", label: "Webhooks & APIs", x: 690, y: 130, width: 140, height: 36, type: "integration", hoverColor: "#f43f5e" }, // rose
    { id: "pipeline", label: "dApp Ecosystem", x: 810, y: 240, width: 140, height: 36, type: "integration", hoverColor: "#14b8a6" }, // teal
    { id: "snowflake", label: "", x: 1020, y: 240, width: 36, height: 36, type: "snowflake" },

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

        <div className="relative mx-auto" style={{ maxWidth: '1100px', height: '500px' }}>
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1100 500" preserveAspectRatio="xMidYMid meet">
            {/* Background containers */}
            <g style={{ opacity: phase >= 1 ? 1 : 0, transition: 'opacity 0.8s ease' }}>
              {nodes.filter(n => n.type === "container").map((node, idx) => (
                <IntegrationNodeComponent key={node.id} node={node} delay={0} />
              ))}
            </g>

            {/* Connection lines */}
            <g style={{ opacity: phase >= 2 ? 1 : 0, transition: 'opacity 0.8s ease 0.3s' }}>
              {connectionPaths.map((path, idx) => (
                <path
                  key={idx}
                  d={path}
                  fill="none"
                  stroke="rgb(0, 0, 255)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.6"
                  style={{ filter: "drop-shadow(0 0 3px rgba(0,0,255,0.8))" }}
                />
              ))}
            </g>

            {/* Nodes */}
            <g style={{ opacity: phase >= 1 ? 1 : 0, transition: 'opacity 0.8s ease' }}>
              {nodes.filter(n => n.type !== "container").map((node, idx) => (
                <IntegrationNodeComponent key={node.id} node={node} delay={idx * 0.05} />
              ))}
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}

function IntegrationNodeComponent({ node, delay }: { node: IntegrationNode; delay: number }) {
  const [hoverColor, setHoverColor] = useState(node.hoverColor || "#a855f7");
  const handleHover = () => setHoverColor(RANDOM_COLORS[Math.floor(Math.random() * RANDOM_COLORS.length)]);

  if (node.type === "container") {
    return (
      <foreignObject x={node.x} y={node.y} width={node.width} height={node.height} className="pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full rounded-lg bg-[#1e293b]/40 border border-[#334155]/50 shadow-inner"
        />
      </foreignObject>
    );
  }

  if (node.type === "app-grid") {
    return (
      <foreignObject x={node.x} y={node.y} width={node.width} height={node.height} className="pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full rounded-lg bg-[#0f1423] border border-[#232b42] p-2 grid grid-cols-3 gap-2 shadow-xl"
        >
          <AnimatedGridCell startIndex={0} sequenceDelay={0} cycleDuration={6000} items={[
            <div key="arc1" className="bg-[#1e293b] w-full h-full rounded-lg flex items-center justify-center border border-white/10"><NetworkArc variant="background" size={32} /></div>,
            <div key="usdc1" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUSDC variant="branded" size={36} /></div>,
            <div key="mm1" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><WalletMetamask variant="branded" size={36} /></div>,
            <div key="bot1" className="bg-emerald-500 w-full h-full rounded-lg flex items-center justify-center"><Bot className="w-7 h-7 text-white" /></div>,
            <div key="usdt1" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUSDT variant="branded" size={36} /></div>,
            <div key="uni1" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUNI variant="branded" size={36} /></div>
          ]} />
          <AnimatedGridCell startIndex={1} sequenceDelay={500} cycleDuration={6000} items={[
            <div key="arc2" className="bg-[#1e293b] w-full h-full rounded-lg flex items-center justify-center border border-white/10"><NetworkArc variant="background" size={32} /></div>,
            <div key="usdc2" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUSDC variant="branded" size={36} /></div>,
            <div key="mm2" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><WalletMetamask variant="branded" size={36} /></div>,
            <div key="bot2" className="bg-emerald-500 w-full h-full rounded-lg flex items-center justify-center"><Bot className="w-7 h-7 text-white" /></div>,
            <div key="usdt2" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUSDT variant="branded" size={36} /></div>,
            <div key="uni2" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUNI variant="branded" size={36} /></div>
          ]} />
          <AnimatedGridCell startIndex={2} sequenceDelay={1000} cycleDuration={6000} items={[
            <div key="arc3" className="bg-[#1e293b] w-full h-full rounded-lg flex items-center justify-center border border-white/10"><NetworkArc variant="background" size={32} /></div>,
            <div key="usdc3" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUSDC variant="branded" size={36} /></div>,
            <div key="mm3" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><WalletMetamask variant="branded" size={36} /></div>,
            <div key="bot3" className="bg-emerald-500 w-full h-full rounded-lg flex items-center justify-center"><Bot className="w-7 h-7 text-white" /></div>,
            <div key="usdt3" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUSDT variant="branded" size={36} /></div>,
            <div key="uni3" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUNI variant="branded" size={36} /></div>
          ]} />
          <AnimatedGridCell startIndex={3} sequenceDelay={1500} cycleDuration={6000} items={[
            <div key="arc4" className="bg-[#1e293b] w-full h-full rounded-lg flex items-center justify-center border border-white/10"><NetworkArc variant="background" size={32} /></div>,
            <div key="usdc4" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUSDC variant="branded" size={36} /></div>,
            <div key="mm4" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><WalletMetamask variant="branded" size={36} /></div>,
            <div key="bot4" className="bg-emerald-500 w-full h-full rounded-lg flex items-center justify-center"><Bot className="w-7 h-7 text-white" /></div>,
            <div key="usdt4" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUSDT variant="branded" size={36} /></div>,
            <div key="uni4" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUNI variant="branded" size={36} /></div>
          ]} />
          <AnimatedGridCell startIndex={4} sequenceDelay={2000} cycleDuration={6000} items={[
            <div key="arc5" className="bg-[#1e293b] w-full h-full rounded-lg flex items-center justify-center border border-white/10"><NetworkArc variant="background" size={32} /></div>,
            <div key="usdc5" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUSDC variant="branded" size={36} /></div>,
            <div key="mm5" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><WalletMetamask variant="branded" size={36} /></div>,
            <div key="bot5" className="bg-emerald-500 w-full h-full rounded-lg flex items-center justify-center"><Bot className="w-7 h-7 text-white" /></div>,
            <div key="usdt5" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUSDT variant="branded" size={36} /></div>,
            <div key="uni5" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUNI variant="branded" size={36} /></div>
          ]} />
          <AnimatedGridCell startIndex={5} sequenceDelay={2500} cycleDuration={6000} items={[
            <div key="arc6" className="bg-[#1e293b] w-full h-full rounded-lg flex items-center justify-center border border-white/10"><NetworkArc variant="background" size={32} /></div>,
            <div key="usdc6" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUSDC variant="branded" size={36} /></div>,
            <div key="mm6" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><WalletMetamask variant="branded" size={36} /></div>,
            <div key="bot6" className="bg-emerald-500 w-full h-full rounded-lg flex items-center justify-center"><Bot className="w-7 h-7 text-white" /></div>,
            <div key="usdt6" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUSDT variant="branded" size={36} /></div>,
            <div key="uni6" className="bg-transparent w-full h-full rounded-lg flex items-center justify-center"><TokenUNI variant="branded" size={36} /></div>
          ]} />
        </motion.div>
      </foreignObject>
    );
  }

  if (node.type === "snowflake") {
    return (
      <foreignObject x={node.x} y={node.y} width={node.width} height={node.height} className="pointer-events-auto">
        <AnimatedGridCell 
          startIndex={0} 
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
            whileHover={{ scale: 1.05, filter: "brightness(1.1)", transition: { duration: 0.15 } }}
            transition={{ duration: 0.15 }}
            style={{ background: "linear-gradient(135deg, #635bff 0%, #1a1f36 100%)" }}
            className="w-full h-full rounded-2xl shadow-[0_0_30px_rgba(99,91,255,0.4)] flex items-center justify-center border border-white/20 transition-all duration-150"
          >
            <span className="text-[17px] font-bold text-white tracking-wide">
              {node.label}
            </span>
          </motion.div>
        </motion.div>
      </foreignObject>
    );
  }

  if (node.type === "animated-top-node") {
    return <AnimatedTopNode node={node} delay={delay} />;
  }

  if (node.type === "animated-bottom-row") {
    return <AnimatedBottomRow delay={delay} />;
  }

  // Regular integration nodes
  return (
    <foreignObject x={node.x} y={node.y} width={node.width} height={node.height} className="pointer-events-auto">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] } }}
        onHoverStart={handleHover}
        whileHover={{ scale: 1.05, backgroundColor: hoverColor, transition: { duration: 0.15 } }}
        transition={{ duration: 0.15 }}
        style={{ backgroundColor: "#533afd" }}
        className="w-full h-full cursor-pointer rounded-md border border-transparent transition-all duration-150 flex items-center justify-center gap-1.5 px-3 shadow-md"
      >
        <span className="text-[13px] font-medium text-white whitespace-nowrap">
          {node.label}
        </span>
        {node.hasLink && (
          <ExternalLink className="w-3.5 h-3.5 text-[#a5b4fc]" />
        )}
      </motion.div>
    </foreignObject>
  );
}

function AnimatedGridCell({ items, startIndex, sequenceDelay, cycleDuration }: { items: React.ReactNode[], startIndex: number, sequenceDelay?: number, cycleDuration?: number }) {
  const [index, setIndex] = useState(startIndex);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    let cycleInterval: NodeJS.Timeout;

    if (sequenceDelay !== undefined && cycleDuration !== undefined) {
      // Coordinated sequence mode
      const scheduleCycle = () => {
        timeout = setTimeout(() => {
          setIndex((prev) => (prev + 1) % items.length);
        }, sequenceDelay);
      };
      
      scheduleCycle(); // First cycle
      cycleInterval = setInterval(scheduleCycle, cycleDuration);
      
      return () => {
        clearTimeout(timeout);
        clearInterval(cycleInterval);
      };
    }

    // Original random mode
    const scheduleNextFlip = () => {
      // Pick a random delay between 1.5s and 5.5s for the next flip
      const nextDelay = 1500 + Math.random() * 4000;
      timeout = setTimeout(() => {
        setIndex((prev) => (prev + 1) % items.length);
        scheduleNextFlip(); // recursively schedule the next one
      }, nextDelay);
    };

    // Start each cell off with a slightly different random initial delay
    const initialDelay = 500 + Math.random() * 2000;
    const initialTimeout = setTimeout(scheduleNextFlip, initialDelay);

    return () => {
      clearTimeout(timeout);
      clearTimeout(initialTimeout);
    };
  }, [items.length, sequenceDelay, cycleDuration]);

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

function AnimatedBottomRow({ delay }: { delay: number }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    // 4 phases: 0=none, 1=middle two, 2=left three, 3=all four
    const interval = setInterval(() => {
      setPhase(p => (p + 1) % 4);
    }, 2500); // Switch every 2.5s
    return () => clearInterval(interval);
  }, []);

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
           // Double rounded pipe just like Stripe!
           pathData = `M 550 376 L 550 386 Q 550 396 ${550 - offset} 396 L ${box.center + offset} 396 Q ${box.center} 396 ${box.center} 406 L ${box.center} 420`;
        }
        
        return (
          <g key={`bottom-group-${idx}`}>
            {/* Background faint path always visible */}
            <path d={pathData} fill="none" stroke="rgb(0, 0, 255)" strokeWidth="2" strokeDasharray="4 4" className="opacity-30" />
            
            {/* Animated bright path synced with box */}
            <AnimatePresence>
              {isFilled && (
                <motion.path
                  d={pathData}
                  fill="none"
                  stroke="rgb(0, 0, 255)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  exit={{ pathLength: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  style={{ filter: "drop-shadow(0 0 4px rgba(0,0,255,0.5))" }}
                />
              )}
            </AnimatePresence>
            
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
      <div className="relative w-full h-full overflow-hidden rounded-md">
        <AnimatePresence mode="wait">
          {isFilled ? (
            <motion.div
              key="filled"
              onHoverStart={handleHover}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.4 } }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.4 } }}
              whileHover={{ scale: 1.05, backgroundColor: hoverColor, transition: { duration: 0.15 } }}
              transition={{ duration: 0.15 }}
              style={{ backgroundColor: "#2c2484" }}
              className="absolute inset-0 w-full h-full border border-transparent flex items-center justify-center px-2 shadow-md rounded-md cursor-pointer transition-colors duration-150"
            >
              <span className="text-[12px] font-medium text-white whitespace-nowrap">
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
              className="absolute inset-0 w-full h-full border border-dashed border-[rgb(0,0,255)]/50 rounded-md"
            />
          )}
        </AnimatePresence>
      </div>
    </foreignObject>
  );
}

function AnimatedTopNode({ node, delay }: { node: IntegrationNode; delay: number }) {
  const [index, setIndex] = useState(0);
  const [hoverColor, setHoverColor] = useState(node.hoverColor || "#a855f7");
  const [isFilled, setIsFilled] = useState(true); // Stable initial value for SSR

  const handleHover = () => setHoverColor(RANDOM_COLORS[Math.floor(Math.random() * RANDOM_COLORS.length)]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    // Randomize initial state after hydration
    setIsFilled(Math.random() > 0.4);

    const scheduleNextToggle = () => {
      // Pick a random delay between 2s and 6s
      const nextDelay = 2000 + Math.random() * 4000;
      timeout = setTimeout(() => {
        setIsFilled(prev => !prev);
        scheduleNextToggle(); // recursively schedule the next one
      }, nextDelay);
    };

    // Initial random delay before first toggle
    const initialDelay = delay * 1000 + Math.random() * 2000;
    const initialTimeout = setTimeout(scheduleNextToggle, initialDelay);

    return () => {
      clearTimeout(timeout);
      clearTimeout(initialTimeout);
    };
  }, [delay]);

  return (
    <foreignObject x={node.x} y={node.y} width={node.width} height={node.height} className="pointer-events-auto">
      <div className="relative w-full h-full overflow-hidden rounded-md">
        <AnimatePresence mode="wait">
          {isFilled ? (
            <motion.div
              key="filled"
              onHoverStart={handleHover}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ opacity: 0, y: -15, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
              whileHover={{ scale: 1.05, backgroundColor: hoverColor, transition: { duration: 0.15 } }}
              transition={{ duration: 0.15 }}
              style={{ backgroundColor: "#2c2484" }}
              className="absolute inset-0 w-full h-full border border-transparent flex items-center justify-center px-3 shadow-md rounded-md cursor-pointer transition-colors duration-150"
            >
              <span className="text-[13px] font-medium text-white whitespace-nowrap">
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
              className="absolute inset-0 w-full h-full border border-dashed border-[rgb(0,0,255)]/50"
            />
          )}
        </AnimatePresence>
      </div>
    </foreignObject>
  );
}
