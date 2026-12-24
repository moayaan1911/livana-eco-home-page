"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const clients = [
  { name: "Chaayos", src: "/logos/chaayos.webp", w: 320, h: 102 },
  { name: "Cashify", src: "/logos/cashify.webp", w: 320, h: 87 },
  { name: "Mahindra Logistics", src: "/logos/mahindra.webp", w: 320, h: 80 },
  { name: "Traya", src: "/logos/traya.webp", w: 320, h: 105 },
  { name: "Flow Matters", src: "/logos/flowmatters.webp", w: 220, h: 140 },
  { name: "Tea Post", src: "/logos/teapost.webp", w: 140, h: 140 },
  { name: "The Belgian Waffle Co.", src: "/logos/belgianwaffle.webp", w: 149, h: 140 },
  { name: "Blinkit", src: "/logos/blinkit.webp", w: 320, h: 90 },
  { name: "Lenskart", src: "/logos/lenskart.webp", w: 320, h: 50 },
  { name: "Metro Brands", src: "/logos/metro.webp", w: 320, h: 123 },
  { name: "Third Wave Coffee", src: "/logos/thirdwave.webp", w: 218, h: 140 },
  { name: "Wellness Forever", src: "/logos/wellnessforever.webp", w: 320, h: 105 },
  { name: "Clove Dental", src: "/logos/clovedental.webp", w: 256, h: 140 },
  { name: "Theobroma", src: "/logos/theobroma.webp", w: 320, h: 112 },
  { name: "Orange Health Labs", src: "/logos/orangehealthlabs.webp", w: 320, h: 44 },
  { name: "Indriya by Aditya Birla", src: "/logos/indriya.webp", w: 320, h: 107 },
  { name: "Bloom S.G. Highway", src: "/logos/bloom.webp", w: 260, h: 140 },
  { name: "Palmonas", src: "/logos/palmonas.webp", w: 320, h: 38 },
  { name: "Shubham", src: "/logos/shubham.webp", w: 312, h: 140 },
];

type Client = (typeof clients)[number];

function LogoCard({ c }: { c: Client }) {
  return (
    <div className="mx-3 flex h-24 w-[220px] shrink-0 items-center justify-center rounded-2xl border border-primary-100 bg-white px-6 py-4 shadow-sm">
      <Image
        src={c.src}
        alt={c.name}
        width={c.w}
        height={c.h}
        sizes="220px"
        className="max-h-12 w-auto max-w-[172px] object-contain"
      />
    </div>
  );
}

export default function Clients() {
  const rowA = clients.slice(0, 10);
  const rowB = clients.slice(9);

  return (
    <section id="clients" className="relative py-20 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
            <span className="text-xs font-medium text-foreground/80">Clients we work with</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            Trusted by brands <span className="gradient-text">people use every day</span>.
          </h2>
          <p className="mt-6 text-lg text-foreground/60">
            From QSR and retail chains to salons, clinics, logistics and quick-commerce -
            we find, lease and manage the spaces they grow into.
          </p>
        </motion.div>
      </div>

      {/* Row 1 - scrolls left */}
      <div className="relative mb-5">
        <div className="flex w-max animate-marquee-left" style={{ animationDuration: "30s" }}>
          {[...rowA, ...rowA, ...rowA].map((c, i) => (
            <LogoCard key={`a-${i}`} c={c} />
          ))}
        </div>
      </div>

      {/* Row 2 - scrolls right */}
      <div className="relative">
        <div className="flex w-max animate-marquee-right" style={{ animationDuration: "33s" }}>
          {[...rowB, ...rowB, ...rowB].map((c, i) => (
            <LogoCard key={`b-${i}`} c={c} />
          ))}
        </div>
      </div>

      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#faf8ff] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#faf8ff] to-transparent" />

      <div className="relative z-20 mt-8 text-center text-sm text-foreground/50">
        ...and more
      </div>
    </section>
  );
}
