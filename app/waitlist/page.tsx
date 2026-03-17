"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const waitlistBenefits = [
  "Early API and SDK access",
  "Priority onboarding with the team",
  "Product roadmap previews",
  "Private beta invites",
];

export default function WaitlistPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("entityName") || "").trim();
    const email = String(formData.get("email") || "").trim();

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          source: "waitlist-page",
        }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setErrorMessage(data.error || "Unable to join waitlist right now.");
        return;
      }

      setSubmitted(true);
      event.currentTarget.reset();
    } catch {
      setErrorMessage("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="absolute inset-0 pointer-events-none opacity-35">
        <div className="absolute -top-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-foreground/5 blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-[24rem] h-[24rem] rounded-full bg-foreground/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-[1100px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to landing
          </Link>
        </div>

        <div className="grid lg:grid-cols-[1fr,560px] gap-10 lg:gap-14 items-start">
          <section>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              <span className="text-[rgb(0_0_255/var(--tw-text-opacity,1))]">Waitlist</span>
            </span>
            <h1 className="text-4xl lg:text-6xl font-display tracking-tight leading-[0.95] mb-6">
              Join the waitlist.
              <br />
              Start faster.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mb-10">
              Tell us about your product and stack. We invite teams in batches and share setup
              support, SDK guidance, and early feature access.
            </p>

            <div className="grid sm:grid-cols-2 gap-px bg-foreground/10 border border-foreground/10">
              {waitlistBenefits.map((benefit) => (
                <div key={benefit} className="bg-background px-5 py-4 text-sm text-muted-foreground">
                  {benefit}
                </div>
              ))}
            </div>
          </section>

          <section className="border border-foreground/10 bg-background/80 backdrop-blur-sm p-6 lg:p-8">
            {!submitted ? (
              <>
                <h2 className="text-2xl font-display mb-6">Waitlist form</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="entityName"
                    required
                    placeholder="Company or individual name"
                    className="w-full px-4 py-3 border border-foreground/20 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground/60 transition-colors"
                  />

                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Work email"
                    className="w-full px-4 py-3 border border-foreground/20 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground/60 transition-colors"
                  />

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[rgb(0_0_255/var(--tw-bg-opacity,1))] hover:bg-[rgb(0_0_255/0.9)] text-white h-12 rounded-full group"
                  >
                    {isSubmitting ? "Submitting..." : "Join waitlist"}
                    <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </Button>
                  {errorMessage && (
                    <p className="text-sm text-red-600">{errorMessage}</p>
                  )}
                </form>
              </>
            ) : (
              <div className="py-6">
                <div className="inline-flex items-center gap-2 text-sm font-mono border border-green-500/30 bg-green-500/10 text-green-700 px-3 py-2 mb-6">
                  <CheckCircle2 className="w-4 h-4" />
                  Submitted
                </div>
                <h2 className="text-3xl font-display mb-4">You are on the waitlist.</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Thanks for signing up. We will reach out with next steps and onboarding details.
                </p>
                <Button asChild variant="outline" className="rounded-full">
                  <Link href="/">Return to landing</Link>
                </Button>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
