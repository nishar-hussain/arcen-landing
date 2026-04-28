"use client";

import { useEffect, useRef, useState } from "react";
import { Wallet, AppWindow, Box, Layers, Activity, ToggleRight } from "lucide-react";
import Image from "next/image";
import logo from "@/app/bglogo.png";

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

        <div className="relative mx-auto" style={{ maxWidth: "980px", height: "360px" }}>
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 980 360" fill="none">
            <line
              x1="0"
              y1="286"
              x2="980"
              y2="286"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
              style={{ opacity: phase >= 1 ? 1 : 0, transition: "opacity 700ms ease" }}
            />

            <line
              x1="190"
              y1="187"
              x2="374"
              y2="187"
              stroke="#1e1e24"
              strokeWidth="1"
              style={{ opacity: phase >= 2 ? 1 : 0, transition: "opacity 700ms ease" }}
            />

            <line
              x1="502"
              y1="187"
              x2="780"
              y2="187"
              stroke="#1e1e24"
              strokeWidth="1"
              style={{ opacity: phase >= 2 ? 1 : 0, transition: "opacity 700ms ease 200ms" }}
            />

            <path
              d="M 428 139 L 428 62 Q 428 50 440 50 L 515 50"
              stroke="#1e1e24"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ opacity: phase >= 3 ? 1 : 0, transition: "opacity 500ms ease 100ms" }}
            />

            <path
              d="M 502 171 L 526 171 Q 544 171 544 170 L 544 170 L 560 170"
              stroke="#1e1e24"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ opacity: phase >= 3 ? 1 : 0, transition: "opacity 500ms ease 220ms" }}
            />

            <path
              d="M 502 203 L 526 203 Q 544 203 544 218 L 544 218 L 555 218"
              stroke="#1e1e24"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ opacity: phase >= 3 ? 1 : 0, transition: "opacity 500ms ease 340ms" }}
            />

            <path
              d="M 428 235 L 428 308 Q 428 320 440 320 L 500 320"
              stroke="#1e1e24"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ opacity: phase >= 3 ? 1 : 0, transition: "opacity 500ms ease 460ms" }}
            />

            <line
              x1="190"
              y1="187"
              x2="374"
              y2="187"
              stroke="rgb(0 0 255)"
              strokeWidth="1.2"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="24 76"
              strokeDashoffset={phase >= 2 ? 0 : 100}
              style={{
                opacity: phase >= 2 ? 0.95 : 0,
                transition: "opacity 300ms ease 250ms",
              }}
            />
            {phase >= 2 && (
              <line
                x1="190"
                y1="187"
                x2="374"
                y2="187"
                stroke="rgb(0 0 255)"
                strokeWidth="1.2"
                strokeLinecap="round"
                pathLength="100"
                strokeDasharray="24 76"
              >
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.4s" repeatCount="indefinite" />
              </line>
            )}

            <path
              d="M 428 139 L 428 62 Q 428 50 440 50 L 515 50"
              stroke="rgb(0 0 255)"
              strokeWidth="1.2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="100"
              strokeDasharray="22 78"
              strokeDashoffset={phase >= 3 ? 0 : 100}
              style={{
                opacity: phase >= 3 ? 0.95 : 0,
                transition: "opacity 300ms ease 150ms",
              }}
            />
            {phase >= 3 && (
              <path
                d="M 428 139 L 428 62 Q 428 50 440 50 L 515 50"
                stroke="rgb(0 0 255)"
                strokeWidth="1.2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="100"
                strokeDasharray="22 78"
              >
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.35s" begin="0.05s" repeatCount="indefinite" />
              </path>
            )}

            <path
              d="M 502 171 L 526 171 Q 544 171 544 170 L 544 170 L 560 170"
              stroke="rgb(0 0 255)"
              strokeWidth="1.2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="100"
              strokeDasharray="18 82"
              strokeDashoffset={phase >= 3 ? 0 : 100}
              style={{
                opacity: phase >= 3 ? 0.95 : 0,
                transition: "opacity 300ms ease 320ms",
              }}
            />
            {phase >= 3 && (
              <path
                d="M 502 171 L 526 171 Q 544 171 544 170 L 544 170 L 560 170"
                stroke="rgb(0 0 255)"
                strokeWidth="1.2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="100"
                strokeDasharray="18 82"
              >
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.15s" begin="0.18s" repeatCount="indefinite" />
              </path>
            )}

            <path
              d="M 502 203 L 526 203 Q 544 203 544 218 L 544 218 L 555 218"
              stroke="rgb(0 0 255)"
              strokeWidth="1.2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="100"
              strokeDasharray="18 82"
              strokeDashoffset={phase >= 3 ? 0 : 100}
              style={{
                opacity: phase >= 3 ? 0.95 : 0,
                transition: "opacity 300ms ease 490ms",
              }}
            />
            {phase >= 3 && (
              <path
                d="M 502 203 L 526 203 Q 544 203 544 218 L 544 218 L 555 218"
                stroke="rgb(0 0 255)"
                strokeWidth="1.2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="100"
                strokeDasharray="18 82"
              >
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.15s" begin="0.32s" repeatCount="indefinite" />
              </path>
            )}

            <path
              d="M 428 235 L 428 308 Q 428 320 440 320 L 500 320"
              stroke="rgb(0 0 255)"
              strokeWidth="1.2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="100"
              strokeDasharray="20 80"
              strokeDashoffset={phase >= 3 ? 0 : 100}
              style={{
                opacity: phase >= 3 ? 0.95 : 0,
                transition: "opacity 300ms ease 660ms",
              }}
            />
            {phase >= 3 && (
              <path
                d="M 428 235 L 428 308 Q 428 320 440 320 L 500 320"
                stroke="rgb(0 0 255)"
                strokeWidth="1.2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="100"
                strokeDasharray="20 80"
              >
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.3s" begin="0.48s" repeatCount="indefinite" />
              </path>
            )}

            <line
              x1="502"
              y1="187"
              x2="780"
              y2="187"
              stroke="rgb(0 0 255)"
              strokeWidth="1.2"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="28 72"
              strokeDashoffset={phase >= 3 ? 0 : 100}
              style={{
                opacity: phase >= 3 ? 0.95 : 0,
                transition: "opacity 300ms ease 860ms",
              }}
            />
            {phase >= 3 && (
              <line
                x1="502"
                y1="187"
                x2="780"
                y2="187"
                stroke="rgb(0 0 255)"
                strokeWidth="1.2"
                strokeLinecap="round"
                pathLength="100"
                strokeDasharray="28 72"
              >
                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1.55s" begin="0.62s" repeatCount="indefinite" />
              </line>
            )}
          </svg>

          <div
            className="absolute left-0 top-[54%] -translate-y-1/2"
            style={{
              opacity: phase >= 2 ? 1 : 0,
              transform: phase >= 2 ? "translateX(0)" : "translateX(-20px)",
              transition: "all 800ms cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <div className="w-[154px] h-[78px] rounded-xl border border-[#1e1e24] bg-[#121217] flex items-center justify-center gap-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <Wallet className="h-4 w-4 text-[#6a6a78]" strokeWidth={1.7} />
              <span className="text-[15px] font-medium text-white/90">Wallet</span>
            </div>
          </div>

          <div
            className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2"
            style={{
              opacity: phase >= 1 ? 1 : 0,
              transform: phase >= 1 ? "translate(-50%,-50%) scale(1)" : "translate(-50%,-50%) scale(0.6)",
              transition: "all 900ms cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <div className="relative w-[124px] h-[124px] rounded-[20px] border border-[#1f1f27] bg-[#14141a] flex items-center justify-center overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.035)]">
              <div className="relative z-10 flex items-center justify-center">
                <Image src={logo} alt="ArcenPay" width={94} height={25} className="brightness-0 invert" />
              </div>
            </div>
          </div>

          <div
            className="absolute"
            style={{
              left: "515px",
              top: "24px",
              opacity: phase >= 3 ? 1 : 0,
              transform: phase >= 3 ? "translateY(0)" : "translateY(10px)",
              transition: "all 600ms cubic-bezier(0.22,1,0.36,1) 100ms",
            }}
          >
            <FeatureCard icon={Box} label="Checkout UI" dotColor="#f472b6" />
          </div>

          <div
            className="absolute"
            style={{
              left: "560px",
              top: "108px",
              opacity: phase >= 3 ? 1 : 0,
              transform: phase >= 3 ? "translateY(0)" : "translateY(10px)",
              transition: "all 600ms cubic-bezier(0.22,1,0.36,1) 220ms",
            }}
          >
            <FeatureCard icon={Layers} label="Plans & Entitlements" dotColor="#86efac" />
          </div>

          <div
            className="absolute"
            style={{
              left: "555px",
              top: "210px",
              opacity: phase >= 3 ? 1 : 0,
              transform: phase >= 3 ? "translateY(0)" : "translateY(10px)",
              transition: "all 600ms cubic-bezier(0.22,1,0.36,1) 340ms",
            }}
          >
            <FeatureCard icon={Activity} label="Metering & Pricing" dotColor="rgb(0 0 255)" />
          </div>

          <div
            className="absolute"
            style={{
              left: "500px",
              top: "294px",
              opacity: phase >= 3 ? 1 : 0,
              transform: phase >= 3 ? "translateY(0)" : "translateY(10px)",
              transition: "all 600ms cubic-bezier(0.22,1,0.36,1) 460ms",
            }}
          >
            <FeatureCard icon={ToggleRight} label="Feature Flags" dotColor="#d4d4d8" />
          </div>

          <div
            className="absolute right-0 top-[54%] -translate-y-1/2"
            style={{
              opacity: phase >= 2 ? 1 : 0,
              transform: phase >= 2 ? "translateX(0)" : "translateX(20px)",
              transition: "all 800ms cubic-bezier(0.22,1,0.36,1) 300ms",
            }}
          >
            <div className="w-[158px] h-[98px] rounded-xl border border-[#1e1e24] bg-[#17171d] flex flex-col items-center justify-center gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <AppWindow className="h-4 w-4 text-[#7a7a86]" strokeWidth={1.6} />
              <span className="text-[15px] font-medium text-white/92">Product app</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, label, dotColor }: { icon: React.ElementType; label: string; dotColor: string }) {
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
