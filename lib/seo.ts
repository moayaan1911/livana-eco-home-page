import type { Metadata } from "next";

export const SITE_URL = "https://livanaeco.vercel.app";

export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Livana Eco - India's Smartest Real Estate Ecosystem",
};

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
};

/**
 * Per-page metadata: canonical, Open Graph and Twitter cards.
 * Next.js replaces openGraph/twitter objects whole, so each page passes its own.
 */
export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      siteName: "Livana Eco",
      locale: "en_IN",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/twitter-image"],
    },
  };
}
