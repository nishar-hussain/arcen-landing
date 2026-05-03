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
    id: "sdk",
    type: "image" as const,
    src: "/carousel-4.png",
    alt: "React SDK and developer tools",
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
            <BoxCarousel
              items={carouselItems}
              width={400}
              height={400}
              direction="left"
              autoPlay={true}
              autoPlayInterval={3000}
              enableDrag={true}
              perspective={800}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
