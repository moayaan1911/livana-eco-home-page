import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, MessageCircle, Linkedin } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Support",
  description: "Get support for Livana Eco. Contact us via WhatsApp or LinkedIn.",
  path: "/support",
});

const WHATSAPP_NUMBER = "918828427307";
const PREBUILT_MESSAGE = "Hi Livana Eco team, I need help with your app. My issue is: ";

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
        name: "Support",
        item: "https://livanaeco.vercel.app/support",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\u003c"),
      }}
    />
  );
}

export default function SupportPage() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PREBUILT_MESSAGE)}`;

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <BreadcrumbStructuredData />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-primary transition mb-8 lg:mb-12"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">
          {/* Left - Animated Illustration */}
          <div className="relative flex items-center justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-[360px] h-auto aspect-square sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Floating blobs */}
              <div className="absolute inset-0 animate-pulse">
                <div className="absolute top-8 left-8 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
                <div className="absolute bottom-12 right-12 w-40 h-40 bg-primary/15 rounded-full blur-3xl" />
              </div>

              {/* SVG Support Agent */}
              <svg
                viewBox="0 0 400 400"
                className="relative z-10 w-full h-full drop-shadow-2xl"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Headphones */}
                <path
                  d="M120 180 Q120 80 200 80 Q280 80 280 180"
                  stroke="#8D51FF"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                />
                <rect x="100" y="160" width="32" height="48" rx="8" fill="#8D51FF" opacity="0.9" />
                <rect x="268" y="160" width="32" height="48" rx="8" fill="#8D51FF" opacity="0.9" />

                {/* Face */}
                <circle cx="200" cy="200" r="70" fill="#f5f0ff" stroke="#e0d4ff" strokeWidth="2" />
                {/* Eyes */}
                <circle cx="175" cy="195" r="8" fill="#0a0a0a" />
                <circle cx="225" cy="195" r="8" fill="#0a0a0a" />
                {/* Smile */}
                <path
                  d="M175 220 Q200 245 225 220"
                  stroke="#8D51FF"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />
                {/* Headset mic */}
                <path
                  d="M260 200 Q260 250 230 260"
                  stroke="#8D51FF"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />
                <circle cx="225" cy="265" r="8" fill="#8D51FF" />

                {/* Body */}
                <path
                  d="M130 280 Q130 350 200 350 Q270 350 270 280"
                  fill="#8D51FF"
                  opacity="0.1"
                />
                <path
                  d="M140 270 L140 340 Q200 370 260 340 L260 270"
                  fill="none"
                  stroke="#8D51FF"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Floating chat bubbles */}
                <g className="animate-bounce" style={{ animationDuration: "3s" }}>
                  <rect x="300" y="120" width="60" height="32" rx="16" fill="#8D51FF" opacity="0.15" />
                  <circle cx="320" y="136" r="4" fill="#8D51FF" opacity="0.5" />
                  <circle cx="332" y="136" r="4" fill="#8D51FF" opacity="0.5" />
                  <circle cx="344" y="136" r="4" fill="#8D51FF" opacity="0.5" />
                </g>
                <g className="animate-bounce" style={{ animationDuration: "4s", animationDelay: "1s" }}>
                  <rect x="40" y="140" width="48" height="28" rx="14" fill="#8D51FF" opacity="0.12" />
                  <circle cx="56" y="154" r="3" fill="#8D51FF" opacity="0.4" />
                  <circle cx="66" y="154" r="3" fill="#8D51FF" opacity="0.4" />
                </g>
                <g className="animate-bounce" style={{ animationDuration: "3.5s", animationDelay: "0.5s" }}>
                  <rect x="320" y="240" width="52" height="28" rx="14" fill="#8D51FF" opacity="0.1" />
                  <circle cx="336" y="254" r="3" fill="#8D51FF" opacity="0.3" />
                  <circle cx="346" y="254" r="3" fill="#8D51FF" opacity="0.3" />
                  <circle cx="356" y="254" r="3" fill="#8D51FF" opacity="0.3" />
                </g>

                {/* Stars / sparkles */}
                <g className="animate-pulse">
                  <path d="M60 100 L62 106 L68 108 L62 110 L60 116 L58 110 L52 108 L58 106 Z" fill="#8D51FF" opacity="0.4" />
                  <path d="M340 80 L342 86 L348 88 L342 90 L340 96 L338 90 L332 88 L338 86 Z" fill="#8D51FF" opacity="0.3" />
                </g>
              </svg>

              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full border border-primary/20 animate-pulse" style={{ animationDuration: "3s" }} />
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight mb-4 sm:mb-6">
              We are here
              <br />
              <span className="gradient-text">for you.</span>
            </h1>
            <p className="text-base sm:text-lg text-foreground/60 mb-8 sm:mb-10 max-w-md">
              Got a question, bug, or just want to say hi? Drop us a message on WhatsApp or connect with us on LinkedIn.
            </p>

            {/* WhatsApp Card */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 glass-strong rounded-2xl p-5 sm:p-6 mb-4 sm:mb-5 hover:shadow-xl hover:shadow-[#25D366]/20 transition-all border border-transparent hover:border-[#25D366]/30"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#25D366]/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-[#25D366]" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-0.5">WhatsApp</h3>
                <p className="text-sm text-foreground/50">+91 88284 27307</p>
                <p className="text-xs text-foreground/40 mt-1">Pre-filled message template ready</p>
              </div>
              <ChevronLeft className="hidden sm:block w-5 h-5 text-foreground/20 rotate-180 group-hover:text-[#25D366] transition" />
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/company/livana-eco/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 glass-strong rounded-2xl p-5 sm:p-6 hover:shadow-xl hover:shadow-[#0A66C2]/20 transition-all border border-transparent hover:border-[#0A66C2]/30"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0A66C2]/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                <Linkedin className="w-6 h-6 sm:w-7 sm:h-7 text-[#0A66C2]" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-0.5">LinkedIn</h3>
                <p className="text-sm text-foreground/50 truncate">linkedin.com/company/livana-eco</p>
                <p className="text-xs text-foreground/40 mt-1">Follow us for updates</p>
              </div>
              <ChevronLeft className="hidden sm:block w-5 h-5 text-foreground/20 rotate-180 group-hover:text-[#0A66C2] transition" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
