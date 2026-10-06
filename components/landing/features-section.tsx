"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CreditCard, History, Bot, Lock, Link2 } from "lucide-react";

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
    icon: <CreditCard size={20} strokeWidth={1.8} />,
  },
  {
    id: "subs",
    title: "Recurring subscriptions, built for wallets",
    description:
      "Create subscription plans that work natively with wallets. ArcenPay handles recurring billing and plan state without pushing customers through a traditional card flow.",
    href: "/#how-it-works",
    icon: <History size={20} strokeWidth={1.8} />,
  },
  {
    id: "agents",
    title: "Agent payments with spending controls",
    description:
      "Give agents a defined spending limit, let them pay for requests programmatically, and keep every settlement traceable without requiring a person to approve each action.",
    href: "/#how-it-works",
    icon: <Bot size={20} strokeWidth={1.8} />,
  },
  {
    id: "access",
    title: "Access tied directly to billing",
    description:
      "Map plans to features, usage limits, and access rules so your product unlocks the right experience automatically when a customer pays — no manual gates needed.",
    href: "/#product",
    icon: <Lock size={20} strokeWidth={1.8} />,
  },
  {
    id: "payment-links",
    title: "Hosted payment links & checkout",
    description:
      "Generate a shareable checkout URL in seconds. Send it for a custom amount, an outstanding invoice, or a catalog add-on — customers connect their wallet and pay in USDC directly on-chain. Every session is tracked, verified, and logged automatically.",
    href: "/#product",
    icon: <Link2 size={20} strokeWidth={1.8} />,
  },
];

/* ─────────────────────────────────────────────────────────────────
   Dynamic Phone Screen
───────────────────────────────────────────────────────────────── */
function PhoneScreen({ active }: { active: number }) {
  const [authState, setAuthState] = React.useState<"pending" | "signing" | "cancelling" | "success" | "rejected">("pending");
  const [subTab, setSubTab] = React.useState<"active" | "all" | "history">("active");
  const [agentState, setAgentState] = React.useState<"pending" | "approved">("pending");
  const [toggles, setToggles] = React.useState({ pro: true, api: true, sso: false });
  const [payEmail, setPayEmail] = React.useState("");
  const [payState, setPayState] = React.useState<"idle" | "connecting" | "connected" | "paying" | "paid">("idle");

  React.useEffect(() => {
    setAuthState("pending");
    setSubTab("active");
    setAgentState("pending");
    setToggles({ pro: true, api: true, sso: false });
    setPayEmail("");
    setPayState("idle");
  }, [active]);

  const handleSignAndPay = () => {
    if (authState !== "pending") return;
    setAuthState("signing");
    setTimeout(() => setAuthState("success"), 1200);
  };

  const handleCancel = () => {
    if (authState !== "pending") return;
    setAuthState("cancelling");
    setTimeout(() => setAuthState("rejected"), 600);
  };

  return (
    <div style={{ background: "#f0f0f0", width: "100%", height: "100%", display: "flex", flexDirection: "column", fontFamily: "-apple-system, 'SF Pro Display', BlinkMacSystemFont, sans-serif", position: "relative" }}>

      {/* ── Status bar & Dynamic Island Spacer ── */}
      <div style={{ height: 44, width: "100%", flexShrink: 0 }} />


      {/* ── App header row ── */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "8px 20px 0" }}>
        <div style={{ position: "relative" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#c8b89a", overflow: "hidden", border: "2px solid #fff" }}>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" fill="#c8a87a" /><ellipse cx="18" cy="14" rx="8" ry="9" fill="#e8c99a" /><ellipse cx="18" cy="32" rx="14" ry="10" fill="#9e7c5a" /><path d="M10 13 Q18 4 26 13 Q22 8 18 8 Q14 8 10 13Z" fill="#5a8fd0" /></svg>
          </div>
          <div style={{ position: "absolute", top: 0, right: 0, width: 10, height: 10, borderRadius: "50%", background: "#f5a623", border: "2px solid #f0f0f0" }} />
        </div>
      </div>

      {/* ── Dynamic Content container ── */}
      <div style={{ flex: 1, position: "relative" }}>

        {/* Screen 0: Payment Auth (Bottom Sheet Modal) */}
        <div style={{
          position: "absolute", inset: 0,
          transition: "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          opacity: active === 0 ? 1 : 0, transform: active === 0 ? "translateX(0)" : (active > 0 ? "translateX(-20px)" : "translateX(20px)"),
          pointerEvents: active === 0 ? "auto" : "none",
          display: "flex", flexDirection: "column", justifyContent: "flex-end",
          background: "#f4f4f5", // Clean professional light gray
        }}>
          {/* Bottom Sheet */}
          <div style={{
            background: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28,
            padding: "20px 20px 32px", display: "flex", flexDirection: "column",
            boxShadow: "0 -8px 32px rgba(0,0,0,0.08)", minHeight: 460
          }}>
            {authState === "pending" || authState === "signing" || authState === "cancelling" ? (
              <div style={{ display: "flex", flexDirection: "column", animation: "fadeIn 0.3s ease" }}>
                <div style={{ alignSelf: "center", width: 44, height: 4, borderRadius: 2, background: "#e4e4e7", marginBottom: 24 }} />

                <div style={{ textAlign: "center", marginBottom: 28 }}>
                  <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 700, color: "#111" }}>Sign Authorization</h3>
                  <p style={{ margin: 0, fontSize: 13, color: "#71717a", lineHeight: 1.5, padding: "0 10px" }}>
                    Verify signed authorization to unlock real-time access. No redirects or custody required.
                  </p>
                </div>

                <div style={{ textAlign: "center", marginBottom: 28 }}>
                  <div style={{ fontSize: 44, fontWeight: 800, color: "#000", letterSpacing: "-1px", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    50
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <img src="https://cryptologos.cc/logos/usd-coin-usdc-logo.svg?v=032" width="28" height="28" alt="USDC" />
                      <span style={{ fontSize: 22, fontWeight: 600, color: "#71717a" }}>USDC</span>
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: "#71717a", marginTop: 4, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M7 15h0M2 9h20" /></svg>
                    ~$50.00
                  </div>
                </div>

                <div style={{ borderRadius: 16, border: "1px solid #f0f0f2", overflow: "hidden", marginBottom: 28 }}>
                  <div style={{ padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f0f0f2" }}>
                    <span style={{ fontSize: 13, color: "#71717a" }}>Request from</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#111" }}>ArcenPay.eth <span style={{ color: "#a1a1aa", fontWeight: 400 }}>0x4a...9f2</span></span>
                  </div>
                  <div style={{ padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f0f0f2" }}>
                    <span style={{ fontSize: 13, color: "#71717a" }}>Unlocks</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#111" }}>Pro Dashboard</span>
                  </div>

                  <div style={{ padding: "16px", background: "#ffffff" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#524EED", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 21L12 3l7 18" />
                            <path d="M8 14h8" />
                          </svg>
                        </div>
                        <span style={{ fontSize: 12, color: "#71717a" }}>Network</span>
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#111" }}>Stellar</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                        <span style={{ fontSize: 12, color: "#71717a" }}>Gas fee</span>
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#10b981" }}>Sponsored</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 12 }}>
                  <div onClick={handleCancel} style={{ flex: 1, padding: "16px", borderRadius: 24, background: "#f4f4f5", color: authState === "cancelling" ? "transparent" : "#111", fontSize: 15, fontWeight: 600, textAlign: "center", cursor: "pointer", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}>
                    {authState === "cancelling" && (
                      <div className="animate-spin" style={{ position: "absolute", width: 16, height: 16, border: "2px solid #111", borderTopColor: "transparent", borderRadius: "50%" }} />
                    )}
                    <span>Cancel</span>
                  </div>
                  <div onClick={handleSignAndPay} style={{ flex: 1, padding: "16px", borderRadius: 24, background: "#000", color: authState === "signing" ? "transparent" : "#fff", fontSize: 15, fontWeight: 600, textAlign: "center", cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,0.15)", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}>
                    {authState === "signing" && (
                      <div className="animate-spin" style={{ position: "absolute", width: 16, height: 16, border: "2px solid #fff", borderTopColor: "transparent", borderRadius: "50%" }} />
                    )}
                    <span>Sign & Pay</span>
                  </div>
                </div>
              </div>
            ) : authState === "success" ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flex: 1, padding: "40px 0" }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#111", marginBottom: 8 }}>Payment Successful</div>
                <div style={{ fontSize: 15, color: "#71717a", textAlign: "center", padding: "0 20px" }}>Your signature was verified and access is unlocked.</div>
                <div onClick={() => setAuthState("pending")} style={{ marginTop: 32, color: "#a1a1aa", fontSize: 13, cursor: "pointer", textDecoration: "underline" }}>Reset Demo</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flex: 1, padding: "40px 0" }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#ef4444", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#111", marginBottom: 8 }}>Payment Cancelled</div>
                <div style={{ fontSize: 15, color: "#71717a", textAlign: "center", padding: "0 20px" }}>You rejected the authorization request.</div>
                <div onClick={() => setAuthState("pending")} style={{ marginTop: 32, color: "#a1a1aa", fontSize: 13, cursor: "pointer", textDecoration: "underline" }}>Reset Demo</div>
              </div>
            )}
          </div>
        </div>

        {/* Screen 1: Subscriptions (Dribbble-inspired split design) */}
        <div style={{
          position: "absolute", inset: 0,
          transition: "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          opacity: active === 1 ? 1 : 0, transform: active === 1 ? "translateX(0)" : (active > 1 ? "translateX(-20px)" : "translateX(20px)"),
          pointerEvents: active === 1 ? "auto" : "none",
          display: "flex", flexDirection: "column",
          background: "#000", /* Phone background behind cards */
        }}>
          {/* Top Card (Clean White) */}
          <div style={{
            background: "#fff", borderRadius: "0 0 28px 28px", padding: "80px 20px 24px",
            display: "flex", flexDirection: "column", alignItems: "center"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", width: "100%", marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#111" }}>Hi Ben!</div>
                <div style={{ fontSize: 14, color: "#666" }}>Your subscriptions</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#f4f4f5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2"><path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6" /></svg>
                </div>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#f4f4f5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
                </div>
              </div>
            </div>

            <div style={{ background: "#f4f4f5", padding: "4px 10px", borderRadius: 16, fontSize: 12, fontWeight: 600, marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
              <img src="https://cryptologos.cc/logos/usd-coin-usdc-logo.svg?v=032" width="14" height="14" alt="USDC" />
              USDC
            </div>

            <div style={{ fontSize: 44, fontWeight: 800, color: "#000", letterSpacing: "-1px" }}>$420<span style={{ fontSize: 24, color: "#666" }}>.50</span></div>

            <div style={{ background: "#1b5e20", color: "#4caf50", padding: "4px 10px", borderRadius: 12, fontSize: 12, fontWeight: 600, marginTop: 12 }}>
              ~ Active Monthly
            </div>
          </div>

          {/* Action Pills */}
          <div style={{ display: "flex", gap: 10, padding: "16px 16px", justifyContent: "space-between" }}>
            <div onClick={() => setSubTab("all")} style={{ flex: 1, background: subTab === "all" ? "#111" : "#f4f4f5", borderRadius: 16, padding: "12px", display: "flex", justifyContent: "center", alignItems: "center", gap: 6, color: subTab === "all" ? "#fff" : "#111", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
              View All <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
            </div>
            <div onClick={() => setSubTab("active")} style={{ background: subTab === "active" ? "#111" : "#f4f4f5", borderRadius: 16, width: 44, display: "flex", justifyContent: "center", alignItems: "center", cursor: "pointer", color: subTab === "active" ? "#fff" : "#111" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>
            </div>
            <div onClick={() => setSubTab("history")} style={{ flex: 1, background: subTab === "history" ? "#111" : "#f4f4f5", borderRadius: 16, padding: "12px", display: "flex", justifyContent: "center", alignItems: "center", gap: 6, color: subTab === "history" ? "#fff" : "#111", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg> History
            </div>
          </div>

          {/* Bottom Card (White) */}
          <div style={{ background: "#ffffff", borderRadius: "28px 28px 0 0", flex: 1, padding: "24px 20px", overflow: "hidden" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#000", marginBottom: 16 }}>
              {subTab === "active" ? "Active Plans" : subTab === "all" ? "Available Plans" : "Transaction History"}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {subTab === "active" && (
                <>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid #e5e5e5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg>
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>Pro Plan</div>
                        <div style={{ fontSize: 12, color: "#888" }}>Billed monthly</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#000" }}>$49.00</div>
                  </div>

                  <div style={{ height: 1, background: "#e5e5e5", width: "100%" }} />

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid #e5e5e5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" /></svg>
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>Data API</div>
                        <div style={{ fontSize: 12, color: "#888" }}>Usage based</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#000" }}>$12.50</div>
                  </div>
                </>
              )}

              {subTab === "all" && (
                <>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid #e5e5e5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg>
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>Enterprise</div>
                        <div style={{ fontSize: 12, color: "#888" }}>Custom Limits</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#000" }}>$299.00</div>
                  </div>
                  <div style={{ height: 1, background: "#e5e5e5", width: "100%" }} />
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid #e5e5e5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>Pro Plan</div>
                        <div style={{ fontSize: 12, color: "#888" }}>Billed monthly</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#000" }}>$49.00</div>
                  </div>
                </>
              )}

              {subTab === "history" && (
                <>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center", color: "#16a34a" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>Pro Plan</div>
                        <div style={{ fontSize: 12, color: "#888" }}>May 14, 2026</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#000" }}>-$49.00</div>
                  </div>
                  <div style={{ height: 1, background: "#e5e5e5", width: "100%" }} />
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center", color: "#16a34a" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>Data API</div>
                        <div style={{ fontSize: 12, color: "#888" }}>May 12, 2026</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#000" }}>-$12.50</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Screen 2: Agents (Bottom Sheet Modal) */}
        <div style={{
          position: "absolute", inset: 0,
          transition: "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          opacity: active === 2 ? 1 : 0, transform: active === 2 ? "translateX(0)" : (active > 2 ? "translateX(-20px)" : "translateX(20px)"),
          pointerEvents: active === 2 ? "auto" : "none",
          display: "flex", flexDirection: "column", justifyContent: "flex-end",
          background: "#f4f4f5", // Clean professional light gray
        }}>
          {/* Modal Container */}
          <div style={{
            background: "#fff", borderTopLeftRadius: 36, borderTopRightRadius: 36,
            padding: "36px 0 40px", display: "flex", flexDirection: "column",
            boxShadow: "0 -8px 32px rgba(0,0,0,0.15)", height: "85%"
          }}>
            {/* Code Icon */}
            <div style={{ width: 68, height: 68, borderRadius: 20, background: "#f5f5f5", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>

            {/* Title */}
            <div style={{ textAlign: "center", fontSize: 25, fontWeight: 600, color: "#111", lineHeight: 1.15, marginBottom: 32, padding: "0 30px", letterSpacing: "-0.5px" }}>
              ai-trading-bot wants<br />to spend 150 USDC
            </div>

            {/* Request Card */}
            <div style={{ background: "#ffffff", borderRadius: 16, border: "1px solid #e5e5e5", margin: "0 16px" }}>
              {/* App Section */}
              <div style={{ padding: "18px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <img src="https://cryptologos.cc/logos/uniswap-uni-logo.svg?v=032" width="48" height="48" alt="Uniswap" style={{ borderRadius: 14 }} />
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 600, color: "#111", fontFamily: "monospace", marginBottom: 2 }}>Uniswap</div>
                    <div style={{ fontSize: 14, color: "#888", fontFamily: "monospace" }}>app.uniswap.org</div>
                  </div>
                </div>
                <div style={{ border: "1px solid #d4d4d8", borderRadius: 10, padding: "8px 14px", fontSize: 14, color: "#111", background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}>
                  Inspect
                </div>
              </div>

              <div style={{ height: 1, background: "#e5e5e5", margin: "0 16px" }} />

              {/* Item Section */}
              <div style={{ padding: "18px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, border: "1px solid #e5e5e5", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f5a623" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#111", fontFamily: "monospace", marginBottom: 2 }}>Buy 0.05 WETH</div>
                    <div style={{ fontSize: 14, color: "#888", fontFamily: "monospace" }}>Execute Trade</div>
                  </div>
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#111", fontFamily: "monospace" }}>
                  150.00
                </div>
              </div>
            </div>

            <div style={{ padding: "24px 16px 0", display: "flex", gap: 12 }}>
              {agentState === "pending" ? (
                <div onClick={() => setAgentState("approved")} style={{ flex: 1, padding: "16px", borderRadius: 24, background: "#000", color: "#fff", fontSize: 15, fontWeight: 600, textAlign: "center", cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,0.15)", transition: "background 0.2s" }} onMouseOver={e => e.currentTarget.style.background = "#333"} onMouseOut={e => e.currentTarget.style.background = "#000"}>
                  Execute Trade Programmatically
                </div>
              ) : (
                <div onClick={() => setAgentState("pending")} style={{ flex: 1, padding: "16px", borderRadius: 24, background: "#10b981", color: "#fff", fontSize: 15, fontWeight: 600, textAlign: "center", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, animation: "fadeIn 0.3s ease" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg> Trade Executed
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Screen 3: Access */}
        <div style={{
          position: "absolute", inset: 0, padding: "18px 18px",
          transition: "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          opacity: active === 3 ? 1 : 0, transform: active === 3 ? "translateX(0)" : "translateX(20px)",
          pointerEvents: active === 3 ? "auto" : "none",
        }}>
          <span style={{ fontSize: 28, fontWeight: 700, color: "#000", letterSpacing: "-0.5px" }}>Access Control</span>

          <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "#fff", borderRadius: 16, padding: "16px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: "rgba(16,185,129,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#111" }}>Pro Dashboard</div>
                  <div style={{ fontSize: 13, color: "#71717a", marginTop: 2 }}>Unlocked via Pro Plan</div>
                </div>
              </div>
              <div onClick={() => setToggles(prev => ({ ...prev, pro: !prev.pro }))} style={{ width: 42, height: 24, borderRadius: 12, background: toggles.pro ? "#10b981" : "#e4e4e7", position: "relative", cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, left: toggles.pro ? 20 : 2, transition: "all 0.2s" }} />
              </div>
            </div>

            <div style={{ background: "#fff", borderRadius: 16, padding: "16px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: "rgba(79,70,229,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#111" }}>API Rate Limit</div>
                  <div style={{ fontSize: 13, color: "#71717a", marginTop: 2 }}>10,000 req/month</div>
                </div>
              </div>
              <div onClick={() => setToggles(prev => ({ ...prev, api: !prev.api }))} style={{ width: 42, height: 24, borderRadius: 12, background: toggles.api ? "#10b981" : "#e4e4e7", position: "relative", cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, left: toggles.api ? 20 : 2, transition: "all 0.2s" }} />
              </div>
            </div>

            <div style={{ background: "#fff", borderRadius: 16, padding: "16px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", opacity: 0.6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: "#f4f4f5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a1a1aa" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#a1a1aa" }}>Enterprise SSO</div>
                  <div style={{ fontSize: 13, color: "#a1a1aa", marginTop: 2 }}>Requires Enterprise</div>
                </div>
              </div>
              <div onClick={() => setToggles(prev => ({ ...prev, sso: !prev.sso }))} style={{ width: 42, height: 24, borderRadius: 12, background: toggles.sso ? "#10b981" : "#e4e4e7", position: "relative", cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, left: toggles.sso ? 20 : 2, transition: "all 0.2s" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Screen 4: Payment Link Hosted Checkout */}
        <div style={{
          position: "absolute", inset: 0,
          transition: "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          opacity: active === 4 ? 1 : 0, transform: active === 4 ? "translateX(0)" : "translateX(20px)",
          pointerEvents: active === 4 ? "auto" : "none",
          background: "linear-gradient(160deg, #f8f8fa 0%, #efeff2 100%)",
          display: "flex", flexDirection: "column", overflowY: "auto",
        }}>
          {/* Top label */}
          <div style={{ padding: "52px 20px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#a1a1aa" }}>ArcenPay Hosted Checkout</span>
            <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#111", letterSpacing: "-0.5px" }}>Priority Onboarding Fee</h3>
          </div>

          {/* Amount card */}
          <div style={{ margin: "16px 16px 0", background: "#fff", borderRadius: 16, padding: "16px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "0.1em" }}>Amount due</div>
              <div style={{ fontSize: 36, fontWeight: 800, color: "#000", letterSpacing: "-1px", lineHeight: 1.1 }}>$249<span style={{ fontSize: 20, color: "#71717a", fontWeight: 600 }}>.00</span></div>
              <div style={{ fontSize: 12, color: "#71717a", marginTop: 2 }}>USDC</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 5, background: "#eff6ff", borderRadius: 20, padding: "6px 10px" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#3b82f6" }}>Stellar</span>
            </div>
          </div>

          {/* Email input */}
          <div style={{ margin: "12px 16px 0", background: "#fff", borderRadius: 16, padding: "14px 16px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#52525b", marginBottom: 8 }}>Your details</div>
            <input
              value={payEmail}
              onChange={(e) => setPayEmail(e.target.value)}
              placeholder="you@company.com"
              style={{
                width: "100%", boxSizing: "border-box",
                border: "1px solid #e4e4e7", borderRadius: 10, padding: "9px 12px",
                fontSize: 13, color: "#111", background: "#f9f9fa", outline: "none",
              }}
            />
            {payEmail.length > 0 && (
              <div style={{ marginTop: 6, fontSize: 11, color: "#10b981" }}>✓ Receipt will be sent here</div>
            )}
          </div>

          {/* Wallet & Pay */}
          <div style={{ margin: "12px 16px 0", background: "#fff", borderRadius: 16, padding: "14px 16px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#52525b", marginBottom: 10 }}>Payment</div>

            {payState === "idle" && (
              <div
                onClick={() => { setPayState("connecting"); setTimeout(() => setPayState("connected"), 900); }}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#111", borderRadius: 12, padding: "13px", cursor: "pointer", color: "#fff", fontSize: 14, fontWeight: 600 }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 12V22H4V12"/><path d="M22 7H2v5h20V7z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
                Connect wallet
              </div>
            )}

            {payState === "connecting" && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#111", borderRadius: 12, padding: "13px", color: "#fff", fontSize: 14, fontWeight: 600 }}>
                <div className="animate-spin" style={{ width: 16, height: 16, border: "2px solid #fff", borderTopColor: "transparent", borderRadius: "50%" }} />
                Connecting…
              </div>
            )}

            {payState === "connected" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ background: "#f4f4f5", borderRadius: 10, padding: "10px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#111" }}>Wallet connected</span>
                  </div>
                  <span style={{ fontSize: 11, fontFamily: "monospace", color: "#71717a" }}>0x4a…9f2e</span>
                </div>
                <div
                  onClick={() => { setPayState("paying"); setTimeout(() => setPayState("paid"), 1400); }}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#111", borderRadius: 12, padding: "13px", cursor: "pointer", color: "#fff", fontSize: 14, fontWeight: 600 }}
                >
                  Pay $249.00
                </div>
              </div>
            )}

            {payState === "paying" && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#111", borderRadius: 12, padding: "13px", color: "#fff", fontSize: 14, fontWeight: 600 }}>
                <div className="animate-spin" style={{ width: 16, height: 16, border: "2px solid #fff", borderTopColor: "transparent", borderRadius: "50%" }} />
                Confirm in wallet…
              </div>
            )}

            {payState === "paid" && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "12px 0", gap: 8 }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#111" }}>Payment confirmed</div>
                <div style={{ fontSize: 12, color: "#71717a", textAlign: "center" }}>249.00 USDC verified on-chain</div>
                <span onClick={() => setPayState("idle")} style={{ fontSize: 11, color: "#a1a1aa", cursor: "pointer", textDecoration: "underline", marginTop: 4 }}>Reset demo</span>
              </div>
            )}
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
    <div style={{ position: "relative", width: 360, flexShrink: 0, height: 743 }}>

      {/* Ambient glow */}
      <div style={{
        position: "absolute", inset: -80,
        background: "radial-gradient(ellipse at 50% 38%, rgba(160,160,190,0.28) 0%, transparent 68%)",
        pointerEvents: "none", zIndex: 0
      }} />

      {/* Side Buttons */}
      <div style={{ position: "absolute", left: -4, top: 78, width: 4, height: 26, borderRadius: "3px 0 0 3px", background: "linear-gradient(90deg,#0f0f0f,#2b2b2b)", zIndex: 1 }} />
      <div style={{ position: "absolute", left: -4, top: 118, width: 4, height: 42, borderRadius: "3px 0 0 3px", background: "linear-gradient(90deg,#0f0f0f,#2b2b2b)", zIndex: 1 }} />
      <div style={{ position: "absolute", left: -4, top: 172, width: 4, height: 42, borderRadius: "3px 0 0 3px", background: "linear-gradient(90deg,#0f0f0f,#2b2b2b)", zIndex: 1 }} />
      <div style={{ position: "absolute", right: -4, top: 138, width: 4, height: 64, borderRadius: "0 3px 3px 0", background: "linear-gradient(270deg,#0f0f0f,#2b2b2b)", zIndex: 1 }} />

      {/* Phone Frame Image Overlay */}
      <img 
        src="/image.png" 
        alt="iPhone Frame"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 10,
          pointerEvents: "none",
          objectFit: "contain"
        }}
      />

      {/* Screen Content placed under the frame overlay */}
      <div style={{
        position: "absolute",
        left: 15,
        top: 16,
        width: 330,
        height: 711,
        borderRadius: 36,
        overflow: "hidden",
        background: "#f0f0f0",
        zIndex: 5
      }}>
        <PhoneScreen active={active} />
        {/* Home bar placeholder if needed, though image might provide it */}
        <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", width: 110, height: 4, borderRadius: 99, background: "rgba(0,0,0,0.18)", zIndex: 20 }} />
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
      <div className="fs-outer" style={{ maxWidth: 1280, margin: "0 auto", padding: "88px 56px 0", display: "flex", alignItems: "flex-start", gap: 80 }}>

        {/* ── LEFT: Headline + Accordion ── */}
        <div className="fs-left" style={{ flex: "0 0 460px", paddingBottom: 96 }}>

          <h2 style={{ margin: "0 0 40px", fontSize: "clamp(28px, 3.2vw, 44px)", fontWeight: 500, lineHeight: 1.15, letterSpacing: "-0.03em", color: "#111" }}>
            Built for payment infrastructure.{" "}
            <span style={{ color: "#71717a" }}>Production-grade from day one.</span>
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {features.map((f, i) => {
              const isActive = i === active;
              return (
                <div
                  key={f.id}
                  onClick={() => setActive(i)}
                  style={{
                    cursor: "pointer", borderRadius: 0, marginBottom: 16,
                    border: "1px solid #e4e4e7",
                    background: isActive ? "#f9f9fa" : "#ffffff",
                    boxShadow: "none",
                    padding: isActive ? "24px" : "16px 24px",
                    transition: "all 0.22s ease",
                    position: "relative", userSelect: "none",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.background = "#fafafa";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLElement).style.background = "#ffffff";
                    }
                  }}
                >
                  {/* Icon + Title */}
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{
                      flexShrink: 0, width: 44, height: 44, borderRadius: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: "#ffffff",
                      border: "1px solid #e4e4e7",
                      color: "#111",
                      transition: "all 0.2s ease",
                    }}>
                      {f.icon}
                    </div>
                    <p style={{ margin: 0, fontSize: 16, fontWeight: 500, lineHeight: 1.4, color: "#111", transition: "color 0.2s ease" }}>
                      {f.title}
                    </p>
                  </div>

                  {/* Description Accordion */}
                  <div style={{ display: "grid", gridTemplateRows: isActive ? "1fr" : "0fr", opacity: isActive ? 1 : 0, transition: "grid-template-rows 0.28s ease, opacity 0.22s ease" }}>
                    <div style={{ overflow: "hidden" }}>
                      <p style={{ margin: "16px 0 0 0", fontSize: 15, lineHeight: 1.6, color: "#52525b" }}>
                        {f.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── RIGHT: Phone ── */}
        <div className="fs-right" style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "flex-start", paddingTop: 4 }}>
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
