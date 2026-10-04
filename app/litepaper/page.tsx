import type { Metadata } from 'next';
import { LitepaperNav } from "@/components/litepaper/litepaper-nav";
import { LitepaperFooter } from "@/components/litepaper/litepaper-footer";
import { LitepaperSection } from "@/components/litepaper/litepaper-section";
import { LitepaperToc, type TocItem } from "@/components/litepaper/litepaper-toc";
import { BlockQuote } from "@/components/litepaper/block-quote";
import { CodeBlock } from "@/components/litepaper/code-block";
import { Equation } from "@/components/litepaper/equation";
import { Notation } from "@/components/litepaper/notation";

export const metadata: Metadata = {
  title: 'Litepaper',
  description:
    'A technical overview of ArcenPay — a Web3 billing and entitlement layer with a formal model for subscriptions, entitlements, and autonomous AI agent payments across BOT Chain, Stellar, Solana, and Arc.',
  alternates: { canonical: '/litepaper' },
  openGraph: {
    url: '/litepaper',
    type: 'website',
    title: 'ArcenPay Litepaper',
    description:
      'Billing & entitlement infrastructure for products and AI agents — with a formal model. Live on BOT Chain, Stellar, and Solana.',
  },
};

const tocItems: TocItem[] = [
  { id: 'the-problem', index: '01', label: 'The Problem' },
  { id: 'the-solution', index: '02', label: 'The Solution' },
  { id: 'architecture', index: '03', label: 'Architecture' },
  { id: 'settlement', index: '04', label: 'Settlement' },
  { id: 'entitlements', index: '05', label: 'Entitlements' },
  { id: 'agent-commerce', index: '06', label: 'Agent Commerce' },
  { id: 'economics', index: '07', label: 'Protocol Economics' },
  { id: 'security', index: '08', label: 'Security & Operations' },
  { id: 'roadmap', index: '09', label: 'Roadmap' },
  { id: 'conclusion', index: '10', label: 'Conclusion' },
  { id: 'references', index: '11', label: 'References' },
];

const solutionLayers = [
  {
    numeral: "I",
    name: "App & Agent SDKs",
    description:
      "Embed billing UI, check entitlements, protect paid API routes, negotiate x402 payments, delegate mandates, and dispatch MCP tools.",
  },
  {
    numeral: "II",
    name: "Platform API",
    description:
      "Stores catalog data, subscription state, invoices, webhooks, team settings, payment links, mandates, and escrow records.",
  },
  {
    numeral: "III",
    name: "Settlement Engine",
    description:
      "Runs renewals, settlement jobs, x402 verification, session vault accounting, and webhook dispatch.",
  },
  {
    numeral: "IV",
    name: "Smart Contracts",
    description:
      "Enforce subscriptions, autopay limits, token transfers, protocol fees, and session vault balances on EVM, Stellar Soroban, and Solana.",
  },
  {
    numeral: "V",
    name: "ArcenAuth & Escrow",
    description:
      "Evaluate hierarchical agent mandates, policy precedence, on-chain revocation invariants, and Verify-Then-Settle escrow.",
  },
];

const settlementRows = [
  { chain: "BOT Chain Mainnet", chainId: "677", asset: "USDT", status: "Production" },
  { chain: "Stellar Mainnet", chainId: "9000000", asset: "USDC SAC", status: "Production" },
  { chain: "Solana Mainnet", chainId: "—", asset: "USDC", status: "Production" },
  { chain: "Arc Testnet", chainId: "5042002", asset: "USDC", status: "Testnet" },
];

const contractSurface = [
  {
    name: "SubscriptionRegistry",
    role: "Mints and renews subscription NFTs and stores active subscription state.",
  },
  {
    name: "ERC7579AutopayModule",
    role: "Pulls approved stablecoins from subscriber accounts, applies protocol fees, and executes recurring renewals.",
  },
  {
    name: "PlanFactory",
    role: "Registers team plans and tier pricing on-chain.",
  },
  {
    name: "FeeCollector",
    role: "Receives protocol fees on subscription and settlement flows.",
  },
  {
    name: "SessionVault",
    role: "Holds agent session balances for x402 micropayments, escrow reservations, and on-chain revocation invariants.",
  },
];

const roadmapItems = [
  "Expanded Multi-Chain Coverage",
  "Cross-Chain Mirroring",
  "Subgraph-First Analytics",
  "Expanded Agent Tooling",
  "Richer Mandate Policies",
  "Gateway Nanopayments",
];

const references = [
  {
    num: "1",
    label: "Introduction — platform overview",
    href: "https://docs.arcenpay.com/introduction",
  },
  {
    num: "2",
    label: "How ArcenPay works — the Sell / Gate / Sync model",
    href: "https://docs.arcenpay.com/concepts/how-it-works",
  },
  {
    num: "3",
    label: "Architecture — system layers, contracts, settlement, and x402 routing",
    href: "https://docs.arcenpay.com/concepts/architecture",
  },
  {
    num: "4",
    label: "Supported networks & smart contracts — the settlement matrix and deployed addresses",
    href: "https://docs.arcenpay.com/concepts/chains",
  },
  {
    num: "5",
    label: "Entitlements — the access resolution engine",
    href: "https://docs.arcenpay.com/concepts/entitlements",
  },
  {
    num: "6",
    label: "Agent SDK — x402, ArcenAuth, escrow, and MCP tools",
    href: "https://docs.arcenpay.com/sdk/agent/overview",
  },
  {
    num: "7",
    label: "Verify-Then-Settle escrow — the commit-reveal protocol",
    href: "https://docs.arcenpay.com/concepts/escrow",
  },
  {
    num: "8",
    label: "Signed webhooks — the event catalog and verification",
    href: "https://docs.arcenpay.com/integrations/webhooks",
  },
];

export default function LitepaperPage() {
  return (
    <div className="min-h-screen bg-white text-[#0a0a0a] flex flex-col">
      <LitepaperNav />

      <div className="max-w-5xl mx-auto px-6 pt-32 pb-24 flex gap-16 flex-1 w-full">
        {/* ── Contents sidebar ─────────────────────────────────────── */}
        <aside className="hidden lg:block w-44 shrink-0">
          <div className="sticky top-24">
            <LitepaperToc items={tocItems} />
          </div>
        </aside>

        {/* ── Main column ──────────────────────────────────────────── */}
        <main className="flex-1 min-w-0">
          {/* Hero */}
          <div className="mb-16">
            <p className="text-xs font-mono text-gray-400 tracking-wider mb-6">
              ARCENPAY LITEPAPER
            </p>
            <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-6">
              Billing &amp; Entitlement Infrastructure
              <br />
              for Products and AI Agents
            </h1>
            <p className="text-gray-500 leading-[1.8] mb-8">
              A technical overview of ArcenPay, a Web3 billing layer that gives
              products a standard way to sell subscriptions, gate features by
              entitlement, and settle stablecoin payments — for humans and for
              autonomous AI agents — across BOT Chain, Stellar, Solana, and Arc.
            </p>
            <div className="flex items-center gap-6 text-xs font-mono text-gray-400 border-t border-gray-200 pt-6">
              <span>Version 1.0</span>
              <span>Live on BOT · Stellar · Solana</span>
              <span>Formal Model Included</span>
            </div>
          </div>

          {/* Abstract */}
          <div className="rounded-xl border border-gray-200 overflow-hidden mb-16">
            <div className="px-4 py-2 border-b border-gray-200">
              <span className="text-xs font-mono text-gray-400 tracking-wider">
                ABSTRACT
              </span>
            </div>
            <div className="p-6">
              <p className="text-sm text-gray-600 leading-[1.8]">
                ArcenPay is a Web3 entitlement and autonomous billing layer for
                human-facing SaaS applications and autonomous AI agents.
                Applications integrate through the React, Node.js, or Agent SDKs.
                The platform stores catalog, subscription, and invoice state; a
                settlement engine executes renewals, x402 verification, and
                webhook dispatch; and verified smart contracts enforce
                subscriptions, autopay, protocol fees, and session balances across
                EVM networks, Stellar Soroban, and Solana. This paper formalizes the access
                model (Section 5), the machine-payment flows (Section 6), and the
                fee economics of the protocol (Section 7) as a small set of
                equations, each traceable to the documentation referenced in
                Section 11.
              </p>
            </div>
          </div>

          {/* 01 — The Problem */}
          <LitepaperSection id="the-problem" index="01" title="The Problem">
            <p className="text-gray-600 leading-[1.8]">
              Web3 products sell access the way they did in 2016: a message in a
              chat, a wallet address, a spreadsheet kept by hand. There is no
              invoice, no receipt, no audit trail. When a payment is disputed it
              gets settled in DMs. When an auditor asks where the money came from,
              the answer is a CSV on someone&rsquo;s laptop.
            </p>
            <p className="text-gray-600 leading-[1.8]">
              The product went on-chain. The billing around it never did. Modern
              products do not sell one thing — they sell a plan, an add-on, a
              credit pack, a usage allowance, and a feature flag, each in a
              different system, out of sync with the payment state that funds it.
              And AI agents, which can think, browse, and ship, cannot pay: no
              card, no bank account, no way to prove to a seller that a spend is
              authorized.
            </p>
            <BlockQuote>
              The machines are arriving faster than the payments layer.
            </BlockQuote>
            <p className="text-gray-600 leading-[1.8]">
              Every team that wants an agent to buy something builds a custom
              payment flow. Every builder who wants to sell to agents builds custom
              checkout. The internet solved discovery for humans with HTTP, SMTP,
              and DNS. It has not yet solved payment for machines.
            </p>
          </LitepaperSection>

          {/* 02 — The Solution */}
          <LitepaperSection id="the-solution" index="02" title="The Solution">
            <p className="text-gray-600 leading-[1.8]">
              ArcenPay defines how products sell access and how agents pay for it,
              through one shared billing layer. It is not a payment processor
              bolted onto a product — it is the infrastructure products use to
              sell access, gate features, and settle stablecoin payments.
            </p>
            <p className="text-gray-600 leading-[1.8]">
              ArcenPay defines five protocol layers, each building on the last:
            </p>
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              {solutionLayers.map((layer) => (
                <div
                  key={layer.numeral}
                  className="flex gap-4 py-4 px-4 border-b border-gray-100 last:border-0"
                >
                  <span className="font-mono text-xs text-gray-400 w-4 pt-0.5 shrink-0">
                    {layer.numeral}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900 text-sm mb-1">
                      {layer.name}
                    </p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {layer.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </LitepaperSection>

          {/* 03 — Architecture */}
          <LitepaperSection id="architecture" index="03" title="Architecture">
            <p className="text-gray-600 leading-[1.8]">
              Applications integrate through the React, Node.js, or Agent SDKs.
              The platform API stores catalog data, subscription state, invoices,
              webhooks, payment links, mandates, and escrow records. A settlement
              engine runs renewals, x402 verification, session vault accounting,
              and webhook dispatch. And smart contracts enforce the on-chain state
              on EVM, Stellar Soroban, and Solana.
            </p>
            <p className="text-gray-600 leading-[1.8]">
              The payment flow is dual-mode by design — the same checkout serves a
              human in a browser and an agent fetching a machine-readable spec:
            </p>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 font-mono text-sm text-gray-500 overflow-x-auto">
              <div className="flex flex-col gap-5">
                <div>
                  <p className="text-gray-900 font-medium mb-1.5">
                    CUSTOMER · BROWSER / WALLET
                  </p>
                  <p>└─ ArcenEmbed / Hosted Checkout (/pay/[slug])</p>
                  <p className="pl-4">└─ Approves stablecoins</p>
                  <p className="pl-4">└─ ERC7579AutopayModule executes transfer</p>
                </div>
                <div>
                  <p className="text-gray-900 font-medium mb-1.5">
                    AI AGENT · AUTONOMOUS SYSTEM
                  </p>
                  <p>└─ Fetches machine-readable spec: /pay/[slug]/spec</p>
                  <p className="pl-4">└─ ArcenAuth validates mandate &amp; policy</p>
                  <p className="pl-4">└─ ArcenAgent signs transfer or escrow reserve</p>
                </div>
                <div>
                  <p className="text-gray-900 font-medium mb-1.5">
                    ARCENPAY PLATFORM
                  </p>
                  <p>├─ Ingests billing event with strict idempotency</p>
                  <p>├─ Issues paid charge invoice &amp; updates subscription</p>
                  <p>└─ Dispatches HMAC-signed webhooks to provider server</p>
                </div>
              </div>
            </div>
            <p className="text-gray-600 leading-[1.8]">
              Five contracts enforce the system on-chain. Addresses are
              centralized in the platform core and resolved automatically by all
              SDKs based on chain ID:
            </p>
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              {contractSurface.map((c) => (
                <div
                  key={c.name}
                  className="flex flex-col sm:flex-row gap-1 sm:gap-4 py-4 px-4 border-b border-gray-100 last:border-0"
                >
                  <span className="font-mono text-xs text-gray-400 sm:w-48 shrink-0 sm:pt-0.5">
                    {c.name}
                  </span>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {c.role}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-gray-600 leading-[1.8]">
              Protected API routes are enforced server-side with x402. An unpaid
              request returns <code className="text-sm">402 Payment Required</code>,
              and ArcenAgent parses the challenge, signs the payment, and retries
              automatically:
            </p>
            <CodeBlock label="X402 MIDDLEWARE">
{`import { x402Middleware } from "@arcenpay/node";

app.use("/api/premium", x402Middleware({
  planId: "growth-api",
  ratePerCall: "0.001",
  chainId: 677, // BOT Chain Mainnet (or 9000000 Stellar, 5042002 Arc)
}));`}
            </CodeBlock>
          </LitepaperSection>

          {/* 04 — Settlement */}
          <LitepaperSection id="settlement" index="04" title="Settlement">
            <p className="text-gray-600 leading-[1.8]">
              Entitlement and dashboard state stay unified while settlement runs on
              the network a provider chooses. Stablecoins are the settlement asset.
              Production settlement runs on BOT Chain, Stellar, and Solana mainnets
              today; Arc Testnet remains the default development sandbox.
            </p>
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              {settlementRows.map((row) => (
                <div
                  key={row.chain}
                  className="flex items-center gap-4 px-4 py-3 border-b border-gray-100 last:border-0"
                >
                  <span className="font-medium text-gray-900 text-sm w-40 shrink-0">
                    {row.chain}
                  </span>
                  <span className="font-mono text-xs text-gray-400 w-16 shrink-0">
                    {row.chainId}
                  </span>
                  <span className="text-sm text-gray-500 flex-1">{row.asset}</span>
                  <span className="font-mono text-xs text-gray-400 shrink-0">
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-gray-600 leading-[1.8]">
              A MirrorRegistry keeps the protocol portable across networks. Teams
              develop on Arc Testnet, then promote to a production network with
              explicit confirmation — without changing how their code reads
              entitlements.
            </p>
            <BlockQuote>
              The dashboard owns the catalog. The chain owns the subscription.
            </BlockQuote>
          </LitepaperSection>

          {/* 05 — Entitlements */}
          <LitepaperSection id="entitlements" index="05" title="Entitlements">
            <p className="text-gray-600 leading-[1.8]">
              Entitlements are the enforcement half of billing. A subscription is
              minted on-chain as an NFT with a validity period; an autopay module
              renews it; and apps check entitlements before showing a feature,
              running a paid action, or consuming usage.
            </p>
            <p className="text-gray-600 leading-[1.8]">
              Formally, company <em className="not-italic text-gray-900">c</em> is
              entitled to feature <em className="not-italic text-gray-900">f</em> at
              time <em className="not-italic text-gray-900">t</em> when an active
              subscription covers the current validity window:
            </p>
            <Equation num="(5.1)">
              E(c, f, t) = 1[ Sub(c) ∧ t<sub>0</sub> ≤ t &lt; t<sub>0</sub> + Δ ]
            </Equation>
            <p className="text-gray-600 leading-[1.8]">
              where <em className="not-italic text-gray-900">t<sub>0</sub></em> is
              the activation timestamp minted by the SubscriptionRegistry and{" "}
              <em className="not-italic text-gray-900">Δ</em> is the plan period.
              Autopay renewal succeeds only when the subscriber&rsquo;s approved
              balance covers price plus protocol fee:
            </p>
            <Equation num="(5.2)">
              Renew(w, plan) ⇔ balance(w) ≥ P(plan) + F(plan)
            </Equation>
            <Equation num="(5.3)">
              F(plan) = ρ · P(plan)
            </Equation>
            <Notation
              items={[
                { symbol: "E(c, f, t)", meaning: "entitlement of company c to feature f at time t" },
                { symbol: "Sub(c)", meaning: "company c holds an active subscription NFT" },
                { symbol: "t₀, Δ", meaning: "activation timestamp and plan period" },
                { symbol: "P(plan)", meaning: "plan price" },
                { symbol: "F(plan), ρ", meaning: "protocol fee and fee rate" },
              ]}
            />
            <p className="text-gray-600 leading-[1.8]">
              React hooks keep the UI in sync, while server-side checks protect
              anything that creates cost. Access follows entitlements rather than
              the last checkout screen:
            </p>
            <CodeBlock label="ENTITLEMENT CHECK">
{`import { ArcenClient } from "@arcenpay/node";

const client = new ArcenClient({ apiKey: process.env.ARCENPAY_API_KEY! });

const entitlement = await client.checkEntitlement("analytics_export", {
  id: "company_123",
});

if (!entitlement.enabled) {
  throw new Error("Upgrade required");
}`}
            </CodeBlock>
          </LitepaperSection>

          {/* 06 — Agent Commerce */}
          <LitepaperSection id="agent-commerce" index="06" title="Agent Commerce">
            <p className="text-gray-600 leading-[1.8]">
              The defining property of a machine-native payment layer is that the
              payer does not have to be human. ArcenPay ships four primitives that
              let an agent hold, spend, bound, and recover value.
            </p>
            <p className="text-gray-600 leading-[1.8]">
              <span className="font-medium text-gray-900">x402 micropayments.</span>{" "}
              A drop-in <code className="text-sm">fetch()</code> replacement that
              negotiates HTTP 402 responses with zero gas per call. Each paid call
              debits the agent&rsquo;s session balance by the per-call rate, and a
              call is authorized only while the balance covers it:
            </p>
            <Equation num="(6.1)">
              b(t+1) = b(t) − r · δ(t),   δ(t) ∈ &#123;0, 1&#125;   if paid
            </Equation>
            <Equation num="(6.2)">
              Pay(call) ⇔ b(t) ≥ r
            </Equation>
            <p className="text-gray-600 leading-[1.8]">
              <span className="font-medium text-gray-900">Verify-Then-Settle escrow.</span>{" "}
              Buying a dataset, model weights, or compute output is asymmetric:
              pay upfront and the seller may not deliver; pay on delivery and the
              buyer may not settle. The provider commits to a canonical hash of
              the deliverable, and the buyer verifies it locally:
            </p>
            <Equation num="(6.3)">
              C = H( canon(D) ),   H = SHA-256
            </Equation>
            <Equation num="(6.4)">
              settle(D, C, τ) = SETTLED   if  C′ = C ∧ τ ≤ τ<sub>max</sub>
            </Equation>
            <Equation num="(6.5)">
              settle(D, C, τ) = REFUNDED  if  C′ ≠ C ∨ τ &gt; τ<sub>max</sub>
            </Equation>
            <Notation
              items={[
                { symbol: "b(t), r", meaning: "session balance and per-call rate" },
                { symbol: "δ(t)", meaning: "indicator that call t is paid" },
                { symbol: "D, C", meaning: "deliverable and its commitment hash" },
                { symbol: "C′", meaning: "locally recomputed commitment" },
                { symbol: "τ, τ_max", meaning: "elapsed time and challenge window" },
              ]}
            />
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 font-mono text-sm text-gray-500">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <span>Buyer reserves funds</span>
                  <span className="text-gray-400">→</span>
                </div>
                <div className="flex justify-between pl-4">
                  <span>Provider commits to a deliverable</span>
                  <span className="text-gray-400">→</span>
                </div>
                <div className="flex justify-between pl-8">
                  <span>Buyer verifies locally</span>
                  <span className="text-gray-400">→</span>
                </div>
                <div className="flex justify-between pl-12">
                  <span className="text-gray-900 font-medium">
                    Funds settle or auto-refund
                  </span>
                </div>
              </div>
            </div>
            <p className="text-gray-600 leading-[1.8]">
              <span className="font-medium text-gray-900">ArcenAuth &amp; mandates.</span>{" "}
              Autonomous Agent Mandates bound spending authority with monotonic
              scope narrowing, evaluate it with a deterministic policy engine, and
              revoke it on-chain through the SessionVault. The same machine surface
              is exposed natively to LLM runtimes through twelve Model Context
              Protocol tools for Claude Desktop, Cursor, and LLM swarms — with
              budget guardrails built in.
            </p>
          </LitepaperSection>

          {/* 07 — Protocol Economics */}
          <LitepaperSection id="economics" index="07" title="Protocol Economics">
            <p className="text-gray-600 leading-[1.8]">
              ArcenPay is infrastructure, and its economics accrue from usage, not
              emissions. A <code className="text-sm">FeeCollector</code> contract
              receives protocol fees on subscription and settlement flows and
              routes them deterministically on-chain to the treasury.
            </p>
            <p className="text-gray-600 leading-[1.8]">
              Total fees at time <em className="not-italic text-gray-900">t</em>{" "}
              are the sum over all plans and all agent spend, each at its fee rate:
            </p>
            <Equation num="(7.1)">
              Fees(t) = Σ<sub>p</sub> ρ<sub>p</sub> · Volume<sub>p</sub>(t) + Σ<sub>a</sub> ρ<sub>a</sub> · Spend<sub>a</sub>(t)
            </Equation>
            <Equation num="(7.2)">
              Treasury(T) = Σ<sub>t ≤ T</sub> Fees(t)
            </Equation>
            <p className="text-gray-600 leading-[1.8]">
              The flywheel is product-first. More products on ArcenPay mean more
              subscriptions and agent payments; more payments mean more settlement
              volume and fee routing; more volume funds the infrastructure that
              makes the next integration easier.
            </p>
            <BlockQuote>
              Value flows through the layer in real money, and a share of it routes
              back into the network rather than out of it.
            </BlockQuote>
            <p className="text-gray-600 leading-[1.8]">
              ArcenPay has no token, and this paper does not invent one. Protocol
              economics here means fee routing, treasury allocation, and
              multi-provider settlement. If a token ever exists, it will be
              downstream of working payment flows — not a substitute for them.
            </p>
          </LitepaperSection>

          {/* 08 — Security & Operations */}
          <LitepaperSection id="security" index="08" title="Security & Operations">
            <p className="text-gray-600 leading-[1.8]">
              ArcenPay is non-custodial. It does not hold, control, or manage user
              funds; contracts own settlement, and the platform owns the state
              around it. Every billing action emits a signed webhook event — 17
              event types — authenticated with HMAC-SHA256 and verified with a
              server-side helper.
            </p>
            <p className="text-gray-600 leading-[1.8]">
              Processing is idempotent, replay protection is enforced at the
              facilitator, and secrets rotate without downtime. General
              availability is gated on an external security audit with zero
              unresolved critical or high findings, plus a validated US and India
              invoice and tax baseline.
            </p>
            <BlockQuote>
              A billing platform is only as trustworthy as its worst edge case.
            </BlockQuote>
            <p className="text-gray-600 leading-[1.8]">
              Development and production run separate catalogs and allowed-chain
              sets, so teams iterate on testnet and promote with explicit
              confirmation — never by accident.
            </p>
          </LitepaperSection>

          {/* 09 — Roadmap */}
          <LitepaperSection id="roadmap" index="09" title="Roadmap">
            <p className="text-gray-600 leading-[1.8]">
              ArcenPay is organized around core product areas. Each area is useful
              on its own and connects into the full billing flow.
            </p>
            <div className="flex flex-col gap-2">
              {roadmapItems.map((item, i) => (
                <div
                  key={item}
                  className="flex items-center gap-4 py-2.5 border-b border-gray-100 last:border-0"
                >
                  <span className="font-mono text-xs text-gray-400 w-6">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
            <p className="text-gray-600 leading-[1.8]">
              Full details for each area are available in the{" "}
              <a
                href="https://docs.arcenpay.com/concepts/how-it-works"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-900 underline hover:text-gray-600 transition-colors"
              >
                documentation
              </a>
              .
            </p>
          </LitepaperSection>

          {/* 10 — Conclusion */}
          <LitepaperSection id="conclusion" index="10" title="Conclusion">
            <p className="text-gray-600 leading-[1.8]">
              The machines are arriving. They need a payment layer they can use
              without a human in the loop — one that is programmable, verifiable,
              and global.
            </p>
            <p className="text-gray-600 leading-[1.8]">
              ArcenPay is that layer, and it is live: verified contracts on BOT
              Chain, Stellar, and Solana mainnets, signed webhooks, autonomous agent
              payments, and escrow that settles itself. Every claim in this paper — from the
              entitlement predicate in (5.1) to the fee accumulator in (7.2) — is
              formalized from the platform&rsquo;s documentation and checkable
              against the chain.
            </p>
            <BlockQuote>
              Every product sells access. Every agent needs to pay for it.
              ArcenPay connects the two.
            </BlockQuote>
          </LitepaperSection>

          {/* 11 — References */}
          <LitepaperSection id="references" index="11" title="References">
            <p className="text-gray-600 leading-[1.8] mb-2">
              The equations in Sections 5–7 formalize documented platform
              behavior. The authoritative and current description of the platform
              is the documentation:
            </p>
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              {references.map((ref) => (
                <a
                  key={ref.num}
                  href={ref.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-4 px-4 py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors"
                >
                  <span className="font-mono text-xs text-gray-400 w-6 shrink-0 pt-0.5">
                    {ref.num}
                  </span>
                  <span className="text-sm text-gray-700 underline underline-offset-2">
                    {ref.label}
                  </span>
                </a>
              ))}
            </div>
            <p className="text-sm text-gray-400 leading-[1.8] mt-4">
              ArcenPay is a payment infrastructure platform. This document
              describes the protocol and its economics and is not financial advice.
            </p>
          </LitepaperSection>

          {/* CTA */}
          <div className="border-t border-gray-200 pt-12 mt-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              Build on ArcenPay
            </h2>
            <p className="text-gray-500 leading-[1.8] mb-8">
              ArcenPay is live on BOT Chain, Stellar, and Solana mainnets. Set up
              your first plan, embed checkout, or wire an agent to pay.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://docs.arcenpay.com/introduction"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#0a0a0a] hover:bg-[#222] text-white rounded-lg text-sm font-medium transition-colors"
              >
                Read the Docs
              </a>
              <a
                href="https://app.arcenpay.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-gray-200 hover:border-gray-400 text-gray-600 hover:text-gray-900 rounded-lg text-sm font-medium transition-colors"
              >
                Open App
              </a>
            </div>
          </div>
        </main>
      </div>

      <LitepaperFooter />
    </div>
  );
}