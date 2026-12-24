"use client";

import { motion } from "framer-motion";
import { Star, Quote, BadgeCheck } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Tenant in Mumbai",
    rating: 5,
    text: "Closed my lead in less than 2 days. Found a verified flatmate in Bandra without paying a single rupee as broker fee. Clean UI, fast matching.",
    verified: true,
  },
  {
    name: "Priya Malhotra",
    role: "Working Professional",
    rating: 4,
    text: "App bohot smooth chalta hai. Roommate compatibility filter kaafi useful hai - lifestyle and schedule match karke listings aati hain. Bas zero deposit feature jaldi aa jaye.",
    verified: true,
  },
  {
    name: "Aman Gupta",
    role: "Broker Partner",
    rating: 5,
    text: "CEO himself responded to my query at 11 PM and guided me through the onboarding. That's the kind of support no other platform gives. Built different.",
    verified: true,
  },
  {
    name: "Sneha Patel",
    role: "Student in Pune",
    rating: 4,
    text: "Waiting for zero deposit feature to fully drop. Right now the roommate search is excellent - found 3 matches in my budget within hours. In-app messaging is secure and smooth.",
    verified: true,
  },
  {
    name: "Karthik Venkatesh",
    role: "Software Engineer",
    rating: 5,
    text: "Support team ne literally 5 min mein respond kiya. Lead generate hua, broker se connect hua, deal close - all in one place. 10/10 would recommend.",
    verified: true,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i < rating
              ? "fill-primary-500 text-primary-500"
              : "fill-primary-200 text-primary-200"
          }`}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div className="glass-card rounded-3xl p-6 w-[320px] sm:w-[360px] flex-shrink-0 mx-3 select-none hover:border-primary-300 hover:shadow-lg hover:shadow-primary-500/10 transition-all">
      <div className="flex items-start gap-1 mb-3">
        <Quote className="w-5 h-5 text-primary-400/60 -mt-1" />
      </div>
      <p className="text-sm text-foreground/70 leading-relaxed mb-4">{t.text}</p>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-primary-300 flex items-center justify-center text-white text-sm font-bold">
          {t.name.split(" ").map((n) => n[0]).join("")}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-foreground truncate">{t.name}</span>
            {t.verified && <BadgeCheck className="w-3.5 h-3.5 text-primary-500 flex-shrink-0" />}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-foreground/50">{t.role}</span>
          </div>
        </div>
      </div>
      <div className="mt-3">
        <StarRating rating={t.rating} />
      </div>
    </div>
  );
}

export default function Testimonials() {
  const row1 = testimonials.slice(0, 3);
  const row2 = testimonials.slice(2, 5);

  return (
    <section id="reviews" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 radial-glow-sm" />

      <div className="relative max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6">
            <span className="text-xs font-medium text-foreground/80">Loved by Users</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            Real people. <span className="gradient-text">Real stories.</span>
          </h2>
          <p className="mt-6 text-lg text-foreground/60">
            From first-time renters to busy professionals - here's what the community is saying.
          </p>
        </motion.div>
      </div>

      {/* Row 1 - scrolls left */}
      <div className="relative mb-6">
        <div className="flex w-max animate-marquee-left">
          {[...row1, ...row1, ...row1].map((t, i) => (
            <TestimonialCard key={`r1-${i}`} t={t} />
          ))}
        </div>
      </div>

      {/* Row 2 - scrolls right */}
      <div className="relative">
        <div className="flex w-max animate-marquee-right">
          {[...row2, ...row2, ...row2].map((t, i) => (
            <TestimonialCard key={`r2-${i}`} t={t} />
          ))}
        </div>
      </div>

      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#faf8ff] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#faf8ff] to-transparent z-10 pointer-events-none" />
    </section>
  );
}
