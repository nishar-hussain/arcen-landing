import type { Metadata } from 'next';
import {
  LegalLayout,
} from "@/components/legal/legal-layout";
import {
  LegalBanner,
  LegalSection,
  LegalList,
  LegalFlag,
  LegalNote,
  LegalContact,
} from "@/components/legal/legal";

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How ArcenPay collects, uses, shares, and protects personal data across its billing and entitlement platform.',
  alternates: { canonical: '/privacy' },
  openGraph: { url: '/privacy' },
};

const summary = [
  {
    label: "Product",
    value:
      "ArcenPay — a Web3 billing and entitlement platform for subscriptions and autonomous AI-agent payments. Non-custodial: we never hold or control your funds.",
  },
  {
    label: "Data we collect",
    value:
      "Contact and account details, wallet and on-chain identifiers, billing and subscription records, usage and device data, cookies, and messages you send us.",
  },
  {
    label: "Who it covers",
    value:
      "Visitors, waitlist members, developers, teams, and end-users of products built on ArcenPay, worldwide.",
  },
  {
    label: "Key laws we design for",
    value:
      "EU/UK GDPR, California CCPA/CPRA, and comparable US state privacy laws.",
  },
  {
    label: "Your key rights",
    value:
      "Access, correction, deletion, portability, restriction, objection, opt-out of sale/sharing, and withdrawal of consent.",
  },
  {
    label: "Retention",
    value:
      "Kept only as long as needed for the purposes below and for legal obligations. See Section 7.",
  },
  {
    label: "Contact",
    value: "support@arcenpay.com",
  },
];

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="October 6, 2026">
      <LegalBanner>
        <strong className="font-semibold text-foreground">
          Working draft — not legal advice.
        </strong>{" "}
        ArcenPay is not a law firm, and this page does not create an
        attorney-client relationship. The sections marked{" "}
        <span aria-hidden>⚠️</span> contain jurisdiction-specific language that
        must be completed and reviewed by a licensed data-privacy attorney
        before you publish or rely on it.
      </LegalBanner>

      {/* Summary */}
      <div className="rounded-xl border border-foreground/10 overflow-hidden">
        <div className="px-4 py-2 border-b border-foreground/10">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
            At a glance
          </span>
        </div>
        <div>
          {summary.map((row) => (
            <div
              key={row.label}
              className="flex flex-col sm:flex-row gap-1 sm:gap-4 px-4 py-3 border-b border-foreground/5 last:border-0"
            >
              <span className="text-sm font-medium text-foreground sm:w-44 shrink-0">
                {row.label}
              </span>
              <span className="text-sm text-muted-foreground leading-relaxed">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-muted-foreground leading-relaxed">
        This Privacy Policy explains what personal data ArcenPay
        (&ldquo;ArcenPay,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
        &ldquo;our&rdquo;) collects, why we collect it, how we use and share it,
        and the choices and rights you have. It applies to our website
        (arcenpay.com), our documentation (docs.arcenpay.com), our dashboard and
        applications (app.arcenpay.com), our software development kits
        (&ldquo;SDKs&rdquo;), and related services (together, the
        &ldquo;Service&rdquo;).
      </p>
      <p className="text-muted-foreground leading-relaxed">
        It does not apply to third-party websites, and it does not apply to
        public blockchains. On-chain data — such as wallet addresses and
        transaction records — is public, copied across many independent nodes,
        and permanent by design. We cannot delete or change data that has been
        written to a public blockchain.
      </p>

      {/* 1 */}
      <LegalSection id="collect" n="1" title="Information We Collect">
        <p>We collect the following categories of information:</p>
        <LegalList
          items={[
            <>
              <strong className="text-foreground">
                Personal and account information.
              </strong>{" "}
              Name, email address, company or organization, role, and account
              credentials when you create an account, join the waitlist, contact
              us, or book a demo.
            </>,
            <>
              <strong className="text-foreground">
                Wallet and identity data.
              </strong>{" "}
              Wallet addresses, on-chain identifiers, and external customer or
              user IDs you connect to your billing state through our SDKs or API.
            </>,
            <>
              <strong className="text-foreground">
                Billing, subscription, and transaction data.
              </strong>{" "}
              Plans, subscription status, entitlements, invoices, usage records,
              and on-chain transaction details (such as transaction hashes,
              amounts, tokens, and network). Because the Service is
              non-custodial, we do not collect or store your private keys or
              seed phrases, and we do not store full card numbers.
            </>,
            <>
              <strong className="text-foreground">Usage data.</strong> Pages and
              features you use, API and agent payment requests (including
              metadata such as timestamps and status), and how you interact with
              the Service.
            </>,
            <>
              <strong className="text-foreground">
                Device and technical data.
              </strong>{" "}
              IP address, device type, operating system, browser type, and
              approximate location derived from IP address. We do not collect
              precise GPS location.
            </>,
            <>
              <strong className="text-foreground">
                Cookies and similar technologies.
              </strong>{" "}
              See Section 9.
            </>,
            <>
              <strong className="text-foreground">Communications.</strong> The
              content of messages you send us through contact forms, waitlist
              sign-ups, support requests, and demo bookings.
            </>,
          ]}
        />
        <LegalFlag>
          Financial and transaction data is a regulated category in many
          jurisdictions. Confirm whether the data you process is treated as
          &ldquo;financial&rdquo; or &ldquo;sensitive&rdquo; data, and whether
          any state or national financial-privacy law (for example, GLBA) applies
          to your specific processing.
        </LegalFlag>
        <LegalNote>
          Why this matters: a clear inventory of what you collect is the
          foundation of every other obligation — consent, retention, and user
          rights all depend on it. List data you actually collect, not what you
          might collect someday.
        </LegalNote>
      </LegalSection>

      {/* 2 */}
      <LegalSection id="how-collect" n="2" title="How We Collect Information">
        <LegalList
          items={[
            <>
              <strong className="text-foreground">Directly from you.</strong>{" "}
              When you fill in a form, join the waitlist, create an account,
              configure plans, contact support, or book a demo.
            </>,
            <>
              <strong className="text-foreground">Automatically.</strong> When
              you use the Service, we and our providers collect usage, device,
              and diagnostic data, and we use cookies and browser storage for
              functionality and preferences.
            </>,
            <>
              <strong className="text-foreground">
                From third parties and public sources.
              </strong>{" "}
              From organizations that invite you to their ArcenPay workspace,
              from service providers that help us operate the Service, and from
              public blockchains where transactions settle.
            </>,
          ]}
        />
      </LegalSection>

      {/* 3 */}
      <LegalSection id="use" n="3" title="How We Use Information">
        <p>We use the information we collect to:</p>
        <LegalList
          items={[
            <>
              <strong className="text-foreground">
                Provide and operate the Service.
              </strong>{" "}
              Create accounts, process subscription activations and renewals,
              resolve entitlements, route agent payments, and provide customer
              support.
            </>,
            <>
              <strong className="text-foreground">Communicate with you.</strong>{" "}
              Send transactional and lifecycle messages (for example, waitlist
              confirmations, invoice and receipt notifications, renewal and
              webhook notices) and, where permitted, product updates and
              marketing.
            </>,
            <>
              <strong className="text-foreground">
                Improve and personalize the Service.
              </strong>{" "}
              For example, we analyze which features teams adopt and where they
              encounter friction, and we prioritize fixes and improvements to
              those areas.
            </>,
            <>
              <strong className="text-foreground">
                Analytics and reporting.
              </strong>{" "}
              Understand aggregate usage and performance.
            </>,
            <>
              <strong className="text-foreground">
                Security and fraud prevention.
              </strong>{" "}
              Detect abuse, enforce rate limits, verify payments, and protect
              the Service and its users.
            </>,
            <>
              <strong className="text-foreground">
                Legal and compliance.
              </strong>{" "}
              Comply with applicable law, respond to lawful requests, and enforce
              our Terms of Service.
            </>,
          ]}
        />
        <LegalFlag>
          If you plan to use personal data for a new purpose not listed here
          (for example, training machine-learning models on customer data),
          disclose it explicitly and, where required, obtain fresh consent. Do
          not rely on &ldquo;to improve our services&rdquo; to cover new,
          unrelated uses.
        </LegalFlag>
        <LegalNote>
          Why this matters: regulations require purposes to be specific and
          stated in advance. Replace vague labels with the concrete purpose so a
          regulator and a user can both understand it.
        </LegalNote>
      </LegalSection>

      {/* 4 */}
      <LegalSection id="legal-basis" n="4" title="Legal Basis for Processing">
        <LegalFlag>
          Required primarily under GDPR (EU/UK). Map each processing activity to
          one of the bases below with counsel, and document the legitimate
          interests balancing test where you rely on it.
        </LegalFlag>
        <LegalList
          items={[
            <>
              <strong className="text-foreground">Consent.</strong> You have
              given clear, specific permission (for example, for non-essential
              cookies or marketing email). You may withdraw it at any time.
            </>,
            <>
              <strong className="text-foreground">Contract.</strong> Processing
              is necessary to provide the Service you requested.
            </>,
            <>
              <strong className="text-foreground">Legal obligation.</strong> We
              must process data to comply with the law (for example, tax and
              accounting).
            </>,
            <>
              <strong className="text-foreground">
                Legitimate interests.
              </strong>{" "}
              Necessary for our or a third party&rsquo;s legitimate interests,
              balanced against your rights (for example, securing the Service or
              preventing fraud).
            </>,
            <>
              <strong className="text-foreground">
                Vital interests and public task.
              </strong>{" "}
              Where applicable to protect life or perform a task in the public
              interest.
            </>,
          ]}
        />
      </LegalSection>

      {/* 5 */}
      <LegalSection id="sharing" n="5" title="Data Sharing and Third Parties">
        <p>
          We do not sell your personal data, and we do not share it for
          cross-context behavioral advertising. We share data only with:
        </p>
        <LegalList
          items={[
            <>
              <strong className="text-foreground">Service providers</strong>{" "}
              that process data on our behalf, including hosting and analytics
              (Vercel), email delivery (Resend), waitlist and CRM storage
              (Airtable), productivity and spreadsheet storage (Google), online
              documentation (Mintlify), scheduling (Cal.com), and authentication
              (Clerk). These providers may only use data to provide their
              services to us.
            </>,
            <>
              <strong className="text-foreground">
                Organizations you belong to.
              </strong>{" "}
              Team administrators on whose workspaces you use the Service can
              see account and usage information for that workspace.
            </>,
            <>
              <strong className="text-foreground">
                Legal authorities and third parties.
              </strong>{" "}
              Where required by law or to protect rights, safety, and the
              integrity of the Service, or in connection with a merger,
              acquisition, or sale of assets.
            </>,
            <>
              <strong className="text-foreground">
                Public blockchains.
              </strong>{" "}
              On-chain transactions are public and cannot be removed. This is a
              property of the networks themselves, not a choice we control.
            </>,
          ]}
        />
        <LegalFlag>
          Name each processor, the category of data it receives, and where it is
          located. Maintain a Data Processing Agreement (DPA) with every
          processor, and list them in a sub-processor page or schedule so you can
          notify customers of changes.
        </LegalFlag>
      </LegalSection>

      {/* 6 */}
      <LegalSection
        id="transfers"
        n="6"
        title="International Data Transfer"
      >
        <LegalFlag>
          Applicable if you serve EU/UK/Swiss users and process or store their
          data outside those regions (for example, in the United States). State
          the transfer mechanism (EU Standard Contractual Clauses, UK Addendum,
          an adequacy decision, or the EU-US Data Privacy Framework) and complete
          a Transfer Impact Assessment with counsel.
        </LegalFlag>
        <p>
          We are headquartered in [COUNTRY], and the Service is operated on
          infrastructure that may process data in other countries. Where we
          transfer personal data across borders, we use appropriate safeguards
          such as Standard Contractual Clauses or rely on an adequacy decision.
        </p>
      </LegalSection>

      {/* 7 */}
      <LegalSection id="retention" n="7" title="Data Retention">
        <LegalFlag>
          Retention periods must be specific and tied to a real need. Do not
          write &ldquo;as long as necessary&rdquo; as the only answer for each
          category. Confirm the actual numbers with counsel and operations.
        </LegalFlag>
        <LegalList
          items={[
            <>
              <strong className="text-foreground">Account data:</strong> kept
              while your account is active, then deleted or anonymized within
              [X days/months] after closure, unless we must keep it for legal
              reasons.
            </>,
            <>
              <strong className="text-foreground">Waitlist entries:</strong> kept
              until you ask us to remove them or until the waitlist is no longer
              relevant, whichever comes first, and then deleted within [X days].
            </>,
            <>
              <strong className="text-foreground">
                Billing and tax records:
              </strong>{" "}
              kept for the period required by law (for example, [X years]).
            </>,
            <>
              <strong className="text-foreground">Usage and server logs:</strong>{" "}
              kept for [X months] and then deleted or aggregated.
            </>,
            <>
              <strong className="text-foreground">Support messages:</strong> kept
              for [X months] to resolve issues and improve support.
            </>,
            <>
              <strong className="text-foreground">On-chain data:</strong> public
              and permanent; not subject to deletion by us.
            </>,
          ]}
        />
      </LegalSection>

      {/* 8 */}
      <LegalSection id="rights" n="8" title="Your Rights">
        <LegalFlag>
          The exact set of rights depends on your jurisdiction and whether you
          are a consumer. Confirm which rights apply, and build a verification and
          response process that meets each statutory deadline.
        </LegalFlag>
        <p>Subject to applicable law, you may have the right to:</p>
        <LegalList
          items={[
            <>
              <strong className="text-foreground">Access</strong> a copy of the
              personal data we hold about you.
            </>,
            <>
              <strong className="text-foreground">Correct</strong> inaccurate or
              incomplete data.
            </>,
            <>
              <strong className="text-foreground">Delete</strong> your data
              (&ldquo;right to be forgotten&rdquo;), subject to legal exceptions.
            </>,
            <>
              <strong className="text-foreground">Restrict or object</strong> to
              certain processing.
            </>,
            <>
              <strong className="text-foreground">Port</strong> your data to
              another service in a machine-readable format.
            </>,
            <>
              <strong className="text-foreground">
                Opt out of sale or sharing
              </strong>{" "}
              for targeted advertising (we do not currently sell personal data).
            </>,
            <>
              <strong className="text-foreground">
                Withdraw consent
              </strong>{" "}
              at any time where processing is based on consent.
            </>,
            <>
              <strong className="text-foreground">
                Lodge a complaint
              </strong>{" "}
              with your local data protection authority.
            </>,
          ]}
        />
        <p>
          To exercise any of these rights, email{" "}
          <a
            href="mailto:support@arcenpay.com"
            className="underline hover:text-foreground transition-colors"
          >
            support@arcenpay.com
          </a>
          . We will verify your identity and respond within the timeframe
          required by law (for example, within 30 days under the CCPA/CPRA, or
          within one month under the GDPR). We will not discriminate against you
          for exercising your rights.
        </p>
      </LegalSection>

      {/* 9 */}
      <LegalSection id="cookies" n="9" title="Cookies and Tracking">
        <LegalFlag>
          GDPR requires prior consent for non-essential cookies, with an
          equal-prominence &ldquo;reject&rdquo; option. Describe each cookie,
          confirm a consent-management platform is deployed, and document how
          consent is recorded and withdrawn.
        </LegalFlag>
        <p>We use a small number of cookies and similar technologies:</p>
        <LegalList
          items={[
            <>
              <strong className="text-foreground">Strictly necessary:</strong> to
              keep you signed in, secure the Service, and remember basic
              preferences. These do not require consent.
            </>,
            <>
              <strong className="text-foreground">Analytics:</strong> aggregate
              measurement of how the Service is used, so we can improve it.
            </>,
            <>
              <strong className="text-foreground">
                Preference storage:
              </strong>{" "}
              browser storage for settings such as theme.
            </>,
          ]}
        />
        <p>
          You can control cookies through your browser settings. Blocking some
          cookies may affect how the Service works. Where required, we ask for
          your consent before setting non-essential cookies and provide a way to
          change your choice at any time.
        </p>
      </LegalSection>

      {/* 10 */}
      <LegalSection id="security" n="10" title="Security">
        <p>We use technical and organizational measures designed to protect personal data, including:</p>
        <LegalList
          items={[
            "Encryption of data in transit and, where appropriate, at rest.",
            "Access controls and authentication, with least-privilege access.",
            "Regular review of our infrastructure and dependencies.",
            "Procedures to detect, respond to, and notify affected parties of security incidents.",
          ]}
        />
        <p>
          No system is completely secure. Because the Service is non-custodial,
          we never hold your private keys or funds; you are solely responsible
          for securing your wallet and keys. On-chain transactions are public
          and irreversible.
        </p>
      </LegalSection>

      {/* 11 */}
      <LegalSection id="children" n="11" title="Children's Privacy">
        <LegalFlag>
          Confirm your minimum age (13 under COPPA; up to 16 under GDPR and some
          US state laws). If you knowingly serve children, you need verifiable
          parental consent and an age-assurance mechanism.
        </LegalFlag>
        <p>
          The Service is intended for adults and is not directed to children
          under [13/16]. We do not knowingly collect personal data from children.
          If we learn that we have, we will delete it. If you believe a child has
          provided us personal data, contact{" "}
          <a
            href="mailto:support@arcenpay.com"
            className="underline hover:text-foreground transition-colors"
          >
            support@arcenpay.com
          </a>
          .
        </p>
      </LegalSection>

      {/* 12 */}
      <LegalSection id="contact" n="12" title="Contact and Rights">
        <p>
          To ask a question or exercise a right, contact our privacy team. We
          aim to respond promptly and within the timeframes required by law.
        </p>
        <LegalList
          items={[
            <>Privacy contact: support@arcenpay.com</>,
            <>General contact: hello@arcenpay.com</>,
            <>Mailing address: [REGISTERED ADDRESS]</>,
            <>
              Data Protection Officer / EU representative: [NAME OR FIRM, IF
              REQUIRED]
            </>,
          ]}
        />
        <LegalContact />
      </LegalSection>

      {/* 13 */}
      <LegalSection id="changes" n="13" title="Changes to This Policy">
        <p>
          We may update this policy as our practices change. We will post the new
          version with a revised &ldquo;Last updated&rdquo; date and, for
          material changes, provide additional notice (for example, by email or
          in-app) before the changes take effect.
        </p>
      </LegalSection>

      {/* 14 */}
      <LegalSection id="additional" n="14" title="Additional Provisions">
        <LegalList
          items={[
            <>
              <strong className="text-foreground">No sale of data.</strong> We do
              not sell your personal data, and we do not share it for
              cross-context behavioral advertising.
            </>,
            <>
              <strong className="text-foreground">Third-party links.</strong> The
              Service may link to third-party sites and tools (for example, our
              documentation or wallet providers). We are not responsible for
              their privacy practices; review their policies.
            </>,
            <>
              <strong className="text-foreground">Governing law.</strong> This
              policy is governed by the laws of [STATE/COUNTRY], without regard
              to conflict-of-law rules.
            </>,
            <>
              <strong className="text-foreground">Effective date.</strong>{" "}
              October 6, 2026.
            </>,
          ]}
        />
        <LegalFlag>
          Confirm the correct data controller entity, registered address,
          governing law, and whether you need an EU/UK representative or a DPO.
          Have a licensed attorney review this policy before you publish or rely
          on it.
        </LegalFlag>
      </LegalSection>
    </LegalLayout>
  );
}