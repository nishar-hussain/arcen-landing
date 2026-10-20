import type { Metadata } from "next";

export const TWITTER_HANDLE = "@arcenpayhq";

export const OG_IMAGE = {
  url: "/arcenpay-og.png",
  width: 1200,
  height: 630,
  alt: "ArcenPay — The Protocol for On-Chain Subscriptions",
};

type PageMetadataInput = {
  title: Metadata["title"];
  description: string;
  path: string;
  noindex?: boolean;
};

/**
 * Builds complete page metadata so every route gets a consistent canonical URL,
 * Open Graph card, and Twitter card. Metadata objects are shallow-merged, so a
 * page-level `openGraph`/`twitter` replaces the root layout's — this helper
 * keeps shared fields (site name, locale, card type, image) intact everywhere.
 */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "ArcenPay",
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      images: [OG_IMAGE.url],
    },
  };
}
