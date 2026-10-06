import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/legal-layout";
import { LegalList, LegalSection } from "@/components/legal/legal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the ArcenPay billing and entitlement platform.",
  alternates: { canonical: "/terms" },
  openGraph: { url: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" lastUpdated="October 6, 2026">
      <p className="text-muted-foreground leading-relaxed">These Terms of Service ("Terms") govern your access to and use of ArcenPay&apos;s websites, dashboard, applications, APIs, SDKs, embeddable components, documentation, plugins, and related services (the "Service"). The Service includes catalog and plan management, subscription and usage-based billing, entitlements and feature flags, invoices, payment links, and agent and machine-payment features. By using the Service, you agree to these Terms and our <a href="/privacy" className="underline hover:text-foreground">Privacy Policy</a>. If you use the Service for an organization, you represent that you are authorized to bind it.</p>

      <LegalSection id="access" n="1" title="Access and Accounts">
        <LegalList items={[
          "You must be at least 16 years old and legally able to enter into these Terms.",
          "You must provide accurate information, protect your credentials and wallets, and promptly notify us of unauthorized access.",
          "You are responsible for activity under your account and for authorized users in your workspace.",
          "We grant you a limited, revocable, non-exclusive, non-transferable right to use the Service in accordance with these Terms.",
        ]} />
      </LegalSection>

      <LegalSection id="wallet" n="2" title="Wallets and On-Chain Accounts">
        <p>Parts of the Service link to wallets you control on supported networks. You are solely responsible for the security of your wallets, keys, and seed phrases and for every transaction signed from them. ArcenPay does not store or control your private keys or seed phrases and cannot recover, freeze, or reverse on-chain assets or transactions.</p>
      </LegalSection>

      <LegalSection id="payments" n="3" title="Plans, Fees, Payments, and Taxes">
        <p>Paid plans, pricing, billing intervals, and included features are presented before purchase. Plans may combine a recurring platform fee with a transaction fee on payments processed through the Service. Subscriptions renew automatically at the end of each billing interval until cancelled. You can cancel through the applicable purchase or account-management flow; cancellation stops future renewals and does not retroactively refund the current period except where required by law or expressly stated in a plan or order form.</p>
        <p>Blockchain payments are non-custodial and commonly irreversible. You are responsible for wallet security, network fees, and taxes arising from your use of the Service. Except as required by law or expressly stated otherwise, fees are non-refundable and no credits are provided for partial periods or unused time. Where you bill your own end customers, you are responsible for the accuracy of their invoices, the taxes they owe, and any refunds you issue.</p>
      </LegalSection>

      <LegalSection id="non-custodial" n="4" title="Non-Custodial Nature">
        <p>ArcenPay does not take custody of your or your customers&apos; digital assets and does not control subscriber wallets. On-chain transactions settle directly between the parties on the relevant network and cannot be reversed by ArcenPay. We may operate relayer or fee-collection components that pay network fees or collect platform fees; these components do not give ArcenPay spending authority over your or your customers&apos; funds.</p>
      </LegalSection>

      <LegalSection id="plugin" n="5" title="ArcenPay Plugin and MCP Connections">
        <p>The ArcenPay plugin for AI assistants such as ChatGPT and Codex, and our Model Context Protocol (MCP) connections, provide read-only access to information you are already entitled to view in your ArcenPay dashboard. They do not create, modify, cancel, or move anything. You must use them only with accounts and organizations you are authorized to access and must not use them to access another organization&apos;s data.</p>
        <p>These connections are provided "as is" and may be changed or withdrawn at any time. Your use of an AI assistant is also governed by that provider&apos;s terms. ArcenPay is not affiliated with or endorsed by any AI assistant provider. Nothing provided through these connections is financial, legal, or tax advice. You may revoke the connection at any time.</p>
      </LegalSection>

      <LegalSection id="acceptable-use" n="6" title="Acceptable Use">
        <p>You may not use the Service to violate law or others&apos; rights; send spam; commit fraud; compromise security; bypass access, payment, or rate controls; scrape or reverse engineer the Service except where law prohibits that restriction; or use agents to make unauthorized, unlawful, or harmful payments, or to circumvent budgets, mandates, or spend limits. We may suspend or terminate access for violations, security risk, or legal reasons.</p>
      </LegalSection>

      <LegalSection id="content" n="7" title="Your Content and Intellectual Property">
        <p>You retain ownership of content and data you submit. You grant ArcenPay a worldwide, non-exclusive, royalty-free license to host, process, transmit, and display it solely to operate, secure, support, and improve the Service and comply with law. You represent that you have the rights needed to provide that content.</p>
        <p>ArcenPay and its licensors own the Service, documentation, designs, and related intellectual property. Except for the limited right granted in these Terms, all rights are reserved.</p>
      </LegalSection>

      <LegalSection id="ai" n="8" title="AI Features and Agents">
        <p>AI-enabled features and agent outputs may be inaccurate, incomplete, or unsuitable for your use. Verify outputs before relying on them and do not use them as the sole basis for legal, financial, medical, employment, housing, or other regulated decisions. You are responsible for every agent you authorize, including its budgets, mandates, and payments.</p>
        <p>Where the Service uses an AI system, you are interacting with an automated system, not a human. The Service&apos;s AI features do not provide financial, legal, tax, accounting, or investment advice.</p>
      </LegalSection>

      <LegalSection id="third-parties" n="9" title="Third-Party Services">
        <p>The Service may integrate with third-party networks, wallets, RPC providers, payment providers, AI assistants, and tools. Their availability, security, and terms are outside ArcenPay&apos;s control, and your use of them is governed by their own agreements.</p>
      </LegalSection>

      <LegalSection id="disclaimers" n="10" title="Disclaimers and Limitation of Liability">
        <p className="font-semibold text-foreground uppercase tracking-wide text-sm">THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE." TO THE FULLEST EXTENT PERMITTED BY LAW, ARCENPAY DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.</p>
        <p className="font-semibold text-foreground uppercase tracking-wide text-sm">TO THE FULLEST EXTENT PERMITTED BY LAW, ARCENPAY&apos;S TOTAL LIABILITY ARISING FROM OR RELATING TO THE SERVICE WILL NOT EXCEED THE GREATER OF THE FEES YOU PAID TO ARCENPAY IN THE 12 MONTHS BEFORE THE EVENT GIVING RISE TO LIABILITY OR USD 100. ARCENPAY IS NOT LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR LOST PROFITS, REVENUE, DATA, OR GOODWILL.</p>
      </LegalSection>

      <LegalSection id="changes" n="11" title="Changes, Termination, and Contact">
        <p>We may update these Terms or the Service. For material changes, we will provide reasonable notice where required. You may stop using the Service at any time. We may suspend or terminate access as described in these Terms. Provisions that should survive termination, including payment, ownership, disclaimer, and liability provisions, will survive.</p>
        <p>Questions about these Terms can be sent to <a href="mailto:support@arcenpay.com" className="underline hover:text-foreground">support@arcenpay.com</a>. General business inquiries can be sent to <a href="mailto:hello@arcenpay.com" className="underline hover:text-foreground">hello@arcenpay.com</a>.</p>
      </LegalSection>
    </LegalLayout>
  );
}
