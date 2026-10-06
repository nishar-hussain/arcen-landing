import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Join the Waitlist",
  description:
    "Request early access to ArcenPay. We are rolling out in stages — join the waitlist for direct onboarding support and priority access to the billing infrastructure for crypto products.",
  path: "/waitlist",
  noindex: true,
});

export default function WaitlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
