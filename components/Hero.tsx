"use client";

import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Building2, FileCheck2, Sparkles, Wallet } from "lucide-react";
import Link from "next/link";

const pipeline = [
  { icon: BadgeCheck, label: "Tenant sourcing & matching", value: "Verified" },
  { icon: Building2, label: "Property management", value: "End-to-end" },
  { icon: FileCheck2, label: "Lease documentation", value: "Compliant" },
  { icon: Wallet, label: "Rental finance", value: "Zero-deposit, soon" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-16">
      {/* Background effects - light mode */}
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] radial-glow" />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-500/15 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary-300/30 rounded-full blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary-500" />
            <span className="text-xs font-medium text-foreground/80">
              India&apos;s Smartest Real Estate Ecosystem
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-foreground"
          >
            Spaces that work.
            <br />
            Leases that <span className="gradient-text">close.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="group flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-foreground text-background font-semibold hover:shadow-2xl hover:shadow-primary-500/30 transition-all"
            >
              Partner with us
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              href="/app"
              className="group flex items-center gap-2 px-6 py-3.5 rounded-2xl glass-strong text-foreground font-semibold hover:shadow-xl hover:shadow-primary-500/20 transition-all"
            >
              Check out our app
              <ArrowRight className="w-4 h-4 text-primary-500 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-foreground/70"
          >
            <span>
              <span className="text-foreground font-bold">19+</span> franchise &amp; corporate brands
            </span>
            <div className="w-px h-4 bg-foreground/20" />
            <span>
              <span className="text-foreground font-bold">Mumbai</span> &amp; <span className="text-foreground font-bold">Gujarat</span>
            </span>
            <div className="w-px h-4 bg-foreground/20" />
            <span>
              <span className="text-foreground font-bold">Verified</span> tenants only
            </span>
          </motion.div>
        </div>

        {/* Right - lease pipeline card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <div className="glass-strong rounded-[2rem] p-7 shadow-2xl shadow-primary-500/10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-xs uppercase tracking-wider text-foreground/50">Lease pipeline</div>
                <div className="text-lg font-bold text-foreground">One team, every step</div>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-primary-100 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-primary-500" />
              </div>
            </div>

            <div className="space-y-3">
              {pipeline.map((p, i) => (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.12 }}
                  className="flex items-center gap-4 rounded-2xl bg-white/70 border border-primary-100 px-4 py-3.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
                    <p.icon className="w-5 h-5 text-primary-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-foreground">{p.label}</div>
                  </div>
                  <div className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary-100 text-primary-600 whitespace-nowrap">
                    {p.value}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
