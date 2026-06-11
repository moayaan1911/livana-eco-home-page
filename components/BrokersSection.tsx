"use client";

import { motion } from "framer-motion";
import { ListChecks, MessageSquare, Phone, BarChart3, BadgeCheck, Building2 } from "lucide-react";

const benefits = [
  {
    icon: ListChecks,
    title: "Free Property Listings",
    description: "Zero listing fees. List unlimited properties and reach thousands of verified tenants actively searching for their next home.",
    size: "big",
  },
  {
    icon: MessageSquare,
    title: "Direct Tenant Chat",
    description: "Skip the middleman. Chat in real-time.",
    size: "small",
  },
  {
    icon: Phone,
    title: "Instant Calls",
    description: "Convert inquiries into viewings faster.",
    size: "small",
  },
  {
    icon: BarChart3,
    title: "Premium Analytics",
    description: "Track views, inquiries, conversions.",
    size: "small",
  },
  {
    icon: BadgeCheck,
    title: "Verified Profiles",
    description: "Every tenant ID-verified.",
    size: "small",
  },
  {
    icon: Building2,
    title: "Unlimited Listings",
    description: "No caps, no hidden fees, just growth.",
    size: "small",
  },
];

export default function BrokersSection() {
  return (
    <section id="brokers" className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-50/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6">
            <span className="text-xs font-medium text-foreground/80">For Brokers & Landlords</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            More leads. <span className="gradient-text">More trust.</span> More deals.
          </h2>
          <p className="mt-6 text-lg text-foreground/60">
            The smarter platform built for modern brokers & landlords.
            No middlemen. No confusion. Just faster connections & smarter renting.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 md:auto-rows-[180px] gap-4">
          {benefits.map((b, i) => {
            const isBig = b.size === "big";
            const Icon = b.icon;
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ y: -4 }}
                className={`group relative glass-card rounded-3xl p-6 hover:bg-white hover:border-primary-300 hover:shadow-xl hover:shadow-primary-500/10 transition-all overflow-hidden ${
                  isBig ? "md:col-span-2 md:row-span-2 min-h-[300px] md:min-h-0" : ""
                }`}
              >
                {isBig ? (
                  <>
                    {/* Big card */}
                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-gradient-to-br from-primary-500/20 to-primary-300/20 rounded-full blur-3xl" />
                    <div className="relative h-full flex flex-col justify-between">
                      <div>
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/30 mb-4">
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-2">{b.title}</h3>
                        <p className="text-base text-foreground/60 leading-relaxed max-w-md">
                          {b.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 mt-4">
                        <span className="px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-semibold">
                          $0/month
                        </span>
                        <span className="px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold">
                          Unlimited
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Small card */}
                    <div className="flex items-start gap-3 h-full">
                      <div className="shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-primary-100 to-primary-200 border border-primary-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5 text-primary-600" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-foreground mb-1 leading-tight">
                          {b.title}
                        </h3>
                        <p className="text-sm text-foreground/60 leading-relaxed">
                          {b.description}
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
