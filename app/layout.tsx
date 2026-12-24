import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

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
  colorScheme: "light",
};

// ============================================================
// COMPREHENSIVE SEO + GEO + AI METADATA
// ============================================================
export const metadata: Metadata = {
  // --- CORE SEO ---
  title: {
    default: "Livana Eco - India's Smartest Real Estate Ecosystem",
    template: "%s | Livana Eco",
  },
  description:
    "Livana Eco is a technology-enabled rental platform for franchise companies and corporate organisations - pre-vetted tenants, compliant lease documentation, property management and rental finance across Mumbai and Gujarat.",
  applicationName: "Livana Eco",
  manifest: "/manifest.json",
  keywords: [
    "franchise leasing Mumbai",
    "franchise expansion India",
    "corporate office leasing Mumbai",
    "commercial office space Mumbai",
    "corporate leasing Gujarat",
    "retail space leasing Gujarat",
    "rental platform for franchises",
    "tenant sourcing and verification",
    "property management Mumbai",
    "lease documentation India",
    "zero deposit rental finance",
    "verified tenants India",
    "real estate ecosystem India",
    "office space Vapi",
    "Livana Eco",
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
    title: "Livana Eco - India's Smartest Real Estate Ecosystem",
    description:
      "Rental platform for franchise companies and corporate offices - verified tenants, compliant leases and property management across Mumbai and Gujarat.",
    url: "https://livanaeco.vercel.app",
    siteName: "Livana Eco",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Livana Eco - India's Smartest Real Estate Ecosystem",
      },
    ],
  },

  // --- TWITTER / X CARDS ---
  twitter: {
    card: "summary_large_image",
    title: "Livana Eco - India's Smartest Real Estate Ecosystem",
    description:
      "Rental platform for franchise companies and corporate offices - verified tenants, compliant leases, Mumbai and Gujarat.",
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
      { url: "/icon.webp", type: "image/webp", sizes: "480x480" },
    ],
    apple: [
      { url: "/icon.png", type: "image/png", sizes: "480x480" },
    ],
    shortcut: ["/icon.webp"],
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
          width: 480,
          height: 480,
        },
        sameAs: [
          "https://apps.apple.com/us/app/livana-eco/id6742744565",
          "https://play.google.com/store/apps/details?id=com.LiveInBuddy.livein",
          "https://www.linkedin.com/company/livana-eco/",
          "https://www.instagram.com/livanaeco/",
        ],
        description:
          "Technology-enabled rental platform for franchise companies and corporate organisations - verified tenants, compliant lease documentation and property management across Mumbai and Gujarat.",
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
        name: "Livana Eco - India's Smartest Real Estate Ecosystem",
        description:
          "Rental platform for franchise companies and corporate offices: tenant sourcing, property management, lease documentation and rental finance in Mumbai and Gujarat.",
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
        name: "Property Rental and Lease Management Service",
        serviceType: "Tenant sourcing, lease documentation, property management and rental finance for franchises and corporates",
        provider: {
          "@id": "https://livanaeco.vercel.app/#organization",
        },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        audience: {
          "@type": "Audience",
          audienceType: "Franchise companies, corporate offices, landlords and tenants",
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
    <html lang="en-IN" className={inter.variable}>
      <head>
        <StructuredData />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
