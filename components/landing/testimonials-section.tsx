"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";

const BoxCarousel = dynamic(
  () => import("@/components/fancy/carousel/box-carousel"),
  { ssr: false }
);

const carouselItems = [
  {
    id: "coins",
    type: "video" as const,
    src: "/images/hiring/arcenpay-call-for-interns.mp4",
    poster: "/carousel-1.png",
  },
  {
    id: "entitlements",
    type: "video" as const,
    src: "/images/hiring/arcenpay-interns-style-cut.mp4",
    poster: "/carousel-2.png",
  },
  {
    id: "agents",
    type: "image" as const,
    src: "/images/hiring/arcenpay-phone-context.png",
    alt: "ArcenPay mobile interface mockup",
  },
  {
    id: "controller",
    type: "image" as const,
    src: "/carousel-controller.png",
    alt: "Pixel art game controller",
  },
];

export function TestimonialsSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source: "landing-testimonials",
        }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setErrorMessage(data.error || "Unable to join waitlist right now.");
        return;
      }

      setSubmitted(true);
      setEmail("");
    } catch {
      setErrorMessage("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative py-32 lg:py-40 border-t border-foreground/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: CTA Content */}
          <div>
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase block mb-6">
              Early access
            </span>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] mb-8">
              Build with
              <br />
              <span className="text-muted-foreground">ArcenPay</span>
              <br />
              first.
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-md leading-relaxed">
              Join the waitlist for early API access and guided onboarding for wallet-native billing.
            </p>

            {submitted ? (
              <div className="flex items-center gap-3 text-foreground font-mono text-sm border border-foreground/20 px-6 py-4 w-fit">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                You&apos;re on the list. We&apos;ll be in touch.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email"
                  required
                  className="flex-1 px-4 py-3 border border-foreground/20 bg-transparent text-sm font-mono placeholder:text-muted-foreground focus:outline-none focus:border-foreground/60 transition-colors"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-foreground text-background text-sm font-medium flex items-center gap-2 group hover:bg-foreground/90 transition-colors whitespace-nowrap"
                >
                  {isSubmitting ? "Submitting..." : "Join waitlist"}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
            {errorMessage && (
              <p className="mt-3 text-sm text-red-600">{errorMessage}</p>
            )}
          </div>

          {/* Right: 3D Box Carousel */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative h-[520px] w-[520px] [perspective:1100px]">
              <div className="absolute inset-x-12 bottom-10 h-16 rounded-[50%] bg-black/25 blur-2xl [transform:rotateX(72deg)]" />
              <div className="absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-[28px] border border-white/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.86),rgba(245,248,250,0.22))] shadow-[0_50px_120px_rgba(15,23,42,0.16)] [transform:rotateX(62deg)_rotateZ(-14deg)]" />
              <div className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 border border-foreground/10 [transform:rotateX(62deg)_rotateZ(-14deg)]" />
              <div className="absolute inset-0 flex items-center justify-center [transform-style:preserve-3d]">
                <BoxCarousel
                  items={carouselItems}
                  width={410}
                  height={410}
                  direction="left"
                  autoPlay={true}
                  autoPlayInterval={1300}
                  transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                  enableDrag={true}
                  perspective={560}
                  className="[transform:rotateX(8deg)_rotateY(-18deg)_rotateZ(2deg)] [transform-style:preserve-3d] drop-shadow-[0_34px_54px_rgba(2,6,23,0.22)]"
                  cubeClassName="rounded-[18px] shadow-[0_28px_70px_rgba(2,6,23,0.32)]"
                  faceClassName="rounded-[18px] border border-white/40 bg-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-18px_34px_rgba(2,6,23,0.28)]"
                  mediaClassName="scale-[1.03] contrast-[1.04] saturate-[1.08]"
                />
              </div>
              <div className="pointer-events-none absolute left-[7%] top-[9%] h-px w-[72%] bg-gradient-to-r from-transparent via-white/80 to-transparent [transform:rotateZ(-11deg)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
