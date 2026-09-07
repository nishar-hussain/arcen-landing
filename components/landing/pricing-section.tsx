"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const planLinks: Record<string, string> = {
  Developer: "https://cal.com/arcenpay/30min",
  Growth: "https://cal.com/arcenpay/30min",
  Enterprise: "/contact",
};

const plans = [
  {
    name: "Developer",
    description: "For builders validating wallet-native billing",
    price: { monthly: 0, annual: 0 },
    features: [
      "1 workspace",
      "3 active plans",
      "200 subscribers",
      "1 team member",
      "5 feature flags",
      "Basic analytics",
      "Platform fee: $0 / month",
      "Transaction fee: 2.0%",
      "Community support",
      "ArcenEmbed React checkout",
      "Hosted payment links (Basic)",
      "Basic audit logs",
    ],
    cta: "Start free",
    popular: false,
  },
  {
    name: "Growth",
    description: "For teams preparing production billing",
    price: { monthly: 29, annual: 299 },
    features: [
      "5 workspaces",
      "15 active plans",
      "50,000 subscribers",
      "10 team members",
      "Unlimited feature flags",
      "Advanced analytics",
      "Platform fee: $29 / month",
      "Transaction fee: 1.0%",
      "Custom branding",
      "Priority support",
      "Webhook delivery with retries",
      "Invoice generation & downloads",
      "Role-based access control (RBAC)",
      "Company-specific feature overrides",
      "Advanced payment links (branded)",
    ],
    cta: "Start trial",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For teams with custom infrastructure needs",
    price: { monthly: null, annual: null },
    features: [
      "Custom platform fee",
      "Transaction fee: 0.5%",
      "Unlimited workspaces",
      "Custom active plans",
      "Custom subscribers",
      "Unlimited team members",
      "Unlimited feature flags",
      "Advanced analytics",
      "Custom branding",
      "Dedicated support & SLAs",
      "White-glove onboarding",
      "Compliance workflow support",
      "Security review support",
      "Custom chain and contract support",
      "Bulk data exports",
      "Enterprise payment links (API-driven)",
    ],
    cta: "Contact sales",
    popular: false,
  },
];

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="relative py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase block mb-6">
            Pricing
          </span>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight text-foreground mb-6">
            Start on Stellar & BOT Chain.
            <br />
            <span className="text-stroke">Scale when billing becomes real.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl">
            Use the free tier to build on Stellar and BOT Chain. Upgrade when you need production workflows, webhooks, invoices, team access, or guided support.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center gap-4 mb-16">
          <span
            className={`text-sm transition-colors ${
              !isAnnual ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Monthly
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className="relative w-14 h-7 bg-foreground/10 rounded-full p-1 transition-colors hover:bg-foreground/20"
            aria-label="Toggle annual billing"
          >
            <div
              className={`w-5 h-5 bg-foreground rounded-full transition-transform duration-300 ${
                isAnnual ? "translate-x-7" : "translate-x-0"
              }`}
            />
          </button>
          <span
            className={`text-sm transition-colors ${
              isAnnual ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Annual
          </span>
          {isAnnual && (
            <span className="ml-2 px-2 py-1 bg-foreground text-primary-foreground text-xs font-mono">
              Save 16%
            </span>
          )}
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-px bg-foreground/10 items-stretch">
          {plans.map((plan, idx) => (
            <div
              key={plan.name}
              className={`relative p-8 lg:p-12 bg-background flex flex-col justify-between ${
                plan.popular
                  ? "md:-my-4 md:pt-[46px] md:pb-12 lg:pt-[62px] lg:pb-16 border-2 border-foreground z-10"
                  : ""
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-8 px-3 py-1 bg-foreground text-primary-foreground text-xs font-mono uppercase tracking-widest">
                  Most Popular
                </span>
              )}

              <div>
                {/* Plan Header */}
                <div className="mb-8">
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-3xl text-foreground mt-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 min-h-[40px]">
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-8 pb-8 border-b border-foreground/10">
                  <div className="h-12 lg:h-14 flex items-baseline gap-2">
                    {plan.price.monthly !== null ? (
                      <>
                        <span className="font-display text-5xl lg:text-6xl text-foreground leading-none">
                          ${isAnnual ? plan.price.annual : plan.price.monthly}
                        </span>
                        <span className="text-muted-foreground text-sm">
                          {isAnnual ? "/year" : "/month"}
                        </span>
                      </>
                    ) : (
                      <span className="font-display text-5xl lg:text-6xl text-foreground leading-none">
                        Custom
                      </span>
                    )}
                  </div>

                  <div className="mt-2 min-h-[20px] flex items-center">
                    {isAnnual &&
                    plan.price.annual !== null &&
                    plan.price.monthly !== null &&
                    plan.price.monthly > 0 ? (
                      <p className="text-xs text-muted-foreground font-mono">
                        ~${Math.round(plan.price.annual / 12)}/mo ·{" "}
                        <span className="text-foreground line-through opacity-40">
                          ${plan.price.monthly * 12}/yr
                        </span>{" "}
                        saved ${plan.price.monthly * 12 - plan.price.annual}
                      </p>
                    ) : (
                      <p className="text-xs text-muted-foreground font-mono">
                        {plan.name === "Developer"
                          ? "Free forever · No credit card required"
                          : plan.name === "Growth" && !isAnnual
                          ? "Billed monthly · Cancel anytime"
                          : plan.name === "Enterprise"
                          ? "Tailored volume & custom SLAs"
                          : ""}
                      </p>
                    )}
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-foreground mt-0.5 shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <a
                href={planLinks[plan.name]}
                className={`w-full py-4 flex items-center justify-center gap-2 text-sm font-medium transition-all group mt-auto ${
                  plan.popular
                    ? "bg-foreground text-primary-foreground hover:bg-foreground/90"
                    : "border border-foreground/20 text-foreground hover:border-foreground hover:bg-foreground/5"
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <p className="mt-12 text-center text-sm text-muted-foreground">
          All plans include x402 verification, audit logs, and Arc access.
        </p>
      </div>
    </section>
  );
}
