"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const screenshots = [
  { src: "/screenshot-1.webp", label: "Browse Listings" },
  { src: "/screenshot-2.webp", label: "Find Roommates" },
  { src: "/screenshot-3.webp", label: "Secure Chat" },
  { src: "/screenshot-4.webp", label: "Verified Profiles" },
];

export default function Screenshots() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Cards slide from right to left as user scrolls through section
  const x = useTransform(scrollYProgress, [0, 1], ["80%", "-80%"]);

  return (
    <section id="preview" ref={ref} className="relative py-20 overflow-hidden">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto px-6 mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-3">
          <span className="text-xs font-medium text-foreground/80">
            App Preview
          </span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
          See it in <span className="gradient-text">action</span>.
        </h2>
      </motion.div>

      {/* Scroll-driven horizontal swipe — desktop only */}
      <div className="relative overflow-hidden hidden sm:block">
        <motion.div style={{ x }} className="flex gap-6 w-max px-8">
          {screenshots.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative shrink-0 w-[260px] md:w-[300px]"
            >
              <div
                className="relative w-full aspect-[2/3] rounded-2xl overflow-hidden ring-2 ring-primary-500/40"
                style={{ boxShadow: "0 10px 30px rgba(141, 81, 255, 0.2)" }}
              >
                <Image
                  src={s.src}
                  alt={s.label}
                  fill
                  className="object-cover"
                  sizes="300px"
                />
              </div>
              <div className="mt-3 text-center">
                <div className="text-xs text-primary-500 uppercase tracking-wider font-semibold">
                  Screen {i + 1}
                </div>
                <div className="text-base font-bold text-foreground mt-0.5">
                  {s.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Mobile: 2x2 grid so all 4 screenshots are visible */}
      <div className="sm:hidden grid grid-cols-2 gap-3 px-4">
        {screenshots.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <div
              className="relative w-full aspect-[2/3] rounded-2xl overflow-hidden ring-2 ring-primary-500/40"
              style={{ boxShadow: "0 10px 30px rgba(141, 81, 255, 0.2)" }}
            >
              <Image
                src={s.src}
                alt={s.label}
                fill
                className="object-cover"
                sizes="160px"
              />
            </div>
            <div className="mt-2 text-center">
              <div className="text-[10px] text-primary-500 uppercase tracking-wider font-semibold">
                Screen {i + 1}
              </div>
              <div className="text-sm font-bold text-foreground mt-0.5">
                {s.label}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
