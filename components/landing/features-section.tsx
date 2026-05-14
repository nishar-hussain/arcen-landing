"use client";

import { useState } from "react";
import Image from "next/image";

/* ─────────────────────────────────────────────────────────────────
   Feature data
───────────────────────────────────────────────────────────────── */
const features = [
  {
    id: "auth",
    title: "Programmable payment authorization",
    description:
      "Each request carries signed payment authorization that ArcenPay verifies before access is granted — charge in real time without redirects, custody, or fragile manual checks.",
    href: "/#how-it-works",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="5" width="20" height="14" rx="3" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M2 10h20" stroke="currentColor" strokeWidth="1.6"/>
        <rect x="5" y="14" width="5" height="2" rx="0.8" fill="currentColor" opacity="0.55"/>
      </svg>
    ),
  },
  {
    id: "subs",
    title: "Recurring subscriptions, built for wallets",
    description:
      "Create subscription plans that work natively with wallets. ArcenPay handles recurring billing and plan state without pushing customers through a traditional card flow.",
    href: "/#how-it-works",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M4 12a8 8 0 1 1 8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M12 6v5l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 16v-4H8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "agents",
    title: "Agent payments with spending controls",
    description:
      "Give agents a defined spending limit, let them pay for requests programmatically, and keep every settlement traceable without requiring a person to approve each action.",
    href: "/#how-it-works",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="10" cy="7" r="4" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M2 21c0-4 3.6-7 8-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M17 13l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "access",
    title: "Access tied directly to billing",
    description:
      "Map plans to features, usage limits, and access rules so your product unlocks the right experience automatically when a customer pays — no manual gates needed.",
    href: "/#product",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="11" width="14" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <circle cx="12" cy="16" r="1.3" fill="currentColor"/>
      </svg>
    ),
  },
];

/* ─────────────────────────────────────────────────────────────────
   Dynamic Phone Screen
───────────────────────────────────────────────────────────────── */
function PhoneScreen({ active }: { active: number }) {
  return (
    <div style={{ background: "#f0f0f0", width: "100%", height: "100%", display: "flex", flexDirection: "column", fontFamily: "-apple-system, 'SF Pro Display', BlinkMacSystemFont, sans-serif", position:"relative" }}>

      {/* ── Status bar ── */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"14px 22px 6px", position:"relative", zIndex:2 }}>
        <span style={{ fontSize:15, fontWeight:700, color:"#000", letterSpacing:"-0.2px" }}>9:41</span>
        <div style={{ display:"flex", alignItems:"center", gap:5 }}>
          <svg width="18" height="12" viewBox="0 0 18 12" fill="#000"><rect x="0" y="9" width="3" height="3" rx="0.6"/><rect x="4" y="6" width="3" height="6" rx="0.6"/><rect x="8" y="3" width="3" height="9" rx="0.6"/><rect x="12" y="0" width="3" height="12" rx="0.6"/></svg>
          <svg width="15" height="11" viewBox="0 0 15 11" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round"><path d="M0.5 3.5C3.5 0.5 11.5 0.5 14.5 3.5"/><path d="M2.5 6C4.5 4 10.5 4 12.5 6"/><path d="M5 8.5C6 7.5 9 7.5 10 8.5"/><circle cx="7.5" cy="10.5" r="0.9" fill="#000" stroke="none"/></svg>
          <svg width="24" height="11" viewBox="0 0 24 11" fill="none"><rect x="0.5" y="0.5" width="19.5" height="10" rx="2.5" stroke="#000" strokeWidth="1"/><rect x="2" y="2" width="14.5" height="7" rx="1.5" fill="#000"/><path d="M21 3.5v4a1.6 1.6 0 0 0 0-4z" fill="#000" opacity="0.35"/></svg>
        </div>
      </div>

      {/* ── Dynamic Island ── */}
      <div style={{ display:"flex", justifyContent:"center", marginTop:-36, position:"relative", zIndex:10, pointerEvents:"none" }}>
        <div style={{ width:170, height:52, background:"#000", borderRadius:28, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 6px 24px rgba(0,0,0,0.55)" }}>
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="14" stroke="#00e676" strokeWidth="2"/><circle cx="15" cy="17" r="1.8" fill="#00e676"/><circle cx="25" cy="17" r="1.8" fill="#00e676"/><path d="M14 25Q20 31 26 25" stroke="#00e676" strokeWidth="2.2" strokeLinecap="round" fill="none"/></svg>
        </div>
      </div>

      {/* ── App header row ── */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"8px 20px 0" }}>
        <div style={{ width:38, height:38, borderRadius:"50%", background:"#1a1a1a", display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden" }}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="0" y="0" width="10" height="10" fill="#fff" rx="1.5"/><rect x="12" y="0" width="10" height="10" fill="#555" rx="1.5"/><rect x="0" y="12" width="10" height="10" fill="#555" rx="1.5"/><rect x="12" y="12" width="10" height="10" fill="#fff" rx="1.5"/></svg>
        </div>
        <div style={{ position:"relative" }}>
          <div style={{ width:36, height:36, borderRadius:"50%", background:"#c8b89a", overflow:"hidden", border:"2px solid #fff" }}>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" fill="#c8a87a"/><ellipse cx="18" cy="14" rx="8" ry="9" fill="#e8c99a"/><ellipse cx="18" cy="32" rx="14" ry="10" fill="#9e7c5a"/><path d="M10 13 Q18 4 26 13 Q22 8 18 8 Q14 8 10 13Z" fill="#5a8fd0"/></svg>
          </div>
          <div style={{ position:"absolute", top:0, right:0, width:10, height:10, borderRadius:"50%", background:"#f5a623", border:"2px solid #f0f0f0" }}/>
        </div>
      </div>

      {/* ── Dynamic Content container ── */}
      <div style={{ flex: 1, position: "relative" }}>
        
        {/* Screen 0: Payment Auth */}
        <div style={{
          position: "absolute", inset: 0, padding:"18px 18px",
          transition: "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          opacity: active === 0 ? 1 : 0, transform: active === 0 ? "translateX(0)" : (active > 0 ? "translateX(-20px)" : "translateX(20px)"),
          pointerEvents: active === 0 ? "auto" : "none",
        }}>
          <span style={{ fontSize:28, fontWeight:700, color:"#000", letterSpacing:"-0.5px" }}>Authorization</span>
          <div style={{ marginTop:20, background:"#fff", borderRadius:16, padding:"20px", boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize:14, color:"#71717a", marginBottom:8 }}>Request from</div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:24 }}>
              <div style={{ width:32, height:32, borderRadius:8, background:"#4f46e5", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              </div>
              <span style={{ fontSize:16, fontWeight:600, color:"#111" }}>ArcenPay API</span>
            </div>
            <div style={{ fontSize:14, color:"#71717a", marginBottom:4 }}>Amount</div>
            <div style={{ fontSize:36, fontWeight:700, color:"#000", marginBottom:24 }}>$124.00</div>
            <div style={{ background:"#4f46e5", borderRadius:12, padding:"14px", textAlign:"center", color:"#fff", fontWeight:600, fontSize:15 }}>
              Authorize Payment
            </div>
          </div>
        </div>

        {/* Screen 1: Subscriptions */}
        <div style={{
          position: "absolute", inset: 0, padding:"18px 18px",
          transition: "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          opacity: active === 1 ? 1 : 0, transform: active === 1 ? "translateX(0)" : (active > 1 ? "translateX(-20px)" : "translateX(20px)"),
          pointerEvents: active === 1 ? "auto" : "none",
        }}>
          <span style={{ fontSize:28, fontWeight:700, color:"#000", letterSpacing:"-0.5px" }}>Subscriptions</span>
          <div style={{ display:"flex", flexDirection:"column", gap:12, marginTop:20 }}>
            <div style={{ background:"#fff", borderRadius:16, padding:"16px", display:"flex", alignItems:"center", justifyContent:"space-between", boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:40, height:40, borderRadius:"50%", background:"#f0f0f0", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
                </div>
                <div>
                  <div style={{ fontSize:15, fontWeight:600, color:"#111" }}>Pro Plan</div>
                  <div style={{ fontSize:13, color:"#71717a", marginTop:2 }}>Billed monthly</div>
                </div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:15, fontWeight:600, color:"#111" }}>$49.00</div>
                <div style={{ fontSize:12, color:"#10b981", fontWeight:500, marginTop:2 }}>Active</div>
              </div>
            </div>
            
            <div style={{ background:"#fff", borderRadius:16, padding:"16px", display:"flex", alignItems:"center", justifyContent:"space-between", boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:40, height:40, borderRadius:"50%", background:"#f0f0f0", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                </div>
                <div>
                  <div style={{ fontSize:15, fontWeight:600, color:"#111" }}>Data API</div>
                  <div style={{ fontSize:13, color:"#71717a", marginTop:2 }}>Usage based</div>
                </div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:15, fontWeight:600, color:"#111" }}>$12.50</div>
                <div style={{ fontSize:12, color:"#10b981", fontWeight:500, marginTop:2 }}>Active</div>
              </div>
            </div>
          </div>
        </div>

        {/* Screen 2: Agents */}
        <div style={{
          position: "absolute", inset: 0, padding:"18px 18px",
          transition: "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          opacity: active === 2 ? 1 : 0, transform: active === 2 ? "translateX(0)" : (active > 2 ? "translateX(-20px)" : "translateX(20px)"),
          pointerEvents: active === 2 ? "auto" : "none",
        }}>
          <span style={{ fontSize:28, fontWeight:700, color:"#000", letterSpacing:"-0.5px" }}>Agent Controls</span>
          <div style={{ marginTop:20, background:"#fff", borderRadius:16, padding:"20px", boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background:"#10b981" }}/>
                <span style={{ fontSize:15, fontWeight:600, color:"#111" }}>AI Trading Bot</span>
              </div>
              <span style={{ fontSize:13, background:"#f4f4f5", padding:"4px 8px", borderRadius:6, color:"#52525b", fontWeight:500 }}>ID: 0x8a...2f</span>
            </div>
            
            <div style={{ fontSize:14, color:"#71717a", marginBottom:8, marginTop:24 }}>Monthly Spend Limit</div>
            <div style={{ display:"flex", alignItems:"flex-end", gap:6, marginBottom:12 }}>
              <span style={{ fontSize:28, fontWeight:700, color:"#000", lineHeight:1 }}>$840</span>
              <span style={{ fontSize:15, color:"#a1a1aa", paddingBottom:3 }}>/ $1,000</span>
            </div>
            
            <div style={{ height:8, background:"#f4f4f5", borderRadius:4, overflow:"hidden", marginBottom:6 }}>
              <div style={{ width:"84%", height:"100%", background:"#4f46e5", borderRadius:4 }}/>
            </div>
            <div style={{ fontSize:12, color:"#71717a", textAlign:"right" }}>84% utilized</div>
          </div>
        </div>

        {/* Screen 3: NFTs */}
        <div style={{
          position: "absolute", inset: 0,
          transition: "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          opacity: active === 3 ? 1 : 0, transform: active === 3 ? "translateX(0)" : "translateX(20px)",
          pointerEvents: active === 3 ? "auto" : "none",
          display:"flex", flexDirection:"column",
        }}>
          <div style={{ margin:"14px 16px 0", background:"#fff", borderRadius:14, padding:"10px 14px", display:"flex", alignItems:"center", gap:10, boxShadow:"0 1px 4px rgba(0,0,0,0.06)" }}>
            <span style={{ fontSize:15, color:"#9ca3af", flex:1 }}>Search</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>
          </div>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"18px 18px 4px" }}>
            <span style={{ fontSize:34, fontWeight:700, color:"#000", letterSpacing:"-0.5px" }}>NFTs</span>
            <svg width="22" height="18" viewBox="0 0 22 18" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round"><line x1="0" y1="3" x2="22" y2="3"/><line x1="3" y1="9" x2="19" y2="9"/><line x1="6" y1="15" x2="16" y2="15"/></svg>
          </div>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"8px 18px 12px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:6 }}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M10 1.5l2.1 2.8 3.4-.4 1 3.2 2.8 2-1.6 3.1 1.6 3.1-2.8 2-1 3.2-3.4-.4L10 18.5l-2.1-2.9-3.4.4-1-3.2-2.8-2 1.6-3.1L.7 4.6l2.8-2 1-3.2 3.4.4L10 1.5z" fill="#1d9bf0"/><path d="M6 10l2.5 2.5L14 7.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span style={{ fontSize:13.5, fontWeight:600, color:"#000" }}>Crypto Punks</span>
            </div>
            <span style={{ fontSize:12, color:"#9ca3af" }}>9,994 results</span>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, padding:"0 14px" }}>
            <div style={{ borderRadius:14, overflow:"hidden", background:"#b8c5d6" }}>
              <div style={{ height:130, overflow:"hidden", position:"relative" }}>
                <Image src="/cryptopunks.png" alt="CryptoPunk #119" width={640} height={320} style={{ position:"absolute", top:"50%", left:0, transform:"translateY(-50%)", width:"200%", height:"auto" }} />
              </div>
              <div style={{ padding:"8px 10px 10px", background:"#f0f0f0" }}>
                <div style={{ fontSize:12.5, fontWeight:600, color:"#111" }}>CryptoPunk #119</div>
                <div style={{ fontSize:11, color:"#9ca3af", marginTop:2 }}>Owned by <span style={{ color:"#4f46e5", textDecoration:"underline" }}>918A15</span></div>
              </div>
            </div>
            <div style={{ borderRadius:14, overflow:"hidden", background:"#b8c5d6" }}>
              <div style={{ height:130, overflow:"hidden", position:"relative" }}>
                <Image src="/cryptopunks.png" alt="CryptoPunk #1201" width={640} height={320} style={{ position:"absolute", top:"50%", right:0, transform:"translateY(-50%)", width:"200%", height:"auto" }} />
              </div>
              <div style={{ padding:"8px 10px 10px", background:"#f0f0f0" }}>
                <div style={{ fontSize:12.5, fontWeight:600, color:"#111" }}>CryptoPunk #1201</div>
                <div style={{ fontSize:11, color:"#9ca3af", marginTop:2 }}>Owned by <span style={{ color:"#4f46e5", textDecoration:"underline" }}>B138E7</span></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}


/* ─────────────────────────────────────────────────────────────────
   iPhone 15 Pro Frame
───────────────────────────────────────────────────────────────── */
function PhoneMockup({ active }: { active: number }) {
  return (
    <div style={{ position:"relative", width:360, flexShrink:0, height:720 }}>

      {/* Ambient glow */}
      <div style={{
        position:"absolute", inset:-80,
        background:"radial-gradient(ellipse at 50% 38%, rgba(160,160,190,0.28) 0%, transparent 68%)",
        pointerEvents:"none", zIndex:0
      }}/>

      {/* Titanium frame */}
      <div style={{
        position:"relative", zIndex:1,
        borderRadius:52, padding:"3px",
        background:"linear-gradient(160deg, #424244 0%, #1b1b1d 55%, #2d2d2f 100%)",
        boxShadow:"0 48px 110px rgba(0,0,0,0.40), 0 18px 44px rgba(0,0,0,0.20), inset 0 1.5px 0 rgba(255,255,255,0.13), inset 0 -1px 0 rgba(0,0,0,0.36)"
      }}>
        {/* Buttons */}
        <div style={{ position:"absolute", left:-4, top:78,  width:4, height:26, borderRadius:"3px 0 0 3px", background:"linear-gradient(90deg,#0f0f0f,#2b2b2b)" }}/>
        <div style={{ position:"absolute", left:-4, top:118, width:4, height:42, borderRadius:"3px 0 0 3px", background:"linear-gradient(90deg,#0f0f0f,#2b2b2b)" }}/>
        <div style={{ position:"absolute", left:-4, top:172, width:4, height:42, borderRadius:"3px 0 0 3px", background:"linear-gradient(90deg,#0f0f0f,#2b2b2b)" }}/>
        <div style={{ position:"absolute", right:-4, top:138, width:4, height:64, borderRadius:"0 3px 3px 0", background:"linear-gradient(270deg,#0f0f0f,#2b2b2b)" }}/>

        {/* Screen — fixed height, clips content at bottom */}
        <div style={{ borderRadius:49, overflow:"hidden", background:"#f0f0f0", position:"relative", boxShadow:"inset 0 0 0 1px rgba(0,0,0,0.11)", height:712 }}>
          <PhoneScreen active={active} />
          {/* Home bar */}
          <div style={{ position:"absolute", bottom:8, left:"50%", transform:"translateX(-50%)", width:110, height:4, borderRadius:99, background:"rgba(0,0,0,0.18)" }}/>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   Main Section
───────────────────────────────────────────────────────────────── */
export function FeaturesSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="features"
      style={{
        background: "#ffffff",
        overflow: "hidden",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <div className="fs-outer" style={{ maxWidth:1280, margin:"0 auto", padding:"88px 56px 0", display:"flex", alignItems:"flex-start", gap:80 }}>

        {/* ── LEFT: Headline + Accordion ── */}
        <div className="fs-left" style={{ flex:"0 0 460px", paddingBottom:96 }}>

          <h2 style={{ margin:"0 0 40px", fontSize:"clamp(28px, 3.2vw, 44px)", fontWeight:700, lineHeight:1.1, letterSpacing:"-0.025em", color:"#09090b" }}>
            Built for payment infrastructure.{" "}
            <span style={{ color:"#71717a" }}>Production-grade from day one.</span>
          </h2>

          <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
            {features.map((f, i) => {
              const isActive = i === active;
              return (
                <div
                  key={f.id}
                  onClick={() => setActive(i)}
                  style={{
                    cursor:"pointer", borderRadius:12, marginBottom:4,
                    border: isActive ? "1px solid #e4e4e7" : "1px solid transparent",
                    background: isActive ? "#ffffff" : "transparent",
                    boxShadow: isActive ? "0 1px 3px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.06)" : "none",
                    padding: isActive ? "18px 20px 20px" : "12px 20px",
                    transition:"all 0.22s ease",
                    position:"relative", userSelect:"none",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.background = "#fafafa";
                      (e.currentTarget as HTMLElement).style.border = "1px solid #f0f0f2";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.background = "transparent";
                      (e.currentTarget as HTMLElement).style.border = "1px solid transparent";
                    }
                  }}
                >
                  {/* Icon + Title */}
                  <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                    <div style={{
                      flexShrink:0, width:36, height:36, borderRadius:8,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      background: isActive ? "rgba(79,70,229,0.08)" : "#f4f4f6",
                      color: isActive ? "#4f46e5" : "#a1a1aa",
                      transition:"all 0.2s ease",
                    }}>
                      {f.icon}
                    </div>
                    <p style={{ margin:0, fontSize:15, fontWeight:600, lineHeight:1.4, color: isActive ? "#09090b" : "#71717a", transition:"color 0.2s ease" }}>
                      {f.title}
                    </p>
                  </div>

                  {/* Expandable */}
                  <div style={{ display:"grid", gridTemplateRows: isActive ? "1fr" : "0fr", opacity: isActive ? 1 : 0, transition:"grid-template-rows 0.28s ease, opacity 0.22s ease" }}>
                    <div style={{ overflow:"hidden" }}>
                      <p style={{ margin:"12px 0 14px 50px", fontSize:14, lineHeight:1.65, color:"#71717a" }}>
                        {f.description}
                      </p>
                      <a
                        href={f.href}
                        style={{ display:"inline-block", marginLeft:50, fontSize:14, fontWeight:500, color:"#4f46e5", textDecoration:"underline", textUnderlineOffset:3 }}
                      >
                        Learn more
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── RIGHT: Phone ── */}
        <div className="fs-right" style={{ flex:1, display:"flex", justifyContent:"center", alignItems:"flex-start", paddingTop:4 }}>
          <PhoneMockup active={active} />
        </div>

      </div>

      <style>{`
        @media (max-width: 980px) {
          .fs-outer { flex-direction: column !important; padding: 60px 28px 60px !important; gap: 48px !important; }
          .fs-left  { flex: none !important; width: 100% !important; padding-bottom: 0 !important; }
          .fs-right { width: 100% !important; padding-top: 0 !important; }
        }
        @media (max-width: 640px) {
          .fs-outer { padding: 48px 20px 48px !important; }
        }


      `}</style>
    </section>
  );
}
