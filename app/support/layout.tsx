import type { Metadata } from "next";
export const metadata: Metadata = { title: "Support", description: "Get help with ArcenPay billing, integrations, account access, and product questions.", alternates: { canonical: "/support" }, openGraph: { url: "/support" } };
export default function SupportLayout({ children }: { children: React.ReactNode }) { return children; }
