import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Support",
  description: "Get help with ArcenPay billing, integrations, account access, and product questions.",
  path: "/support",
});

export default function SupportLayout({ children }: { children: React.ReactNode }) { return children; }
