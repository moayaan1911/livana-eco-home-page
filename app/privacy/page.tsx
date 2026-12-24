import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Privacy Policy for Livana Eco - how we collect, use, and protect your data.",
  path: "/privacy",
});

function BreadcrumbStructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://livanaeco.vercel.app",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Privacy Policy",
        item: "https://livanaeco.vercel.app/privacy",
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

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbStructuredData />
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-primary transition mb-8"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <h1 className="text-4xl font-black tracking-tight mb-6">
          Privacy <span className="gradient-text">Policy</span>
        </h1>
        <p className="text-sm text-foreground/50 mb-10">Last updated: June 11, 2026</p>

        <div className="space-y-8 text-foreground/70 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">1. Information We Collect</h2>
            <p className="mb-2">
              Livana Eco collects information you provide directly to us, including:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Name, phone number, and email address</li>
              <li>Rental preferences and budget details</li>
              <li>Property listing details (for owners/brokers)</li>
              <li>KYC documents for verification purposes</li>
              <li>Chat messages between users</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">2. How We Use Your Information</h2>
            <p className="mb-2">We use your data to:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Match you with relevant listings and roommates</li>
              <li>Verify listings and prevent fraud</li>
              <li>Facilitate communication between tenants and brokers</li>
              <li>Improve our app features and user experience</li>
              <li>Send important updates and notifications</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">3. Data Sharing</h2>
            <p>
              We do not sell your personal data. We only share information with:
              (a) other users when you choose to connect (e.g., contact a broker or roommate),
              (b) service providers who help us operate the app, and
              (c) when required by law or to protect rights and safety.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">4. Data Security</h2>
            <p>
              We use industry-standard encryption and security practices to protect your data.
              All sensitive documents are stored securely and access is restricted to authorized personnel only.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">5. Your Rights</h2>
            <p className="mb-2">You have the right to:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Access and review your personal data</li>
              <li>Request corrections or updates</li>
              <li>Request deletion of your account and data</li>
              <li>Opt out of marketing communications</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">6. Contact Us</h2>
            <p>
              For privacy-related questions or data requests, contact us via WhatsApp at{" "}
              <a
                href="https://wa.me/918828427307"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                +91 88284 27307
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
