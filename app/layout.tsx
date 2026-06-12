import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// ============================================================
// VIEWPORT CONFIG (Next.js 14 - replaces deprecated metadata.viewport)
// ============================================================
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  colorScheme: "dark light",
};

// ============================================================
// COMPREHENSIVE SEO + GEO + AI METADATA
// ============================================================
export const metadata: Metadata = {
  // --- CORE SEO ---
  title: {
    default: "Livana Eco - India's Smartest Rental Ecosystem",
    template: "%s | Livana Eco",
  },
  description:
    "Transform the way India rents. Find shared accommodations, compatible roommates, and verified listings. 65M+ tenants trust Livana Eco for rentals, roommates, and broker connections.",
  applicationName: "Livana Eco",
  manifest: "/manifest.json",
  keywords: [
    "rental app India",
    "find roommates",
    "shared accommodation",
    "room rental",
    "flatmates",
    "rental listings",
    "property brokers",
    "tenant platform",
    "India housing",
    "rent without deposit",
    "verified listings",
    "rental ecosystem",
    "rental app Delhi",
    "rental app Mumbai",
    "rental app Bangalore",
    "PG roommate app India",
    "flatmate finder India",
    "verified rental listings India",
    "broker rental app India",
  ],
  authors: [{ name: "Livana Eco Team" }],
  creator: "Livana Eco",
  publisher: "Livana Eco",
  category: "Real Estate & Housing",

  // --- METADATA BASE (resolves all relative URLs) ---
  metadataBase: new URL("https://livanaeco.vercel.app"),

  // --- CANONICAL & ALTERNATES ---
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
    },
  },

  // --- OPEN GRAPH (Facebook, LinkedIn, WhatsApp, etc.) ---
  openGraph: {
    title: "Livana Eco - India's Smartest Rental Ecosystem",
    description:
      "Find shared accommodations, compatible roommates, and verified listings. 65M+ tenants trust Livana.",
    url: "https://livanaeco.vercel.app",
    siteName: "Livana Eco",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Livana Eco - India's Smartest Rental Ecosystem",
      },
    ],
  },

  // --- TWITTER / X CARDS ---
  twitter: {
    card: "summary_large_image",
    title: "Livana Eco - India's Smartest Rental Ecosystem",
    description:
      "Find shared accommodations, compatible roommates, and verified listings.",
    site: "@livanaeco",
    creator: "@livanaeco",
    images: ["/twitter-image"],
  },

  // --- ROBOTS (controls search engine + AI crawlers) ---
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // --- ICONS (favicon, apple-touch-icon, etc.) ---
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/icon.png"],
  },

  // --- APP & PWA ---
  appleWebApp: {
    title: "Livana Eco",
    statusBarStyle: "black-translucent",
    capable: true,
  },
  appLinks: {
    ios: {
      url: "https://apps.apple.com/us/app/livana-eco/id6742744565",
      app_store_id: "6742744565",
    },
    android: {
      package: "com.LiveInBuddy.livein",
      app_name: "Livana Eco",
    },
    web: {
      url: "https://livanaeco.vercel.app",
      should_fallback: true,
    },
  },

  // --- FORMAT DETECTION ---
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  // --- OTHER META ---
  other: {
    "msapplication-TileColor": "#8D51FF",
    "msapplication-TileImage": "/icon.png",
    "msapplication-config": "none",
  },
};

// ============================================================
// JSON-LD STRUCTURED DATA (GEO + AI CRITICAL)
// ============================================================
function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://livanaeco.vercel.app/#organization",
        name: "Livana Eco",
        url: "https://livanaeco.vercel.app",
        logo: {
          "@type": "ImageObject",
          url: "https://livanaeco.vercel.app/icon.png",
          width: 512,
          height: 512,
        },
        sameAs: [
          "https://apps.apple.com/us/app/livana-eco/id6742744565",
          "https://play.google.com/store/apps/details?id=com.LiveInBuddy.livein",
          "https://www.linkedin.com/company/livana-eco/",
        ],
        description:
          "India's smartest rental ecosystem connecting tenants, landlords, and brokers.",
        brand: {
          "@type": "Brand",
          name: "Livana Eco",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://livanaeco.vercel.app/#website",
        url: "https://livanaeco.vercel.app",
        name: "Livana Eco",
        publisher: {
          "@id": "https://livanaeco.vercel.app/#organization",
        },
      },
      {
        "@type": "WebPage",
        "@id": "https://livanaeco.vercel.app/#webpage",
        url: "https://livanaeco.vercel.app",
        name: "Livana Eco - India's Smartest Rental Ecosystem",
        description:
          "Find shared accommodations, compatible roommates, and verified rental listings across India.",
        isPartOf: {
          "@id": "https://livanaeco.vercel.app/#website",
        },
        about: {
          "@id": "https://livanaeco.vercel.app/#organization",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "Service",
        "@id": "https://livanaeco.vercel.app/#rental-service",
        name: "Rental Housing Discovery Service",
        serviceType: "Real estate rental listings and roommate matching",
        provider: {
          "@id": "https://livanaeco.vercel.app/#organization",
        },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        audience: {
          "@type": "Audience",
          audienceType: "Tenants, roommates, landlords, and property brokers",
        },
      },
      {
        "@type": "SoftwareApplication",
        name: "Livana Eco",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "iOS, Android",
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        audience: {
          "@type": "Audience",
          audienceType: "Tenants, roommates, landlords, and property brokers in India",
        },
        featureList: [
          "Verified rental listings",
          "Roommate and flatmate discovery",
          "Property broker connections",
          "Shared accommodation search",
        ],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
        downloadUrl: [
          "https://apps.apple.com/us/app/livana-eco/id6742744565",
          "https://play.google.com/store/apps/details?id=com.LiveInBuddy.livein",
        ],
        screenshot: [
          "https://livanaeco.vercel.app/screenshot-1.webp",
          "https://livanaeco.vercel.app/screenshot-2.webp",
          "https://livanaeco.vercel.app/screenshot-3.webp",
          "https://livanaeco.vercel.app/screenshot-4.webp",
        ],
        description:
          "The all-in-one platform connecting tenants with verified listings, compatible roommates, and trusted brokers.",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <StructuredData />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
