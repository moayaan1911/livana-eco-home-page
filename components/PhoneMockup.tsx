"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface PhoneMockupProps {
  children: ReactNode;
}

export default function PhoneMockup({ children }: PhoneMockupProps) {
  return (
    <div
      className="relative mx-auto"
      style={{ width: 290, height: 600, perspective: 1200 }}
    >
      {/* Side buttons - LEFT (action, volume up, volume down) */}
      <div className="absolute -left-[3px] top-[140px] w-[3px] h-[24px] rounded-l-md bg-gradient-to-b from-zinc-500 via-zinc-700 to-zinc-800" />
      <div className="absolute -left-[3px] top-[185px] w-[3px] h-[48px] rounded-l-md bg-gradient-to-b from-zinc-500 via-zinc-700 to-zinc-800" />
      <div className="absolute -left-[3px] top-[245px] w-[3px] h-[48px] rounded-l-md bg-gradient-to-b from-zinc-500 via-zinc-700 to-zinc-800" />

      {/* Side button - RIGHT (power) */}
      <div className="absolute -right-[3px] top-[210px] w-[3px] h-[80px] rounded-r-md bg-gradient-to-b from-zinc-500 via-zinc-700 to-zinc-800" />

      {/* Phone body with subtle 3D tilt + float */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Outer titanium frame */}
        <div
          className="relative w-full h-full rounded-[50px] p-[9px]"
          style={{
            background:
              "linear-gradient(145deg, #5a5a62 0%, #2d2d34 25%, #1a1a20 50%, #2d2d34 75%, #5a5a62 100%)",
            boxShadow: `
              0 0 0 1px rgba(255,255,255,0.08),
              inset 0 1px 2px rgba(255,255,255,0.15),
              inset 0 -1px 2px rgba(0,0,0,0.5),
              0 30px 60px -10px rgba(0,0,0,0.4),
              0 18px 36px -18px rgba(141,81,255,0.55)
            `,
          }}
        >
          {/* Inner black bezel */}
          <div className="relative w-full h-full rounded-[42px] bg-black overflow-hidden">
            {/* Dynamic Island */}
            <div className="absolute top-[11px] left-1/2 -translate-x-1/2 w-[100px] h-[28px] bg-black rounded-full z-30 flex items-center justify-end pr-[7px] shadow-inner">
              <div className="w-[7px] h-[7px] rounded-full bg-zinc-900 ring-1 ring-zinc-800" />
            </div>

            {/* Content (video / image) */}
            <div className="absolute inset-0">{children}</div>

            {/* Subtle screen glass reflection (top-left highlight) */}
            <div
              className="absolute inset-0 pointer-events-none z-20"
              style={{
                background:
                  "linear-gradient(125deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 25%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.04) 100%)",
              }}
            />

            {/* Home indicator */}
            <div className="absolute bottom-[9px] left-1/2 -translate-x-1/2 w-[120px] h-[4px] bg-white/55 rounded-full z-30" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
