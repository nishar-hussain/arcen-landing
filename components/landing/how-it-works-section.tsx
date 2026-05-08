"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Wallet, Shield, CheckCircle2, FileText, Bell, MoreHorizontal, Circle } from "lucide-react";

interface NodeProperty {
  label: string;
  value: string;
  valueColor?: string;
}

interface FlowNode {
  id: string;
  title: string;
  icon: any;
  iconColor: string;
  x: number;
  y: number;
  width: number;
  height: number;
  properties: NodeProperty[];
  badge?: { text: string; color: string };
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
          setTimeout(() => setPhase(3), 1200); 
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const nodes: FlowNode[] = [
    {
      id: "start",
      title: "Payment Request",
      icon: Wallet,
      iconColor: "#3b82f6",
      x: 50,
      y: 180,
      width: 240,
      height: 160,
      properties: [
        { label: "User", value: "0x742d...89ab" },
        { label: "Timestamp", value: "2024-01-15 14:23 UTC" },
        { label: "Plan", value: "pro-monthly" },
        { label: "Amount", value: "$29.00 USDC" },
      ],
      badge: { text: "Start", color: "#3b82f6" }
    },
    {
      id: "verify",
      title: "verify_authorization",
      icon: Shield,
      iconColor: "#8b5cf6",
      x: 380,
      y: 120,
      width: 240,
      height: 180,
      properties: [
        { label: "Signature", value: "valid" },
        { label: "Nonce", value: "0x4f2a...3c1d" },
        { label: "Balance", value: "125.50 USDC" },
        { label: "Duration", value: "45ms" },
      ],
    },
    {
      id: "process",
      title: "process_payment",
      icon: CheckCircle2,
      iconColor: "#10b981",
      x: 710,
      y: 80,
      width: 240,
      height: 200,
      properties: [
        { label: "Status", value: "confirmed", valueColor: "#10b981" },
        { label: "Settlement", value: "Base L2" },
        { label: "Gas", value: "0.0012 ETH" },
        { label: "Tx Hash", value: "0x8a3f...2b9c" },
        { label: "Confidence", value: "99.8%" },
      ],
    },
    {
      id: "entitlements",
      title: "entitlements.json",
      icon: FileText,
      iconColor: "#f59e0b",
      x: 710,
      y: 340,
      width: 240,
      height: 140,
      properties: [
        { label: "Plan", value: "pro" },
        { label: "Features", value: "-- all" },
        { label: "Expires", value: "2024-02-15" },
        { label: "Format", value: "json" },
      ],
    },
    {
      id: "notify",
      title: "notify_user",
      icon: Bell,
      iconColor: "#06b6d4",
      x: 1040,
      y: 340,
      width: 240,
      height: 140,
      properties: [
        { label: "Channel", value: "#payments" },
        { label: "Via", value: "Webhook + Email" },
        { label: "Status", value: "sent", valueColor: "#10b981" },
      ],
    },
  ];

  const connections = [
    { from: "start", to: "verify", fromSide: "right", toSide: "left" },
    { from: "verify", to: "process", fromSide: "right", toSide: "left" },
    { from: "process", to: "entitlements", fromSide: "bottom", toSide: "top" },
    { from: "entitlements", to: "notify", fromSide: "right", toSide: "left" },
  ];

  return (
    <section id="how-it-works" ref={sectionRef} className="relative py-28 lg:py-40 bg-[#0a0b0d] text-white overflow-hidden">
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

        <div className="relative mx-auto w-full" style={{ maxWidth: '1400px', minHeight: '600px' }}>
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1400 600" preserveAspectRatio="xMidYMid meet">
            <defs>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Connections */}
            <g style={{ opacity: phase >= 2 ? 1 : 0, transition: 'opacity 0.8s ease 0.3s' }}>
              {connections.map((conn, idx) => {
                const fromNode = nodes.find(n => n.id === conn.from);
                const toNode = nodes.find(n => n.id === conn.to);
                if (!fromNode || !toNode) return null;

                let startX = fromNode.x + fromNode.width;
                let startY = fromNode.y + fromNode.height / 2;
                let endX = toNode.x;
                let endY = toNode.y + toNode.height / 2;

                if (conn.fromSide === "bottom") {
                  startX = fromNode.x + fromNode.width / 2;
                  startY = fromNode.y + fromNode.height;
                }
                if (conn.toSide === "top") {
                  endX = toNode.x + toNode.width / 2;
                  endY = toNode.y;
                }

                const midX = (startX + endX) / 2;
                const midY = (startY + endY) / 2;
                
                const path = `M ${startX} ${startY} Q ${midX} ${startY}, ${midX} ${midY} T ${endX} ${endY}`;

                return (
                  <g key={`conn-${idx}`}>
                    <path
                      d={path}
                      fill="none"
                      stroke="#374151"
                      strokeWidth="2"
                      opacity="0.5"
                    />
                    {phase >= 3 && (
                      <circle r="4" fill="#3b82f6" filter="url(#glow)">
                        <animateMotion
                          dur="3s"
                          begin={`${idx * 0.5}s`}
                          repeatCount="indefinite"
                          path={path}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
            </g>

            {/* Nodes */}
            <g style={{ opacity: phase >= 1 ? 1 : 0, transition: 'opacity 0.8s ease' }}>
              {nodes.map((node, idx) => (
                <WorkflowNode key={node.id} node={node} delay={idx * 0.15} />
              ))}
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}

function WorkflowNode({ node, delay }: { node: FlowNode; delay: number }) {
  const Icon = node.icon;

  return (
    <foreignObject x={node.x} y={node.y} width={node.width} height={node.height} className="pointer-events-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        drag
        dragConstraints={{ left: -30, right: 30, top: -30, bottom: 30 }}
        dragElastic={0.1}
        whileDrag={{ scale: 1.02, cursor: "grabbing" }}
        className="w-full h-full cursor-grab"
      >
        <div className="w-full h-full rounded-lg bg-[#1a1d23] border border-[#2a2d35] shadow-[0_8px_32px_rgba(0,0,0,0.6)] hover:border-[#3a3d45] transition-colors duration-300 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a2d35]">
            <div className="flex items-center gap-2.5">
              <div 
                className="flex items-center justify-center w-7 h-7 rounded-md"
                style={{ backgroundColor: `${node.iconColor}20` }}
              >
                <Icon className="w-4 h-4" style={{ color: node.iconColor }} />
              </div>
              <span className="text-[13px] font-medium text-white">{node.title}</span>
            </div>
            <button className="text-[#6b7280] hover:text-white transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          {/* Properties */}
          <div className="px-4 py-3 space-y-2">
            {node.properties.map((prop, idx) => (
              <div key={idx} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <Circle className="w-2 h-2 text-[#4b5563]" fill="currentColor" />
                  <span className="text-[#9ca3af]">{prop.label}</span>
                </div>
                <span 
                  className="font-mono"
                  style={{ color: prop.valueColor || '#d1d5db' }}
                >
                  {prop.value}
                </span>
              </div>
            ))}
          </div>

          {/* Badge */}
          {node.badge && (
            <div className="absolute top-2 right-2">
              <span 
                className="text-[9px] font-semibold px-2 py-0.5 rounded"
                style={{ 
                  backgroundColor: `${node.badge.color}20`,
                  color: node.badge.color 
                }}
              >
                {node.badge.text}
              </span>
            </div>
          )}
        </div>
      </motion.div>
    </foreignObject>
  );
}
