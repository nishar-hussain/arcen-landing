"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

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
        <div className="max-w-3xl">
          <div>
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase block mb-6">
              Early access
            </span>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] mb-8">
              Be the first
              <br />
              <span className="text-muted-foreground">to build with</span>
              <br />
              ArcenPay.
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-md leading-relaxed">
              Join the waitlist for early API access. Go live across EVM-compatible chains — no credit card required.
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
                  placeholder="your@email.com"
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
        </div>
      </div>
    </section>
  );
}
