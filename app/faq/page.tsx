import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, MessageCircle } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers about Livana Eco - rental services for franchise companies and corporate offices, plus the tenant app for verified listings, roommates and brokers.",
  path: "/faq",
});

const faqs = [
  {
    question: "What is Livana Eco?",
    answer:
      "Livana Eco is India's smartest rental ecosystem that connects tenants with verified listings, compatible roommates, and trusted property brokers - all in one app.",
  },
  {
    question: "Is Livana Eco free to use?",
    answer:
      "Yes, Livana Eco is completely free for tenants. We do not charge tenants for browsing listings, contacting roommates, or connecting with brokers.",
  },
  {
    question: "How do you verify listings?",
    answer:
      "Every listing goes through a multi-step verification process including document verification, owner KYC, and on-ground checks where applicable. Only verified listings go live.",
  },
  {
    question: "Can I find roommates on Livana Eco?",
    answer:
      "Absolutely. Our roommate matching algorithm helps you find compatible flatmates based on lifestyle, preferences, and budget.",
  },
  {
    question: "What is the Vibe feature?",
    answer:
      "Vibe is a unique Livana Eco feature that lets you send a spark to someone interesting - usually the opposite gender - in a fun, flirty way. It means you are open to living together. No awkward messages, just a simple Vibe. If they Vibe back, it's a mutual match and you can take it forward. It's all about positive vibes and finding someone you genuinely connect with.",
  },
  {
    question: "Do I need to pay a deposit?",
    answer:
      "Deposit terms are decided by the landlord/broker. Livana Eco promotes zero-deposit options wherever available, but it depends on the individual listing.",
  },
  {
    question: "Is Livana Eco available in my city?",
    answer:
      "We are currently live in major Indian metros and rapidly expanding to Tier-2 and Tier-3 cities. Download the app to check availability in your location.",
  },
  {
    question: "How can I list my property?",
    answer:
      "Property owners and brokers can list properties directly from the app. Tap the 'List Property' button, fill in the details, and get verified to go live.",
  },
  {
    question: "How do I contact support?",
    answer:
      "You can reach our support team via WhatsApp for instant help. Tap the Support button in the app or visit the Support page on our website.",
  },
];

function FAQStructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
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
        name: "FAQ",
        item: "https://livanaeco.vercel.app/faq",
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

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-background">
      <FAQStructuredData />
      <BreadcrumbStructuredData />
      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-primary transition mb-8"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <h1 className="text-4xl font-black tracking-tight mb-4">
          Frequently Asked <span className="gradient-text">Questions</span>
        </h1>
        <p className="text-foreground/60 mb-12">
          Everything you need to know about Livana Eco.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="glass-strong rounded-2xl p-6 hover:shadow-lg hover:shadow-primary-500/10 transition"
            >
              <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>

        {/* Support CTA */}
        <div className="mt-12 glass-strong rounded-2xl p-6 text-center">
          <p className="text-foreground/60 mb-4">Still have questions?</p>
          <a
            href="https://wa.me/918828427307?text=Hi%20Livana%20Eco%20team,%20I%20have%20a%20question%20about%20your%20app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] text-white font-semibold hover:shadow-lg hover:shadow-[#25D366]/30 transition"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
