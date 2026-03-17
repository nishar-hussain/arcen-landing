import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Waitlist | Arcen",
  description: "Join the Arcen waitlist for early access.",
};

export default function WaitlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
