"use client";

import { motion } from "framer-motion";
import { Sparkles, Star } from "lucide-react";
import PhoneMockup from "./PhoneMockup";

const YT_VIDEO_ID = "yRr0-9co2mI";
const YT_EMBED = `https://www.youtube.com/embed/${YT_VIDEO_ID}?autoplay=1&mute=0&loop=1&playlist=${YT_VIDEO_ID}&playsinline=1&controls=1&rel=0&modestbranding=1&enablejsapi=1`;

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
            <span className="text-xs font-medium text-foreground/80">India's Smartest Rental Ecosystem</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-foreground"
          >
            Rent smarter.<br />
            Live <span className="gradient-text">better.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-foreground/60 max-w-xl leading-relaxed"
          >
            The all-in-one platform connecting 65M+ tenants with verified listings,
            compatible roommates, and trusted brokers. No deposits drama. No broker confusion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="https://apps.apple.com/us/app/livana-eco/id6742744565"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-foreground text-background font-semibold hover:shadow-2xl hover:shadow-primary-500/30 transition-all"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              <div className="text-left">
                <div className="text-[10px] uppercase opacity-60">Download on</div>
                <div className="text-sm -mt-0.5">App Store</div>
              </div>
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.LiveInBuddy.livein&pcampaignid=web_share"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-6 py-3.5 rounded-2xl glass-strong text-foreground font-semibold hover:shadow-xl hover:shadow-primary-500/20 transition-all"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-1.383l2.834 1.64a1 1 0 010 1.712l-2.834 1.64-2.536-2.536 2.536-2.456zM5.864 2.658L16.802 8.99l-2.302 2.302L5.864 2.658z"/>
              </svg>
              <div className="text-left">
                <div className="text-[10px] uppercase opacity-60">Get it on</div>
                <div className="text-sm -mt-0.5">Google Play</div>
              </div>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex items-center gap-6"
          >
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary-500 text-primary-500" />
              ))}
              <span className="ml-2 text-sm text-foreground/70"><span className="text-foreground font-bold">Loved</span> by Tenants</span>
            </div>
            <div className="w-px h-4 bg-foreground/20" />
            <div className="text-sm text-foreground/70">
              <span className="text-foreground font-bold">Trusted</span> by Brokers
            </div>
          </motion.div>
        </div>

        {/* Right - Sexy iPhone mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex items-center justify-center"
        >
          <PhoneMockup>
            <iframe
              src={YT_EMBED}
              title="Livana Eco Demo"
              allow="autoplay; encrypted-media; accelerometer; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </PhoneMockup>

          {/* Floating badges */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="absolute top-20 -left-4 glass-strong rounded-2xl p-3 flex items-center gap-2 shadow-lg shadow-primary-500/10"
          >
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-primary-500 text-sm">▶</span>
            </div>
            <div>
              <div className="text-[10px] text-foreground/60">Watch</div>
              <div className="text-xs font-semibold text-foreground">CEO Walkthrough</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute top-32 -right-4 glass-strong rounded-2xl p-3 flex items-center gap-2 shadow-lg shadow-primary-500/10"
          >
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-primary-500 text-sm">✓</span>
            </div>
            <div>
              <div className="text-[10px] text-foreground/60">Trusted</div>
              <div className="text-xs font-semibold text-foreground">Verified Only</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-20 -left-4 glass-strong rounded-2xl p-3 flex items-center gap-2 shadow-lg shadow-primary-500/10"
          >
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-primary-500 text-sm">⚡</span>
            </div>
            <div>
              <div className="text-[10px] text-foreground/60">Support</div>
              <div className="text-xs font-semibold text-foreground">Instant Help</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
