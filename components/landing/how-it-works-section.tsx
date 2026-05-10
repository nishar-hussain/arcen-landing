"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Wallet, Shield, CheckCircle2, FileText, Bell, ExternalLink } from "lucide-react";
import Image from "next/image";

interface IntegrationNode {
  id: string;
  label: string;
  x: number;
  y: number;
  type: "main" | "integration" | "icon-group";
  color?: string;
  hasLink?: boolean;
  icons?: string[];
}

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
    // Top row
    { id: "wallet", label: "Wallet", x: 340, y: 50, type: "integration", color: "#6366f1" },
    { id: "subscriptions", label: "Subscriptions", x: 440, y: 50, type: "integration", color: "#6366f1" },
    { id: "checkout", label: "Checkout UI", x: 660, y: 50, type: "integration", color: "#6366f1" },
    
    // Middle row - left
    { id: "sdk", label: "SDK", x: 380, y: 120, type: "integration", color: "#6366f1" },
    
    // Middle row - center (main)
    { id: "arcenpay", label: "ArcenPay", x: 500, y: 170, type: "main", color: "#1e293b" },
    
    // Middle row - right
    { id: "events", label: "Event Destinations", x: 600, y: 120, type: "integration", color: "#6366f1" },
    { id: "pipeline", label: "Data Pipeline", x: 640, y: 190, type: "integration", color: "#6366f1" },
    
    // Left icons
    { id: "icons-left", label: "", x: 180, y: 175, type: "icon-group" },
    
    // Right icon
    { id: "icon-right", label: "", x: 860, y: 190, type: "icon-group" },
    
    // Bottom
    { id: "marketplace", label: "App Marketplace", x: 330, y: 190, type: "integration", color: "#6366f1", hasLink: true },
    { id: "orchestration", label: "Orchestration", x: 480, y: 260, type: "integration", color: "#6366f1" },
  ];

  const connections = [
    // Top connections to main
    { from: { x: 370, y: 80 }, to: { x: 520, y: 160 } },
    { from: { x: 500, y: 80 }, to: { x: 540, y: 160 } },
    { from: { x: 700, y: 80 }, to: { x: 580, y: 160 } },
    
    // Middle connections
    { from: { x: 430, y: 145 }, to: { x: 500, y: 180 } },
    { from: { x: 620, y: 145 }, to: { x: 560, y: 180 } },
    { from: { x: 600, y: 180 }, to: { x: 640, y: 195 } },
    
    // Left icons to marketplace
    { from: { x: 260, y: 200 }, to: { x: 340, y: 200 } },
    
    // Marketplace to main
    { from: { x: 440, y: 200 }, to: { x: 500, y: 190 } },
    
    // Main to pipeline
    { from: { x: 600, y: 200 }, to: { x: 660, y: 200 } },
    
    // Pipeline to right icon
    { from: { x: 760, y: 200 }, to: { x: 840, y: 200 } },
    
    // Main to orchestration
    { from: { x: 540, y: 220 }, to: { x: 520, y: 265 } },
  ];

  return (
    <section id="how-it-works" ref={sectionRef} className="relative py-28 lg:py-40 bg-[#0f172a] text-white overflow-hidden">
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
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

        <div className="relative mx-auto" style={{ maxWidth: '1100px', minHeight: '400px' }}>
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1100 400" preserveAspectRatio="xMidYMid meet">
            <defs>
              <filter id="glow-line" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Dotted connection lines */}
            <g style={{ opacity: phase >= 2 ? 1 : 0, transition: 'opacity 0.8s ease 0.3s' }}>
              {connections.map((conn, idx) => (
                <line
                  key={idx}
                  x1={conn.from.x}
                  y1={conn.from.y}
                  x2={conn.to.x}
                  y2={conn.to.y}
                  stroke="#4f46e5"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.4"
                  filter="url(#glow-line)"
                />
              ))}
            </g>

            {/* Nodes */}
            <g style={{ opacity: phase >= 1 ? 1 : 0, transition: 'opacity 0.8s ease' }}>
              {nodes.map((node, idx) => (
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
  if (node.type === "icon-group") {
    if (node.id === "icons-left") {
      return (
        <foreignObject x={node.x} y={node.y} width="90" height="50" className="pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full rounded-lg bg-[#1e293b] border border-[#334155] p-2 flex gap-1.5 shadow-lg"
          >
            <div className="w-8 h-8 rounded bg-gradient-to-br from-[#ff6b35] to-[#ff4500] flex items-center justify-center">
              <Wallet className="w-4 h-4 text-white" />
            </div>
            <div className="w-8 h-8 rounded bg-gradient-to-br from-[#4a90e2] to-[#357abd] flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div className="w-8 h-8 rounded bg-gradient-to-br from-[#7cb342] to-[#558b2f] flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-white" />
            </div>
          </motion.div>
        </foreignObject>
      );
    } else {
      return (
        <foreignObject x={node.x} y={node.y} width="35" height="35" className="pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full rounded-lg bg-[#1e293b] border border-[#334155] flex items-center justify-center shadow-lg"
          >
            <FileText className="w-4 h-4 text-[#94a3b8]" />
          </motion.div>
        </foreignObject>
      );
    }
  }

  if (node.type === "main") {
    return (
      <foreignObject x={node.x} y={node.y} width="100" height="50" className="pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.05 }}
          className="w-full h-full cursor-pointer"
        >
          <div className="w-full h-full rounded-lg bg-[#1e293b] border border-[#334155] shadow-lg flex items-center justify-center">
            <span className="text-[14px] font-semibold text-white">
              {node.label}
            </span>
          </div>
        </motion.div>
      </foreignObject>
    );
  }

  // Regular integration nodes
  const width = node.hasLink ? 130 : node.label.length > 12 ? 140 : 100;
  return (
    <foreignObject x={node.x} y={node.y} width={width} height="32" className="pointer-events-auto">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.05, backgroundColor: "rgba(99, 102, 241, 0.25)" }}
        className="w-full h-full cursor-pointer rounded-md bg-[#6366f1] hover:bg-[#7c3aed] transition-all duration-300 flex items-center justify-center gap-1.5 px-3 shadow-md"
      >
        <span className="text-[12px] font-semibold text-white whitespace-nowrap">
          {node.label}
        </span>
        {node.hasLink && (
          <ExternalLink className="w-3 h-3 text-white opacity-70" />
        )}
      </motion.div>
    </foreignObject>
  );
}
