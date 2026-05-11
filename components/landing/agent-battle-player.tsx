"use client";

import { Player } from "@remotion/player";
import type { PlayerRef } from "@remotion/player";
import { useEffect, useRef } from "react";
import { AgentBattle } from "./agent-battle";

export function AgentBattlePlayer() {
  const playerRef = useRef<PlayerRef>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Restart and play only when scrolled into view
          playerRef.current?.seekTo(0);
          playerRef.current?.play();
        } else {
          // Optional: pause if they scroll away before it finishes
          playerRef.current?.pause();
        }
      },
      { threshold: 0.1 } // Triggers when 10% is visible to ensure it starts promptly
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={containerRef}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full w-auto h-auto aspect-video pointer-events-none flex items-center justify-center bg-[rgb(0,0,0)] overflow-hidden"
    >
      <Player
        ref={playerRef}
        component={AgentBattle}
        durationInFrames={240}
        fps={30}
        compositionWidth={1920}
        compositionHeight={1080}
        style={{
          width: "100%",
          height: "100%",
        }}
        autoPlay={false} // Disable autoPlay explicitly, managed by observer
        loop={false}     // Disable infinite loop as requested
        acknowledgeRemotionLicense={true}
      />
    </div>
  );
}
