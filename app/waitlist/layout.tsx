import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Waitlist | ArcenPay",
  description: "Request early access to ArcenPay for wallet-native billing, agent payments, and on-chain payment infrastructure.",
};

export default function WaitlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
