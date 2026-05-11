import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Join the Waitlist",
  description:
    "Request early access to ArcenPay. We are rolling out in stages — join the waitlist for direct onboarding support and priority access to the billing infrastructure for crypto products.",
  alternates: { canonical: "/waitlist" },
  openGraph: { url: "/waitlist" },
  robots: { index: false, follow: false },
};

export default function WaitlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
