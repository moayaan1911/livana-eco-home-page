"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.9]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <motion.div
        style={{ opacity: bgOpacity }}
        className="absolute inset-0 bg-background/85 backdrop-blur-xl border-b border-primary-200/50"
      />
      <div className="relative max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-xl overflow-hidden">
            <Image src="/icon.webp" alt="Livana" fill className="object-cover" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Livana{" "}
            <span style={{ color: "#8D51FF" }}>Eco</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/#contact"
            className="px-5 py-2.5 rounded-2xl glass-strong text-foreground text-sm font-semibold hover:shadow-xl hover:shadow-primary-500/20 transition-all"
          >
            Contact Us
          </a>
          <Link
            href="/app"
            className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-foreground text-background text-sm font-semibold hover:shadow-xl hover:shadow-primary-500/30 transition-all"
          >
            Check out our app
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile menu btn */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground p-2"
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden relative mt-4 mx-6 glass rounded-2xl p-5 space-y-3"
        >
          <a
            href="/#contact"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center w-full px-5 py-3 rounded-2xl glass-strong text-foreground text-sm font-semibold"
          >
            Contact Us
          </a>
          <Link
            href="/app"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-1.5 w-full px-5 py-3 rounded-2xl bg-foreground text-background text-sm font-semibold"
          >
            Check out our app
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>
      )}
    </motion.nav>
  );
}
