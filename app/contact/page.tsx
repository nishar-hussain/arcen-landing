"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  message: string;
};

const empty: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  company: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(empty);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const set = (field: keyof FormState) =>
    (e: { target: { value: string } }) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await res.json()) as { error?: string };

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setSubmitted(true);
      setForm(empty);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay flex flex-col bg-background">
      <Navigation />

      <div className="flex-1 pt-32 lg:pt-48 pb-24">
        <div className="max-w-[600px] mx-auto px-6 lg:px-12">

          {/* Header */}
          <div className="mb-10">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-4 uppercase tracking-widest">
              Contact
            </span>
            <h1 className="text-4xl md:text-5xl font-display tracking-tight mb-4">
              Get in touch
            </h1>
            <p className="text-muted-foreground">
              Interested in ArcenPay? Fill out the form below or email us at{" "}
              <a
                href="mailto:hello@arcenpay.com"
                className="text-foreground underline underline-offset-4"
              >
                hello@arcenpay.com
              </a>
              .
            </p>
          </div>

          {/* Success state */}
          {submitted ? (
            <div className="border border-foreground/10 p-8 lg:p-12">
              <div className="inline-flex items-center gap-2 text-sm font-mono border border-green-500/30 bg-green-500/10 text-green-700 px-3 py-2 mb-6">
                <CheckCircle2 className="w-4 h-4" />
                Message sent
              </div>
              <h2 className="text-2xl font-display mb-3">We&apos;ll be in touch.</h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                Your message has been received. We typically reply within one business day.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border border-foreground/10 p-8 lg:p-12 space-y-5"
            >
              {/* Name row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium">
                    First name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    value={form.firstName}
                    onChange={set("firstName")}
                    required
                    placeholder="Jane"
                    className="w-full h-11 px-4 border border-foreground/10 bg-background text-sm focus:outline-none focus:border-foreground/40 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium">
                    Last name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={form.lastName}
                    onChange={set("lastName")}
                    placeholder="Smith"
                    className="w-full h-11 px-4 border border-foreground/10 bg-background text-sm focus:outline-none focus:border-foreground/40 transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Work email <span className="text-muted-foreground font-normal">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  required
                  placeholder="jane@company.com"
                  className="w-full h-11 px-4 border border-foreground/10 bg-background text-sm focus:outline-none focus:border-foreground/40 transition-colors"
                />
              </div>

              {/* Company */}
              <div className="space-y-2">
                <label htmlFor="company" className="text-sm font-medium">
                  Company{" "}
                  <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                </label>
                <input
                  id="company"
                  type="text"
                  value={form.company}
                  onChange={set("company")}
                  placeholder="Acme Inc."
                  className="w-full h-11 px-4 border border-foreground/10 bg-background text-sm focus:outline-none focus:border-foreground/40 transition-colors"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message <span className="text-muted-foreground font-normal">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={set("message")}
                  required
                  placeholder="Tell us what you're building…"
                  className="w-full p-4 border border-foreground/10 bg-background text-sm focus:outline-none focus:border-foreground/40 transition-colors resize-none"
                />
              </div>

              {/* Error */}
              {error && (
                <p className="text-sm text-red-600">{error}</p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 flex items-center justify-center gap-2 bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors group disabled:opacity-60"
              >
                {isSubmitting ? "Sending…" : "Send message"}
                {!isSubmitting && (
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      <FooterSection />
    </main>
  );
}
