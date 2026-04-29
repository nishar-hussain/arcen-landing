"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const waitlistPoints = [
  "Early access to ArcenPay",
  "Direct onboarding support",
  "Updates on new features and rollout",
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
        setErrorMessage(data.error || "Unable to join the waitlist right now.");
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
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute -top-28 right-[-6rem] h-[30rem] w-[30rem] rounded-full bg-[rgb(0_0_255/0.06)] blur-3xl" />
        <div className="absolute bottom-[-4rem] left-[-5rem] h-[22rem] w-[22rem] rounded-full bg-foreground/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 py-10 lg:px-10 lg:py-14">
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to landing
          </Link>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_520px] lg:gap-16">
          <section className="max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-3 text-sm font-mono text-muted-foreground uppercase tracking-[0.24em]">
              <span className="h-px w-8 bg-foreground/30" />
              Waitlist
            </span>

            <h1 className="mb-6 text-4xl font-display leading-[0.94] tracking-tight md:text-6xl">
              Join the ArcenPay waitlist.
            </h1>

            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              We are rolling out access in stages. Join the waitlist to hear from our team
              about early access, onboarding, and upcoming product updates.
            </p>

            <div className="border border-foreground/10 bg-foreground/[0.02] p-6 md:p-8">
              <p className="mb-5 text-xs font-mono uppercase tracking-[0.24em] text-muted-foreground">
                What You Get
              </p>
              <div className="space-y-4">
                {waitlistPoints.map((point) => (
                  <div
                    key={point}
                    className="border-b border-foreground/10 pb-4 text-sm leading-6 text-foreground/85 last:border-b-0 last:pb-0"
                  >
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="border border-foreground/10 bg-background/85 p-6 backdrop-blur-sm lg:p-8">
            {!submitted ? (
              <>
                <div className="mb-8">
                  <p className="mb-3 text-xs font-mono uppercase tracking-[0.24em] text-muted-foreground">
                    Request Access
                  </p>
                  <h2 className="text-2xl font-display tracking-tight">Request early access.</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Share your name and work email. We will reach out when access opens.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="entityName"
                    required
                    placeholder="Company, product, or your name"
                    className="w-full border border-foreground/20 bg-transparent px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-foreground/60 focus:outline-none transition-colors"
                  />

                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Work email"
                    className="w-full border border-foreground/20 bg-transparent px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-foreground/60 focus:outline-none transition-colors"
                  />

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="group h-12 w-full rounded-full bg-black text-white hover:bg-black/90"
                  >
                    {isSubmitting ? "Submitting..." : "Join waitlist"}
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>

                  {errorMessage ? <p className="text-sm text-red-600">{errorMessage}</p> : null}
                </form>

                <div className="mt-8 border-t border-foreground/10 pt-6">
                  <p className="text-xs font-mono uppercase tracking-[0.22em] text-muted-foreground mb-3">
                    What Happens Next
                  </p>
                  <div className="space-y-2 text-sm leading-6 text-muted-foreground">
                    <p>We review each signup and contact selected teams with next steps.</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="py-6">
                <div className="mb-6 inline-flex items-center gap-2 border border-green-500/30 bg-green-500/10 px-3 py-2 text-sm font-mono text-green-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Submitted
                </div>
                <h2 className="mb-4 text-3xl font-display tracking-tight">
                  You are on the waitlist.
                </h2>
                <p className="mb-8 leading-relaxed text-muted-foreground">
                  Thanks for your interest in ArcenPay. We will follow up if there is a strong fit
                  for onboarding, early access, or a direct product conversation.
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
