"use client";

import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

const MARVEL_IMAGES = [
  "https://images.unsplash.com/photo-1612036782294-8255b63004bb?w=800&q=80", // Iron Man
  "https://images.unsplash.com/photo-1608889175123-8ee362201f81?w=800&q=80", // Spider-Man
  "https://images.unsplash.com/photo-1534809027769-6217d0c26224?w=800&q=80", // Captain America
  "https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?w=800&q=80", // Thanos
  "https://images.unsplash.com/photo-1685360699245-2a819b16ea98?w=800&q=80", // Black Panther
  "https://images.unsplash.com/photo-1620075267033-09d1230e0a5c?w=800&q=80", // Hulk
  "https://images.unsplash.com/photo-1588534241072-ca1ed280d0d2?w=800&q=80", // Thor
  "https://images.unsplash.com/photo-1546561858-294b05596e1b?w=800&q=80", // Deadpool
  "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=800&q=80", // Spideypool
  "https://images.unsplash.com/photo-1601645191163-3fc0d5d64e35?w=800&q=80"  // Comic
].map(url => `url(${url})`);

export function AgentBattle() {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Sync to exactly the player duration to prevent stuttering/double repeats
  const sequenceLength = durationInFrames; 

  // Make frame 0 act identically to the final frame so the text does not vanish when the video resets/loops
  const effectiveFrame = frame === 0 ? sequenceLength - 1 : frame;

  // 1. Zoom effect (Marvel Intro Style)
  const logoScale = spring({
    frame: effectiveFrame,
    fps,
    config: { damping: 100, mass: 1, stiffness: 40 },
    durationInFrames: sequenceLength,
  });
  
  // Start huge (zoom inside the letters), then settle at normal size
  const mappedLogoScale = interpolate(logoScale, [0, 1], [4, 0.9]);

  // 2. Flip effect (change 'page' every 3 frames so words are semi-readable flash subliminals)
  const isFlipping = effectiveFrame > 0 && effectiveFrame < 60; // Stop flipping at frame 60
  const gradientIndex = Math.floor(effectiveFrame / 3) % MARVEL_IMAGES.length;
  
  // 3. Fade out flipping gradient and fade in solid white text
  const flipOpacity = interpolate(effectiveFrame, [50, 65], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  
  const textOpacity = interpolate(effectiveFrame, [60, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  // 4. Meaningful Tagline Reveal (After the main logo has solidified)
  const taglineOpacity = interpolate(effectiveFrame, [85, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const taglineY = interpolate(effectiveFrame, [85, 110], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <AbsoluteFill className="overflow-hidden flex items-center justify-center font-sans tracking-tight">
      {/* 1️⃣ Pure Black Background requested by user */}
      <AbsoluteFill style={{ backgroundColor: "rgb(0, 0, 0)" }} />

      {/* 2️⃣ Marvel Intro Text Layer with Flashing Tech Words */}
      <AbsoluteFill className="flex flex-col items-center justify-center z-10 pointer-events-none">
        
        {/* Scaling container */}
        <div 
          className="relative flex items-center justify-center w-full h-full -mt-20"
          style={{ transform: `scale(${mappedLogoScale})` }} 
        >
          {/* Meaningful flipped 'pages' mimicking Marvel intro masking */}
          {isFlipping && (
            <div
              className="absolute text-[120px] md:text-[260px] font-display font-black leading-none whitespace-nowrap"
              style={{
                backgroundImage: MARVEL_IMAGES[gradientIndex],
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                opacity: flipOpacity,
                letterSpacing: "-0.05em",
              }}
            >
              ARCENPAY
            </div>
          )}

          {/* Solid Logo appearance (after flip finishes) */}
          <div
            className="absolute text-[120px] md:text-[260px] font-display font-black leading-none text-white whitespace-nowrap"
            style={{
              letterSpacing: "-0.05em",
              opacity: textOpacity,
            }}
          >
            ARCENPAY
          </div>
          
          {/* Invisible Sizer to hold structural height */}
          <div className="text-[120px] md:text-[260px] font-display font-black leading-none opacity-0 whitespace-nowrap tracking-[-0.05em]">
            ARCENPAY
          </div>
        </div>

        {/* The Meaningful Product Tagline */}
        <div 
          className="absolute mt-[200px] md:mt-[400px] tracking-[0.1em] md:tracking-[0.2em] text-[16px] md:text-[40px] font-mono text-white/90 font-semibold uppercase z-20 whitespace-nowrap"
          style={{
            opacity: taglineOpacity,
            transform: `translateY(${taglineY}px)`
          }}
        >
          The Protocol for On-Chain Subscriptions
        </div>

      </AbsoluteFill>

    </AbsoluteFill>
  );
}
