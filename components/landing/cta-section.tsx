"use client";

import { useEffect, useRef, useState } from "react";
import { AgentBattlePlayer } from "./agent-battle-player";

export function CtaSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-12 lg:py-24 bg-black">
      <div
        className={`relative w-full min-h-[500px] lg:min-h-[700px] overflow-hidden transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
      >
        {/* Agent Battle Remotion Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <AgentBattlePlayer />
        </div>

        {/* Content Layout */}
        <div className="relative z-10 w-full h-full min-h-[500px] lg:min-h-[700px]" />
      </div>
    </section>
  );
}
