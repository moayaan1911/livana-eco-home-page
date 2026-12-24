"use client";

import { motion } from "framer-motion";
import { Phone, Linkedin, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ContactCTA() {
  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass-strong rounded-[2rem] p-10 sm:p-12 text-center shadow-2xl shadow-primary-500/10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-4">
            <span className="text-xs font-medium text-foreground/80">Let&apos;s talk</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            Ready to <span className="gradient-text">lease with Livana</span>?
          </h2>
          <p className="mt-4 text-lg text-foreground/60 max-w-2xl mx-auto">
            Franchise expansion or a corporate office requirement, one team handles sourcing,
            verification, paperwork and handover.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+918828427307"
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-foreground text-background font-semibold hover:shadow-2xl hover:shadow-primary-500/30 transition-all"
            >
              <Phone className="w-4 h-4" />
              +91 88284 27307
            </a>
            <a
              href="https://www.linkedin.com/company/livana-eco/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl glass-strong text-foreground font-semibold hover:shadow-xl hover:shadow-primary-500/20 transition-all"
            >
              <Linkedin className="w-4 h-4 text-primary-500" />
              Livana Eco on LinkedIn
            </a>
            <Link
              href="/app"
              className="group flex items-center gap-2 text-primary-600 font-semibold hover:underline"
            >
              Explore the app
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
