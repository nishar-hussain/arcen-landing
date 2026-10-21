import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Code2,
  Globe2,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Ambassadors",
  description:
    "Join the ArcenPay Ambassador Program and help make on-chain payments easier to build, understand, and use.",
  path: "/ambassadors",
});

const tracks = [
  {
    icon: MessageCircle,
    number: "01",
    title: "Community",
    description:
      "Host conversations, answer questions, and help more people find their way into the ArcenPay ecosystem.",
    examples: ["Local meetups", "Community calls", "Ecosystem introductions"],
  },
  {
    icon: Sparkles,
    number: "02",
    title: "Content",
    description:
      "Make the complex feel clear through threads, tutorials, videos, translations, and your own point of view.",
    examples: ["Technical explainers", "Social content", "Regional translations"],
  },
  {
    icon: Code2,
    number: "03",
    title: "Builder",
    description:
      "Build with ArcenPay, share what you learn, and help shape the tools that power wallet-native products.",
    examples: ["Demos and integrations", "Product feedback", "Developer workshops"],
  },
];

const benefits = [
  {
    icon: BookOpen,
    title: "Learn closer to the protocol",
    description: "Get early access to product briefings, technical sessions, and the people building ArcenPay.",
  },
  {
    icon: Users,
    title: "Find your people",
    description: "Join a focused network of builders, educators, operators, and community leaders across Web3.",
  },
  {
    icon: BadgeCheck,
    title: "Get recognized for impact",
    description: "Earn an official ambassador profile, co-marketing opportunities, and contribution-based rewards.",
  },
];

const steps = [
  ["Apply", "Tell us what you care about, what you make, and where you want to contribute."],
  ["Get equipped", "We share the product context, resources, and access you need to do your best work."],
  ["Make an impact", "Ship something useful, bring people together, and grow with the program."],
];

export default function AmbassadorsPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay flex flex-col bg-background">
      <Navigation />

      <div className="flex-1 pt-28 lg:pt-40 pb-24">
        <section className="max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-24 items-end">
            <div>
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-8 uppercase tracking-[0.28em]">
                <span className="w-8 h-px bg-foreground/30" />
                ArcenPay Ambassadors
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-[6.5rem] font-display tracking-tight leading-[0.88] mb-8">
                Make on-chain payments make sense.
              </h1>
              <p className="text-lg md:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
                A global network of people helping builders, businesses, and curious minds move value on the internet.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-10">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdzRSU6DhfftCXLXENRPvD3eXr_mEO7DoVjeq9_Xu5Fp8oLFA/viewform?pli=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3.5 text-sm font-medium hover:bg-foreground/85 transition-colors"
                >
                  Apply to become an ambassador
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#tracks" className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4">
                  Explore the tracks
                </a>
              </div>
            </div>

            <div className="relative min-h-[320px] border border-foreground/10 bg-foreground/[0.02] overflow-hidden p-6 md:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(0,0,255,0.18),transparent_36%),linear-gradient(135deg,transparent_48%,rgba(0,0,0,0.06)_49%,transparent_50%)]" />
              <div className="absolute right-8 top-8 w-28 h-28 rounded-full border border-brand/30" />
              <div className="absolute right-20 top-20 w-16 h-16 rounded-full bg-brand/10 border border-brand/40" />
              <div className="relative flex h-full min-h-[260px] flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground">
                  <span>Network / 001</span>
                  <Globe2 className="w-5 h-5 text-brand" />
                </div>
                <div>
                  <p className="text-7xl md:text-8xl font-display leading-none text-brand">∞</p>
                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground/70">
                    The best programs give contributors a voice, a toolkit, and room to create.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="tracks" className="max-w-[1320px] mx-auto px-6 lg:px-12 mt-28 lg:mt-36">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground">Choose your lane</span>
              <h2 className="text-4xl md:text-5xl font-display tracking-tight mt-4">Bring your kind of energy.</h2>
            </div>
            <p className="text-muted-foreground max-w-md leading-relaxed">
              There is no single ambassador archetype. We care about consistent, thoughtful contributions — not vanity metrics.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {tracks.map((track) => {
              const Icon = track.icon;
              return (
                <article key={track.title} className="group border border-foreground/10 p-6 md:p-8 transition-colors hover:bg-foreground/[0.03]">
                  <div className="flex items-center justify-between mb-14">
                    <Icon className="w-7 h-7 text-brand" strokeWidth={1.5} />
                    <span className="text-xs font-mono text-muted-foreground">{track.number}</span>
                  </div>
                  <h3 className="text-3xl font-display mb-4">{track.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-8">{track.description}</p>
                  <div className="space-y-3 border-t border-foreground/10 pt-5">
                    {track.examples.map((example) => (
                      <p key={example} className="text-sm text-foreground/75">{example}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="max-w-[1320px] mx-auto px-6 lg:px-12 mt-28 lg:mt-36">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div>
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6 uppercase tracking-[0.28em]">
                <span className="w-8 h-px bg-foreground/30" />
                What you get
              </span>
              <h2 className="text-4xl md:text-5xl font-display tracking-tight mb-6">A platform for your contribution.</h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                The strongest Web3 communities invest in the people who grow them. We are building a program with real access, useful support, and rewards tied to work that moves the ecosystem forward.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.title} className="border-t border-foreground/15 pt-5">
                    <Icon className="w-5 h-5 text-brand mb-7" strokeWidth={1.5} />
                    <h3 className="text-xl font-display mb-3">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="max-w-[1320px] mx-auto px-6 lg:px-12 mt-28 lg:mt-36">
          <div className="border border-foreground/10 p-6 md:p-10 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground">The loop</span>
                <h2 className="text-4xl md:text-5xl font-display tracking-tight mt-4">Start small. Compound impact.</h2>
              </div>
              <div className="grid gap-8 md:grid-cols-3">
                {steps.map(([title, description], index) => (
                  <div key={title} className="relative border-t border-foreground/15 pt-5">
                    <span className="text-xs font-mono text-brand">0{index + 1}</span>
                    <h3 className="text-2xl font-display mt-8 mb-3">{title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-[1320px] mx-auto px-6 lg:px-12 mt-28 lg:mt-36">
          <div className="relative overflow-hidden bg-brand text-white p-8 md:p-12 lg:p-16">
            <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/20" />
            <div className="absolute right-16 -bottom-28 h-64 w-64 rounded-full border border-white/10" />
            <div className="relative max-w-3xl">
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/65 mb-5">Now welcoming early contributors</p>
              <h2 className="text-4xl md:text-6xl font-display leading-[0.95] tracking-tight mb-6">Help shape what comes next.</h2>
              <p className="text-base md:text-lg text-white/75 leading-relaxed max-w-xl mb-8">
                Send us a note with your background, your community, or something you would love to build with ArcenPay.
              </p>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdzRSU6DhfftCXLXENRPvD3eXr_mEO7DoVjeq9_Xu5Fp8oLFA/viewform?pli=1"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 bg-white text-foreground px-6 py-3.5 text-sm font-medium hover:bg-white/90 transition-colors"
              >
                Start a conversation
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </section>
      </div>

      <FooterSection />
    </main>
  );
}
