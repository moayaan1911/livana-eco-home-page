import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Terms and Conditions for Livana Eco - the rules and guidelines for using India's smartest real estate ecosystem.",
  path: "/terms",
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
        name: "Terms & Conditions",
        item: "https://livanaeco.vercel.app/terms",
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

export default function TermsPage() {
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
          Terms & <span className="gradient-text">Conditions</span>
        </h1>
        <p className="text-sm text-foreground/50 mb-10">Last updated: July 6, 2026</p>

        <div className="space-y-8 text-foreground/70 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the Livana Eco mobile application and website (collectively, the &quot;Platform&quot;), you agree to be bound by these Terms & Conditions (&quot;Terms&quot;). If you do not agree, please do not use the Platform. These Terms constitute a legally binding agreement between you (&quot;User&quot; or &quot;You&quot;) and Livana Eco (&quot;Company&quot;, &quot;We&quot;, &quot;Us&quot;, or &quot;Our&quot;).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">2. Eligibility</h2>
            <p className="mb-2">By using the Platform, you represent and warrant that:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>You are at least 18 years of age</li>
              <li>You are a resident of India or authorized to use rental services in India</li>
              <li>All information provided during registration is accurate and complete</li>
              <li>You have the legal capacity to enter into binding contracts</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">3. User Accounts</h2>
            <p className="mb-2">
              You are responsible for maintaining the confidentiality of your account credentials. You agree to:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Provide accurate and complete registration information</li>
              <li>Keep your account password secure and confidential</li>
              <li>Notify us immediately of any unauthorized use of your account</li>
              <li>Not create multiple accounts or impersonate others</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">4. Platform Usage</h2>
            <p className="mb-2">Livana Eco provides a platform for:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Listing and discovering rental properties</li>
              <li>Connecting tenants with compatible roommates through the Vibe feature and roommate matching</li>
              <li>Facilitating communication between tenants, landlords, and property brokers</li>
              <li>Showcasing verified rental listings</li>
            </ul>
            <p className="mt-3">
              We act as an intermediary platform and are not a party to any rental agreements made between users. All rental terms, deposits, and agreements are solely between the involved parties.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">5. Vibe Feature & User Conduct</h2>
            <p className="mb-2">
              The Vibe feature allows users to express interest in living together. By using this feature:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>You agree to interact respectfully with other users</li>
              <li>Harassment, abusive language, or inappropriate behavior is strictly prohibited</li>
              <li>You consent to sharing your basic profile information with matched users</li>
              <li>A mutual Vibe does not constitute a binding commitment to live together</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">6. Listing Verification & Content</h2>
            <p className="mb-2">
              While we strive to verify listings, we make no guarantees regarding the accuracy of property information. Property owners and brokers are responsible for:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Ensuring all property details are accurate and up-to-date</li>
              <li>Obtaining necessary approvals and permissions to list the property</li>
              <li>Complying with all applicable laws and regulations</li>
              <li>Responding to tenant inquiries in a timely manner</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">7. Prohibited Activities</h2>
            <p className="mb-2">You agree not to:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Use the Platform for any illegal or unauthorized purpose</li>
              <li>Post fake, misleading, or fraudulent listings</li>
              <li>Scrape, copy, or reproduce Platform content without authorization</li>
              <li>Interfere with the security or functionality of the Platform</li>
              <li>Solicit other users for purposes unrelated to rental housing</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">8. Intellectual Property</h2>
            <p>
              All content, trademarks, logos, and intellectual property on the Platform are owned by Livana Eco or its licensors. You may not reproduce, distribute, modify, or create derivative works without our prior written consent.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">9. Limitation of Liability</h2>
            <p>
              Livana Eco shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the Platform. We do not guarantee that the Platform will be uninterrupted, secure, or error-free. Our total liability shall not exceed the amount paid by you, if any, to use the Platform.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">10. Termination</h2>
            <p>
              We reserve the right to suspend or terminate your access to the Platform at any time, without notice, for violating these Terms or for any other reason at our sole discretion. Upon termination, your right to use the Platform will immediately cease.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">11. Changes to Terms</h2>
            <p>
              We may update these Terms from time to time. We will notify users of any material changes via the Platform or by other communication means. Continued use of the Platform after changes constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">12. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts in Delhi, India.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">13. Contact Us</h2>
            <p>
              For any questions regarding these Terms, you can reach us via WhatsApp at{" "}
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
