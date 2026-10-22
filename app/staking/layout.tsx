import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Stake $ARCENPAY",
  description:
    "Choose a lock term for $ARCENPAY, preview your potential reward, and track the token market in real time.",
  path: "/staking",
});

export default function StakingLayout({ children }: { children: ReactNode }) {
  return children;
}
