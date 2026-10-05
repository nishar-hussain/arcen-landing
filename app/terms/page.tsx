import type { Metadata } from 'next';
import { LegalLayout } from "@/components/legal/legal-layout";
import {
  LegalBanner,
  LegalSection,
  LegalList,
  LegalFlag,
  LegalNote,
} from "@/components/legal/legal";

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'The terms that govern your use of ArcenPay — the Web3 billing and entitlement platform for subscriptions and AI-agent payments.',
  alternates: { canonical: '/terms' },
  openGraph: { url: '/terms' },
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" lastUpdated="October 6, 2026">
      <LegalBanner>
        <strong className="font-semibold text-foreground">
          Working draft — not legal advice.
        </strong>{" "}
        ArcenPay is not a law firm. These terms are a starting draft with
        placeholders and are not legal advice. Have a licensed attorney review
        this before you publish or rely on it. The sections marked{" "}
        <span aria-hidden>⚠️</span> need jurisdiction-specific decisions.
      </LegalBanner>

      <p className="text-muted-foreground leading-relaxed">
        These Terms of Service (&ldquo;Terms&rdquo;) are a legal agreement
        between you and [ARCENPAY LEGAL ENTITY NAME] (&ldquo;ArcenPay,&rdquo;
        &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) governing your
        access to and use of our websites, dashboard, applications,
        application programming interfaces (&ldquo;APIs&rdquo;), software
        development kits (&ldquo;SDKs&rdquo;), documentation, and related
        services (together, the &ldquo;Service&rdquo;).
      </p>

      {/* 1 */}
      <LegalSection id="acceptance" n="1" title="Acceptance of These Terms">
        <p>
          By creating an account, clicking a button or checkbox that references
          these Terms, or otherwise accessing or using the Service, you agree to
          be bound by these Terms and by our{" "}
          <a
            href="/privacy"
            className="underline hover:text-foreground transition-colors"
          >
            Privacy Policy
          </a>
          . If you do not agree, do not use the Service.
        </p>
        <p>
          If you use the Service on behalf of an organization, you represent that
          you have authority to bind that organization, and &ldquo;you&rdquo;
          refers to both you and that organization.
        </p>
        <LegalFlag>
          Enforceability depends on the acceptance flow, not only the words. Use
          a clickwrap: a conspicuous link to these Terms next to an affirmative
          checkbox or button at the moment of sign-up or first purchase, with
          language tying the action to assent. Log each user&rsquo;s acceptance
          (who, which version, when). A footer link alone is generally
          unenforceable.
        </LegalFlag>
        <LegalNote>
          Why this matters: a clause that limits liability or forces arbitration
          does nothing if the user never clearly agreed. Make the agreement
          obvious and record it.
        </LegalNote>
      </LegalSection>

      {/* 2 */}
      <LegalSection id="definitions" n="2" title="Definitions">
        <LegalList
          items={[
            <>
              <strong className="text-foreground">&ldquo;Service&rdquo;</strong>{" "}
              means the ArcenPay billing, entitlement, and autonomous payment
              platform and all related software, APIs, SDKs, and documentation.
            </>,
            <>
              <strong className="text-foreground">&ldquo;User&rdquo;</strong> or{" "}
              <strong className="text-foreground">&ldquo;you&rdquo;</strong> means
              the individual or entity accessing the Service.
            </>,
            <>
              <strong className="text-foreground">
                &ldquo;Customer&rdquo;
              </strong>{" "}
              or <strong className="text-foreground">&ldquo;End User&rdquo;</strong>{" "}
              means a person who interacts with a product or service built by you
              on top of ArcenPay.
            </>,
            <>
              <strong className="text-foreground">&ldquo;Content&rdquo;</strong>{" "}
              means data, text, files, configurations, and other materials you
              submit to or through the Service.
            </>,
            <>
              <strong className="text-foreground">
                &ldquo;Agent&rdquo;
              </strong>{" "}
              means autonomous software (including AI agents) that you authorize
              to interact with the Service or to make payments.
            </>,
            <>
              <strong className="text-foreground">
                &ldquo;Subscription&rdquo;
              </strong>{" "}
              means a recurring paid plan for the Service.
            </>,
          ]}
        />
      </LegalSection>

      {/* 3 */}
      <LegalSection id="license" n="3" title="Access and License Grant">
        <p>
          Subject to these Terms, we grant you a limited, revocable,
          non-exclusive, non-transferable, non-sublicensable license to access
          and use the Service for your internal business or personal purposes.
          You acquire no ownership interest in the Service.
        </p>
        <p>
          You may not reverse engineer, decompile, disassemble, scrape, or attempt
          to derive source code, trade secrets, or model weights from the Service,
          except to the extent such restriction is prohibited by applicable law.
        </p>
        <LegalNote>
          Why this matters: this clause defines what you may do with the Service
          and keeps ownership with ArcenPay. Bounding it is what lets us enforce
          limits later.
        </LegalNote>
      </LegalSection>

      {/* 4 */}
      <LegalSection id="accounts" n="4" title="Eligibility and Accounts">
        <LegalList
          items={[
            <>
              You must be at least [13/16/18] years old, or the age of majority
              in your jurisdiction, to use the Service.
            </>,
            <>
              You must provide accurate, current information and keep it up to
              date.
            </>,
            <>
              You are responsible for your account, credentials, wallets, and
              private keys, and for all activity under your account.
            </>,
            <>
              If you are a workspace administrator, you are responsible for your
              team members&rsquo; use and for their compliance with these Terms.
            </>,
            <>
              Notify us promptly at{" "}
              <a
                href="mailto:support@arcenpay.com"
                className="underline hover:text-foreground transition-colors"
              >
                support@arcenpay.com
              </a>{" "}
              of any unauthorized access or security breach.
            </>,
          ]}
        />
      </LegalSection>

      {/* 5 */}
      <LegalSection
        id="payments"
        n="5"
        title="Subscriptions, Payments, and Auto-Renewal"
      >
        <p>
          Some parts of the Service are paid. Prices, plans, and billing
          intervals are shown when you subscribe. By starting a Subscription, you
          authorize us and our payment processors to charge the applicable fees.
        </p>
        <p className="font-medium text-foreground">
          Auto-renewal disclosure:
        </p>
        <LegalList
          items={[
            "Subscriptions renew automatically at the end of each billing interval, at the price in effect at renewal, until you cancel.",
            "We disclose the renewal term, price, and cancellation method before you provide payment details.",
            "You can cancel at any time through the same channel you used to subscribe, and cancellation is at least as easy as signing up.",
            "Cancellation stops future renewals; it does not retroactively refund the current period, except where required by law.",
          ]}
        />
        <p>
          Blockchain payments settle on-chain and are non-custodial. We do not
          hold or control your funds. On-chain transactions are public and
          typically irreversible. Network or gas fees may apply, and you are
          responsible for them. You are responsible for determining and paying
          any taxes arising from your use of the Service.
        </p>
        <p>
          We do not provide financial, investment, legal, accounting, or tax
          advice, and nothing in the Service is such advice. You are responsible
          for complying with the laws and regulations that apply to you and your
          use of on-chain payments.
        </p>
        <LegalFlag>
          If you offer card-based negative-option billing, ROSCA and California&rsquo;s
          CARL require a clear pre-charge disclosure, express affirmative
          consent, an easy-cancel mechanism at least as easy as sign-up, and (in
          California) annual renewal reminders. Confirm the exact required fields
          and flows with counsel.
        </LegalFlag>
      </LegalSection>

      {/* 6 */}
      <LegalSection id="refunds" n="6" title="Refunds">
        <LegalFlag>
          State your refund policy explicitly. Many jurisdictions require
          specific disclosures or grant statutory cancellation rights. Do not
          promise &ldquo;all sales final&rdquo; if local law grants a refund
          right.
        </LegalFlag>
        <p>
          Except as required by law or expressly stated in a plan or order form,
          fees are non-refundable and we do not provide refunds or credits for
          partial periods, unused time, or on-chain transactions.
        </p>
      </LegalSection>

      {/* 7 */}
      <LegalSection id="ip" n="7" title="Intellectual Property">
        <p>
          The Service, including all software, protocols, interfaces, designs,
          documentation, and trademarks, is owned by ArcenPay or its licensors
          and protected by intellectual-property laws. Except for the limited
          license in Section 3, we reserve all rights.
        </p>
      </LegalSection>

      {/* 8 */}
      <LegalSection id="user-content" n="8" title="Your Content and License-Back">
        <p>
          You retain ownership of your Content. You grant us a worldwide,
          non-exclusive, royalty-free license to host, store, process, transmit,
          and display your Content solely to operate, provide, secure, and improve
          the Service, and to comply with law. This license ends when you delete
          your Content or close your account, except for copies retained in
          backups for a reasonable period or as required by law.
        </p>
        <p>
          You represent that you have all rights necessary to submit your Content
          and that it does not infringe or violate the rights of others.
        </p>
        <LegalNote>
          Why this matters: without this license-back, we could not legally
          display your own data back to you or process payments on your behalf.
        </LegalNote>
      </LegalSection>

      {/* 9 */}
      <LegalSection id="ai" n="9" title="AI Features and Agent Outputs">
        <p>
          The Service includes AI-enabled and agentic features. As between you
          and us, and to the extent permitted by law, you own the inputs you
          provide and the outputs generated for you, and you are responsible for
          how you use them.
        </p>
        <LegalList
          items={[
            "Outputs may be inaccurate, incomplete, or offensive, and may not reflect current information. Verify outputs before relying on them.",
            "Do not use outputs as the sole basis for regulated decisions — including legal, medical, financial, employment, or housing decisions — without qualified human review.",
            "You must disclose the use of AI where required by law, and comply with applicable AI regulations.",
            "Do not use the Service to reverse engineer, extract, or replicate any underlying model, or to circumvent safety or rate controls.",
            "You are responsible for the actions of any Agent you authorize, including budgets, mandates, and payments.",
          ]}
        />
        <p>
          Where you interact with an AI system, you are interacting with an
          automated system, not a human. We provide this transparency notice in
          line with applicable AI transparency requirements, including the EU AI
          Act Article 50 obligations that apply from 2 August 2026.
        </p>
        <LegalFlag>
          Confirm your classification under the EU AI Act and any national
          AI-transparency laws, and whether additional disclosures, labeling of
          AI-generated content, or conformity steps are required for your use
          case.
        </LegalFlag>
      </LegalSection>

      {/* 10 */}
      <LegalSection id="conduct" n="10" title="Prohibited Conduct">
        <p>
          You may not use the Service to break the law, infringe intellectual
          property, harm or harass others, send spam, circumvent security or
          payment controls, scrape or reverse engineer the Service, or abuse our
          infrastructure. You may not deploy Agents or AI features to generate
          harmful content, commit fraud, impersonate others, or make regulated
          decisions without required human review.
        </p>
        <p>
          We may investigate suspected violations and suspend or terminate
          access. Violating this section is a breach of these Terms and grounds
          for suspension or termination. Report violations to{" "}
          <a
            href="mailto:support@arcenpay.com"
            className="underline hover:text-foreground transition-colors"
          >
            support@arcenpay.com
          </a>
          .
        </p>
      </LegalSection>

      {/* 11 */}
      <LegalSection id="third-party" n="11" title="Third-Party Services">
        <p>
          The Service integrates with third-party services, networks, wallets,
          and tools. We are not responsible for third-party services, their
          availability, or their terms and privacy practices. Your use of a
          third-party service is governed by that provider&rsquo;s agreement.
        </p>
      </LegalSection>

      {/* 12 */}
      <LegalSection id="warranties" n="12" title="Warranties and Disclaimers">
        <p className="font-semibold text-foreground uppercase tracking-wide text-sm">
          The Service is provided &ldquo;as is&rdquo; and &ldquo;as
          available.&rdquo; To the fullest extent permitted by law, we disclaim
          all warranties, express or implied, including implied warranties of
          merchantability, fitness for a particular purpose, title, and
          non-infringement. We do not warrant that the Service will be
          uninterrupted, error-free, secure, or that on-chain transactions will
          complete. You use the Service at your own risk.
        </p>
        <LegalNote>
          Why this matters: disclaimers limit implied promises about fitness and
          availability. Keep this section conspicuous (for example, in capital
          letters), because courts look at whether a user could have seen it.
        </LegalNote>
      </LegalSection>

      {/* 13 */}
      <LegalSection
        id="liability"
        n="13"
        title="Limitation of Liability"
      >
        <p className="font-semibold text-foreground uppercase tracking-wide text-sm">
          To the fullest extent permitted by law, our total aggregate liability
          arising out of or relating to the Service is capped at the greater of
          (a) the fees you paid us in the 12 months before the event giving rise
          to the claim, or (b) USD 100. We are not liable for indirect,
          incidental, special, consequential, exemplary, or punitive damages, or
          for lost profits, revenue, data, or goodwill, even if advised of the
          possibility. These limitations do not apply to gross negligence,
          willful misconduct, fraud, or bodily injury, or to any liability that
          cannot be limited by law.
        </p>
        <LegalFlag>
          Do not exclude all direct damages outright — courts strike a total
          exclusion. Cap direct damages and exclude only indirect/consequential
          damages, with carve-outs for gross negligence, willful misconduct,
          fraud, and bodily injury.
        </LegalFlag>
      </LegalSection>

      {/* 14 */}
      <LegalSection id="indemnity" n="14" title="Indemnity">
        <p>
          You will defend, indemnify, and hold harmless ArcenPay and its officers,
          directors, employees, and agents from and against third-party claims,
          damages, liabilities, and costs (including reasonable legal fees)
          arising out of your Content, your use of the Service, your Agents, or
          your breach of these Terms.
        </p>
      </LegalSection>

      {/* 15 */}
      <LegalSection id="termination" n="15" title="Termination and Suspension">
        <p>
          We may suspend or terminate your access to the Service if you breach
          these Terms, if required by law, or if
          your use creates risk or legal exposure for us or others. You may stop
          using the Service at any time and cancel your Subscription as described
          in Section 5.
        </p>
        <p>
          On termination, your license ends. We will handle your data as
          described in our{" "}
          <a
            href="/privacy"
            className="underline hover:text-foreground transition-colors"
          >
            Privacy Policy
          </a>
          . Sections that by their nature should survive termination —
          including Sections 7 through 18 — will survive.
        </p>
      </LegalSection>

      {/* 16 */}
      <LegalSection id="governing-law" n="16" title="Governing Law and Venue">
        <LegalFlag>
          Name one governing jurisdiction and one venue. Confirm with counsel,
          especially if you serve consumers in other states or countries whose
          mandatory laws override your choice.
        </LegalFlag>
        <p>
          These Terms are governed by the laws of the State of [STATE],
          United States, without regard to conflict-of-law rules. Subject to
          Section 17, the exclusive venue for disputes is the state and federal
          courts located in [COUNTY, STATE].
        </p>
      </LegalSection>

      {/* 17 */}
      <LegalSection
        id="disputes"
        n="17"
        title="Dispute Resolution, Arbitration, and Class-Action Waiver"
      >
        <LegalFlag>
          Arbitration is a significant waiver of the right to a jury trial and to
          participate in a class action. For consumer agreements, pair it with a
          conspicuous 30-day opt-out, or enforceability may be shaky. Have
          counsel draft the final clause for your jurisdiction.
        </LegalFlag>
        <p>
          Except where prohibited by law, you and ArcenPay agree to resolve
          disputes through binding, individual arbitration rather than in court,
          and each party waives the right to a jury trial and to participate in a
          class, collective, or representative action.
        </p>
        <p>
          You may opt out of arbitration within 30 days of first accepting these
          Terms by emailing{" "}
          <a
            href="mailto:hello@arcenpay.com"
            className="underline hover:text-foreground transition-colors"
          >
            hello@arcenpay.com
          </a>{" "}
          with your name, account email, and a clear statement that you opt out.
          Opting out does not affect any other part of these Terms.
        </p>
      </LegalSection>

      {/* 18 */}
      <LegalSection id="changes" n="18" title="Modification, Severability, Entire Agreement">
        <LegalList
          items={[
            <>
              <strong className="text-foreground">Modification.</strong> We may
              update these Terms. We will provide notice and an effective date
              and, for material changes, require re-acceptance where appropriate.
            </>,
            <>
              <strong className="text-foreground">Severability.</strong> If any
              provision is found unenforceable, the rest remains in effect.
            </>,
            <>
              <strong className="text-foreground">Entire agreement.</strong>{" "}
              These Terms, together with the Privacy Policy, are the entire agreement between us regarding the Service
              and supersede prior understandings.
            </>,
          ]}
        />
      </LegalSection>

      {/* 19 */}
      <LegalSection id="notices" n="19" title="Notices">
        <LegalList
          items={[
            <>
              <strong className="text-foreground">Copyright.</strong> ©{" "}
              {new Date().getFullYear()} [ARCENPAY LEGAL ENTITY NAME]. All rights
              reserved. ArcenPay and associated logos are trademarks of
              [ARCENPAY LEGAL ENTITY NAME].
            </>,
            <>
              <strong className="text-foreground">
                Digital Millennium Copyright Act (DMCA).
              </strong>{" "}
              Copyright-infringement notices may be sent to our designated agent:
              [DMCA AGENT NAME], [ADDRESS], support@arcenpay.com.
              <LegalFlag>
                To preserve DMCA safe-harbor protection you must both display a
                designated agent and register that agent with the U.S. Copyright
                Office. Registration expires every three years and must be
                renewed.
              </LegalFlag>
            </>,
            <>
              <strong className="text-foreground">
                EU AI Act transparency.
              </strong>{" "}
              Where you interact with an AI system through the Service, you are
              interacting with an automated system, not a human.
            </>,
          ]}
        />
      </LegalSection>

      {/* 20 */}
      <LegalSection id="contact" n="20" title="Contact">
        <p>
          Questions about these Terms:{" "}
          <a
            href="mailto:support@arcenpay.com"
            className="underline hover:text-foreground transition-colors"
          >
            support@arcenpay.com
          </a>
          . General inquiries:{" "}
          <a
            href="mailto:hello@arcenpay.com"
            className="underline hover:text-foreground transition-colors"
          >
            hello@arcenpay.com
          </a>
          . Mailing address: [REGISTERED ADDRESS].
        </p>
        <LegalFlag>
          This draft contains placeholders ([ARCENPAY LEGAL ENTITY NAME],
          [STATE], [ADDRESS], and others) and is not legal advice. Have a
          licensed attorney review this before you publish or rely on it.
        </LegalFlag>
      </LegalSection>
    </LegalLayout>
  );
}