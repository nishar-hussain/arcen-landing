"use client";

import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// ─── helpers ───────────────────────────────────────────────────────────────

function lerp(frame: number, from: number, to: number, start: number, end: number) {
  return interpolate(frame, [start, end], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

// Syntax-colour a token
function tok(text: string, color: string) {
  return <span style={{ color }}>{text}</span>;
}

const PURPLE  = "#a78bfa";
const BLUE    = "#60a5fa";
const GREEN   = "#34d399";
const YELLOW  = "#fbbf24";
const GRAY    = "#64748b";
const WHITE   = "#f1f5f9";
const DIM     = "#94a3b8";

// ─── animated code line ───────────────────────────────────────────────────

function CodeLine({
  children,
  startFrame,
  indent = 0,
}: {
  children: React.ReactNode;
  startFrame: number;
  indent?: number;
}) {
  const frame = useCurrentFrame();
  const opacity = lerp(frame, 0, 1, startFrame, startFrame + 6);
  const x = lerp(frame, -10, 0, startFrame, startFrame + 10);
  return (
    <div
      style={{
        opacity,
        transform: `translateX(${x}px)`,
        paddingLeft: indent * 20,
        lineHeight: "1.8",
        fontSize: 14,
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        whiteSpace: "pre",
      }}
    >
      {children}
    </div>
  );
}

// ─── scene 1 – install ────────────────────────────────────────────────────

function SceneInstall({ opacity }: { opacity: number }) {
  const frame = useCurrentFrame();
  return (
    <div style={{ opacity, position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 860, background: "#0d1117", borderRadius: 12, border: "1px solid #1e293b", overflow: "hidden" }}>
        {/* Window chrome */}
        <div style={{ background: "#161b22", padding: "10px 16px", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
          <span style={{ marginLeft: 12, color: "#64748b", fontSize: 12, fontFamily: "monospace" }}>terminal</span>
        </div>
        {/* Content */}
        <div style={{ padding: "24px 28px", minHeight: 220 }}>
          <CodeLine startFrame={0}>
            <span style={{ color: GREEN }}>$</span>
            {tok(" npm install ", WHITE)}
            {tok("@arcenpay/core @arcenpay/react @arcenpay/agent", BLUE)}
          </CodeLine>
          <CodeLine startFrame={20}>
            <span style={{ color: GRAY }}>  added 3 packages in 1.2s</span>
          </CodeLine>
          <CodeLine startFrame={35}><span style={{ color: GRAY }}></span></CodeLine>
          <CodeLine startFrame={40}>
            <span style={{ color: GREEN }}>$</span>
            {tok(" pnpm install ", WHITE)}
            {tok("@arcenpay/core", BLUE)}
          </CodeLine>
          <CodeLine startFrame={60}>
            <span style={{ color: GRAY }}>  Packages: +1</span>
          </CodeLine>
          <CodeLine startFrame={75}>
            <span style={{ color: GREEN }}>✓</span>
            <span style={{ color: DIM }}> Done in 0.8s</span>
          </CodeLine>
          <CodeLine startFrame={90}>
            <span style={{ color: GRAY }}></span>
          </CodeLine>
          <CodeLine startFrame={95}>
            <span style={{ color: GREEN }}>$</span>
            {tok(" yarn add ", WHITE)}
            {tok("@arcenpay/agent", BLUE)}
          </CodeLine>
          <CodeLine startFrame={115}>
            <span style={{ color: GREEN }}>✓</span>
            <span style={{ color: DIM }}> Done in 0.6s</span>
          </CodeLine>
        </div>
      </div>
    </div>
  );
}

// ─── scene 2 – subscription ───────────────────────────────────────────────

function SceneSubscription({ opacity }: { opacity: number }) {
  return (
    <div style={{ opacity, position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 860, background: "#0d1117", borderRadius: 12, border: "1px solid #1e293b", overflow: "hidden" }}>
        <div style={{ background: "#161b22", padding: "10px 16px", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
          <span style={{ marginLeft: 12, color: "#64748b", fontSize: 12, fontFamily: "monospace" }}>subscription.ts</span>
        </div>
        <div style={{ padding: "24px 28px", minHeight: 280 }}>
          <CodeLine startFrame={0}>
            {tok("import", PURPLE)}{tok(" { createClient } ", WHITE)}{tok("from", PURPLE)}{tok(" '@arcenpay/core'", YELLOW)}
          </CodeLine>
          <CodeLine startFrame={10}><span style={{ color: GRAY }}></span></CodeLine>
          <CodeLine startFrame={15}>
            {tok("const", PURPLE)}{tok(" arcen ", WHITE)}{tok("=", BLUE)}{tok(" createClient", GREEN)}({"{"}
          </CodeLine>
          <CodeLine startFrame={25} indent={1}>
            {tok("apiKey", BLUE)}{tok(": ", WHITE)}{tok("process.env", PURPLE)}{tok(".ARCENPAY_KEY,", DIM)}
          </CodeLine>
          <CodeLine startFrame={35} indent={1}>
            {tok("chain", BLUE)}{tok(":  ", WHITE)}{tok("'base'", YELLOW)}{tok(",", DIM)}
          </CodeLine>
          <CodeLine startFrame={45}>{tok("})", WHITE)}</CodeLine>
          <CodeLine startFrame={55}><span style={{ color: GRAY }}></span></CodeLine>
          <CodeLine startFrame={60}>
            <span style={{ color: GRAY }}>{"// Create a subscription plan"}</span>
          </CodeLine>
          <CodeLine startFrame={70}>
            {tok("const", PURPLE)}{tok(" plan ", WHITE)}{tok("= await", PURPLE)}{tok(" arcen.subscriptions.create", GREEN)}({"{"}
          </CodeLine>
          <CodeLine startFrame={80} indent={1}>
            {tok("name", BLUE)}{tok(":     ", WHITE)}{tok("'Pro Monthly'", YELLOW)}{tok(",", DIM)}
          </CodeLine>
          <CodeLine startFrame={90} indent={1}>
            {tok("price", BLUE)}{tok(":    ", WHITE)}{tok("'29.00'", GREEN)}{tok(",         ", DIM)}<span style={{ color: GRAY }}>// USDC</span>
          </CodeLine>
          <CodeLine startFrame={100} indent={1}>
            {tok("interval", BLUE)}{tok(": ", WHITE)}{tok("'month'", YELLOW)}{tok(",", DIM)}
          </CodeLine>
          <CodeLine startFrame={110} indent={1}>
            {tok("chain", BLUE)}{tok(":    ", WHITE)}{tok("'base'", YELLOW)}{tok(",", DIM)}
          </CodeLine>
          <CodeLine startFrame={120}>{tok("})", WHITE)}</CodeLine>
          <CodeLine startFrame={130}><span style={{ color: GRAY }}></span></CodeLine>
          <CodeLine startFrame={135}>
            <span style={{ color: GRAY }}>{"// Subscribe a wallet"}</span>
          </CodeLine>
          <CodeLine startFrame={145}>
            {tok("const", PURPLE)}{tok(" sub ", WHITE)}{tok("= await", PURPLE)}{tok(" arcen.subscriptions.subscribe", GREEN)}({"{"}
          </CodeLine>
          <CodeLine startFrame={155} indent={1}>
            {tok("planId", BLUE)}{tok(": ", WHITE)}{tok("plan.id", DIM)}{tok(",", DIM)}
          </CodeLine>
          <CodeLine startFrame={163} indent={1}>
            {tok("wallet", BLUE)}{tok(": ", WHITE)}{tok("userAddress", PURPLE)}{tok(",", DIM)}
          </CodeLine>
          <CodeLine startFrame={170}>{tok("})", WHITE)}</CodeLine>
        </div>
      </div>
    </div>
  );
}

// ─── scene 3 – x402 settlement ────────────────────────────────────────────

function Pulse({ delay, frame }: { delay: number; frame: number }) {
  const scale = interpolate(
    (frame + delay) % 60,
    [0, 60],
    [1, 2.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const opacity = interpolate(
    (frame + delay) % 60,
    [0, 60],
    [0.6, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return (
    <div style={{
      position: "absolute",
      inset: 0,
      borderRadius: "50%",
      background: "#6366f1",
      transform: `scale(${scale})`,
      opacity,
    }} />
  );
}

function SceneSettlement({ opacity }: { opacity: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const checkScale = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 12, stiffness: 200 } });
  const hashOpacity = lerp(frame, 0, 1, 40, 55);
  const confirmOpacity = lerp(frame, 0, 1, 55, 70);

  return (
    <div style={{ opacity, position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 32 }}>
      {/* Pulse orb */}
      <div style={{ position: "relative", width: 100, height: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Pulse delay={0} frame={frame} />
        <Pulse delay={20} frame={frame} />
        <div style={{ position: "relative", width: 100, height: 100, borderRadius: "50%", background: "linear-gradient(135deg,#4f46e5,#6366f1)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 40px #6366f188" }}>
          <div style={{ transform: `scale(${checkScale})`, color: "white", fontSize: 42, lineHeight: 1 }}>✓</div>
        </div>
      </div>

      {/* Labels */}
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 28, fontWeight: 700, color: WHITE, fontFamily: "sans-serif", marginBottom: 8 }}>
          x402 Settlement Confirmed
        </div>
        <div style={{ opacity: hashOpacity, fontFamily: "monospace", fontSize: 13, color: GREEN, marginBottom: 6 }}>
          tx: 0x4a2f...c8e1  •  Base Mainnet
        </div>
        <div style={{ opacity: confirmOpacity, fontFamily: "monospace", fontSize: 13, color: DIM }}>
          29.00 USDC  •  &lt;48ms  •  replay-protected
        </div>
      </div>
    </div>
  );
}

// ─── scene 4 – agent payment ──────────────────────────────────────────────

function SceneAgent({ opacity }: { opacity: number }) {
  return (
    <div style={{ opacity, position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 860, background: "#0d1117", borderRadius: 12, border: "1px solid #1e293b", overflow: "hidden" }}>
        <div style={{ background: "#161b22", padding: "10px 16px", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
          <span style={{ marginLeft: 12, color: "#64748b", fontSize: 12, fontFamily: "monospace" }}>agent.ts</span>
        </div>
        <div style={{ padding: "24px 28px", minHeight: 260 }}>
          <CodeLine startFrame={0}>
            {tok("import", PURPLE)}{tok(" { createAgent } ", WHITE)}{tok("from", PURPLE)}{tok(" '@arcenpay/agent'", YELLOW)}
          </CodeLine>
          <CodeLine startFrame={10}><span style={{ color: GRAY }}></span></CodeLine>
          <CodeLine startFrame={15}>
            <span style={{ color: GRAY }}>{"// Autonomous payment agent"}</span>
          </CodeLine>
          <CodeLine startFrame={25}>
            {tok("const", PURPLE)}{tok(" agent ", WHITE)}{tok("=", BLUE)}{tok(" createAgent", GREEN)}({"{"}
          </CodeLine>
          <CodeLine startFrame={35} indent={1}>
            {tok("facilitator", BLUE)}{tok(": ", WHITE)}{tok("process.env", PURPLE)}{tok(".FACILITATOR_URL,", DIM)}
          </CodeLine>
          <CodeLine startFrame={45} indent={1}>
            {tok("maxPrice", BLUE)}{tok(":    ", WHITE)}{tok("'0.10'", GREEN)}{tok(",  ", DIM)}<span style={{ color: GRAY }}>// USDC per request</span>
          </CodeLine>
          <CodeLine startFrame={55} indent={1}>
            {tok("nonceGuard", BLUE)}{tok(": ", WHITE)}{tok("true", PURPLE)}{tok(",", DIM)}<span style={{ color: GRAY }}>  // replay-protected</span>
          </CodeLine>
          <CodeLine startFrame={65}>{tok("})", WHITE)}</CodeLine>
          <CodeLine startFrame={75}><span style={{ color: GRAY }}></span></CodeLine>
          <CodeLine startFrame={80}>
            <span style={{ color: GRAY }}>{"// Fetch a paid resource — agent handles x402"}</span>
          </CodeLine>
          <CodeLine startFrame={90}>
            {tok("const", PURPLE)}{tok(" result ", WHITE)}{tok("= await", PURPLE)}{tok(" agent.fetch", GREEN)}({tok("resourceUrl", BLUE)})
          </CodeLine>
          <CodeLine startFrame={115}><span style={{ color: GRAY }}></span></CodeLine>
          <CodeLine startFrame={120}>
            <span style={{ color: GRAY }}>{"// → settled in "}</span>
            <span style={{ color: GREEN }}>{"42ms"}</span>
            <span style={{ color: GRAY }}>{" on Base mainnet ✓"}</span>
          </CodeLine>
        </div>
      </div>
    </div>
  );
}

// ─── main composition ─────────────────────────────────────────────────────

const SCENE_DURATION = 90; // frames per scene = 3s at 30fps
const FADE = 15;

// frame ranges: 0-90 install | 90-180 subscription | 180-270 settlement | 270-360 agent
export function ArcenPayComposition() {
  const frame = useCurrentFrame();

  function sceneOpacity(start: number) {
    return interpolate(
      frame,
      [start, start + FADE, start + SCENE_DURATION - FADE, start + SCENE_DURATION],
      [0, 1, 1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
  }

  // offset each scene's internal frame
  function sceneFrame(start: number) {
    return Math.max(0, frame - start);
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "linear-gradient(160deg, #070711 0%, #0d0d1a 60%, #070711 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow blobs */}
      <div style={{ position: "absolute", top: "15%", left: "10%", width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "8%", width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(59,130,246,0.10) 0%, transparent 70%)" }} />

      {/* Scene label */}
      <div style={{ position: "absolute", top: 28, left: 36, display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e" }} />
        <span style={{ fontFamily: "monospace", fontSize: 12, color: "#64748b", letterSpacing: "0.1em" }}>
          ARCENPAY SDK — PAYMENT SUBSCRIPTION
        </span>
      </div>

      {/* Scene indicator dots */}
      <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8 }}>
        {[0, 1, 2, 3].map((i) => {
          const active = Math.floor(frame / SCENE_DURATION) === i;
          return (
            <div
              key={i}
              style={{
                width: active ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background: active ? "#6366f1" : "#1e293b",
                transition: "width 0.3s",
              }}
            />
          );
        })}
      </div>

      {/* Scenes — each scene computes its own frame offset */}
      <SceneInstall     opacity={sceneOpacity(0)} />
      <SceneSubscription opacity={sceneOpacity(SCENE_DURATION)} />

      {/* Settlement scene needs internal frame offset */}
      <div style={{ opacity: sceneOpacity(SCENE_DURATION * 2), position: "absolute", inset: 0 }}>
        <SceneSettlementInner frameOffset={sceneFrame(SCENE_DURATION * 2)} />
      </div>

      <SceneAgent opacity={sceneOpacity(SCENE_DURATION * 3)} />
    </div>
  );
}

// Wrapper to pass internal frame to settlement
function SceneSettlementInner({ frameOffset }: { frameOffset: number }) {
  // We need settlement to use frameOffset, not global frame
  // Use a simple re-implementation with the offset baked in
  const { fps } = useVideoConfig();
  const checkScale = spring({ frame: Math.max(0, frameOffset - 20), fps, config: { damping: 12, stiffness: 200 } });
  const hashOpacity  = interpolate(frameOffset, [40, 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const confirmOpacity = interpolate(frameOffset, [55, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const pulseScale = (d: number) =>
    interpolate((frameOffset + d) % 60, [0, 60], [1, 2.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pulseOpa = (d: number) =>
    interpolate((frameOffset + d) % 60, [0, 60], [0.6, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 32 }}>
      <div style={{ position: "relative", width: 100, height: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {[0, 20].map((d) => (
          <div key={d} style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#6366f1", transform: `scale(${pulseScale(d)})`, opacity: pulseOpa(d) }} />
        ))}
        <div style={{ position: "relative", width: 100, height: 100, borderRadius: "50%", background: "linear-gradient(135deg,#4f46e5,#6366f1)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 40px #6366f188" }}>
          <div style={{ transform: `scale(${checkScale})`, color: "white", fontSize: 42, lineHeight: 1 }}>✓</div>
        </div>
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 28, fontWeight: 700, color: WHITE, fontFamily: "sans-serif", marginBottom: 8 }}>x402 Settlement Confirmed</div>
        <div style={{ opacity: hashOpacity, fontFamily: "monospace", fontSize: 13, color: GREEN, marginBottom: 6 }}>tx: 0x4a2f…c8e1  •  Base Mainnet</div>
        <div style={{ opacity: confirmOpacity, fontFamily: "monospace", fontSize: 13, color: DIM }}>29.00 USDC  •  &lt;48ms  •  replay-protected</div>
      </div>
    </div>
  );
}
